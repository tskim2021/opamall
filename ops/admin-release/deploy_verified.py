#!/usr/bin/env python3
"""Check by default; --apply installs only the exact approved snapshot on its known host."""
import argparse
import datetime
import fcntl
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import urllib.request

from verify_release import approved_manifest, verify

API = Path('/var/www/opamall-admin/api')
LIVE = API / 'dist'


def require_valid(path, expected):
    result = verify(path, expected)
    if not result['ok']:
        raise ValueError('RELEASE BLOCKED: candidate differs from approved November release: ' + json.dumps(result))
    return result


def restart():
    subprocess.run(['pm2', 'restart', 'opamall-admin', '--update-env'], cwd=API,
                   env={**os.environ, 'TZ': 'Asia/Seoul'}, check=True, timeout=60)


def public_health(expected):
    last = None
    for attempt in range(10):
        try:
            req = urllib.request.Request('https://opamall.net/admin/login?release_check=' + str(time.time_ns()),
                                         headers={'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=5) as response:
                body = response.read()
                assert response.status == 200
                assert hashlib.sha256(body).hexdigest() == expected['public/index.html']
                assert 'no-store' in response.headers.get('Cache-Control', '')
                assert response.headers.get('Clear-Site-Data') == '"cache"'
            return
        except Exception as exc:
            last = exc
            time.sleep(1)
    raise RuntimeError('Public login HTTP/hash/cache verification failed') from last


def apply(candidate, expected):
    if os.geteuid() != 0 or not API.is_dir():
        raise ValueError('Apply is restricted to root on the existing OPAmall server')
    if candidate == LIVE or LIVE in candidate.parents:
        raise ValueError('Candidate must be separate from live dist')
    with (API / '.admin-release.lock').open('w') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        stage = Path(tempfile.mkdtemp(prefix='.verified-stage-', dir=API))
        stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
        previous = API / ('.dist-before-verified-' + stamp)
        failed = API / ('.dist-failed-' + stamp)
        try:
            shutil.copytree(candidate, stage, dirs_exist_ok=True, symlinks=True)
            require_valid(stage, expected)
            # Private backup/staging directories may be 0700. Nginx must be able
            # to read public assets after activation; this tree has no secrets.
            stage.chmod(0o755)
            for path in stage.rglob('*'):
                path.chmod(0o755 if path.is_dir() else 0o644)
            if LIVE.is_symlink() or not LIVE.is_dir():
                raise ValueError('Unexpected live dist layout')
            LIVE.rename(previous)
            try:
                stage.rename(LIVE)
                restart()
                public_health(expected)
                require_valid(LIVE, expected)
            except Exception:
                if LIVE.exists():
                    LIVE.rename(failed)
                previous.rename(LIVE)
                restart()
                raise
            subprocess.run(['pm2', 'save'], check=True, timeout=30)
            return {'installed': True, 'preserved_previous_dist': str(previous),
                    'database_modified': False, 'browser_user_journey_still_required': True}
        finally:
            if stage.exists():
                shutil.rmtree(stage)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('candidate', type=Path)
    parser.add_argument('--apply', action='store_true', help='Actually replace live dist after verification')
    args = parser.parse_args()
    expected = approved_manifest()
    candidate = args.candidate.absolute()
    result = require_valid(candidate, expected)
    if args.apply:
        result = apply(candidate, expected)
    else:
        result['deployed'] = False
    print(json.dumps(result, ensure_ascii=False, indent=2))
