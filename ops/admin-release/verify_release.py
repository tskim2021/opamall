#!/usr/bin/env python3
"""Reject anything other than the explicitly recorded OPAmall admin release."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import sys

HERE = Path(__file__).resolve().parent


def digest(path):
    h = hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            h.update(block)
    return h.hexdigest()


def approved_manifest():
    lock = json.loads((HERE / 'release-lock.json').read_text())
    path = HERE / 'approved-runtime.json'
    if digest(path) != lock['manifest_sha256']:
        raise ValueError('Approved manifest checksum mismatch')
    manifest = json.loads(path.read_text())
    if len(manifest) != lock['runtime_files']:
        raise ValueError('Approved manifest file count mismatch')
    for name, sha in manifest.items():
        p = PurePosixPath(name)
        if p.is_absolute() or '..' in p.parts or str(p) != name or '\\' in name:
            raise ValueError('Unsafe manifest path')
        if not re.fullmatch(r'[0-9a-f]{64}', sha):
            raise ValueError('Invalid manifest digest')
    return manifest


def verify(root, expected):
    root = Path(root)
    if root.is_symlink() or not root.is_dir():
        raise ValueError('Candidate must be a real directory, not a symlink')
    files = {}
    for path in root.rglob('*'):
        if path.is_symlink():
            raise ValueError('Symlink in candidate: ' + str(path.relative_to(root)))
        if path.is_file():
            files[path.relative_to(root).as_posix()] = digest(path)
        elif not path.is_dir():
            raise ValueError('Non-regular entry in candidate')
    missing = sorted(set(expected) - set(files))
    extra = sorted(set(files) - set(expected))
    changed = sorted(name for name in set(files) & set(expected) if files[name] != expected[name])
    return {'ok': not (missing or extra or changed), 'checked_files': len(files),
            'missing': missing, 'extra': extra, 'changed': changed}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dist', type=Path)
    args = parser.parse_args()
    try:
        result = verify(args.dist, approved_manifest())
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0 if result['ok'] else 1
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print('RELEASE BLOCKED: ' + str(exc), file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
