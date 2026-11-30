import hashlib
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
from verify_release import approved_manifest, verify


class ReleaseGateTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / 'index.js').write_bytes(b'approved November server')
        self.expected = {'index.js': hashlib.sha256(b'approved November server').hexdigest()}

    def tearDown(self):
        self.tmp.cleanup()

    def test_approved_files_pass(self):
        self.assertTrue(verify(self.root, self.expected)['ok'])

    def test_old_build_is_rejected(self):
        (self.root / 'index.js').write_bytes(b'old September server')
        self.assertEqual(verify(self.root, self.expected)['changed'], ['index.js'])

    def test_missing_helper_is_rejected(self):
        (self.root / 'index.js').unlink()
        self.assertEqual(verify(self.root, self.expected)['missing'], ['index.js'])

    def test_untracked_file_is_rejected(self):
        (self.root / 'old-login.js').write_bytes(b'old')
        self.assertEqual(verify(self.root, self.expected)['extra'], ['old-login.js'])

    def test_symlink_is_rejected(self):
        (self.root / 'alias.js').symlink_to('index.js')
        with self.assertRaises(ValueError):
            verify(self.root, self.expected)

    def test_locked_manifest_has_all_runtime_files(self):
        manifest = approved_manifest()
        self.assertEqual(len(manifest), 1422)
        self.assertIn('opamall-live.js', manifest)
        self.assertIn('public/assets/AdminLogin-opamall-20261130-eye.js', manifest)

    def test_legacy_build_fails_before_compiling(self):
        result = subprocess.run([sys.executable, str(HERE / 'block_legacy_build.py')], capture_output=True)
        self.assertEqual(result.returncode, 78)
        self.assertIn(b'BUILD BLOCKED', result.stderr)


if __name__ == '__main__':
    unittest.main()
