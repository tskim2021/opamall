"""Regression: reject source/output drift and missing lazy chunks before deployment."""
import json,pathlib,shutil,subprocess,tempfile,unittest
ROOT=pathlib.Path(__file__).resolve().parents[2]/'admin-web'
class SourceGate(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.dist=pathlib.Path(self.tmp.name)/'dist';shutil.copytree(ROOT/'dist',self.dist)
 def tearDown(self):self.tmp.cleanup()
 def verify(self):return subprocess.run(['node',str(ROOT/'scripts/verify-release.mjs'),str(self.dist)],capture_output=True).returncode
 def test_current_source_output(self):self.assertEqual(self.verify(),0)
 def test_modified_backend_rejected(self):
  with (self.dist/'index.js').open('a') as f:f.write('\n// unverified edit\n')
  self.assertNotEqual(self.verify(),0)
 def test_missing_lazy_chunk_rejected(self):
  manifest=json.loads((self.dist/'public/.vite/manifest.json').read_text());(self.dist/'public'/manifest['src/pages/AdminAnalytics.tsx']['file']).unlink();self.assertNotEqual(self.verify(),0)
 def test_old_source_fingerprint_rejected(self):
  p=self.dist/'release-manifest.json';m=json.loads(p.read_text());m['sourceSha256']='0'*64;p.write_text(json.dumps(m));self.assertNotEqual(self.verify(),0)
 def test_unexpected_file_rejected(self):
  (self.dist/'old-admin.js').write_text('// previous admin');self.assertNotEqual(self.verify(),0)
if __name__=='__main__':unittest.main()
