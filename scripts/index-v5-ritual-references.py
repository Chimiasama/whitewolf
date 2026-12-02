"""Extract the V5 Ritual and Ceremony passages, including reordered PDF columns."""
import json
import re
from pathlib import Path
from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
entries = {}
fields = re.compile(r'^(?:(?:[■•\x83]+)\s*)?(?:Ingredients|Process|System|Pre-required Power|Prerequisite Power|General Difficulties):')
footer = re.compile(r'(?:COREBOOK(?:\s+(?:\d\s*){1,3})?|CHAPTER [A-Z]+:.*|D I S C I P L I N E S|CULTS OF THE BLOOD GODS|(?:\d\s*){1,3}|[■•\x83]+|(?:V\s+A\s+M\s+P\s+I\s+R\s+E.*)|Level \d(?: Rituals)?)')

def extract(file, ranges):
    layout = BookLayout((ROOT / 'docs' / file).read_text().split('\n'), file)
    for i, line in enumerate(layout.lines):
        if footer.fullmatch(line):
            layout.removed.add(i)
        elif fields.match(line):
            layout.lines[i] = re.sub(r'^[■•\x83]+\s*', '', line)
        elif line.startswith('\x83 '):
            layout.lines[i] = '• ' + line[2:]
        elif line.startswith('warding circles A Warding'):
            layout.lines[i] = line.removeprefix('warding circles ')
    for id, *spans in ranges:
        entries[id] = {
            'file': file, 'line': spans[0][0],
            'text': layout.format_ranges(spans),
        }

extract('Vapire5edenglish', [
    ('blood-ritual-rules', (18345, 18362)), ('ward-rules', (18363, 18419)),
    ('warding-circle-rules', (18419, 18467)),
    ('v5-blood-walk', (18469, 18489)), ('v5-clinging-insect', (18490, 18513)),
    ('v5-bloodstone', (18514, 18547)), ('v5-evening-freshness', (18548, 18571)),
    ('v5-ward-ghouls', (18572, 18580)),
    ('v5-communicate-with-kindred-sire', (18583, 18611)), ('v5-eyes-of-babel', (18612, 18635)),
    ('v5-illuminate-the-trail-of-prey', (18636, 18666)), ('v5-truth-of-blood', (18667, 18714)),
    ('v5-ward-against-spirits', (18715, 18727)), ('v5-warding-circle-against-ghouls', (18729, 18737)),
    ('v5-dagons-call', (18739, 18741), (18785, 18823)),
    ('v5-deflection-of-wooden-doom', (18824, 18829), (18741, 18767)),
    ('v5-essence-of-air', (18768, 18785), (18831, 18851)),
    ('v5-firewalker', (18852, 18877)), ('v5-ward-against-lupines', (18878, 18886)),
    ('v5-warding-circle-against-spirits', (18888, 18908)),
    ('v5-defense-of-the-sacred-haven', (18909, 18948)), ('v5-eyes-of-the-nighthawk', (18949, 18988)),
    ('v5-incorporeal-passage', (18989, 19033)), ('v5-ward-against-cainites', (19034, 19051)),
    ('v5-warding-circle-against-lupines', (19053, 19059)), ('v5-escape-to-true-sanctuary', (19061, 19110)),
    ('v5-heart-of-stone', (19111, 19159)), ('v5-shaft-of-belated-dissolution', (19160, 19180), (19267, 19306)),
    ('v5-warding-circle-against-cainites', (19308, 19311), (19181, 19185)),
])
extract('Vampire5edForbiddenReligions', [
    ('v5-fr-shroud-of-silence', (1840, 1855)), ('v5-fr-bloodless-feast', (5104, 5107), (5137, 5163)),
    ('v5-fr-enrich-the-blood', (6021, 6042), (6045, 6046)), ('v5-fr-enhance-dyscrasia', (6048, 6052)),
])
extract('Vampire5edPlayersGuide01', [
    ('v5-pg-douse-the-fear', (5311, 5324)), ('v5-pg-seal-the-brand', (5325, 5345)),
    ('v5-pg-as-fog-on-water', (5347, 5360)), ('v5-pg-calix-secretus', (5361, 5380)),
    ('v5-pg-soporific-touch', (5381, 5401)), ('v5-pg-fire-in-the-blood', (5403, 5435)),
    ('v5-pg-one-with-the-blade', (5436, 5468)), ('v5-pg-feast-of-ashes', (5470, 5488)),
    ('v5-pg-guided-memory', (5489, 5561)), ('v5-pg-invisible-chains-of-binding', (5562, 5581)),
    ('v5-pg-antebrachia-ignium', (5583, 5615)), ('v5-pg-dominion', (5616, 5635)),
])
extract('Vampire5edCultsoftheBloddGods', [
    ('oblivion-ceremony-rules', (17567, 17592)),
    ('v5-cults-coax-the-garden', (3950, 3977)), ('v5-cults-edens-bounty', (3979, 3984)),
    ('v5-cults-dampen-the-fear', (5003, 5018)), ('v5-cults-fire-in-the-blood', (5019, 5046)),
    ('v5-cults-creatio-ignis', (5048, 5090)),
    ('v5-ceremony-gift-of-false-life', (17594, 17653)), ('v5-ceremony-summon-spirit', (17654, 17690)),
    ('v5-ceremony-homuncular-servant', (17692, 17739)), ('v5-ceremony-compel-spirit', (17740, 17788)),
    ('v5-ceremony-host-spirit', (17790, 17860)), ('v5-ceremony-shambling-hordes', (17861, 17940)),
    ('v5-ceremony-bind-the-spirit', (17942, 18012)), ('v5-ceremony-split-the-shroud', (18013, 18067)),
    ('v5-ceremony-ex-nihilo', (18069, 18171)), ('v5-ceremony-lazarene-blessing', (18172, 18208)),
])
extract('Vampire5edPlayersGuide02', [
    ('bully-warning-against-trespassers', (3593, 3618)),
    ('bully-addictive-vitae', (3631, 3646), (3578, 3590)),
    ('bully-blood-homunculus', (3622, 3624), (3649, 3670)),
    ('bully-alchemy', (3679, 3681), (3697, 3716)),
    ('bully-poison-the-well', (3718, 3749)),
    ('bully-control-weather', (3682, 3690), (3758, 3787), (3789, 3804)),
    ('bully-witness-the-end', (3870, 3898)),
])
(ROOT / 'data/v5RitualExcerpts.json').write_text(json.dumps(entries, ensure_ascii=False, indent=2) + '\n')
