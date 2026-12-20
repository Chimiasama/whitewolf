"""Index verbatim mechanical references from the two Portuguese transcriptions."""
import json
import re
import unicodedata
from pathlib import Path

from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
FILES = {'v3': 'Vampiro a Mascara 3ed PTBR', 'ebony': 'Vampiros do Reino de Ébano'}
sources = {key: (ROOT / 'docs' / file).read_text().split('\n') for key, file in FILES.items()}
layouts = {key: BookLayout(lines, key) for key, lines in sources.items()}
entries = {key: {} for key in FILES}


def normalized(text):
    return ''.join(c for c in unicodedata.normalize('NFD', text.casefold()) if c.isalnum())


for edition, layout in layouts.items():
    known_footers = {'v3': {4855, 8923, 9517, 9927, 10109, 13288}, 'ebony': set()}[edition]
    layout.removed.update(number - 1 for number in known_footers)
    for index, line in enumerate(layout.lines):
        key = normalized(line)
        simple = re.sub(r'(.)\1+', r'\1', key)
        if ((len(line) <= 1 and not line.isdigit() and line not in {'•', ''}) or re.fullmatch(r'\d{1,3}', line)
                or re.fullmatch(r'(?:\d+)?vampiroamascara\d+', key)
                or re.fullmatch(r'vampirosdoreinodebano\d*', simple)
                or (len(line) < 85 and re.match(r'^(?:\d+)?cap[ilt]+', simple)
                    and re.search(r'claseseitas|personagens|caracteristicas|legados|disciplinas|criacaodepersonagem|apendice', simple))):
            layout.removed.add(index)


def add(edition, key, first, stop):
    text = layouts[edition].format(first, stop, key)
    if text:
        entries[edition][key] = {'text': text, 'lines': f'{first}–{stop - 1}'}


def sequence(edition, positions, stop):
    for (name, first), (_, end) in zip(positions, positions[1:] + [(None, stop)]):
        if name:
            add(edition, name, first, end)


sequence('v3', [
    ('Brujah', 4241), ('Gangrel', 4415), ('Malkaviano', 4557), ('Nosferatu', 4706),
    ('Toreador', 4856), ('Tremere', 5012), ('Ventrue', 5183), (None, 5348),
], 5502)
sequence('v3', [('Lasombra', 5502), ('Tzimisce', 5664), (None, 5829), ('Assamita', 5962),
                ('Seguidores de Set', 6132), ('Giovanni', 6315), ('Ravnos', 6478)], 6653)
sequence('ebony', [
    ('Akunanse', 3801), ('Seguidores de Set', 3985), ('Guruhi', 4164), ('Ishtarri', 4347),
    ('Kinyonyi', 4513), ('Naglopers', 4694), ('Osebo', 4858), ('Shango', 4979), ('Xi Dundu', 5191),
], 5356)
sequence('ebony', [
    ('Malkaviano', 17491), ('Mla Watu', 17687), ('Nkulu Zao', 17907), ('Ventrue', 18078),
], 18230)

sequence('v3', [
    ('Atributos', 8211), ('Força', 8229), ('Destreza', 8253), ('Vigor', 8276),
    ('Especialidades', 8290), (None, 8321), ('Carisma', 8343), ('Manipulação', 8373),
    ('Aparência', 8420), ('Percepção', 8469), ('Inteligência', 8507), ('Raciocínio', 8547),
    ('Habilidades', 8583), ('Talentos', 8605), ('Prontidão', 8616), ('Esportes', 8641),
    ('Briga', 8667), ('Esquiva', 8695), ('Empatia', 8722), ('Expressão', 8752),
    ('Intimidação', 8789), ('Liderança', 8810), ('Manha', 8839), ('Lábia', 8864),
    ('Perícias', 8898), ('Empatia com Animais', 8905), ('Ofícios', 8928), ('Condução', 8961),
    ('Etiqueta', 8986), ('Armas de Fogo', 9012), ('Armas Brancas', 9042), ('Performance', 9074),
    ('Segurança', 9106), ('Furtividade', 9131), ('Sobrevivência', 9158), ('Conhecimentos', 9191),
    ('Acadêmicos', 9206), ('Computador', 9246), ('Finanças', 9271), ('Investigação', 9307),
    ('Direito', 9330), ('Linguística', 9360), ('Medicina', 9387), ('Ocultismo', 9417),
    ('Política', 9450), ('Ciência', 9476), ('Antecedentes', 9500), ('Aliados', 9518),
    ('Contatos', 9556), ('Fama', 9594), ('Geração', 9636), ('Rebanho', 9666), ('Influência', 9691),
    ('Mentor', 9723), ('Recursos', 9765), ('Lacaios', 9810), ('Status', 9853), ('Virtudes', 9889),
    ('Consciência', 9909), ('Autocontrole', 9933), ('Coragem', 9955),
    ('Humanidade', 9972), ('Força de Vontade', 10175), ('Pontos de Sangue', 10377),
], 10550)

# The sidebar on specializations interrupts the Vigor paragraph mid-word.
vigor = layouts['v3'].format_ranges([(8276, 8289), (8321, 8335)], 'Vigor')
entries['v3']['Vigor'] = {
    'text': re.sub(r'per-\s*sonagem', 'personagem', vigor).replace('Simon.7', 'Simon?'),
    'lines': '8276–8288, 8321–8334',
}

sequence('v3', [
    ('Disciplinas', 10824), ('Animalismo', 10857), ('Auspícios', 11157), ('Rapidez', 11505),
    ('Quimerismo', 11521), ('Demência', 11626), ('Dominação', 11777), ('Fortitude', 12100),
    ('Necromancia', 12126), ('Ofuscação', 12587), ('Tenebrosidade', 12769), ('Potência', 12944),
    ('Presença', 12965), ('Metamorfose', 13192), ('Quietus', 13363), ('Serpentis', 13496),
    ('Taumaturgia', 13609), ('Vicissitude', 14220),
], 14372)
sequence('v3', [
    ('Linha do Sepulcro', 12173), ('Linha dos Ossos', 12303), ('Linha das Cinzas', 12414),
    ('O Chamado dos Mortos Famintos', 12522),
], 12532)
sequence('v3', [
    ('Trilha primária', 13651), ('Linha do Sangue', 13677), ('Sedução das Chamas', 13763),
    ('Movimento da Mente', 13801), ('Linha da Conjuração', 13843), ('Mãos da Destruição', 13916),
], 13990)
sequence('v3', [
    ('Defesa do Refúgio Sagrado', 14040), ('Despertar com o Frescor do Anoitecer', 14053),
    ('Comunicar-se com o Senhor', 14068), ('Proteção contra o Mal da Madeira', 14077),
    ('Toque do Demônio', 14093),
], 14107)
sequence('v3', [
    ('Convicção', 22090), ('Instinto', 22111), ('Trilha da Sabedoria', 22142),
    (None, 22236), ('Trilha do Sangue', 22236), ('Trilha dos Ossos', 22393),
    ('Trilha da Noite', 22505), ('Trilha da Metamorfose', 22622),
    ('Trilha do Paradoxo', 22729), ('Trilha de Typhon', 22845),
], 22973)

sequence('ebony', [
    ('Antecedentes', 6668), ('Aliados', 6692), ('Contatos', 6711), ('Fama', 6734),
    ('Geração', 6756), ('Rebanho', 6779), ('Influência', 6805), ('Mentor', 6833),
    ('Recursos', 6864), ('Lacaios', 6890), ('Status', 6908), (None, 6923),
    ('Espírito Ancestral', 6924), ('Artefato', 6977), ('Relicário', 7080),
    ('Virtudes', 7183), ('Aye', 7306), ('Orun', 7358), (None, 7403),
], 7761)
sequence('ebony', [
    ('Disciplinas', 8078), ('Animalismo', 8151), ('Rapidez', 8168), ('Quimerismo', 8184),
    ('Demência', 8216), ('Dominação', 8232), ('Fortitude', 8252), ('Necromancia', 8269),
    ('Ofuscação', 8317), ('Tenebrosidade', 8343), ('Potência', 8378), ('Presença', 8393),
    ('Serpentis', 8413), ('Metamorfose', 8438), ('Abombwe', 8457), ('Auspícios', 8667),
    ('Dur-An-Ki', 9003), ('Mau-olhado', 9027), ('Linha do Abombo', 9271),
    ('Vicissitude', 9533),
], 9756)

for edition, specs in {
    'v3': [('Pontos de bônus', 7064, 7073), ('Valores iniciais', 7271, 7321),
           ('Ritual inicial', 14013, 14039), ('Caitiff', 1328, 1338), ('Perturbações', 17297, 17356),
           ('Natureza', 7815, 7849), ('Comportamento', 7815, 7849), ('Experiência', 10779, 10823)],
    'ebony': [('Legado', 5970, 5997), ('Divino', 6611, 6668), ('Pontos de bônus', 6405, 6421),
              ('Valores iniciais', 6370, 6405), ('Pontos de Sangue', 7761, 7825),
              ('Força de Vontade', 6380, 6395), ('Coragem', 6321, 6365),
              ('Atributos', 6033, 6071), ('Habilidades', 6071, 6094),
              ('Natureza', 5997, 6033), ('Comportamento', 5997, 6033),
              ('Linha primária de Dur-An-Ki', 9003, 9027)],
}.items():
    for name, first, stop in specs:
        add(edition, name, first, stop)


def definition_headings(edition, first, stop, names, aliases=None):
    lookup = {normalized(name): name for name in names}
    lookup.update(aliases or {})
    positions = []
    for index in range(first, stop):
        line = sources[edition][index - 1].strip()
        key = normalized(line)
        if key in lookup and (line.isupper() or index in {7868, 7987, 8022}):
            positions.append((lookup[key], index))
    sequence(edition, positions, stop)


archetypes = re.findall(r"'([^']+)'", (ROOT / 'data/v3.ts').read_text().split('];', 1)[0])
definition_headings('v3', 7849, 8211, archetypes, {
    'bonvlvant': 'Bon Vivant', 'espfrto': 'Esperto', 'dlretor': 'Diretor',
    'sobrevivfnte': 'Sobrevivente', 'malandro': 'Malandro',
})
# If a heading is damaged in the detailed chapter, use the literal entry in the quick reference.
for index in range(6984, 7019):
    line = sources['v3'][index - 1].strip()
    for name in archetypes:
        if line.startswith(f'• {name}:') and name not in entries['v3']:
            stop = index + 1
            while stop < 7019 and not sources['v3'][stop - 1].startswith('•'):
                stop += 1
            add('v3', name, index, stop)


def trait_headings(edition, first, stop, catalog, pattern, aliases):
    known = {normalized(name): name for name in catalog}
    known.update(aliases)
    positions = []
    for index in range(first, stop):
        line = sources[edition][index - 1]
        if match := pattern.search(line):
            title = line[:match.start()].strip() or sources[edition][index - 2].strip()
            name = known.get(normalized(title))
            if name:
                positions.append((name, index if line[:match.start()].strip() else index - 1))
    sequence(edition, positions, stop)


v3_traits = re.findall(r'\["([^"]+)",', (ROOT / 'data/v3.ts').read_text())
trait_headings('v3', 23008, 23569, v3_traits, re.compile(r'\(\s*(?:QUALIDADE|DEFEITO)\s*:', re.I), {
    '14ageracao': 'Décima Quarta Geração', 'dlficuldadedefala': 'Dificuldade de Fala',
    'pelecadaverica': 'Pele Cadavérica',
})
ebony_traits = re.findall(r"\['([^']+)',\s*\d", (ROOT / 'data/ebony.ts').read_text())
trait_headings('ebony', 7877, 8063, ebony_traits, re.compile(r'\(\s*(?:[1-7]\s*PT\.\s*)?(?:QUALIDADE|DEFEITO)', re.I), {})
add('ebony', 'Sangue Fraco', 7866, 7876)
add('ebony', 'Experiência', 7593, 7624)
entries['ebony']['Orun']['text'] += '\n\n' + layouts['ebony'].format(7593, 7624, 'O Equilíbrio')
entries['ebony']['Orun']['lines'] += ', 7593–7623'
entries['ebony']['Aye']['text'] += '\n\n' + layouts['ebony'].format(7593, 7624, 'O Equilíbrio')
entries['ebony']['Aye']['lines'] += ', 7593–7623'
add('ebony', 'Geração · Tabela', 6756, 6779)

# The Quimerismo heading precedes a column that still belongs to Rapidez.
rapidez = layouts['v3'].format_ranges([(11505, 11506), (11522, 11537), (11506, 11521)], 'Rapidez')
entries['v3']['Rapidez'] = {
    'text': rapidez.replace('extraordinár ia', 'extraordinária'),
    'lines': '11505, 11522–11536, 11506–11520',
}
quimerismo = layouts['v3'].format_ranges([(11521, 11522), (11537, 11626)], 'Quimerismo')
entries['v3']['Quimerismo'] = {
    'text': quimerismo.replace('carni çais', 'carniçais').replace('sul furoso', 'sulfuroso'),
    'lines': '11521, 11537–11625',
}

# Move each sidebar after the paragraph it interrupts.
for name, ranges, fragment, word in (
    ('Toreador', [(4856, 4959), (5000, 5012), (4959, 5000)], r'humi-\s*lhação', 'humilhação'),
    ('Seguidores de Set', [(6132, 6254), (6302, 6315), (6254, 6302)], r'Ser-\s*pente', 'Serpente'),
    ('Animalismo', [(10857, 10953), (10974, 11157), (10953, 10974)], r'favora-\s*velmente', 'favoravelmente'),
):
    text = layouts['v3'].format_ranges(ranges, name)
    entries['v3'][name]['text'] = re.sub(fragment, word, text).replace(
        'benefici - ando', 'beneficiando',
    ).replace('gloritica', 'glorifica').replace('di ficuldade', 'dificuldade')

for passage in entries['v3'].values():
    passage['text'] = re.sub(r'[ \t]*Vampiro: A Máscara l \d{2}\b[ \t]*', ' ', passage['text']).strip()
entries['v3']['Toreador']['text'] = entries['v3']['Toreador']['text'].replace(
    'mor- 76 Vampiro: A Máscara tais', 'mortais',
)

(ROOT / 'data/revisedEbonyBookExcerpts.ts').write_text(
    '// Generated by scripts/index-revised-ebony-references.py.\n'
    'const excerpts: Record<"v3" | "ebony", Record<string, { text: string; lines: string }>> = '
    + json.dumps(entries, indent=2, ensure_ascii=False) + ';\nexport default excerpts;\n',
    encoding='utf-8',
)
