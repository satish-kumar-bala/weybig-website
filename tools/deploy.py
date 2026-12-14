#!/usr/bin/env python3
"""
Upload a built site to the web host over FTP (encrypted), changing only what differs.

  python tools/deploy.py check                       Is the live site the same as dist/?
  python tools/deploy.py deploy                      Upload what differs, then verify it live.
  python tools/deploy.py deploy --dist dist-admin --base admin
                                                     Same, for a build served from /admin/.

Run it on the PC of whoever deploys. The FTP password is typed when asked and never saved.
Host and username come from tools/deploy.config.json (kept only on that PC, never in git;
asked for and saved on first run) or from FTP_HOST / FTP_USER.

Only reviewed code goes live: deploy refuses unless every repo it builds from is on `main`,
has no unsaved changes, and matches GitHub's `main` exactly. Pull first: `git pull`.

Rules it keeps:
  - never deletes anything on the server (old files stay, so a rollback is one re-upload)
  - never uploads a .zip or robots.txt
  - uploads code and pictures first, pages next, sitemap/llms last, so a half-finished
    upload never leaves a page pointing at a file that is not there yet
  - .htaccess (site root only): the server copy is kept in memory first, and put back at
    once if the site stops answering after the new one is uploaded
"""
import argparse, getpass, io, json, os, re, subprocess, sys, time
import urllib.request, urllib.error
from ftplib import FTP_TLS, error_perm

SITE = os.environ.get('SITE_URL', 'https://weybig.com')
HERE = os.path.dirname(os.path.abspath(__file__))
CONFIG = os.path.join(HERE, 'deploy.config.json')
NEVER = {'robots.txt'}
UA = 'weybig-deploy/1.0'


def build_files(dist):
    """Every file the build needs, as posix paths relative to dist. Old hashed bundles
    left over from earlier builds are skipped: only bundles something references count."""
    if not os.path.isfile(os.path.join(dist, 'index.html')):
        sys.exit(f'No build found in {dist}. Run the build first.')
    files = []
    for root, _, names in os.walk(dist):
        for n in names:
            rel = os.path.relpath(os.path.join(root, n), dist).replace(os.sep, '/')
            if n in NEVER or n.endswith('.zip'):
                continue
            files.append(rel)
    text = ''
    for rel in files:
        if rel.endswith('.html') or re.match(r'^(.+/)?assets/app\.(js|css)$', rel):
            with open(os.path.join(dist, rel), encoding='utf-8', errors='ignore') as f:
                text += f.read()
    keep = []
    for rel in files:
        hashed = re.match(r'^(.+/)?assets/.+-[A-Za-z0-9_-]{8}\.(js|css)$', rel)
        if hashed and os.path.basename(rel) not in text:
            continue
        keep.append(rel)
    return sorted(keep)


def url_for(base, rel):
    prefix = SITE + '/' + (base + '/' if base else '')
    if rel == 'index.html':
        return prefix
    if rel.endswith('/index.html'):
        return prefix + rel[:-len('index.html')]
    return prefix + rel


def fetch_live(base, rel):
    url = url_for(base, rel)
    url += ('&' if '?' in url else '?') + 'nc=' + str(time.time_ns())
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Cache-Control': 'no-cache'})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


def comparable(rel, data):
    """sitemap.xml carries today's date in every <lastmod>: ignore it."""
    if data is not None and rel == 'sitemap.xml':
        return re.sub(rb'<lastmod>[^<]*</lastmod>', b'', data)
    return data


def read(dist, rel):
    with open(os.path.join(dist, *rel.split('/')), 'rb') as f:
        return f.read()


def changed_files(dist, base):
    out = []
    for rel in build_files(dist):
        if rel == '.htaccess':
            continue                      # cannot be fetched over the web; handled apart
        if comparable(rel, read(dist, rel)) != comparable(rel, fetch_live(base, rel)):
            out.append(rel)
    return out


def upload_order(rel):
    if rel.endswith('index.html'):
        return (2, rel != 'index.html', rel)
    if rel in ('sitemap.xml', 'llms.txt'):
        return (3, 0, rel)
    return (1, 0, rel)


def go_to_site_root(ftp):
    """Find the folder the site is served from (the one with index.html and assets)."""
    start = ftp.pwd()
    for cand in ['', 'public_html', 'domains/weybig.com/public_html', '/public_html',
                 '/domains/weybig.com/public_html']:
        try:
            ftp.cwd(start)
            if cand:
                ftp.cwd(cand)
            names = {n.rstrip('/').rsplit('/', 1)[-1] for n in ftp.nlst()}
        except error_perm:
            continue
        if {'index.html', 'assets'} <= names:
            return ftp.pwd()
    sys.exit('Could not find the site folder on the server. Nothing was uploaded.')


def ensure_dirs(ftp, root, rel_dir, made):
    path = root
    for part in [p for p in rel_dir.split('/') if p]:
        path = path.rstrip('/') + '/' + part
        if path in made:
            continue
        try:
            ftp.cwd(path)
        except error_perm:
            ftp.mkd(path)
            print(f'  made folder {path[len(root):]}')
        made.add(path)
    ftp.cwd(root)


def site_ok():
    try:
        return fetch_live('', 'index.html') is not None
    except Exception:
        return False


def deploy_htaccess(ftp, root, dist):
    path = os.path.join(dist, '.htaccess')
    if not os.path.isfile(path):
        return True
    mine = read(dist, '.htaccess')
    buf = bytearray()
    try:
        ftp.retrbinary('RETR ' + root.rstrip('/') + '/.htaccess', buf.extend)
    except error_perm:
        print('  .htaccess: none on the server. Stopping without changes.')
        return False
    live = bytes(buf)
    norm = lambda b: b.replace(b'\r\n', b'\n').strip()
    if norm(live) == norm(mine):
        print('  .htaccess: already up to date.')
        return True
    ftp.storbinary('STOR ' + root.rstrip('/') + '/.htaccess', io.BytesIO(mine))
    time.sleep(3)
    if not site_ok():
        ftp.storbinary('STOR ' + root.rstrip('/') + '/.htaccess', io.BytesIO(live))
        print('  .htaccess: the site stopped answering, so the previous one was put back.')
        return False
    print('  .htaccess: updated.')
    return True


def cmd_check(a):
    files = changed_files(a.dist, a.base)
    where = url_for(a.base, '')
    if not files:
        print(f'{where} matches the build exactly.')
        return 0
    for rel in files:
        print('  differs: ' + rel)
    print(f'{len(files)} file(s) differ from {where}')
    return 1


def git(repo, *args):
    return subprocess.run(['git', '-C', repo, *args], capture_output=True, text=True).stdout.strip()


def must_be_merged_main(repo):
    """Refuse unless repo is on main, clean, and identical to GitHub's main."""
    name = os.path.basename(os.path.abspath(repo))
    if git(repo, 'rev-parse', '--abbrev-ref', 'HEAD') != 'main':
        sys.exit(f'{name}: not on main. Only merged code is deployed: git checkout main; git pull')
    if git(repo, 'status', '--porcelain'):
        sys.exit(f'{name}: has unsaved changes. Deploy only what is merged on GitHub.')
    subprocess.run(['git', '-C', repo, 'fetch', '-q', 'origin', 'main'], check=False)
    if git(repo, 'rev-parse', 'HEAD') != git(repo, 'rev-parse', 'origin/main'):
        sys.exit(f'{name}: differs from GitHub main. Run: git pull   (and push nothing directly)')
    print(f'  {name}: main, same as GitHub ({git(repo, "rev-parse", "--short", "HEAD")})')


def login_details():
    cfg = {}
    if os.path.isfile(CONFIG):
        with open(CONFIG, encoding='utf-8') as f:
            cfg = json.load(f)
    host = os.environ.get('FTP_HOST') or cfg.get('host')
    user = os.environ.get('FTP_USER') or cfg.get('user')
    if not host or not user:
        print('First run: FTP details are in hPanel > Files > FTP Accounts.')
        host = input('  FTP host (e.g. ftp.example.com): ').strip()
        user = input('  FTP username: ').strip()
        with open(CONFIG, 'w', encoding='utf-8') as f:
            json.dump({'host': host, 'user': user}, f, indent=2)
        print(f'  Saved host and username (NOT the password) in {CONFIG}')
    pw = os.environ.get('FTP_PASSWORD') or getpass.getpass(f'FTP password for {user} (typing is hidden): ')
    return host, user, pw


def cmd_deploy(a):
    print('Checking that only merged code is deployed:')
    must_be_merged_main(os.path.dirname(HERE))
    for r in a.repo:
        must_be_merged_main(r)
    if not a.base:
        start = (fetch_live('admin', 'assets/app.js') or b'')[:300].lower()
        if not start or b'<html' in start or b'<!doctype' in start:
            sys.exit('weybig.com/admin is not live yet. Deploy the admin app first (see the admin repo README).')
    files = sorted(changed_files(a.dist, a.base), key=upload_order)
    has_htaccess = not a.base and os.path.isfile(os.path.join(a.dist, '.htaccess'))
    print(f'{len(files)} file(s) differ from the live site.')
    if not files and not has_htaccess:
        print('Nothing to upload.')
        return 0
    host, user, pw = login_details()
    ftp = FTP_TLS(host, timeout=60)
    ftp.login(user, pw)
    del pw
    ftp.prot_p()
    root = go_to_site_root(ftp)
    if has_htaccess and not deploy_htaccess(ftp, root, a.dist):
        ftp.quit()
        print('STOPPED before uploading anything else.')
        return 1
    target = root.rstrip('/') + ('/' + a.base if a.base else '')
    made = set()
    if a.base:
        ensure_dirs(ftp, root, a.base, made)
    for i, rel in enumerate(files, 1):
        ensure_dirs(ftp, target, rel.rsplit('/', 1)[0] if '/' in rel else '', made)
        with open(os.path.join(a.dist, *rel.split('/')), 'rb') as f:
            ftp.storbinary('STOR ' + target + '/' + rel, f)
        print(f'  [{i}/{len(files)}] {rel}')
    ftp.quit()
    print('Checking the live site ...')
    bad = files
    for _ in range(6):
        time.sleep(10)
        bad = [r for r in bad if comparable(r, read(a.dist, r)) != comparable(r, fetch_live(a.base, r))]
        if not bad:
            break
    if bad:
        print('NOT matching yet:')
        for rel in bad:
            print('   ' + rel)
        return 1
    print(f'All {len(files)} file(s) are live and match exactly.')
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cmd', choices=['check', 'deploy'])
    ap.add_argument('--dist', default='dist')
    ap.add_argument('--base', default='', help='server subfolder, e.g. admin')
    ap.add_argument('--repo', action='append', default=[], help='another repo the build came from (checked too)')
    a = ap.parse_args()
    a.base = a.base.strip('/')
    return cmd_check(a) if a.cmd == 'check' else cmd_deploy(a)


if __name__ == '__main__':
    sys.exit(main())
