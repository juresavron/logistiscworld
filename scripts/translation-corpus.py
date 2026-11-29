from html.parser import HTMLParser
from pathlib import Path
import json,re
keys=set()
def add(value):
    value=re.sub(r'\s+',' ',value).strip()
    if re.search(r'[A-Za-z]{2}',value) and not value.startswith(('http','mailto:','tel:','+386')):
        keys.add(value)
class Parser(HTMLParser):
    def __init__(self): super().__init__(); self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ['script','style']: self.skip+=1
        if self.skip:return
        for key,value in attrs:
            if key in ['alt','title','placeholder','aria-label'] and value:add(value)
            if tag=='meta' and key=='content' and any(k in ['name','property'] and v in ['description','og:title','og:description'] for k,v in attrs): add(value)
    def handle_endtag(self,tag):
        if tag in ['script','style']: self.skip=max(0,self.skip-1)
    def handle_data(self,data):
        if not self.skip:add(data)
for page in json.loads(Path('work/english-pages.json').read_text()):
    Parser().feed(Path(page['file']).read_text())
keys=sorted(keys)
Path('work/translation-corpus.json').write_text(json.dumps(keys,ensure_ascii=False,indent=2))
print(f'{len(keys)} unique text strings, {sum(len(k.split()) for k in keys)} English words')
