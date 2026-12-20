"""Extract character options and reference text from the PT-BR supplements."""
import json
import re
from pathlib import Path

docs = Path('docs')
sources = {key: next(docs.glob(pattern)) for key, pattern in {
    'guide': '*ed guia dos jogadores*', 'ghoul': '*Carniçais*',
    'victorian': '*Era Vitoriana*', 'darkMage': '*Ascenção Idade*',
}.items()}

def clean(raw):
    raw = re.sub(r'^\s*(?:\d{1,3}|Capítulo .{1,65}\d{1,3}|\d{1,3} Vampiro: Guia dos Jogadores)\s*$', '', raw, flags=re.M | re.I)
    raw = re.sub(r'(?<=\w)-\n(?=[a-zà-ú])', '', raw)
    raw = re.sub(r'(?<!\n)\n(?=(?:Sistema:|Fraquezas?:|Disciplinas(?: do Clã)?:|Especialidades:|Nível [A-Z]|[•·] ))', '\n\n', raw)
    return re.sub(r'(?<!\n)\n(?!\n)', ' ', raw.replace('\r','')).replace('\x93', '“').replace('\x94', '”').replace('\x97', '—').strip()

def traits(rows, start, end):
    section = '\n'.join(rows[start - 1:end])
    pattern = re.compile(
        r'^([^\n()]{2,85}?)\s*:?\s*\((?:(\d+(?:\s*(?:–|-|a|ou|,|e)\s*\d+)*)\s+pontos?\s+de\s+(Qualidade|Defeito)|(Qualidade ou Defeito|Qualidade|Defeito)\s*(?:de|:)\s*(\d+(?:\s*(?:–|-|a|ou|,|e)\s*\d+)*)\s+(?:pontos?|pt\.))\s*\)',
        re.M | re.I)
    result = {}
    matches = list(pattern.finditer(section))
    for index, match in enumerate(matches):
        name = ' '.join(match[1].strip().rstrip(':').split())
        name = name.title() if name.isupper() else name
        amounts = match[2] or match[5]
        dots = [int(n) for n in re.findall(r'\d+', amounts)]
        if len(dots) == 2 and re.search(r'[-–]|\ba\b', amounts):
            dots = list(range(dots[0], dots[1] + 1))
        if any(n < 1 or n > 7 for n in dots):
            continue
        end = matches[index+1].start() if index+1 < len(matches) else len(section)
        body = clean(section[match.end():end])
        kinds = ['quality', 'flaw'] if ' ou ' in (match[3] or match[4]).lower() else ['quality' if (match[3] or match[4]).lower() == 'qualidade' else 'flaw']
        result[name] = dict(kinds=kinds, dots=dots, text=body, line=start + section[:match.start()].count('\n'))
    return result

ranges = {'guide': (151, 1375), 'ghoul': (5680, 6004), 'darkMage': (8484, 8729)}
topics = {
    'guide': {'Assamita': (9392, 9460), 'Seguidores de Set': (9690, 9762), 'Giovanni': (9980, 10043),
              'Ravnos': (10265, 10329), 'Salubri': (10655, 10724), 'Filhas da Cacofonia': (10811, 10875), 'Samedi': (11037, 11118)},
    'ghoul': {'Criação': (4773, 4814), 'Servo': (5074, 5117), 'Independente': (5190, 5224),
              'Bratovitch': (5379, 5425), 'Grimaldi': (5449, 5500), 'Obertus': (5543, 5590), 'Zantosa': (5608, 5650),
              'Dominador': (5720, 5755), 'Experiência': (6005, 6035)},
    'victorian': {'Criação': (9365, 9471), 'Cavalgar': (9855, 9903), 'Enigmas': (9990, 10028),
                  'Malkaviano': (4807, 4813), 'Geração': (9463, 9469),
                  '13ª Geração': (10468, 10483), 'Arcaico': (10484, 10497), 'Viés Perigoso': (10498, 10511),
                  'Estômago Frágil': (10512, 10525), 'Precursor da Gehenna': (10526, 10537),
                  'Paladar Hipersensível': (10538, 10547), 'Aptidão Mecânica': (10548, 10556),
                  'Médium': (10557, 10578), 'Profético': (10579, 10591)},
    'darkMage': {'Criação': (7194, 7221), 'Fundação': (7312, 7334), 'Quintessência': (7353, 7371),
                 'Consciência': (7463, 7507), 'Herbalismo': (7508, 7549),
                 'Cosmologia': (7550, 7591), 'Enigmas': (7592, 7634), 'Experiência': (8294, 8323),
                 'Ahl-i-Batin': (9744, 9759), 'Antiga Fé': (10323, 10336), 'Ordem de Hermes': (10874, 10889),
                 'Porta-vozes dos Espíritos': (11498, 11517), 'Valdaermen': (12073, 12085), 'Vozes Messiânicas': (12658, 12675)},
}
topics['guide'].update({name: (start, end) for name, start, end in [
    ('Quimerismo', 11240, 11342), ('Melpominee', 11395, 11475), ('Necromancia', 11476, 11640),
    ('Obeah', 11641, 11834), ('Quietus', 11835, 12009), ('Serpentis', 12010, 12208), ('Tanatose', 12209, 12342), ('Trilha de Typhon', 1768, 1878), ('Trilha do Paradoxo', 1879, 1975),
]})
pillar_lines = [
    ('Al-Anbiya', 9842, 9926), ('Al-Fatiha', 9927, 10015), ('Al-Hajj', 10016, 10102), ('Al-Layl', 10103, 10180),
    ('Outono', 10413, 10496), ('Primavera', 10497, 10583), ('Verão', 10584, 10676), ('Inverno', 10677, 10757),
    ('Anima', 10999, 11096), ('Corona', 11097, 11169), ('Primus', 11170, 11256), ('Vires', 11257, 11348),
    ('Chefe', 11617, 11700), ('Embusteiro', 11701, 11795), ('Guerreiro', 11796, 11891), ('Sábio', 11892, 11980),
    ('Fara', 12177, 12258), ('Forlog', 12259, 12360), ('Galdrar', 12361, 12465), ('Hjaldar', 12466, 12557),
    ('Gavri-El', 12776, 12852), ('Mikha-El', 12853, 12935), ('Repha-El', 12936, 13016), ('Uri-El', 13017, 13105),
]
topics['darkMage'].update({name: (start, end) for name, start, end in pillar_lines})
topics['darkMage'].update({name: (start, end) for name, start, end in [
    ('Chantria', 7637, 7726), ('Cray', 7727, 7810), ('Destino', 7811, 7856), ('Familiar', 7857, 7940),
    ('Fonte', 7941, 7975), ('Biblioteca', 7976, 8015), ('Santuário', 8016, 8062), ('Servos', 8063, 8141), ('Talismã', 8142, 8190),
    ('Al-Ikhlas', 9760, 9841), ('Espontaneidade', 10337, 10412), ('Modus', 10890, 10998),
    ('Sensitividade', 11518, 11616), ('Sacrifício (Blôt)', 12086, 12176), ('Divindade', 12676, 12775),
]})
guide_archetypes = ['Autocrata', 'Autista', 'Vanguarda', 'Cavaleiro', 'Competidor', 'Confidente', 'Crítico',
    'Honesto', 'Conservador', 'Manipulador', 'Masoquista', 'Mediador', 'Otimista', 'Pedagogo',
    'Penitente', 'Perfeccionista', 'Planejador', 'Poltrão', 'Carente', 'Parasita', 'Caçador de Emoções']
guide_rows = sources['guide'].read_text().split('\n')
archetype_starts = [guide_rows.index(name, 1376, 1690) + 1 for name in guide_archetypes]
topics['guide'].update({name: (start, end - 1) for name, start, end in zip(guide_archetypes, archetype_starts, archetype_starts[1:] + [1690])})

# The printed index identifies the secondary skills by page. Match each to
# its own heading in the three catalogue sections.
indexed = set()
for row in guide_rows[17000:]:
    match = re.match(r'^([^,]+),\s*(\d+)', row)
    if match and 38 <= int(match[2]) <= 67:
        indexed.add(match[1].strip().casefold())
secondary = {}
for group, start, end in [('Talentos', 2756, 3299), ('Perícias', 3300, 4294), ('Conhecimentos', 4295, 5070)]:
    entries = [(i, guide_rows[i - 1].strip()) for i in range(start, end)
               if guide_rows[i - 1].strip().casefold() in indexed]
    entries = [(i, name) for i, name in entries if any(re.match(r'^[·•] ', row.strip()) for row in guide_rows[i:i+24])]
    secondary[group] = list(dict.fromkeys(name for _, name in entries))
    for (line, name), (stop, _) in zip(entries, entries[1:] + [(end, '')]):
        topics['guide'][name] = (line, min(stop - 1, line + 55))

out = {}
for key, path in sources.items():
    rows = path.read_text().split('\n')
    out[key] = dict(book=path.name,
                    traits=traits(rows, *ranges[key]) if key in ranges else {},
                    refs={name: dict(text=clean('\n'.join(rows[start-1:end])), line=start)
                          for name, (start, end) in topics[key].items()})
out['guide']['secondary'] = secondary
out['guide']['archetypes'] = guide_archetypes
options = {key: {name: {field: item[field] for field in ('kinds', 'dots')} for name, item in book['traits'].items()} for key, book in out.items()}
for name, cost, start, end in [
    ('Presas', 1, 5940, 5945), ('Visão Circular', 1, 5946, 5952), ('Modificações Digestivas', 2, 5953, 5956),
    ('Espinhos', 2, 5957, 5961), ('Carapaça', 3, 5962, 5965), ('Patágios', 4, 5966, 5973),
]:
    rows = sources['ghoul'].read_text().split('\n')
    start = next(i for i in range(5936, 5980) if rows[i].startswith('• ' + name + ' ('))
    end = next(i for i in range(start + 1, 5986) if rows[i].startswith('• ') or rows[i].startswith('Nota:'))
    options['ghoul'][name] = {'kinds': ['quality'], 'dots': [cost]}
    out['ghoul']['refs'][name] = {'text': clean('\n'.join(rows[start:end])), 'line': start + 1}
options['victorian'] = {
    name: {'kinds': [kind], 'dots': dots} for name, kind, dots in [
        ('13ª Geração', 'flaw', [2]), ('Arcaico', 'flaw', [2]), ('Viés Perigoso', 'flaw', [3]), ('Estômago Frágil', 'flaw', [2]),
        ('Precursor da Gehenna', 'flaw', [5]), ('Paladar Hipersensível', 'quality', [2]), ('Aptidão Mecânica', 'quality', [2]),
        ('Médium', 'quality', [2, 4]), ('Profético', 'quality', [3]),
    ]
}
for version, section, name, repairs in [
    ('guide', 'traits', 'Companheiro Lobisomem', {
        'neces- Capítulo Um: Criação\n\nsidade': 'necessidade',
    }),
    ('guide', 'refs', 'Samedi', {
        't r a b a l h a d o como médicoslegistas': 'trabalhado como médicos-legistas',
        'admitir ão': 'admitirão',
    }),
    ('ghoul', 'refs', 'Dominador', {
        'l e m b r a a o s e u s e n h o r d e s e u s': 'lembra ao seu senhor de seus',
    }),
]:
    passage = out[version][section][name]
    for broken, repaired in repairs.items():
        passage['text'] = passage['text'].replace(broken, repaired)

Path('data/historicalOptions.json').write_text(json.dumps({'traits': options, 'secondary': secondary, 'archetypes': guide_archetypes}, ensure_ascii=False, indent=2) + '\n')
Path('data/historicalBooks.json').write_text(json.dumps(out, ensure_ascii=False, indent=2) + '\n')
