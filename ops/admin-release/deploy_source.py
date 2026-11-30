#!/usr/bin/env python3
"""Deploy a source-verified, QA-approved candidate. Defaults to check only."""
import argparse, datetime, fcntl, hashlib, json, os, pathlib, shutil, subprocess, tempfile, time, urllib.request
P=pathlib.Path
API=P('/var/www/opamall-admin/api')
BACKUPS=P('/root/opamall-deploy-backups')
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def check(source,dist,deployed=False):
    subprocess.run(['node',str(source/'scripts/verify-release.mjs'),str(dist)]+(['--deployment'] if deployed else []),cwd=source,check=True)
def restart():
    subprocess.run(['pm2','restart','opamall-admin','--update-env'],cwd=API,env={**os.environ,'TZ':'Asia/Seoul'},check=True,stdout=subprocess.DEVNULL)
def health(dist):
    html=(dist/'public/index.html').read_bytes()
    import re
    assets=re.findall(rb'(?:src|href)="(/admin/assets/[^"?#]+)"',html)
    for attempt in range(15):
      try:
        with urllib.request.urlopen('https://opamall.net/admin/login?release='+str(time.time_ns()),timeout=8) as r:
          assert r.status==200 and r.read()==html
          assert 'no-store' in r.headers.get('Cache-Control','')
          assert r.headers.get('Clear-Site-Data')=='"cache"'
        for raw in assets:
          url=raw.decode()
          with urllib.request.urlopen('https://opamall.net'+url,timeout=8) as r:
            assert r.status==200 and r.read()==(dist/'public'/url.removeprefix('/admin/')).read_bytes()
            assert 'text/html' not in r.headers.get('Content-Type','')
        return
      except Exception:
        if attempt==14: raise
        time.sleep(1)
def deploy(source,qa,apply=False):
    source=source.resolve();dist=source/'dist';check(source,dist)
    manifest=json.loads((dist/'release-manifest.json').read_text())
    evidence=json.loads(qa.read_text())
    assert evidence['sourceSha256']==manifest['sourceSha256'],'QA is for different source'
    assert evidence['releaseManifestSha256']==sha(dist/'release-manifest.json'),'QA is for different output'
    for key in ['freshLogin','passwordEye','dashboard','visitorFilters','orderSearch','orderDetail','consoleNoRuntimeErrors','apiDifferential','reproducibleBuild','anonymousDenied']:
      assert evidence['checks'].get(key) is True,'Missing QA: '+key
    if not apply: return {'ok':True,'applied':False,'sourceSha256':manifest['sourceSha256']}
    assert os.geteuid()==0 and API.is_dir() and source!=API
    with (API/'.admin-release.lock').open('w') as lock:
      fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
      stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
      backup=BACKUPS/('source-release-'+stamp);backup.mkdir(mode=0o700)
      live=API/'dist';deps=API/'node_modules';old_dist=backup/'dist';old_deps=API/('.node_modules-before-'+stamp)
      stage=P(tempfile.mkdtemp(prefix='.source-stage-',dir=API))
      shutil.copytree(dist,stage,dirs_exist_ok=True)
      compat={}
      for p in (live/'public/assets').rglob('*'):
        if not p.is_file(): continue
        rel=p.relative_to(live);dest=stage/rel
        if dest.exists():
          assert sha(dest)==sha(p),'Hash-named asset collision: '+str(rel)
        else:
          dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest);compat[str(rel)]=sha(p)
      (stage/'deployment-compat.json').write_text(json.dumps({'previousAssetSource':str(old_dist),'files':compat},indent=2)+'\n')
      check(source,stage,True)
      for p in [stage,*stage.rglob('*')]:p.chmod(0o755 if p.is_dir() else 0o644)
      for name in ['.env','package.json','package-lock.json','source-release.json']:
        if (API/name).is_file():shutil.copy2(API/name,backup/name)
      shutil.copy2(qa,backup/'qa.json')
      subprocess.run(['tar','-czf',str(backup/'nginx-private.tar.gz'),'/etc/nginx'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
      live.rename(old_dist);deps.rename(old_deps)
      try:
        stage.rename(live);deps.symlink_to(source/'node_modules',target_is_directory=True)
        restart();health(live);check(source,live,True)
      except Exception:
        if live.exists():live.rename(backup/'failed-dist')
        if deps.is_symlink():deps.unlink()
        old_dist.rename(live);old_deps.rename(deps);restart();raise
      subprocess.run(['pm2','save'],check=True,stdout=subprocess.DEVNULL)
      receipt={'sourceSha256':manifest['sourceSha256'],'releaseManifestSha256':sha(dist/'release-manifest.json'),'source':str(source),'backup':str(backup),'previousDependencies':str(old_deps),'compatibilityAssets':len(compat),'databaseModified':False,'installed':True}
      (backup/'deployment-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
      (API/'source-release.json').write_text(json.dumps(receipt,indent=2)+'\n')
      return receipt
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('source',type=P);parser.add_argument('--qa',type=P,required=True);parser.add_argument('--apply',action='store_true');args=parser.parse_args()
    print(json.dumps(deploy(args.source,args.qa,args.apply),indent=2))
