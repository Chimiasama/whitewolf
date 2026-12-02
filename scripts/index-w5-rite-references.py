"""Extract the W5 rite passages indexed by the character creator."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / 'docs/Werewolf5ed').read_text().splitlines()
catalog = json.JSONDecoder().raw_decode((ROOT / 'data/w5.ts').read_text().split('export const W5_RITES = ', 1)[1])[0]
starts = {int(re.search(r':L(\d+)', rite['description'])[1]): rite['id'] for rite in catalog}
social_only = {'Satire Rite': 'w5-rite-satire', 'Gathering for the Departed': 'w5-rite-gathering-for-the-departed'}
for heading, id in social_only.items():
    starts[source.index(heading) + 1] = id
headings = {rite['id']: rite['description'].split(' — W5')[0] for rite in catalog}
headings.update({id: heading for heading, id in social_only.items()})
boundaries = {'Social Rites', 'Talismans'}
footer = re.compile(r'CHAPTER SIX: GIFTS\s*,\s*R\s*ITES, AND GEAR|WEREWOLF: THE APOCALYPSE \d+|18[1-8]')
entries = {}
for start, id in sorted(starts.items()):
    assert source[start - 1] == headings[id]
    lines = []
    for index in range(start, len(source)):
        line = source[index].strip()
        if index + 1 in starts or line in boundaries:
            break
        if footer.fullmatch(line):
            continue
        if line.startswith(('Pool:', 'System:')):
            lines.append('\n\n' + line)
        else:
            lines.append((' ' if lines else '') + line)
    entries[id] = {'line': start, 'text': ''.join(lines)}

(ROOT / 'data/w5RiteExcerpts.json').write_text(json.dumps(entries, ensure_ascii=False, indent=2) + '\n')
