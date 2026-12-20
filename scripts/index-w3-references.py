"""Index the reviewed ranges in docs/Lobisomem3edPTBR."""
import json
import re
from pathlib import Path

from book_reference_layout import BookLayout, WORD

root = Path(__file__).resolve().parents[1]
lines = (root / 'docs/Lobisomem3edPTBR').read_text().splitlines()
# A whole word in another Portuguese transcription can corroborate a word
# split by OCR in this one. Keep Portuguese enclitics and printed compounds.
vocabulary_sources = ('Lobisomem2edPTBR', 'Vampiro20AnosPTBR', 'Vampiro a Mascara 3ed PTBR')
vocabulary = '\n'.join(['\n'.join(lines), *((root / 'docs' / name).read_text() for name in vocabulary_sources)])
words = {word.casefold() for word in WORD.findall(vocabulary)}
compounds = {word.casefold() for word in re.findall(r'[^\W\d_]+(?:-[^\W\d_]+)+', vocabulary)}
interior_words = {word.casefold() for line in lines for word in WORD.findall(line)[1:-1]}
clitics = {'se', 'me', 'te', 'lhe', 'lhes', 'nos', 'vos', 'lo', 'la', 'los', 'las', 'o', 'a', 'os', 'as'}
# Verified joins whose reconstructed word does not occur intact in the corpus.
reviewed_joins = set('''
infringiram informada preocupação franzinos adorabilidade desequilibradoras dedutiva aliviada atlética
arranhando desafortunado pontuado espingardinhas encrencados normando atulhada xilogravura azedaria
vereador reagruparam reagrupavam amaciada vermifugou indicarão desaparecia retinir disciplinados bondosos
niveladores travará desencadeiam deliberações masculinidade mancharam grávidas acentua assombrarem
informará encontrões abobrinhas milionário trepadeiras pastoso cozinhados lépida esperariam lacrimogéneo
meteorológico incrementam estruturados repudiados disciplinado esganiçados injustificado correrá veículo
colecionados proceda tamborila
'''.split())
ocr_repairs = {
    'circunstân- ntes': 'circunstâncias', 'impor- tancia': 'importância',
    'feno- meno': 'fenômeno', 'infor- magdes': 'informações', 'num- ero': 'número',
    'núme- to': 'número', 'feitiga- ria': 'feitiçaria', 'oní- Tico': 'onírico',
    'dra- múática': 'dramática', 'lem- brangas': 'lembranças', 'engol- fem': 'engolfem',
    'espíritos- lebres': 'espíritos-lebres', 'Espíritos- gatos': 'Espíritos-gatos',
    'espírito- hiena': 'espírito-hiena', 'espirito- mangusto': 'espírito-mangusto',
    'Manjansação Tuyen': 'Tuyen',
    'primeiras impres .': 'primeiras impressões.',
    'agradabili mo': 'agradabilíssimo',
    'Deus- Lobo': 'Deus-Lobo', 'Pé- veloz': 'Pé-veloz',
    'ras a atos extremados de veneração e deferénc Especializações:': 'ras a atos extremados de veneração e deferência. Especializações:',
    'Voz Imperios': 'Voz Imperiosa',
    'Especializações: Exótico, F Simpático.': 'Especializações: Exótico, Fascinante, Porte Aristocrático e Simpático.',

}
def repair_split(match):
    left, right = match.groups()
    if not right[0].islower():
        return match[0]
    joined = left + right
    if right.casefold() in clitics or f'{left}-{right}'.casefold() in compounds:
        return f'{left}-{right}'
    return joined if joined.casefold() in words or joined.casefold() in reviewed_joins else match[0]

refs = {}

def excerpt(start, end, first=''):
    rows = []
    for line in [first, *lines[start - 1:end - 1]]:
        line = line.strip()
        if not line or re.fullmatch(r'=== Página \d+ ===|\d+|\|+|\[Página com imagem\]|[.oO©* ]{1,8}', line):
            continue
        if re.match(r'(?:122 7 ATER|Cap.tulo (?:Tr.s|Quatro|Cinco)|Lobisom[em]+: O Apocalipse|Apêndice: Aliados)', line):
            continue
        for broken, repaired in ocr_repairs.items():
            line = line.replace(broken, repaired)
        line = re.sub(r'\b([^\W\d_]{2,})- +([^\W\d_]+)', repair_split, line)
        rows.append(line)
    layout = BookLayout(rows, 'w3')
    layout.words = interior_words
    return {'text': layout.format(1, len(rows) + 1), 'lines': f'{start}–{end - 1}'}

def index(starts, end):
    for (start, title), stop in zip(starts.items(), [*list(starts)[1:], end]):
        refs[title] = excerpt(start + 1, stop)

index({4796: 'Hominídeo', 4802: 'Impuro', 4808: 'Lupino', 4818: 'Ragabash', 4826: 'Theurge',
       4836: 'Philodox', 4844: 'Galliard', 4852: 'Ahroun'}, 4860)
index({4864: 'Andarilhos do Asfalto', 4874: 'Cria de Fenris', 4884: 'Fianna', 4894: 'Filhos de Gaia',
       4907: 'Fúrias Negras', 4915: 'Garras Vermelhas', 4923: 'Peregrinos Silenciosos', 4931: 'Presas de Prata',
       4939: 'Roedores de Ossos', 4947: 'Senhores das Sombras', 4957: 'Uktena', 4967: 'Wendigo'}, 4976)
# In the synopsis the descriptions begin on the same line as the names.
for start, title in {4796: 'Hominídeo', 4802: 'Impuro', 4808: 'Lupino', 4818: 'Ragabash', 4826: 'Theurge',
    4836: 'Philodox', 4844: 'Galliard', 4852: 'Ahroun', 4864: 'Andarilhos do Asfalto', 4874: 'Cria de Fenris',
    4884: 'Fianna', 4907: 'Fúrias Negras', 4915: 'Garras Vermelhas', 4923: 'Peregrinos Silenciosos',
    4931: 'Presas de Prata', 4939: 'Roedores de Ossos', 4947: 'Senhores das Sombras', 4957: 'Uktena',
    4967: 'Wendigo'}.items():
    if ':' in lines[start - 1]:
        stop = int(refs[title]['lines'].split('–')[1]) + 1
        refs[title] = excerpt(start + 1, stop, lines[start - 1].split(':', 1)[1].strip())
# The race chapter is readable in the supplied scan once its paragraph
# continuations are rejoined. Prefer it to the short creation synopsis.
impuro = excerpt(2435, 2463)
impuro['text'] = (impuro['text']
    .replace('\n\n', ' ')
    .replace('grande conhe cimento', 'grande conhecimento')
    .replace('resig- nados', 'resignados')
    .replace('A desvantagem, porém', '\n\nA desvantagem, porém')
    .replace('Alcunhas:', '\n\nAlcunhas:')
    .replace('Ao contrário dos hominídeos', '\n\nAo contrário dos hominídeos'))
refs['Impuro']['text'] += '\n\nDescrição da raça\n\n' + impuro['text']
refs['Impuro']['lines'] += ' e ' + impuro['lines']
refs['Filhos de Gaia']['text'] = 'Por constituírem a mais moderada das tribos, os Filhos de Gaia se consideram mediadores e defensores da humanidade.\n\n' + refs['Filhos de Gaia']['text']
refs['Portadores da Luz Interior'] = excerpt(19414, 19461)
index({2478: 'Acessos de Loucura', 2482: 'Albino', 2486: 'Alopécico', 2492: 'Cego', 2496: 'Convulsões',
       2500: 'Corcunda', 2504: 'Cornos', 2517: 'Couro Duro', 2521: 'Doença Debilitante',
       2525: 'Membro Atrofiado', 2529: 'Sem Cauda', 2533: 'Sem Olfato', 2537: 'Sistema Imunológico Fraco'}, 2541)
index({5375: 'Força', 5405: 'Destreza', 5424: 'Vigor', 5450: 'Carisma', 5483: 'Manipulação',
       5539: 'Aparência', 5575: 'Percepção', 5600: 'Inteligência', 5614: 'Raciocínio'}, 5642)
refs['Aparência']['text'] = refs['Aparência']['text'].replace(' inante, Porte Aristocrático e', '').replace('\n\ninante, Porte Aristocrático e', '')
refs['Destreza']['text'] = refs['Destreza']['text'].removesuffix(' Vigor').removesuffix('\n\nVigor')
if 'Especializações:' not in refs['Destreza']['text']:
    refs['Destreza']['text'] += '\n\nEspecializações: Dedos Ágeis, Graça Sobrenatural e Reflexos Rápidos.'
index({5657: 'Prontidão', 5691: 'Esportes', 5705: 'Briga', 5734: 'Esquiva', 5770: 'Empatia', 5812: 'Expressão',
       5845: 'Intimidação', 5869: 'Instinto Primitivo', 5891: 'Manha', 5925: 'Lábia'}, 5958)
index({5966: 'Empatia com Animais', 5995: 'Ofícios', 6038: 'Condução', 6069: 'Etiqueta', 6095: 'Armas de Fogo',
       6109: 'Liderança', 6123: 'Armas Brancas', 6150: 'Performance', 6159: 'Furtividade', 6183: 'Sobrevivência'}, 6211)
index({6221: 'Computador', 6257: 'Enigmas', 6284: 'Investigação', 6304: 'Direito', 6322: 'Lingüística',
       6342: 'Medicina', 6371: 'Ocultismo', 6407: 'Política', 6433: 'Rituais', 6474: 'Ciência'}, 6500)
index({6516: 'Aliados', 6556: 'Ancestrais', 6589: 'Contatos', 6621: 'Fetiche', 6649: 'Mentor',
       6692: 'Parentes', 6718: 'Raça Pura', 6767: 'Recursos', 6809: 'Ritos', 6825: 'Totem',
       6884: 'Renome', 6908: 'Glória', 6914: 'Honra', 6941: 'Sabedoria', 6957: 'Posto',
       6979: 'Fúria', 7073: 'Gnose', 7138: 'Força de Vontade', 7190: 'Vitalidade'}, 7235)
def format_grades(description, grades, notes=''):
    return '\n\n'.join(filter(None, [
        re.sub(r' *\n\n *', '\n\n', description.strip()),
        *(f'{"•" * rank} {grade.strip()}' for rank, grade in enumerate(grades, 1)),
        notes.strip(),
    ]))


def split_grades(title, labels):
    value = refs[title]['text']
    matches = list(re.finditer(r'\b(' + '|'.join(labels) + r')\s*:', value))
    if len(matches) != 5:
        raise ValueError(f'{title}: expected five grade descriptions')
    body, *notes = re.split(r'\s+(?=Possu[íi]do por:|Especializaç[õo]es:)', value)
    def clean(value):
        return re.sub(r'\s+(?:[.·•ºoOeE©c*]+|LEK\]|LEX|UJ?|LX\]|yu|ões|esses|Et|m, este|PE|—|cscs|e\.ecvcvo|\*)+\s*$', '', value).strip()

    grades = [
        f'{label.replace("[aá]", "á")}: {clean(body[match.end():stop])}'
        for label, match, stop in zip(labels, matches, [*(m.start() for m in matches[1:]), len(body)])
    ]
    refs[title]['text'] = format_grades(clean(body[:matches[0].start()]), grades, '\n\n'.join(notes))


refs['Esquiva'] = excerpt(5729, 5770)
refs['Briga'] = excerpt(5706, 5728)
refs['Briga']['text'] = refs['Briga']['text'].removesuffix(' Ergquiva')
refs['Armas Brancas'] = excerpt(6124, 6151)
repairs = {
    'Expressão': {'Discurso Ambíguo da Polit Inspiradores, Drama, Poesia e Retórica. a, Discursos': 'Discurso Ambíguo da Política, Discursos Inspiradores, Drama, Poesia e Retórica.'},
    'Sobrevivência': {'nos clis severos e nas condições mais desagradáveis. as ma': 'nos climas mais severos e nas condições mais desagradáveis.'},
    'Computador': {'configurações de emas e rede:': 'configurações de sistemas e redes.', 'desenvolver stema': 'desenvolver um sistema', ' uma IA. Xe ums': ' uma IA.'},
    'Direito': {'redigir le;': 'redigir leis.', 'Contatos, Imputabilidade': 'Contratos, Imputabilidade', 'Tribunai:': 'Tribunais.'},
    'Prontidão': {
        'A cria da Wyrm havia encontrado o caem': 'A cria da Wyrm havia encontrado o caern',
        'na came corrompida': 'na carne corrompida',
        'e, dependendo da s que não sejam tão palpáveis.': 'e, dependendo da história, talvez com coisas que não sejam tão palpáveis.',
        'ambien-te': 'ambiente',
        'necess: história, talvez outras coi: ariamente': 'necessariamente',
        'Você está atento a certas pistas': 'Amador: Você está atento a certas pistas',
        'Seguranças. Armadilhas, Odores e\n\nEspecializações: Paranóia.\n\nEmboscadas,': 'Seguranças.\n\nEspecializações: Armadilhas, Emboscadas, Odores e Paranoia.',
    },
    'Esquiva': {'Desviar-: para lá de fácil. e de objetos arremessados é': 'Desviar-se de objetos arremessados é para lá de fácil.'},
    'Armas Brancas': {'Nemo es vr rm nn mr mer A) mn': '', 'a: Se você consegue segurar nas mãos, é uma Especialis arma mortal.': 'Especialista: Se você consegue segurar nas mãos, é uma arma mortal.'},
    'Rituais': {
        'devidamen-te': 'devidamente',
        'misteri 50.': 'misterioso.',
        'de outras tri- igual ou superior ao nível dos rituais que conhece ou procura conhecer. bos. O personagem precisa de um nivel em Rituai': 'de outras tribos. O personagem precisa de um nível em Rituais igual ou superior ao nível dos rituais que conhece ou procura conhecer.',
        'atengao': 'atenção',
        'assembléias triba': 'assembleias tribais.',
    },
    'Carisma': {
        'Ne or. [AA A AMET AO 5006, RATO 07) HABE Sm sra rodo ': '',
        'Até oas feias podem ter Carisma elevado, e muitos granmesmo as pes des líderes': 'Até mesmo as pessoas feias podem ter Carisma elevado, e muitos grandes líderes',
        'Fazem sas erradas e geralmente acabam irritando as pessoas que, não fosse iss e dizem as coi: 0, poderiam ser amig:': 'Fazem e dizem as coisas erradas e geralmente acabam irritando as pessoas que, não fosse isso, poderiam ser amigas.',
        'Fazer amigos é mais para a maioria das pe: difícil para você do que': 'Fazer amigos é mais difícil para você do que para a maioria das pessoas.',
    },
    'Ofícios': {
        '> Ofte ': '',
        'símbolos valiosos venda ou permuta.': 'símbolos valiosos ou objetos para venda ou permuta.',
        'em particular (ou du nadas)': 'em particular (ou duas áreas intimamente relacionadas)',
        'sus ou objetos para 4reas intimamente relacio- ': '',
        'as, Artesãos, Designers, Inventores e\n\nPossuído por: Arti Theurges.': '\n\nPossuído por: Artistas, Artesãos, Designers, Inventores e Theurges.',
    },
    'Ocultismo': {
        'Mesmo a: Conhecimento': 'Mesmo assim, este Conhecimento',
        'm, este ': '',
        'Especializações: Psicometria e Tarô.\n\nBruxaria, —Fantasmas, Maldições,': 'Especializações: Bruxaria, Fantasmas, Maldições, Psicometria e Tarô.',
    },
}
refs['Vigor']['text'] = refs['Vigor']['text'].split(' 2/2/2774')[0]
refs['Aparência']['text'] = refs['Aparência']['text'].split(' Menfair')[0]
refs['Esquiva']['text'] = refs['Esquiva']['text'].split('Procurar Abrigo.')[0] + 'Procurar Abrigo.'
refs['Carisma']['text'] = refs['Carisma']['text'].lstrip()
# Missing on the Portuguese OCR page. Compare the Revised entries transcribed at
# https://es.scribd.com/document/24493923/Abilities-Skills
refs['Performance']['text'] = (
    'O personagem se destaca na modalidade que escolheu, como música, dança ou interpretação. '
    'Conhece a história da sua arte e provavelmente domina um repertório de várias épocas. '
    'Com a aprovação do Narrador, algumas modalidades podem se sobrepor. Por exemplo, quem toca instrumentos '
    'musicais pode também saber o básico de canto ou composição.\n\n'
    + refs['Performance']['text'] + '\n\nPossuído por: Galliards, atores, músicos e dançarinos.'
)
refs['Armas Brancas']['text'] += '\n\nPossuído por: Policiais, capangas, membros de gangues, duelistas e Ahroun.'
refs['Furtividade']['text'] = refs['Furtividade']['text'].replace(
    'faz uso de abrigos e sombras.', 'Furtividade é a capacidade de se mover sem ser visto ou ouvido. A Perícia também mede a habilidade do lobisomem de aproveitar abrigos e sombras.', 1)

for title, corrections in repairs.items():
    for damaged, repaired in corrections.items():
        refs[title]['text'] = refs[title]['text'].replace(damaged, repaired)
    refs[title]['text'] = refs[title]['text'].replace('Vocé', 'Você')

for titles, labels in [
    (('Força', 'Destreza', 'Vigor', 'Carisma', 'Manipulação', 'Aparência', 'Percepção', 'Inteligência', 'Raciocínio'),
     ('Fraco', 'Médio', 'Bom', 'Excepcional', 'Extraordinário')),
    (('Prontidão', 'Esportes', 'Briga', 'Esquiva', 'Empatia', 'Expressão', 'Intimidação', 'Instinto Primitivo', 'Manha', 'Lábia',
      'Empatia com Animais', 'Ofícios', 'Condução', 'Etiqueta', 'Armas de Fogo', 'Liderança', 'Armas Brancas', 'Performance', 'Furtividade', 'Sobrevivência'),
     ('Amador', 'Experiente', 'Competente', 'Especialista', 'Mestre')),
    (('Computador', 'Enigmas', 'Investigação', 'Direito', 'Lingüística', 'Medicina', 'Ocultismo', 'Política', 'Rituais', 'Ciência'),
     ('Estudante', 'Universit[aá]rio', 'Mestre', 'Doutor', 'Catedrático')),
]:
    for title in titles:
        split_grades(title, labels)

# Rites and Rituals are distinct traits:
# https://whitewolf.fandom.com/wiki/Rite_(WTA)
for title, start, stop, grades in [
    ('Aliados', 6517, 6542, (
        'Um aliado de influência e poder moderados (médico ou veterinário, militante local).',
        'Dois aliados, ambos de poder moderado (policial militar, subdelegado).',
        'Três aliados, um dos quais bastante influente (editor de jornal, filantropo local).',
        'Quatro aliados, um dos quais muito influente (vereador, comandante de base militar).',
        'Cinco aliados, um deles extremamente influente (prefeito, assistente de senador).')),
    ('Ancestrais', 6557, 6577, (
        'Você tem visões breves e obscuras do passado distante.',
        'Você se lembra de rostos e lugares de vidas passadas tão bem quanto os de sua tenra infância.',
        'Você sabe os nomes de seus ancestrais.',
        'Os ancestrais costumam conversar com você.',
        'Seus ancestrais acompanham suas aventuras com interesse e geralmente aparecem para aconselhar você.')),
    ('Contatos', 6590, 6613, ('Um contato importante.', 'Dois contatos importantes.', 'Três contatos importantes.', 'Quatro contatos importantes.', 'Cinco contatos importantes.')),
    ('Fetiche', 6622, 6637, (
        'Você possui um fetiche de nível um.',
        'Você possui um fetiche de nível dois ou dois fetiches de nível um.',
        *(f'Você possui um ou mais fetiches com um total de {n} níveis.' for n in ('três', 'quatro', 'cinco')))),
    ('Mentor', 6650, 6674, tuple(f'Mentor de Posto {n}.' for n in range(2, 7))),
    ('Parentes', 6693, 6712, tuple(f'{n} Parentes.' for n in ('Dois', 'Cinco', 'Dez', 'Vinte', 'Cinquenta'))),
    ('Raça Pura', 6719, 6755, (
        'Você tem os olhos de seu pai.',
        'Seu avô fez o próprio nome na Batalha do Vau Sangrento, e você ostenta esse nome com orgulho.',
        'Sua estirpe foi abençoada com as figuras mais importantes da Nação Garou, e o sangue diz tudo.',
        'Você pode se vestir como um mendigo e ainda assim impor respeito.',
        'Os maiores heróis continuam vivos em você.')),
    ('Recursos', 6768, 6775, (
        'Pequenas economias: você tem um apartamento exíguo e talvez uma motocicleta de segunda mão. Se liquidasse tudo, conseguiria juntar uns US$ 1.000. Renda mensal de US$ 500.',
        'Classe média: você tem um apartamento decente, ou outra propriedade, e um carro. Se liquidasse tudo, teria US$ 8.000. Renda mensal de US$ 1.200.',
        'Grandes economias: você tem casa própria com um bom valor líquido. Se liquidasse tudo, teria pelo menos US$ 50.000. Renda mensal de US$ 3.000.',
        'Muito bem de vida: você possui uma casa grande ou talvez uma propriedade rural arruinada. Se liquidasse tudo, teria pelo menos US$ 500.000. Renda mensal de US$ 9.000.',
        'Absurdamente rico: você é multimilionário. Se liquidasse tudo, teria pelo menos US$ 5.000.000. Renda mensal de US$ 30.000.')),
    ('Ritos', 6810, 6819, (
        'O personagem conhece um nível de rituais.',
        *(f'O personagem conhece {n} níveis de rituais.' for n in ('dois', 'três', 'quatro', 'cinco')))),
]:
    description = excerpt(start, stop)['text']
    notes = ''
    if title == 'Mentor':
        description += '\n\nUm mentor poderoso não precisa ser uma única pessoa. Uma matilha pode ser considerada um mentor coletivo, assim como um conselho de anciões. Este último quase certamente teria quatro ou cinco pontos, mesmo que ninguém no conselho ultrapassasse o Posto 5.'
    if title == 'Recursos':
        description += '\n\nEsta Característica descreve seus recursos financeiros pessoais (ou o acesso a esses recursos). Reflete seu padrão de vida mais do que seu ativo líquido. Mesmo que tenha quatro pontos, ' + lines[6780].split(' . Pequenas economias')[0].replace('traba- lho', 'trabalho')
        notes = 'Nota da tradução brasileira: recomenda-se multiplicar os valores por dois para ajustá-los às condições de vida no Brasil.'
    if title == 'Raça Pura':
        description = (description.replace('impr ionará', 'impressionará').replace('Raga Pura', 'Raça Pura')
                       .replace('No decorrer dos ram à guerra, à Wyrm ou simplesmente ao tempo. Nesta última era, existem pouquíssimos Garou de raça pura na Terra. éculos, linhagens inteiras de heróis sucumbi-',
                                'No decorrer dos séculos, linhagens inteiras de heróis sucumbiram à guerra, à Wyrm ou simplesmente ao tempo. Nesta última era, existem pouquíssimos Garou de raça pura na Terra.'))
    if title == 'Ritos':
        description = (description.replace('força do caem', 'força do caern')
                       .replace('Gliforrubro ergueu', '\n\nGliforrubro ergueu')
                       .replace('Os ritos são uma parte', '\n\nOs ritos são uma parte'))
    refs[title]['text'] = format_grades(description, grades, notes)

# Totem uses a purchase table, with several powers at the same cost.
totem_body = excerpt(6826, 6862)['text'].removesuffix(' Custo Poder')
for damaged, repaired in {
    'ensangiientada': 'ensanguentada', 'exaustdo': 'exaustão', 'Dangarinos': 'Dançarinos',
    'hoje a noite': 'hoje à noite', 'Javali: Espirais. ilenciou os': 'Javalis silenciou os Espirais.',
    'Tem um coisa': 'Tem uma coisa', 'eles jd': 'eles já', 'é aí que eles perigosos': 'é aí que eles ficam perigosos',
    'cachago': 'cachaço', 'ao torem': 'ao totem', 'todos oito pontos': 'todos os totens iniciais possuem oito pontos',
    'vínculo mais s totens iniciais possuem tação e os pontos de experiência': 'vínculo mais forte). Com a interpretação e os pontos de experiência',
    '\n\nA 123': '', 'Ao contrário de outros Antecedentes': '\n\nAo contrário de outros Antecedentes',
}.items():
    totem_body = totem_body.replace(damaged, repaired)
totem_costs = [
    f'{cost} — {excerpt(start, stop)["text"].removeprefix(f"{cost} ")}'
    for cost, start, stop in [(1, 6862, 6864), (1, 6864, 6866), (1, 6866, 6868), (2, 6868, 6870), (2, 6870, 6872), (2, 6872, 6874), (3, 6874, 6876), (4, 6876, 6878), (5, 6878, 6882)]
]
refs['Totem']['text'] = '\n\n'.join([totem_body, 'Custo por poder', *totem_costs, excerpt(6882, 6883)['text']])
index({12723: 'Forma Hominídea', 12733: 'Forma Glabro', 12762: 'Forma Crinos',
       12786: 'Forma Hispo', 12818: 'Forma Lupina'}, 12845)
refs['Pontos de Bônus'] = {'text': '\n'.join(lines[5027:5040]).strip(), 'lines': '5028–5040'}
refs['Dons iniciais'] = excerpt(7282, 7290)
# Restored against the Revised chapter and the official Totem FAQ:
# https://ru.scribd.com/document/258081242/Werewolf-the-Apocalypse-Storytellers-Handbook-1
refs['Experiência'] = {
    'text': Path(__file__).with_name('w3-experience.txt').read_text().strip(),
    'lines': '10224–10420',
}
refs['Tabela de Experiência'] = {'text': 'Atributo — nível atual × 4\nHabilidade — nível atual × 2\nNova Habilidade — 3\nDom da raça, augúrio ou tribo — nível do Dom × 3\nDom de outra raça, augúrio ou tribo — nível do Dom × 5\nFúria — nível atual\nGnose — nível atual × 2\nForça de Vontade — nível atual', 'lines': '10349–10359'}
refs['Tabela de Renome'] = {
    'text': 'Renome permanente inicial para o Posto 1 (Cliath)\n\nRagabash — 3 pontos em qualquer combinação\nTheurge — Sabedoria 3\nPhilodox — Honra 3\nGalliard — Glória 2, Sabedoria 1\nAhroun — Glória 2, Honra 1',
    'lines': '4818–4858',
}
totems = {19636: 'Avô Trovão', 19650: 'Cervo', 19662: 'Falcão', 19683: 'Pégaso', 19721: 'Fenris',
    19737: 'Grifo', 19755: 'Javali', 19775: 'Rato', 19789: 'Urso', 19815: 'Wendigo', 19838: 'Barata',
    19850: 'Coruja', 19864: 'Gralha', 19881: 'Quimera', 19893: 'Uktena', 19917: 'Unicórnio',
    19954: 'Coiote', 19968: 'Cuco', 19998: 'Raposa'}
for (start, name), end in zip(totems.items(), [*list(totems)[1:], 20023]):
    refs['Totem · ' + name] = excerpt(start if name == 'Raposa' else start + 1, end)
fetishes = [
    (20357, 1, 5, 'Flauta da Harmonia'), (20373, 1, 6, 'Pele de Símio'), (20391, 2, 5, 'Localizador de Espíritos'),
    (20397, 3, 6, 'Adaga de Dente'), (20411, 3, 7, 'Pele de Maldito'), (20423, 3, 6, 'Sinos de Capela'),
    (20433, 3, 7, 'Véu de Fobos'), (20456, 4, 8, 'Apito Espiritual'), (20472, 4, 6, 'Dissimulador'),
    (20484, 4, 6, 'Klaive'), (20507, 5, 7, 'Grã-klaive'),
]
for (start, level, gnosis, name), end in zip(fetishes, [*[row[0] for row in fetishes[1:]], 20549]):
    refs['Fetiche · ' + name] = excerpt(start if name in ('Véu de Fobos', 'Klaive') else start + 1, end, f'Nível {level} · Gnose {gnosis}.')

groups = {7355: 'Hominídeo', 7446: 'Impuro', 7553: 'Lupino', 7629: 'Ragabash', 7702: 'Theurge',
          7775: 'Philodox', 7842: 'Galliard', 7918: 'Ahroun', 7989: 'Andarilhos do Asfalto',
          8070: 'Cria de Fenris', 8152: 'Fianna', 8210: 'Filhos de Gaia', 8290: 'Fúrias Negras',
          8349: 'Garras Vermelhas', 8403: 'Peregrinos Silenciosos', 8458: 'Presas de Prata',
          8525: 'Roedores de Ossos', 8592: 'Senhores das Sombras', 8659: 'Uktena', 8730: 'Wendigo'}
levels = dict(zip(('um', 'dois', 'tres', 'quatro', 'cinco'), range(1, 6)))
gift_names = {'Halito da Wyld': 'Hálito da Wyld', 'Faro Para a Forma Verdadeira': 'Faro para a Forma Verdadeira',
              'Espirito do Pássaro': 'Espírito do Pássaro', '+ Beijo de Hélios': 'Beijo de Hélios'}
gifts = []
def index_gifts(ranges, end):
    for (start, group), stop in zip(ranges.items(), [*list(ranges)[1:], end]):
        headings = []
        for n in range(start, stop):
            match = re.search(r'(?:^|[©*])(?:[©*e] )?\s*([^()]{2,65})\([Nn][íi]vel (Um|Dois|Tr[êeé]s|Quatro|Cinco)\)\s*[:—–-]?\s*(.*)', lines[n - 1])
            if match:
                title, rank, first = match.groups()
                title = title.rsplit(' * ', 1)[-1].strip(' *©')
                headings.append((n, gift_names.get(title, title), levels[rank.lower().replace('ê', 'e').replace('é', 'e')], first))
            elif group == 'Portadores da Luz Interior' and lines[n - 1].startswith('* Sentir a Wyrm'):
                headings.append((n, 'Sentir a Wyrm', 1, 'Como o Dom dos impuros.'))
        for (n, title, level, first), boundary in zip(headings, [*[x[0] for x in headings[1:]], stop]):
            gifts.append({'id': f'{group}/{title}', 'name': title, 'group': group, 'level': level,
                          **excerpt(n + 1, boundary, first)})

index_gifts(groups, 8799)
index_gifts({19462: 'Portadores da Luz Interior'}, 19541)
ritual_index = [
    (8929, 'Ritual de Assembleia', 1), (8941, 'Ritual de Abertura de Caern', 1),
    (8973, 'A Toca do Texugo', 4), (8985, 'Ritual de Abertura da Ponte', 4),
    (9016, 'Ritual da Ravina Encoberta', 4), (9028, 'Ritual de Criação de Caern', 5),
    (9085, 'Cerimônia pelos Falecidos', 1), (9093, 'Ritual do Lobo do Inverno', 3),
    (9121, 'Ritual de Purificação', 1), (9146, 'Ritual de Contrição', 1), (9158, 'Ritual de Renúncia', 2),
    (9178, 'Ritual de Ostracismo', 2), (9188, 'Pedra de Escárnio', 2), (9205, 'Voz do Chacal', 2),
    (9215, 'A Caçada', 3), (9229, 'Ritual Satírico', 3), (9248, 'A Laceração do Véu', 4),
    (9250, 'Os Dentes Vingativos de Gaia', 5), (9270, 'Ritual de Conquista', 2),
    (9282, 'Ritual de Passagem', 2), (9305, 'Ritual de Ferimento', 1),
    (9319, 'Batismo de Fogo', 1), (9335, 'Ritual de Compromisso', 1), (9349, 'Ritual da Pedra Caçadora', 1),
    (9364, 'Ritual de Dedicação do Talismã', 1), (9378, 'Ritual de Iniciação', 2),
    (9388, 'Ritual para Despertar Espíritos', 2), (9404, 'Ritual de Conjuração', 2),
    (9441, 'Ritual de Fetiche', 3), (9449, 'Ritual de Totem', 3), (9469, 'Ritual dos Ventos Frios', 2),
    (9483, 'Ritual do Novo Despertar', 2), (9500, 'A Grande Caçada', 2), (9512, 'A Longa Vigília', 2),
    (9532, 'Hálito de Gaia', 0), (9538, 'Oração da Caçada', 0), (9551, 'Oração pela Presa', 0), (9557, 'Ritmos Ósseos', 0),
    (9565, 'Saudação à Lua', 0), (9573, 'Saudação ao Sol', 0),
]
rituals = [{'name': name, 'level': level, **excerpt(n + 1, stop,
    re.sub(r'^.*Nível (?:Um|Dois|Três|Quatro|Cinco)\s*', '', lines[n - 1]) if re.search(r'Nível ', lines[n - 1])
    else 'O lobisomem realiza este ritual em homenagem a seu espírito' if name == 'Ritmos Ósseos' else '')}
    for (n, name, level), stop in zip(ritual_index, [*[x[0] for x in ritual_index[1:]], 9583])]
# Rejoin the pieces that the OCR placed out of reading order.
for name, replacements in {
    'Força': {
        'preocu- bação': 'preocupação', 'agiientar': 'aguentar', 'cingiienta': 'cinquenta',
        'terminar... —': 'terminar...\n\n—', 'o peso. O monstro': 'o peso.\n\nO monstro',
        'pouco antes. —': 'pouco antes.\n\n—', 'de Hilda. —': 'de Hilda.\n\n—',
        'Ingrid suspirou. A Característica': 'Ingrid suspirou.\n\nA Característica',
        'ele — ,': 'ele —,',
    },
    'Aliados': {'che- gow': 'chegou', 'que 0 inimigo': 'que o inimigo'},
    'Portadores da Luz Interior': {
        'dispos- ário. Entretanto, seus hábitos introspectivos tinham lá suas desvantagens. Havi imos deles. Não tinham tantos Parentes quanto as tribos , € eram tos a auxiliar seus companheiros quando nece a pouqui simples, como os Fianna ou os Roedores de Os: ma raros': 'dispostos a auxiliar seus companheiros quando necessário. Entretanto, seus hábitos introspectivos tinham lá suas desvantagens. Havia pouquíssimos deles. Não tinham tantos Parentes quanto as tribos mais simples, como os Fianna ou os Roedores de Ossos, e eram raros',
        'qual-quer perspectiva de recuperação. O pior': 'qualquer perspectiva de recuperação.\n\nO pior',
        'seu centro. Depois': 'seu centro.\n\nDepois', 'chegaram a conclusão': 'chegaram à conclusão',
        'ancides': 'anciões', 'pass anciões dos Portadores da Luz não mudaram de idéia. ando pelo ultraje, mas os —': 'passando pelo ultraje, mas os anciões dos Portadores da Luz não mudaram de ideia.\n\n—',
        'Perdoem-nos. Desde': 'Perdoem-nos.\n\nDesde',
        'a ne trar digna do desafio da Batalha Final. Aos Garou só resta rezar para idade de se reconstruir para se mosque': 'a necessidade de se reconstruir para se mostrar digna do desafio da Batalha Final. Aos Garou só resta rezar para que',
        'Mais inform: ser encontradas no livro Werewolf Storyteller Companion. sobre os Portadores da Luz Interior podem': 'Mais informações sobre os Portadores da Luz Interior podem ser encontradas no livro Werewolf Storyteller Companion.',
    },
    'Totem · Cuco': {
        'opos puladores excepcionais': 'oposição. Por serem espias e manipuladores excepcionais',
        '“merecedores”. ção. Por serem espias e mani-': '“merecedores”.',
        'poder de pa: ta o membro': 'poder de passar despercebido. O jogador que interpreta o membro',
        'nec r despercebido. O jogador que interpreário': 'necessário',
        'terá de pa que agora submetido': 'terá de passar no teste mais uma vez e imediatamente, só que agora submetido',
        'benefício. ar no teste mais uma vez e imediatamente, só': 'benefício.',
        'tem- ios de qualquer premia: ão': 'temporários de qualquer premiação',
    },
    'Fetiche · Sinos de Capela': {
        'Nível Três e Gnose 6. Quando': 'Quando',
        'gravi- das Aparentadas, Para criar os sinos de capela, é neces: de proteção ou um espirito-tartaruga no interior de um sino tubular. rio aprisionar um espírito':
            'grávidas Aparentadas.\n\nPara criar os sinos de capela, é necessário aprisionar um espírito de proteção ou um espírito-tartaruga no interior de um sino tubular.',
    },
}.items():
    for broken, repaired in replacements.items():
        refs[name]['text'] = refs[name]['text'].replace(broken, repaired)

# Restore the reading order where the transcription alternates between columns.
for name, replacements in {
    'Manipulação': {
        'Vigia do caem.': 'Vigia do caern.',
        'vai ser molez A Manipulação': 'vai ser moleza.\n\nA Manipulação',
        'outras pess as': 'outras pessoas',
    },
    'Empatia': {
        'o pior jd': 'o pior já',
        'à deri- Melhor do que enfrentar as ondas sozinho. A Característica Empatia permite aos personagens identificar e va em águas glaciais perceber':
            'à deriva em águas glaciais. Melhor do que enfrentar as ondas sozinho.\n\nA Característica Empatia permite aos personagens identificar e perceber',
        'Vocé sente': 'Você sente',
        'Ambulantes. suntos do Coração, Detectar Mentiras,\n\nEspecializações: A Estados':
            'Ambulantes.\n\nEspecializações: Assuntos do Coração, Detectar Mentiras, Estados',
        '\n\nDDD\n\ny DJ ) )\n\nJ J)\n\nAl': '',
    },
    'Totem · Fenris': {
        'sedento de sangue e córdia.': 'sedento de sangue e não concede nem espera misericórdia.',
        ' dos adversários. o concede nem espera miseri-': ' dos adversários.',
        'inimigc s poderosos. eguidores nunca percam a': 'inimigos poderosos.',
        'exige que seus oportunidade': 'exige que seus seguidores nunca percam a oportunidade',
    },
    'Totem · Coruja': {
        'muitas vezes dotados': 'muitas vezes são dotados',
        'envolvem : tude.': 'envolvem furtividade, silêncio ou quietude.',
        ' são s, o silêncio ou a quie-': '',
        'peque-nos': 'pequenos',
    },
    'Totem · Raposa': {
        'Raposa Custo em Pontos de Antecedente: 7. Raposa': 'Custo em Pontos de Antecedente: 7.\n\nRaposa',
        'aprisiona-los': 'aprisioná-los',
        'Para confundir ainda mais os oponentes o inimigos), Rap:\n\nCaracterísticas: (que, deve-se ressaltar, nem sempre ensina confere':
            '\n\nCaracterísticas: Para confundir ainda mais os oponentes (que, deve-se ressaltar, nem sempre são inimigos), Raposa confere',
        'Manipulação. Dogma:': 'Manipulação.\n\nDogma:',
        'os membros da matilha rece-': 'os membros da matilha recebem um ponto temporário a menos em qualquer premiação de Renome por Honra.',
    },
    'Fetiche · Dissimulador': {
        '\n\nNível Quatro e Gnose 6.': '',
        'Para criar um di ma, um espírito da ilusão ou um espírito trapaceiro no interior imulador, é preciso aprisionar um fantas-':
            '\n\nPara criar um dissimulador, é preciso aprisionar um fantasma, um espírito da ilusão ou um espírito trapaceiro no interior do talismã de âmbar.',
    },
}.items():
    for broken, repaired in replacements.items():
        refs[name]['text'] = refs[name]['text'].replace(broken, repaired)

refs['Manipulação']['text'] = re.sub(
    r'ini- Expociafizações .*?migos\. Esta característica',
    'inimigos. Esta característica', refs['Manipulação']['text'], count=1, flags=re.S,
)

for passage in gifts + rituals:
    text = passage['text']
    for broken, repaired in {
        'mati- Tha': 'matilha',
        'teste de ste com seu próprio teste de Gnose. A dificulda- Gnose, e o alvo res de do Garou':
            'teste de Gnose, e o alvo resiste com seu próprio teste de Gnose. A dificuldade do Garou',
        'ouvi-\n\nLobisomen: O Apocalipse do': 'ouvido',
        'próxi-\n\nPOSTOS FRET,\n\nmo': 'próximo',
        'aca-\n\nLobisomen: O Apocalipse baram': 'acabaram',
        'temporariamen-te': 'temporariamente', 'permanentemen-te': 'permanentemente',
        'ani- selvagens': 'animais selvagens', 'ensina este Dom. mai': 'ensina este Dom.',
        'Garou lvo quando': 'Garou (salvo quando', 'provavelmente fugirdo': 'provavelmente fugirão',
        'usar este Dom à quando o está ativando ou desativando. vontade. Ele simplesmente declara': 'usar este Dom à vontade. Ele simplesmente declara quando o está ativando ou desativando.',
        'joga-dor': 'jogador', 'qual-quer': 'qualquer', 'nivel da Pelicula': 'nível da Película',
        'aca- bars se transformando': 'acabará se transformando', 'freqiiéncia': 'frequência',
        'enxer- gard': 'enxerga', 'se otientar': 'se orientar', 'em relação a visão': 'em relação à visão',
        'na nature- sível quando': 'na natureza, comem tanto quanto possível quando',
        'ensina este Dom. za, comem tanto quanto pos:': 'ensina este Dom.',
        'Nível Um são lugares muito espiritualizados e também sagra- Os caerns dos': 'Nível Um\n\nOs caerns são lugares muito espiritualizados e também sagrados',
        'empregá-lo. Isso é comumente chamado de “abrir” um caern. Não se deve': 'empregá-lo. Isso é comumente chamado de “abrir” um caern.\n\nNão se deve',
        'danos sérios para o Garou. Cada caern': 'danos sérios para o Garou.\n\nCada caern',
        'pode ass ancestrais que tombaram diante da Wyrm. A chave é forjar uma ligação com o espírito do caern. umir a forma Crinos e entoar a litania de seus dA': 'pode assumir a forma Crinos e entoar a litania de seus ancestrais que tombaram diante da Wyrm. A chave é forjar uma ligação com o espírito do caern.',
        'vencer o espírito do caern para se mos- aern u O personagem preci trar digno. O espírito do parada de dados. Sua dificuldade é igual à Gnose do personagem, a seu nível de caern como uma enquanto': 'O personagem precisa vencer o espírito do caern para se mostrar digno. O espírito do caern usa seu nível de caern como parada de dados. Sua dificuldade é igual à Gnose do personagem, enquanto',
        'agravados. 0 o resultado de uma reação Esses ferimentos físicos e espirituais antagônica de energia espiritual.': 'agravados. Esses ferimentos físicos e espirituais são o resultado de uma reação antagônica de energia espiritual.',
        'um vei- culo': 'um veículo', 'Nível Dois Este ritual': 'Nível Dois\n\nEste ritual',
    }.items():
        text = text.replace(broken, repaired)
    if passage['name'] == 'União com a Terra':
        # The OCR leaves only a fragment of the opening sentence.
        text = text[text.index('Sistema:'):].replace(
            'O Garou não pode', 'O Garou não pode sair do lugar até que todos os adversários tenham sido derrotados ou tenham fugido.', 1)
    passage['text'] = text

willpower = refs['Força de Vontade']['text']
willpower = re.sub(
    r'U Mole Fraco Incerto Hesitante Convencido .*?a suas inúmeras funções\.',
    '\n\n' + '\n'.join(
        '•' * rating + ' ' + label for rating, label in enumerate((
            'Mole', 'Fraco', 'Incerto', 'Hesitante', 'Convencido', 'Confiante',
            'Determinado', 'Controlado', 'Vontade de ferro', 'Inabalável',
        ), 1)
    ) + '\n\nA Força de Vontade talvez seja aquela testada com mais frequência devido a suas inúmeras funções.',
    willpower, count=1, flags=re.S,
)
willpower = willpower.replace('\n\nRTD A', '').replace(
    'o sentimento ário investir mais pontos não desaparece simplesmente, e é neces: de Força de Vontade para impedir a reação. Essa progre: nua',
    'o sentimento não desaparece simplesmente, e é necessário investir mais pontos de Força de Vontade para impedir a reação. Essa progressão continua',
).replace(' o conti-\n\nLobisomen: O Apocalipse\n\nDMTV AA O NO”,', '').replace(
    'às pags. 190-191. Como Recuperar Força de Vontade Os Garou',
    'às págs. 190–191.\n\nComo Recuperar Força de Vontade\n\nOs Garou',
).replace('pelas quai personagens', 'pelas quais os personagens')
recovery = [excerpt(start, start + 1)['text'] for start in (7193, 7195, 7197, 7199)]
refs['Força de Vontade'] = {'text': '\n\n'.join([willpower, *recovery]), 'lines': '7139–7199'}

# Strip the repeated running title and preserve the surrounding reading order.
for passage in [*refs.values(), *gifts, *rituals]:
    passage['text'] = re.sub(
        r'(?<=\S)\n+Lobisomen: O Apocalipse (?=[a-zà-ú])', ' ', passage['text'],
    )
    passage['text'] = re.sub(
        r'^Lobisomen: O Apocalipse(?:[ \t]+|\n*)', '', passage['text'], flags=re.M,
    ).strip()

(root / 'data/w3Book.json').write_text(json.dumps({'references': refs, 'gifts': gifts, 'rituals': rituals}, ensure_ascii=False, indent=2) + '\n')
