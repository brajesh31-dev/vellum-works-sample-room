from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse,unquote
from xml.etree import ElementTree as ET
import hashlib,json,tempfile,subprocess
ROOT=Path(__file__).resolve().parents[1];SITE=ROOT/'site';D=json.loads((ROOT/'src/content.json').read_text());PREFIX=urlparse(D['base']).path
class Page(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.refs=[];self.links=[];self.can=[];self.meta={};self.h1=0;self.buttons=0
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t=='h1':self.h1+=1
  if 'id'in a:self.ids.append(a['id'])
  for k in ('aria-controls','aria-labelledby','aria-describedby','for'):
   if k in a:self.refs+=a[k].split()
  if t=='meta':self.meta[a.get('name') or a.get('http-equiv')]=a.get('content')
  if t=='link' and a.get('rel')=='canonical':self.can.append(a['href'])
  elif t in ('a','link') and 'href'in a:self.links.append(a['href'])
  if t in ('img','script') and 'src'in a:self.links.append(a['src'])
  if t=='img':assert a.get('alt') and a.get('width')=='1200' and a.get('height')=='900'
  if t=='button' and 'data-save'in a:assert 'hidden'in a and a['aria-pressed']=='false';self.buttons+=1
  assert t not in {'form','audio','video','iframe','object','embed'}
def hashes(p):return {x.relative_to(p).as_posix():hashlib.sha256(x.read_bytes()).hexdigest() for x in p.rglob('*') if x.is_file()}
pages=list(SITE.rglob('*.html'));assert len(pages)==9;canonical=[];links=0;buttons=0
for f in pages:
 p=Page();p.feed(f.read_text());assert p.h1==1 and len(p.ids)==len(set(p.ids)) and set(p.refs)<=set(p.ids) and 'main'in p.ids
 assert "connect-src 'none'" in p.meta['Content-Security-Policy'] and "form-action 'none'" in p.meta['Content-Security-Policy']
 if f.name=='404.html':assert p.meta['robots']=='noindex' and not p.can
 else:assert len(p.can)==1 and p.can[0].startswith(D['base']);canonical+=p.can
 for href in p.links:
  u=urlparse(href);assert not u.scheme and not u.netloc
  dest=SITE/unquote(u.path[len(PREFIX):]) if u.path.startswith(PREFIX) else f.parent/unquote(u.path) if u.path else f
  if dest.is_dir():dest=dest/'index.html'
  assert dest.resolve().is_relative_to(SITE.resolve()) and dest.is_file(),href
  if u.fragment:q=Page();q.feed(dest.read_text());assert unquote(u.fragment) in q.ids,href
  links+=1
 buttons+=p.buttons
assert buttons==0 and len(set(canonical))==8

class Bench(HTMLParser):
 def __init__(self):super().__init__();self.slots=[];self.choices=[];self.actions=[];self.previews=0
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if 'data-slot' in a:self.slots.append(a['data-slot'])
  if t=='select':self.choices.append(a['id'])
  if 'data-preview' in a:self.previews+=1
  if t=='button':self.actions.extend(k for k in ('data-copy','data-swap','data-reset') if k in a)
b=Bench();b.feed((SITE/'bench/index.html').read_text());assert b.slots==['a','b'] and b.previews==2 and set(b.actions)=={'data-copy','data-swap','data-reset'}
assert set(b.choices)=={slot+'-'+key for slot in ['a','b'] for key in ['paper','format','ink']}
app=(SITE/'assets/app.mjs').read_text();assert 'localStorage' not in app and 'sessionStorage' not in app
assert len(D['papers'])==len(D['formats'])==len(D['inks'])==3

assert {x.text for x in ET.parse(SITE/'sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')}==set(canonical)
svgs=list((SITE/'assets').glob('*.svg'));assert len(svgs)==5
def inspect_svg(raw):
 root=ET.fromstring(raw);assert root.tag=='{http://www.w3.org/2000/svg}svg'
 for node in root.iter():
  assert node.tag.rsplit('}',1)[-1].lower() not in {'script','image','foreignobject','style'}
  for k,v in node.attrib.items():
   key=k.rsplit('}',1)[-1].lower()
   assert not key.startswith('on') and key not in {'href','src'} and 'url(' not in v.lower()
for x in svgs:inspect_svg(x.read_text())
for payload in ['<svg xmlns="http://wwwXw3Xorg/2000/svg"/>','<svg xmlns="http://www.w3.org/2000/svg"><script/></svg>','<svg xmlns="http://www.w3.org/2000/svg"><image href="https://example.invalid"/></svg>','<svg xmlns="http://www.w3.org/2000/svg"><g onclick="bad()"/></svg>','<svg xmlns="http://www.w3.org/2000/svg"><g fill="url(https://example.invalid)"/></svg>']:
 try:inspect_svg(payload)
 except AssertionError:continue
 raise AssertionError('Unsafe SVG accepted')
with tempfile.TemporaryDirectory() as d:
 for name in ['a','b']:subprocess.run(['python3',str(ROOT/'tools/build.py'),'--output',str(Path(d)/name)],check=True)
 assert hashes(Path(d)/'a')==hashes(Path(d)/'b')==hashes(SITE)
print('PASS 9 pages, 8 canonical routes,',links,'local references, 5 original SVGs, deterministic builds.')
