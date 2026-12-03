"""Index the creation sources for Requiem and Changeling."""
import json
import re
from pathlib import Path
from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
sources = {
    'requiem1': 'Vampire the Requem 1ed',
    'requiem2': 'Vampire the Requiem 2ed',
    'changeling2': 'Changeling2edPTBR',
}
layouts = {edition: BookLayout((ROOT / 'docs' / file).read_text().split('\n'), edition) for edition, file in sources.items()}
entries = {edition: {} for edition in sources}

# These folios are isolated decimal lines in the sequential page run of the PT-BR source.
changeling = layouts['changeling2']
next_page = 77
for index in range(7430, 16973):
    if changeling.lines[index] == str(next_page):
        changeling.removed.add(index)
        next_page += 1
assert next_page == 178
for index, line in enumerate(changeling.lines):
    if line.startswith(''):
        level = len(line) - len(line.lstrip(''))
        changeling.lines[index] = '•' * level + ' ' + line[level:].lstrip()

requiem = layouts['requiem1']
for index in range(len(requiem.lines) - 2):
    first, middle, last = requiem.lines[index:index + 3]
    if re.fullmatch(r'character \d{2,3}', first, re.I) and middle.casefold() == 'chapter two':
        requiem.removed.update((index, index + 1))
    if (first.casefold() == 'character' and (
        middle.casefold() == 'chapter two' and re.fullmatch(r'\d{2,3}', last)
        or re.fullmatch(r'\d{2,3}', middle) and last.casefold() == 'chapter two'
    )):
        requiem.removed.update(range(index, index + 3))

def add(edition, key, first, stop):
    entries[edition][key] = {
        'text': layouts[edition].format(first, stop, key),
        'lines': f'{first}–{stop - 1}',
    }

for edition, starts, stop in [
    ('requiem1', [
        ('Disciplinas', 7448), ('Potência do Sangue', 7468), ('Méritos', 7491),
    ], 7511),
    ('requiem2', [
        ('Disciplinas', 5569), ('Potência do Sangue', 5640), ('Méritos', 5645),
    ], 5663),
    ('changeling2', [
        ('Ardil', 15240), ('Prestidigitação', 15515), ('Primal', 15811),
        ('Adivinhação', 16024), ('Soberania', 16365), ('Viagem', 16697),
    ], 16887),
    ('changeling2', [
        ('Ator', 16907), ('Natureza', 16919), ('Fada', 16930), ('Objetos', 16942),
        ('Cena', 16952), ('Tempo', 16962),
    ], 16974),
    ('changeling2', [
        ('Boggan', 7227), ('Eshu', 7435), ('Nocker', 7611), ('Pooka', 7824), ('Redcap', 8036),
        ('Satyr', 8251), ('Sidhe', 8436), ('Sluagh', 8612), ('Troll', 8797),
    ], 8972),
    ('changeling2', [
        ('Dougal', 9044), ('Eiluned', 9143), ('Fiona', 9211), ('Gwydion', 9307), ('Liam', 9385),
    ], 9457),
]:
    for (name, first), (_, end) in zip(starts, starts[1:] + [(None, stop)]):
        add(edition, name, first, end)

for edition, base in [('requiem1', [9676, 10049, 10503, 10579, 11034, 11434, 11681, 11997, 12232, 12303, 12370]),
                      ('requiem2', [9519, 9765, 9974, 10029, 10241, 10397, 10576, 10781, 10984, 11032, 11068])]:
    names = ['Animalismo', 'Auspícios', 'Celeridade', 'Dominação', 'Majestade', 'Pesadelo', 'Ofuscação', 'Metamorfose', 'Resiliência', 'Ímpeto']
    for name, first, stop in zip(names, base, base[1:]):
        add(edition, name, first, stop)

for name, first, stop in [
    ('Daeva', 975, 997), ('Gangrel', 997, 1018), ('Mekhet', 1018, 1045),
    ('Nosferatu', 1045, 1072), ('Ventrue', 1072, 1094),
    ('Atributo favorecido', 7428, 7448),
]:
    add('requiem1', name, first, stop)

for name in ['Virtude', 'Vício']:
    entries['requiem1'][name] = {
        'text': layouts['requiem1'].format(7540, 7545, name) + ' ' + layouts['requiem1'].format(7626, 7633, name),
        'lines': '7540–7544, 7626–7632',
    }

for name, first, stop in [
    ('Máscara', 5762, 5777), ('Réquiem', 5777, 5791), ('Pedra de Toque', 5565, 5572),
    ('Atributo favorecido', 5452, 5462), ('Potência do Sangue', 5500, 5509),
    ('Méritos', 5508, 5517), ('Disciplinas', 5569, 5581),
]:
    add('requiem2', name, first, stop)
for name, first, stop in [
    ('Daeva', 7432, 7441), ('Gangrel', 7441, 7446), ('Mekhet', 7446, 7455),
    ('Nosferatu', 7455, 7464), ('Ventrue', 7464, 7471),
    ('Pedras de Toque adicionais', 8543, 8551), ('Crúac', 11742, 11789), ('Feitiçaria Tebana', 11789, 11823),
]:
    add('requiem2', name, first, stop)
covenants = ['Movimento Cartiano', 'Círculo da Anciã', 'Invictus', 'Lancea et Sanctum', 'Ordo Dracul']
for edition, start, boundaries in [
    ('requiem1', 7386, [7411, 7415, 7420, 7424, 7426, 7428]),
    ('requiem2', 5462, [5472, 5474, 5476, 5478, 5480, 5482]),
]:
    add(edition, 'Facção', start, boundaries[-1])
    for name, first, stop in zip(covenants, boundaries, boundaries[1:]):
        add(edition, name, first, stop)
for name, first, stop in [
    ('Aparência', 7135, 7149), ('Childling', 7137, 7141), ('Wilder', 7141, 7145), ('Grump', 7145, 7149),
    ('Legado Seelie', 10229, 10256), ('Legado Unseelie', 10256, 10282), ('Pontos de Bônus', 9931, 9957),
    ('Artes', 15163, 15240), ('Reinos', 16887, 16907), ('Qualidades e Defeitos', 9957, 9976),
    ('Quimera', 12739, 12820), ('Contatos', 12820, 12849), ('Sonhadores', 12849, 12869),
    ('Propriedades', 12869, 12899), ('Mentor', 12899, 12924), ('Recordação', 12924, 12960),
    ('Recursos', 12960, 12990), ('Acompanhantes', 12990, 13014), ('Título', 13014, 13039), ('Tesouros', 13039, 13118),
]:
    add('changeling2', name, first, stop)
# Réquiem 2 includes its own descriptions of the common mortal Traits.
def index_headings(edition, first, stop, labels):
    lines = (ROOT / 'docs' / sources[edition]).read_text().split('\n')
    positions = []
    for name, heading in labels.items():
        matches = [index for index in range(first, stop) if lines[index - 1].strip() == heading]
        if matches:
            positions.append((matches[0], name))
    positions.sort()
    for (begin, name), (end, _) in zip(positions, positions[1:] + [(stop, '')]):
        if not name.startswith('_'):
            add(edition, name, begin, end)

index_headings('requiem2', 12675, 13136, dict(zip(
    'Inteligência|Raciocínio|Determinação|_Físicos|Força|Destreza|Vigor|_Sociais|Presença|Manipulação|Autocontrole|_Habilidades|_Mentais|Acadêmicos|Computador|Ofícios|Investigação|Medicina|Ocultismo|Política|Ciência|_Perícias|Esportes|Briga|Condução|Armas de Fogo|Furto|Furtividade|Sobrevivência|Armamento|_Talentos|Empatia com Animais|Empatia|Expressão|Intimidação|Persuasão|Socialização|Manha|Lábia|Especialidades'.split('|'),
    'Intelligence|Wits|Resolve|Physical Attributes|Strength|Dexterity|Stamina|Social Attributes|Presence|Manipulation|Composure|Skills|Mental Skills|Academics|Computer|Crafts|Investigation|Medicine|Occult|Politics|Science|Physical Skills|Athletics|Brawl|Drive|Firearms|Larceny|Stealth|Survival|Weaponry|Social Skills|Animal Ken|Empathy|Expression|Intimidation|Persuasion|Socialize|Streetwise|Subterfuge|Skill Specialties'.split('|'),
)))
index_headings('requiem2', 5798, 6001, dict(zip(
    'Autoritário|Criança|Competidor|Conformista|Conspirador|Cortesão|Líder de culto|Excêntrico|Seguidor|Guru|Idealista|Bufão|Viciado|Mártir|Masoquista|Monstro|Nômade|Samaritano|Perfeccionista|Penitente|Questionador|Rebelde|Estudioso|Camaleão social|Espião|Sobrevivente|Visionário'.split('|'),
    'Authoritarian|Child|Competitor|Conformist|Conspirator|Courtesan|Cult Leader|Deviant|Follower|Guru|Idealist|Jester|Junkie|Martyr|Masochist|Monster|Nomad|Nurturer|Perfectionist|Penitent|Questioner|Rebel|Scholar|Social Chameleon|Spy|Survivor|Visionary'.split('|'),
)))
for edition, ranges in {
    'requiem1': [('Experiência', 7609, 7623), ('Atributos', 7306, 7325), ('Habilidades', 7325, 7347),
        ('Crúac', 12352, 12489), ('Feitiçaria Tebana', 12663, 12713), ('Espiral do Sangue', 13049, 13069),
        ('Espiral das Maldições', 13069, 13096), ('Espiral da Besta', 13096, 13123), ('Humanidade', 7522, 7540),
        ('Rebanho', 8423, 8434), ('Status na facção', 8434, 8505)],
    'requiem2': [('Experiência', 5662, 5681), ('Batidas', 5681, 5700), ('Pedra de Toque', 6001, 6031),
        ('Humanidade', 5521, 5525), ('Vitae', 7016, 7039), ('Vitae inicial', 6717, 6729), ('Aspiração', 5360, 5394),
        ('Espiral do Ascendente', 12270, 12330), ('Espiral da Serpe', 12360, 12420), ('Espiral do Voivoda', 12482, 12543),
        ('Sentidos Aguçados', 8039, 8055), ('Altar', 8055, 8069), ('Sonhos Premonitórios', 8207, 8227),
        ('Território de caça', 8252, 8275), ('Refúgio', 8275, 8291), ('Rebanho', 8291, 8301),
        ('Aliados', 8849, 8877), ('Contatos', 8927, 8947), ('Mentor', 9106, 9134), ('Recursos', 9209, 9232),
        ('Lacaios', 9232, 9252), ('Status na facção', 9291, 9327)],
    'changeling2': [('Experiência', 24940, 24963), ('Especialidades', 11651, 11683), ('Força de Vontade', 13167, 13263), ('Glamour', 13263, 13348), ('Banalidade', 13348, 13473), ('Vitalidade', 13473, 13513)],
}.items():
    for name, begin, end in ranges:
        add(edition, name, begin, end)

for name, first, stop in [
    ('Localização do refúgio', 8287, 8297),
    ('Tamanho do refúgio', 8297, 8316),
    ('Segurança do refúgio', 8316, 8333),
]:
    add('requiem1', name, first, stop)

for name, first, stop in [
    ('Defesa', 13806, 13818),
    ('Tamanho', 5527, 5529),
    ('Vitalidade', 5528, 5529),
    ('Iniciativa', 13776, 13788),
    ('Deslocamento', 13163, 13177),
    ('Reserva de Vitae', 5500, 5508),
]:
    add('requiem2', name, first, stop)

entries['requiem2']['Defesa']['text'] = layouts['requiem2'].format(5526, 5528, 'Defense').split(' Size is 5.')[0] + '\n\n' + entries['requiem2']['Defesa']['text']
entries['requiem2']['Defesa']['lines'] = '5526–5527, 13806–13817'
entries['requiem2']['Tamanho']['text'] = 'Size is 5. ' + entries['requiem2']['Vitalidade']['text']
entries['requiem2']['Iniciativa']['text'] = layouts['requiem2'].format(5600, 5601, 'Initiative') + '\n\n' + entries['requiem2']['Iniciativa']['text']
entries['requiem2']['Iniciativa']['lines'] = '5600, 13776–13787'
entries['requiem2']['Deslocamento']['text'] = layouts['requiem2'].format(5529, 5530, 'Speed') + '\n\n' + entries['requiem2']['Deslocamento']['text']
entries['requiem2']['Deslocamento']['lines'] = '5529, 13163–13176'

entries['requiem2']['Força de Vontade'] = {
    'text': layouts['requiem2'].format(5517, 5521, 'Willpower')
        + '\n\n' + layouts['requiem2'].format(13256, 13261, 'Willpower'),
    'lines': '5517–5520, 13256–13260',
}

# Keep the printed tables legible in the reference dialog.
for edition, begin, end in [('requiem1', 7609, 7621), ('changeling2', 24940, 24951)]:
    source_lines = (ROOT / 'docs' / sources[edition]).read_text().split('\n')
    table = '\n\n'.join(line.strip() for line in source_lines[begin - 1:end - 1] if line.strip())
    entries[edition]['Experiência']['text'] = table + '\n\n' + layouts[edition].format(end, 7623 if edition == 'requiem1' else 24963, 'Experiência')

for source, aliases in [('Status na facção', ['Status no clã', 'Status na cidade'])]:
    for edition in ['requiem1', 'requiem2']:
        for alias in aliases:
            entries[edition][alias] = entries[edition][source]

changeling_attributes = 'Força|Destreza|Vigor|Carisma|Manipulação|Aparência|Percepção|Inteligência|Raciocínio'
changeling_skills = 'Prontidão|Esportes|Briga|Esquiva|Empatia|Intimidação|Kenning|Persuasão|Manha|Lábia|Artesanato|Direção|Etiqueta|Armas de Fogo|Liderança|Armas Brancas|Performance|Segurança|Furtividade|Sobrevivência|Computador|Enigmas|Grimório|Investigação|Direito|Linguística|Sabedoria|Medicina|Política|Ciência'
index_headings('changeling2', 11687, 12724, {
    name: 'Lingüística' if name == 'Linguística' else name
    for name in (changeling_attributes + '|' + changeling_skills).split('|')
})
index_headings('changeling2', 11146, 11650, {
    name: name for name in (
        'Caipira|Cortesão|Artesão|Elegante|Eremita|Órfão|Paladino|Alcoviteiro|Regente|Conselheiro|Santo|Escudeiro|Trovador|Andarilho|Besta|Fatalista|Tolo|Grotesco|Enganoso|Fora-da-Lei|Pandora|Narciso|Avarento|Enigmático|Líder|Vigarista|Selvagem|Miserável'
    ).split('|')
})

lines = (ROOT / 'docs' / sources['changeling2']).read_text().split('\n')
first, stop = 13560, 15147
trait_text = '\n'.join(lines[first - 1:stop - 1])
heading = re.compile(r'^([^\n:]{2,65}):\s*\(([1-7](?:\s*(?:ou|a|–|-)\s*[1-7])?)\s*pontos?\s*de\s*(Qualidades?|Defeitos?)\)', re.M | re.I)
matches = list(heading.finditer(trait_text))
catalog = {}
for match, next_match in zip(matches, matches[1:] + [None]):
    name, cost, kind = match.groups()
    dots = [int(value) for value in re.findall(r'[1-7]', cost)]
    if len(dots) == 2 and 'ou' not in cost.lower():
        dots = list(range(dots[0], dots[1] + 1))
    catalog[name] = {'kind': 'quality' if kind.lower().startswith('qualidade') else 'flaw', 'dots': dots}
    begin = first + trait_text.count('\n', 0, match.start())
    end = first + trait_text.count('\n', 0, next_match.start()) if next_match else stop
    add('changeling2', name, begin, end)
(ROOT / 'data/changeling2Traits.ts').write_text(
    '// Generated from Changeling: O Sonhar, 2ª edição.\n'
    'export const changeling2Traits: Record<string, { kind: "quality" | "flaw"; dots: number[] }> = '
    + json.dumps(catalog, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8',
)
(ROOT / 'data/otherClassicBookExcerpts.ts').write_text(
    '// Generated from the three supplied core books.\n'
    'const excerpts: Record<string, Record<string, { text: string; lines: string }>> = '
    + json.dumps(entries, ensure_ascii=False, indent=2) + ';\nexport default excerpts;\n',
    encoding='utf-8',
)
