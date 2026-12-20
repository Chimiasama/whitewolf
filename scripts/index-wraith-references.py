"""Index the Portuguese core books for the Apparition character creator."""
import json
import re
from pathlib import Path
from book_reference_layout import PRONOUNS

root = Path(__file__).resolve().parents[1]
books = ['Aparição O Limbo 1ed ptbr', 'Aparição o limbo 2ed ptbr', 'Aparição o Limbo 20 anos ptbr']
attributes = ['Força', 'Destreza', 'Vigor', 'Carisma', 'Manipulação', 'Aparência', 'Percepção', 'Inteligência', 'Raciocínio']
skills = [
    ['Prontidão|Atletismo|Sensitividade|Briga|Esquiva|Empatia|Expressão|Intimidação|Manha|Lábia',
     'Manufatura|Condução|Etiqueta|Armas de Fogo|Liderança|Armas Brancas|Meditação|Atuação|Reparos|Furtividade',
     'Burocracia|Computador|Enigmas|Investigação|Direito|Linguística|Medicina|Ocultismo|Política|Ciência'],
    ['Prontidão|Esportes|Consciência|Briga|Esquiva|Empatia|Expressão|Intimidação|Manha|Lábia',
     'Ofícios|Condução|Etiqueta|Armas de Fogo|Liderança|Meditação|Armas Brancas|Performance|Reparos|Furtividade',
     'Burocracia|Computação|Enigmas|Investigação|Direito|Linguística|Medicina|Ocultismo|Política|Ciência'],
    ['Briga|Consciência|Empatia|Esportes|Expressão|Intimidação|Lábia|Manha|Persuasão|Prontidão',
     'Armas Brancas|Armas de Fogo|Condução|Etiqueta|Furtividade|Furto|Liderança|Meditação|Ofícios|Performance',
     'Acadêmicos|Burocracia|Ciência|Computação|Enigmas|Investigação|Medicina|Ocultismo|Política|Tecnologia'],
]
backgrounds = [
    'Aliados|Artefato|Contatos|Eidolon|Lugares Assombrados|Mentor|Memoriam|Notoriedade|Status|Riqueza',
    'Aliados|Artefato|Contatos|Eidolon|Local Assombrado|Legado|Mentor|Memoriam|Notoriedade|Relíquia|Status',
    'Aliados|Artefato|Contatos|Eidolon|Legado|Local Assombrado|Memoriam|Mentor|Notoriedade|Relíquia|Status',
]
arcanoi = [
    'Argos|Castigo|Encarnar|Fatalismo|Habitar|Lamúria|Teia da Vida|Modelar|Insulto|Pandemônio|Fantasma|Titerismo|Usura',
    'Argos|Castigar|Encarnar|Fatalismo|Habitar|Lamúria|Teia Vital|Modelar|Insulto|Pandemonium|Phantasma|Titerismo|Usura',
    'Argos|Castigar|Encarnar|Fatalismo|Fluxo|Habitar|Intimação|Lamúria|Mnemosine|Modelar|Pandemonium|Phantasma|Teia Vital|Titerismo|Ultraje|Usura',
]
guilds20 = 'Arautos|Perdoadores|Procuradores|Oráculos|Alquimistas|Artífices|Solicitadores|Bardos|Mnemoi|Mascarados|Assombradores|Oneiros|Monitores|Titereiros|Assustadores|Usurários'.split('|')
attribute_starts = [
    [7978, 7995, 8040, 8021, 8063, 8090, 8132, 8169, 8190],
    [8808, 8827, 8845, 8874, 8892, 8911, 8938, 8954, 8973],
    [11704, 11721, 11739, 11771, 11789, 11808, 11834, 11850, 11867],
]
skill_starts = [
    [8231,8261,8281,8301,8320,8341,8363,8383,8402,8421,8452,8467,8485,8503,8523,8547,8567,8592,8613,8635,8666,8687,8705,8731,8747,8763,8780,8800,8817,8837],
    [9007,9030,9051,9072,9095,9115,9135,9153,9175,9198,9229,9248,9277,9294,9313,9333,9357,9379,9400,9422,9455,9479,9511,9530,9553,9570,9586,9612,9630,9648],
    [11899,11922,11943,11962,11985,12004,12024,12046,12074,12097,12130,12152,12171,12201,12224,12240,12267,12288,12310,12330,12370,12398,12426,12450,12478,12498,12544,12567,12586,12605],
]
background_starts = [
    [8882,8902,8923,8953,8979,9015,9041,9076,9106,9143,9194],
    [9720,9754,9780,9817,9850,9901,9938,9969,10006,10035,10064,10097],
    [12691,12731,12764,12801,12837,12877,12933,12973,13006,13040,13073,13109],
]
archetype_starts = [
    [7659,7669,7681,7697,7714,7726,7740,7752,7769,7797,7810,7822,7835,7851,7868,7883,7900,7914,7925,7935,7951],
    [8496,8509,8521,8535,8547,8561,8573,8587,8605,8621,8635,8652,8666,8677,8687,8700,8715,8729,8745,8759,8772,8785],
    [11351,11361,11372,11381,11391,11403,11414,11423,11433,11445,11456,11466,11477,11491,11503,11516,11525,11538,11549,11561,11572,11583,11593,11602,11613,11626,11637,11649,11660,11671,11683],
]
power_ranges = [
    [9557,9783,9947,10170,10301,10503,10654,10789,10967,11080,11232,11389,11562],
    [10387,10601,10805,10996,11164,11375,11535,11703,11915,12039,12181,12355,12502],
    [13517,13872,14249,14616,15060,15497,15940,16340,16745,17193,17592,18009,18391,18778,19161,19510],
]
# Several PDF columns put the next Guild's introduction before its heading.
# Stop the final power before that material, keeping the full rules and cost.
power_ends = [
    [9777,9942,10168,10299,10496,10647,10779,10963,11078,11224,11376,11556,11691],
    [10595,10797,10986,11155,11371,11527,11694,11912,12035,12174,12345,12496,12635],
    [13730,14091,14474,14944,15372,15744,16199,16577,17089,17468,17886,18281,18654,19029,19416,19756],
]
guild_ranges = [
    (13731,13872,'Todas'), (14092,14249,'Encarnar'), (14475,14616,'Nada'),
    (14945,15060,'O Mundo'), (15373,15497,'A frase'), (15745,15940,'Intimação'),
    (16200,16340,'A música'), (16578,16745,'A Paixão'), (17090,17193,'O plasma'),
    (17469,17592,'Pandemonium'), (17887,18009,'O mais'), (18282,18391,'A existência'),
    (18655,18778,'Culturas'), (19030,19161,'Aparições'), (19417,19510,'Tanto'),
]

def read_book(path):
    repairs = {0x91: '‘', 0x92: '’', 0x93: '“', 0x94: '”', 0x95: '•', 0x96: '–', 0x97: '—', 0xad: None}
    repairs.update({code: repairs.get(code - 0xf000, code - 0xf000) for code in range(0xf020, 0xf100)})
    return [row.strip().translate(repairs).strip() for row in path.read_text().split('\n')]


def excerpt(rows, start, end, first=''):
    paragraphs = []
    paragraph = []
    for row in [first, *rows[start - 1:end - 1]]:
        if re.fullmatch(r'\d+|[\s_○□]+|.*(?:APARIÇÃO:?\s*\d+\s*:?.+|Capítulo [^\n]{0,40}\s\d+$|\d+ Aparição:.*|Aparição:.*(?:ANIVERSÁRIO|\d+).*)|(?:PERSONAGEM|CARACTERÍSTICAS|A SOMBRA|SISTEMAS)\s+\d+', row, re.I):
            continue
        if not row or re.match(r'^(?:Passo |Roteiro de |[•·]+\s*|Sistema:|Especiali[dz]aç[õo]es:|Especialidades:|Possu[ií]do por:)', row):
            if paragraph:
                paragraphs.append(' '.join(paragraph))
                paragraph = []
        if not row:
            continue
        if paragraph and paragraph[-1].endswith('-') and row[0].islower():
            clitic = re.match(r'[^\W\d_]+', row)
            base = paragraph[-1] if clitic and clitic[0] in PRONOUNS else paragraph[-1][:-1]
            paragraph[-1] = base + row
        else:
            paragraph.append(row)
    if paragraph:
        paragraphs.append(' '.join(paragraph))
    return '\n\n'.join(paragraphs).replace('torna- se', 'torna-se').replace('di- retamente', 'diretamente').replace('ador- mecido', 'adormecido')


for edition, book in enumerate(books):
    rows = read_book(root / 'docs' / book)
    refs = {}

    def add(name, start, end, first=''):
        refs[name] = {'text': excerpt(rows, start, end, first), 'lines': f'{start}–{end - 1}'}

    for starts, names in [
        (attribute_starts[edition], attributes),
        (skill_starts[edition], '|'.join(skills[edition]).split('|')),
        (background_starts[edition][:-1], backgrounds[edition].split('|')),
    ]:
        end = {9: [8218,8991,11887], 30: [8855,9670,12632]}.get(len(names))
        bounds = sorted(starts) + [end[edition] if end else background_starts[edition][-1]]
        for name, start in zip(names, starts):
            add(name, start + 1, bounds[bounds.index(start) + 1])

    if edition == 0:
        add('Destreza', 7996, 8012)
        refs['Destreza']['text'] += '\n\n····· Extraordinário: Você pode fazer malabarismos com cinco facas e com os olhos vendados!'
        refs['Destreza']['lines'] += ', 8038–8039'
        add('Carisma', 8022, 8038)
        refs['Carisma']['text'] += '\n\n' + excerpt(rows, 8061, 8063)
        refs['Carisma']['lines'] += ', 8061–8062'
        add('Vigor', 8041, 8058)
        add('Aparência', 8091, 8126)

    archetypes = []
    for start, end in zip(archetype_starts[edition], archetype_starts[edition][1:]):
        name = re.sub(r'^(?:O|A) ', '', rows[start - 1]).replace('Avant-Garde', 'Vanguardista')
        archetypes.append(name)
        add(name, start + 1, end)

    topics = {
        'Arquétipos': [(7598,7659),(8451,8496),(11309,11351)],
        'Artes iniciadas': [(9474,9483),(10189,10222),(13219,13290)],
        'Criação de personagem': [(7036,7057),(7394,7418),(10238,10261)],
        'Paixões': [(7069,7084),(7374,7394),(10373,10409)],
        'Grilhões': [(7084,7103),(7419,7435),(10409,10432)],
        'Pathos': [(7112,7119),(7447,7456),(10445,10483)],
        'Corpus': [(9207,9254),(10128,10179),(10443,10445)],
        'Força de Vontade': [(7119,7127),(7456,7470),(10483,10524)],
        'Pontos de Bônus': [(7127,7157),(7470,7502),(10521,10564)],
        'Experiência': [(12918,13035),(17875,17996),(26634,26782)],
        'Visão da Morte': [(1593,1603),(1456,1464),(11272,11289)],
        'Visão da Vida': [(1603,1615),(1464,1472),(11258,11272)],
        'Sentidos Aguçados': [(1615,1621),(1472,1481),(11289,11302)],
        'Insubstancialidade': [(1621,1628),(1481,1491),(11302,11309)],
        'Sombra': [(11969,12040),(13185,13265),(20629,20719)],
        'Habilidades básicas de Arcanos': [(9474,9483),(7478,7484),(13109,13163)],
    }
    for name, bounds in topics.items():
        add(name, *bounds[edition])
    if edition == 2:
        refs['Corpus']['text'] += '\n\n' + excerpt(rows, 25733, 25756).replace('Pesadelo Detrutivo', 'Pesadelo Destrutivo')
        refs['Corpus']['lines'] += ', 25733–25755'
        refs['Experiência']['text'] = refs['Experiência']['text'].replace('Experiência ontos', 'Experiência\n\nPontos', 1)
    refs['Criação de personagem']['text'] = refs['Criação de personagem']['text'].replace('Passo Três: Selecionar Atributos', 'Passo Três: Selecionar Habilidades')

    arcs = []
    for index, (name, start, end) in enumerate(zip(arcanoi[edition].split('|'), power_ranges[edition], power_ends[edition])):
        headings = []
        for i in range(start, end):
            m = re.match(r'^([•](?: *[•]){0,4})\s*(.+)$', rows[i - 1])
            if m and (edition < 2 or re.search(r'\((?:Comum|Iniciad[ao])\)', m[2], re.I)):
                headings.append((i, m[2].rstrip(':'), m[1].count('•')))
        # On both early-edition transcriptions the Arcanoi have a single art at each level.
        if edition < 2:
            selected = []
            for level in range(1, 6):
                candidate = next((item for item in headings if item[2] == level and (not selected or item[0] > selected[-1][0])), None)
                if candidate:
                    selected.append(candidate)
            headings = selected
        add(name, start, headings[0][0] if headings else end)
        if edition == 0 and name == 'Fatalismo':
            refs[name]['text'] = '\n\n'.join([excerpt(rows, 10227, 10264), refs[name]['text']])
            refs[name]['lines'] += ', 10227–10263'
        if edition == 2 and index < len(guild_ranges):
            guild_start, guild_end, restored = guild_ranges[index]
            first = re.sub(r'^\S+', restored, rows[guild_start - 1], count=1)
            add(guilds20[index + 1], guild_start + 1, guild_end, first)
        if edition == 2 and index == 0:
            add('Arautos', 13419, 13517, 'Os espaços instáveis do Mundo Inferior são')
        arts = []
        for (line, label, level), stop in zip(headings, [*[item[0] for item in headings[1:]], end]):
            title = re.sub(r'\s*\((?:Comum|Iniciad[ao])\).*$', '', label, flags=re.I)
            title = title.replace('Cavalvar', 'Cavalgar').replace('Investmento', 'Investimento')
            initiated = bool(re.search(r'\(Iniciad[ao]\)', label, re.I))
            ref = f'{name} · {title}'
            add(ref, line + 1, stop)
            if edition == 0 and name == 'Fatalismo' and level == 3:
                refs[ref]['text'] = '\n\n'.join([excerpt(rows, 10210, 10217), excerpt(rows, 10265, 10273)])
                refs[ref]['lines'] = '10210–10216, 10265–10272'
            arts.append({'name': title, 'ref': ref, 'level': level, 'initiated': initiated})
        arcs.append({'name': name, 'guild': guilds20[index] if edition == 2 else '', 'arts': arts})

    shadow_starts = []
    for i in range(*[(11827,11968),(12995,13184),(20419,20629)][edition]):
        line = rows[i - 1]
        if edition == 0 and re.fullmatch(r'(?:O|A) [A-Z][^.!?,:]{1,24}', line):
            shadow_starts.append((i, line, ''))
        if edition > 0 and (m := re.match(r'^(?:• )?((?:O|A) [^–-]{1,30}) [–-] (.*)', line)):
            shadow_starts.append((i, m[1], m[2]))
    shadows = []
    for (start, title, first), stop in zip(shadow_starts, [*[i for i, _, _ in shadow_starts[1:]], [11969,13185,20629][edition]]):
        title = title.replace('Perfecionista', 'Perfeccionista')
        shadows.append(title)
        add(f'Sombra · {title}', start + 1, stop, first)

    thorn_start, thorn_end = [(12047,12204),(13272,13501),(20726,21008)][edition]
    thorn_headings = []
    for i in range(thorn_start, thorn_end):
        m = re.match(r'^([^:]{3,50}):\s*([1-9])(?:\s*(?:a|-)\s*([1-9]))?\s+ponto(?:s)?([^–—:]*?)(?:\s+[–—-]\s+|\.\s+)(.*)', rows[i - 1], re.I)
        if edition == 1 and rows[i - 1].startswith(('Relíquia Corrompida –', 'Vestígios da Morte: De ')):
            title, _, first = rows[i - 1].partition(' – ')
            title = title.split(':')[0]
            thorn_headings.append((i, title, 1, 3 if title.startswith('Vestígios') else 1, title.startswith('Relíquia'), first))
        elif m:
            thorn_headings.append((i, m[1], int(m[2]), int(m[3] or m[2]), bool(re.search(r'nível|despojo|relíquia', m[4], re.I)), m[5]))
    thorns = []
    for (line, name, cost, maximum, variable, first), stop in zip(thorn_headings, [*[heading[0] for heading in thorn_headings[1:]], thorn_end]):
        add(name, line + 1, stop, first)
        thorns.append({'name': name, 'cost': cost, 'max': 5 if variable else maximum, 'variable': variable or maximum > cost})

    if edition == 0:
        called = refs['Chamado da Sombra']
        called['text'] = excerpt(rows, 12099, 12104, next(first for _, name, _, _, _, first in thorn_headings if name == 'Chamado da Sombra')).removesuffix('preci-') + 'precisa estar na Tempestade para usar este Espinho.'
        called['lines'] = '12098–12103, 12125'

    if edition == 1:
        conj = refs['Fatalismo · Conjectura']
        conj['text'] = conj['text'].replace(
            'p e r m i t i n d o ao personagem agir ap ro priadamente',
            'permitindo ao personagem agir apropriadamente',
        )

    data = {
        'book': book, 'skills': dict(zip(['Talentos', 'Perícias', 'Conhecimentos'], (group.split('|') for group in skills[edition]))),
        'backgrounds': backgrounds[edition].split('|'), 'archetypes': archetypes, 'shadows': shadows, 'arcanoi': arcs, 'thorns': thorns, 'refs': refs,
    }
    (root / 'data' / f'wraith{[1, 2, 20][edition]}Book.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
