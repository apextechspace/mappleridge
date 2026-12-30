from pathlib import Path
import re
out=Path('dist')
for file in out.rglob('*.html'):
 if file.name!="index.html":continue
 s=file.read_text()
 assert s.count('<h1>')==1 and s.count('<main>')==1 and '<footer' in s and ('aria-current' in s or file.parent.name in ('contact','careers'))
 for dest in re.findall('(?:href|src)="(/[^"?]*)',s):
  assert (out/dest.lstrip('/')).exists(),(file,dest)
print('All pages and links checked')
