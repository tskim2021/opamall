#!/usr/bin/env python3
"""Stage the exact private backup without extracting credentials or touching production."""
import argparse
import json
from pathlib import Path, PurePosixPath
import shutil
import tarfile
from verify_release import HERE, approved_manifest, digest, verify


def stage(archive, destination):
    lock = json.loads((HERE / 'release-lock.json').read_text())
    expected = approved_manifest()
    if digest(archive) != lock['runtime_config_archive_sha256']:
        raise ValueError('Backup archive checksum mismatch')
    # mkdir without exist_ok intentionally rejects overwriting any existing tree.
    destination.mkdir(parents=False, mode=0o700)
    try:
        seen = set()
        with tarfile.open(archive, 'r:gz') as tar:
            for member in tar:
                path = PurePosixPath(member.name)
                if not path.parts or path.parts[0] != 'dist':
                    continue
                if path.is_absolute() or '..' in path.parts:
                    raise ValueError('Unsafe backup member')
                if member.isdir():
                    continue
                if not member.isfile():
                    raise ValueError('Non-regular runtime member')
                name = PurePosixPath(*path.parts[1:]).as_posix()
                if name not in expected or name in seen:
                    raise ValueError('Unexpected or duplicate runtime file')
                seen.add(name)
                target = destination / name
                target.parent.mkdir(parents=True, exist_ok=True)
                with tar.extractfile(member) as src, target.open('xb') as dst:
                    shutil.copyfileobj(src, dst)
        result = verify(destination, expected)
        if not result['ok']:
            raise ValueError('Staged runtime failed full file verification')
        return result
    except Exception:
        shutil.rmtree(destination)
        raise


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('private_archive', type=Path)
    parser.add_argument('new_destination', type=Path)
    args = parser.parse_args()
    print(json.dumps(stage(args.private_archive, args.new_destination), indent=2))
