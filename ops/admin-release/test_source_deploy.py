"""Exercise failure rollback without touching the real server or launching PM2."""
import hashlib,importlib.util,json,pathlib,tempfile,unittest
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('deploy_source',pathlib.Path(__file__).with_name('deploy_source.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Deployment(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.root=pathlib.Path(self.tmp.name);self.api=self.root/'api';self.src=self.root/'source';self.backup=self.root/'backups';self.backup.mkdir()
  for p in [self.api/'dist/public/assets',self.api/'node_modules',self.src/'dist/public/assets',self.src/'node_modules']:p.mkdir(parents=True)
  (self.api/'dist/index.js').write_text('OLD');(self.api/'dist/public/assets/old-hash.js').write_text('old chunk');(self.api/'node_modules/version').write_text('OLD DEPS')
  (self.src/'dist/index.js').write_text('NEW');(self.src/'dist/public/assets/new-hash.js').write_text('new chunk');mp=self.src/'dist/release-manifest.json';mp.write_text(json.dumps({'sourceSha256':'test'}))
  self.qa=self.root/'qa.json';self.qa.write_text(json.dumps({'sourceSha256':'test','releaseManifestSha256':hashlib.sha256(mp.read_bytes()).hexdigest(),'checks':dict.fromkeys(['freshLogin','passwordEye','dashboard','visitorFilters','orderSearch','orderDetail','consoleNoRuntimeErrors','apiDifferential','reproducibleBuild','anonymousDenied'],True)}))
  self.patches=[patch.object(m,'API',self.api),patch.object(m,'BACKUPS',self.backup),patch.object(m.os,'geteuid',return_value=0),patch.object(m,'check'),patch.object(m,'restart'),patch.object(m.subprocess,'run')]
  for p in self.patches:p.start()
 def tearDown(self):
  for p in reversed(self.patches):p.stop()
  self.tmp.cleanup()
 def test_health_failure_restores_runtime_and_dependencies(self):
  with patch.object(m,'health',side_effect=RuntimeError('failed public asset')):
   with self.assertRaises(RuntimeError):m.deploy(self.src,self.qa,True)
  self.assertEqual((self.api/'dist/index.js').read_text(),'OLD');self.assertFalse((self.api/'node_modules').is_symlink());self.assertEqual((self.api/'node_modules/version').read_text(),'OLD DEPS')
 def test_success_preserves_previous_and_lazy_assets(self):
  with patch.object(m,'health'):result=m.deploy(self.src,self.qa,True)
  self.assertTrue(result['installed']);self.assertEqual((self.api/'dist/index.js').read_text(),'NEW');self.assertEqual((pathlib.Path(result['backup'])/'dist/index.js').read_text(),'OLD');self.assertTrue((self.api/'dist/public/assets/old-hash.js').exists());self.assertTrue((self.api/'node_modules').is_symlink())
 def test_missing_qa_stops_before_change(self):
  q=json.loads(self.qa.read_text());q['checks']['orderDetail']=False;self.qa.write_text(json.dumps(q))
  with self.assertRaises(AssertionError):m.deploy(self.src,self.qa,True)
  self.assertEqual((self.api/'dist/index.js').read_text(),'OLD')
if __name__=='__main__':unittest.main()
