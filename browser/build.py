"""Rebuild the standalone browser from the public Markdown and the setup index."""
from pathlib import Path
import json, re
base = Path(__file__).resolve().parent
meta = json.loads((base/'setup.json').read_text(encoding='utf-8'))
rows = []
for file in sorted((base.parent/'seeds').glob('*/*.md')):
    src = file.read_text(encoding='utf-8')
    key = file.stem
    family, obj, tags, clauses = meta.pop(key)
    assert clauses and len(clauses)==len(set(clauses)), key
    def section(name):
        return src.split('## '+name+'\n',1)[1].split('\n## ',1)[0].strip().replace('$','').replace(r'\log_2','log₂').replace(r'\sqrt n','√n').replace('^2','²').replace(r'\prod_{i=1}^n','∏ᵢ₌₁ⁿ ')
    answer = section('Answer') if '## Answer\n' in src else ''
    assert ('## Answer\n' not in src or answer), key
    rows.append(dict(id=key,answer=answer,family=family,obj=obj,tags=tags.split(','),clauses=clauses,
        title=src.splitlines()[0].split(' · ',1)[1],
        kind=re.search(r'\*\*Kind\*\* (\w+)',src)[1],topics=re.search(r'\*\*Topics\*\* (.+)',src)[1].strip(),
        rules=section('Rules'),example=section('Example'),question=section('Seed'),step=section('First step')))
assert not meta,meta
data=json.dumps(rows,ensure_ascii=False).replace('<',r'\u003c')
(base.parent/'index.html').write_text((base/'template.html').read_text(encoding='utf-8').replace('/*DATA*/',data),encoding='utf-8')
