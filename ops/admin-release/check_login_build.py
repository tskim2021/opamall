#!/usr/bin/env python3
import json
from verify_release import HERE, digest

lock = json.loads((HERE / 'release-lock.json').read_text())['maintained_component']
assert digest(HERE / lock['source']) == lock['source_sha256'], 'Login source differs from approved source'
assert digest(HERE / 'build/AdminLogin-opamall-20261130-eye.js') == lock['asset_sha256'], 'Rebuilt login asset differs from live asset'
print('PASS: maintained login source rebuilds byte-for-byte to the verified live asset')
