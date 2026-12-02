"""Index W5 Gift descriptions and systems from the supplied core book."""
import json
import re
import unicodedata
from pathlib import Path
from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / 'docs/Werewolf5ed').read_text().splitlines()
catalog = json.JSONDecoder().raw_decode((ROOT / 'data/w5.ts').read_text().split('export const W5_GIFTS: W5Gift[] = ', 1)[1])[0]
starts = sorted((int(gift['reference'].rsplit(':L', 1)[1]), gift['id']) for gift in catalog)
field = re.compile(r'^(Renown|Cost|Action|Pool|Duration):\s*(.*)$')

layout = BookLayout(source, 'w5')
footer = re.compile(r'CHAPTER SIX: GIFTS\s*,\s*R\s*ITES, AND GEAR|WEREWOLF: THE APOCALYPSE \d+|1[4-8]\d')
layout.removed.update(i for i, line in enumerate(layout.lines) if footer.fullmatch(line))

def key(name):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD', name).lower())

entries = {}
canonical = {}
aliases = []
names = {gift['id']: gift['english'] for gift in catalog}
for (start, id), (stop, _) in zip(starts, starts[1:] + [(12252, '')]):
    heading = source[start - 1]
    if re.search(r'\(as ', ' '.join(source[start - 1:start + 1]), re.I):
        aliases.append(id)
        continue
    assert key(heading) == key(names[id]), (id, start, heading)
    rules = {}
    positions = {}
    system_start, = (i + 1 for i in range(start, stop - 1) if source[i].startswith("System:"))
    for index in range(start, stop - 1):
        match = field.match(source[index])
        if not match:
            continue
        label, value = match.groups()
        # A stray continuation of Song of Serenity appears under Animal Magnetism.
        if label in rules:
            assert id.endswith('animal-magnetism') and label == 'Duration', (id, label)
            continue
        positions[label] = index + 1
        following = source[index + 1]
        if label in ('Duration', 'Pool') and (following[:1].islower() or value.endswith(' +')):
            value += ' ' + following
        rules[label] = value
    if key(heading) == 'eyesofthecobra':
        # The continuation was inserted after a column of Howl of Assembly.
        assert source[10700].startswith('Duration: One scene or until effect is broken'), source[10700]
        rules['Duration'] = 'One scene or until effect is broken, such as by the victim reaching the user'
    assert all(label in rules for label in ['Cost', 'Action', 'Pool', 'Duration']), (id, rules)
    system_ranges = [(system_start, positions.get('Duration', stop))]
    if id == 'galliard-eyes-of-the-cobra':
        system_ranges.append((10699, 10701))
    elif id == 'galliard-song-of-serenity':
        system_ranges = [(system_start, 10698), (10614, 10619)]
    description = layout.format(start + 1, min(positions.values()))
    if id == 'ragabash-gremlins':
        system = layout.format(system_start, 9888)
        system += '\n\n' + '\n'.join(
            ('Device complexity | Difficulty', 'Computers (including mobile phones) | 2',
             'Electronics (including cameras) | 3', 'Electrical or combustion engines (cars, trains, etc.) | 4',
             'Firearms and other chemical reactions (explosives, fire, etc.) | 5',
             'Strictly mechanical devices (winch, bicycle, mechanical lock) | 6+')
        )
    else:
        system = layout.format_ranges(system_ranges)
    assert description and system.startswith('System:'), id
    entries[id] = {'line': start, 'fields': rules, 'description': description, 'system': system.removeprefix('System:').strip()}

    canonical[key(heading)] = id
for id in aliases:
    entries[id] = canonical[key(names[id])]

(ROOT / 'data/w5GiftReferences.json').write_text(json.dumps(entries, ensure_ascii=False, indent=2) + '\n')
