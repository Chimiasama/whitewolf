"""Index complete, source-attributed passages from the books supplied in docs."""
import json
import re
from pathlib import Path

from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
contents = {edition: (ROOT / 'docs' / file).read_text().splitlines() for edition, file in
            {'v20': 'Vampiro20AnosPTBR', 'm20': 'Mago20AnosPTBR'}.items()}
references = {edition: {} for edition in contents}

layouts = {edition: BookLayout(lines, edition) for edition, lines in contents.items()}

def record(edition, key, start, stop, chapter, *additional_ranges):
    ranges = [(start, stop), *additional_ranges]
    text = layouts[edition].format_ranges(ranges, key)
    if text:
        if edition == 'v20':
            text = text.replace('pré- existente', 'preexistente')
            text = re.sub(r'(?m)^•+(?: +•+)+(?= )', lambda m: m[0].replace(' ', ''), text)
        source = ", ".join(f"{first}–{last - 1}" for first, last in ranges)
        references[edition][key] = [text, f"{chapter} · linhas {source}"]

def sections(edition, starts, stop, chapter):
    for (name, start), (_, end) in zip(starts, starts[1:] + [(None, stop)]):
        record(edition, name, start, end, chapter)

def add(edition, keys, start, end, chapter, aliases=None):
    lines = contents[edition]
    aliases = aliases or {}
    positions = {}
    for key in keys.split('|'):
        target = aliases.get(key, key).casefold()
        found = next((i for i in range(start - 1, end) if lines[i].strip().casefold() == target), None)
        if found is not None:
            positions[key] = found + 1
    sections(edition, sorted(positions.items(), key=lambda item: item[1]), end + 1, chapter)

archetypes = 'Arquiteto|Autocrata|Bon Vivant|Caçador de Emoções|Camaleão|Capitalista|Celebrante|Cientista|Competidor|Conformista|Criança|Diletante|Diretor|Enigma|Esperto|Excêntrico|Fanático|Galante|Guru|Idealista|Juiz|Ladino|Malandro|Mártir|Masoquista|Monstro|Olho da Tempestade|Pedagogo|Penitente|Perfeccionista|Ranzinza|Rebelde|Sadista|Samaritano|Show de Horrores|Sociopata|Soldado|Solitário|Sobrevivente|Tradicionalista|Valentão|Visionário'
add('v20', archetypes, 6995, 7759, 'cap. 3 · Arquétipos', {'Diletante':'Amador', 'Ladino':'Trapaceiro'})
attributes = 'Força|Destreza|Vigor|Carisma|Manipulação|Aparência|Percepção|Inteligência|Raciocínio'
add('v20', attributes, 7760, 8109, 'cap. 3 · Atributos')
add('v20', 'Prontidão|Esportes|Acuidade|Briga|Empatia|Expressão|Intimidação|Liderança|Manha|Lábia|Empatia com Animais|Ofícios|Condução|Etiqueta|Armas de Fogo|Armas Brancas|Performance|Segurança|Furtividade|Sobrevivência|Acadêmicos|Computador|Finanças|Investigação|Direito|Medicina|Ocultismo|Política|Ciência|Tecnologia', 8110, 8962, 'cap. 3 · Habilidades')
add('v20', 'Aliados|Contatos|Domínio|Fama|Geração|Influência|Lacaios|Mentor|Rebanho|Recursos|Status', 9200, 9810, 'cap. 3 · Antecedentes')
add('v20', 'Consciência|Autocontrole|Coragem', 9811, 9910, 'cap. 3 · Virtudes')
add('v20', 'Convicção|Instinto', 26750, 26900, 'cap. 7 · Moralidade')
for start, end, chapter in [(10346, 20950, 'cap. 4 · Disciplinas'), (36230, 39700, 'cap. 10 · Linhagens')]:
    headings = []
    for i in range(start - 1, end):
        match = re.match(r"^([• ]{1,16})\s+([A-ZÁ-Ú].{2,75})$", contents['v20'][i])
        if match and '•' in match[1]:
            headings.append(('Poder: ' + match[2].strip().casefold(), i + 1))
    sections('v20', headings, end + 1, chapter)
quality_pattern = re.compile(r'^(.{2,85}?)\s*\((?:Qualidade|Defeito)(?=[: 0-9])')
sections('v20', [(match[1].strip(), i + 1) for i, line in enumerate(contents['v20'][39500:41000], 39500)
                 if (match := quality_pattern.match(line))], 40963, 'Apêndice · Qualidades e Defeitos')

add('m20', attributes.replace('Vigor', 'Resistência'), 28499, 28813, 'cap. 6 · Atributos', {'Resistência':'Vigor'})
add('m20', 'Antagonista|Ativista|Benfeitor|Cientista Louco|Criança|Cruzado|Enganador|Hacker|Idealista|Inovador|Malandro|Máquina|Mártir|Monstro|Profeta|Sensual|Sobrevivente', 27882, 28498, 'cap. 6 · Arquétipos')
add('m20', 'Artes|Briga|Consciência|Empatia|Esportes|Expressão|Intimidação|Lábia|Liderança|Manha|Prontidão|Armas Brancas|Armas de Fogo|Artes Marciais|Direção|Etiqueta|Furtividade|Meditação|Ofícios|Pesquisa|Sobrevivência|Tecnologia|Ciência|Computação|Cosmologia / Subdimensões|Direito|Enigmas|Erudição|Esoterismo|Investigação|Medicina|Ocultismo|Política|Adestrar Animal|Alto Ritual|Charlatanismo|Do|Festejar|Sedução|Sonhos Lúcidos|Voo|Acrobacias|Arquearia|Armas de Energia|Biotecnologia|Cavalgar|Hipertecnologia|Mochila a Jato|Pilotar|Segurança|Tortura|Conhecimento Cultural|Conhecimento de Área|Criptografia|Demolições|Farmacopeia / Venenos|Finanças|Mídia|Navegação|Segredos / Dados TR|Sistemas de Crenças', 28814, 32087, 'cap. 6 · Habilidades', {'Voo':'Vôo'})
add('m20', 'Aliados|Aprimoramento|Apoio|Arcano / Ocultação|Armas Secretas|Avatar|Biblioteca|Certificação|Capela / Construto|Contatos|Culto|Destino|Espiões|Fama|Familiar / Companheiro|Influência|Identidade Alternativa|Lenda|Maravilha|Mentor|Nodo|Palácio Mental|Patrono|Posto|Recursos|Requisições|Santuário / Laboratório|Servidores|Sonhos / Hypercram|Totem|Vidas Passadas', 32088, 36140, 'cap. 6 · Antecedentes', {'Capela / Construto':'Capela', 'Arcano / Ocultação':'Arcano', 'Familiar / Companheiro':'Familiar', 'Santuário / Laboratório':'Santuário', 'Sonhos / Hypercram':'Sonhos'})
add('m20', 'Correspondência|Entropia|Espírito|Forças|Matéria|Mente|Primórdio|Tempo|Vida|Ciência Dimensional|Dados|Utilidade Primordial', 55200, 57600, 'cap. 10 · Esferas')
sections('m20', [(contents['m20'][i-1].strip(), i) for i, line in enumerate(contents['m20'][72590:73460], 72590)
                  if re.match(r'^\(\d.*(?:Qualidade|Defeito)', line)], 73462, 'Apêndice II · Qualidades e Defeitos')

from classic_reference_ranges import index_ranges
index_ranges(record, sections)
record('v20', 'Aliados', 9013, 9050, 'cap. 3 · Antecedentes')
record('v20', 'Domínio', 9179, 9265, 'cap. 3 · Antecedentes')
record('v20', 'Poder: fúria do sangue', 18144, 18147, 'cap. 4 · Disciplinas', (18048, 18066))

def mage_background(key, start, stop):
    # OCR breaks ranks 6–10 across two rows, then moves the label to a third.
    layout = layouts['m20']
    for index in range(start - 1, stop - 3):
        if index not in layout.removed and layout.lines[index] == '•••••' and re.fullmatch(r'•{1,5}', layout.lines[index + 1]):
            layout.lines[index] += layout.lines[index + 1] + ' ' + layout.lines[index + 2]
            layout.removed.update((index + 1, index + 2))
    record('m20', key, start, stop, 'cap. 6 · Antecedentes')

record('m20', 'Tecnologia', 29756, 29804, 'cap. 6 · Habilidades')
mage_background('Recursos', 35167, 35287)
mage_background('Requisições', 35287, 35393)
requisitions = references['m20']['Requisições']
requisitions[0] = re.sub(
    r'Tabela de Requisições.*?(?=X Nenhum dado)',
    'Tabela de Requisições\n\nRelação · Dificuldade\nLealdade duvidosa · 9\n'
    'Lealdade questionável · 8\nLealdade assumida · 7\nLealdade garantida · 6\n'
    'Lealdade total · 5\n\n', requisitions[0], flags=re.S,
)

# The OCR inserts another column into these power descriptions.
for power, ranges in {
    'sentir vitalidade': [(37660,37671),(37703,37723)],
    'a vingança de samiel': [(39287,39297),(39404,39415)],
    'sondar a morada': [(39393,39404),(39452,39466)],
    'sentidos aguçados': [(10888,10931),(10948,10962)],
    'aparição': [(11792,11798),(11820,11839)],
    'chicotear': [(16294,16306),(16345,16352)],
    'fascínio': [(16341,16345),(16352,16391)],
    'aspecto maleável': [(20678,20683),(20614,20629)],
    'moldar a carne': [(20629,20656)],
    'moldar os ossos': [(20656,20665),(20683,20716)],
    'jogo de sombras': [(15850,15889),(15895,15901)],
}.items():
    record('v20','Poder: ' + power,*ranges[0],'cap. 4 · Disciplinas',*ranges[1:])


for alias, original in {
    'Berserker / Atavismo de Estresse': 'Berserker/ Atavismo de Estresse',
}.items():
    if original in references['m20']:
        references['m20'][alias] = references['m20'][original]

for alias, original in {
    'Memória Eidética': 'Memória Eidetica', 'Laços Quebrados': 'Laço Quebrado',
    'Corpo Grande': 'Corpo grande', 'Vontade de Ferro': 'Vontade de ferro',
}.items():
    references['v20'][alias] = references['v20'][original]

# Clear word boundaries in these passages are recoverable from the surrounding text.
for passage in references['v20'].values():
    for broken, repaired in {
        'f l u i d o s e h i p n ó t i c o s — q u a s e': 'fluidos e hipnóticos — quase',
        'E x t r a o rd i n á r i o : Vo c ê p o s s u i a': '••••• Extraordinário: Você possui a',
        'E x t r a o r d i n á r i o : Vo c ê o b s e r v a': 'Extraordinário: Você observa',
        'c o m e n t a d o e m l i v ro s d e n í ve l': 'comentado em livros de nível',
        'E s p e c i a l i s t a : S u a M a j e s t a d e o': 'Especialista: Sua Majestade o',
        'N a r r a d o r p a r a s e u t e m p o d e': 'Narrador para seu tempo de',
        'en te u m fa n t a s m a': 'ente um fantasma',
        'b i z a r ro s p a r a m u i t o s': 'bizarros para muitos',
        'fo i p re d o m i n a n t e m e n t e': 'foi predominantemente',
        'a l g u n s a n t i q u á r i o s ,': 'alguns antiquários,',
        'C o n c e i t o s e Na t u r e z a s': 'Conceitos e Naturezas',
        'Nagar aja': 'Nagaraja',
        'C l ã : A u s p í c i o s ,': 'Clã: Auspícios,',
        'p o d e m f a l a r d e s u a': 'podem falar de sua',
        'B r u j a h Ve rd a d e i ro s': 'Brujah Verdadeiros',
        'd e i x a d a s s o z i n h a s . E s t e i s o l a m e n t o p o d e t e r a s condenado':
            'deixadas sozinhas. Este isolamento pode tê-las condenado',
        'g a st a r n e s s a C a r a c t e r í st i c a . S e u s A l i a d o s':
            'gastar nessa Característica. Seus Aliados',
        'Tr ê s a l i a d o s , u m d o s qu a i s': 'Três aliados, um dos quais',
        'f r e q u e n t e m e n t e e': 'frequentemente e',
    }.items():
        passage[0] = passage[0].replace(broken, repaired)

for edition, dataset in references.items():
    (ROOT / 'data' / f'{edition}BookExcerpts.ts').write_text(
        '// Generated by scripts/index-classic-references.py.\nexport default ' +
        json.dumps(dataset, ensure_ascii=False, indent=2) + ';\n')
    print(edition, len(dataset))
