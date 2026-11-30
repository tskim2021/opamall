#!/usr/bin/env python3
"""Installed as prebuild in both legacy source and production API packages."""
import sys

print('BUILD BLOCKED: this legacy React/TypeScript source does not reproduce the verified November OPAmall admin.', file=sys.stderr)
print('Its login source fails compilation; November analytics and backend changes are missing.', file=sys.stderr)
print('Do not replace the live dist with output from this source. See ops/admin-release/README.md.', file=sys.stderr)
print('Reconcile the full source in an isolated checkout and validate login, analytics and orders before changing this guard.', file=sys.stderr)
sys.exit(78)
