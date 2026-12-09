"""Creation references from the Portuguese expansions in docs/."""
import json
import re
import unicodedata
from pathlib import Path

from book_reference_layout import BookLayout

root = Path(__file__).resolve().parents[1]
files = {
    'hunter1': 'Caçador a Revanche 1ed ptbr',
    'companion': 'Caçador a Revanche 1ed Companheiro do Jogador ptbr',
    'daFae': 'Idade das Trevas Fée 1ed (Changeling Idade das Trevas)',
    'lost1': 'Changeling os Perdidos 1ed resumido ptbr',
    'promethean1': 'Prometean os Criados 1ed resumido ptbr',
    'geist1': 'Gesist os Devoradores de Pecados 1ed resumido PTBR',
}
rows = {key: (root / 'docs' / file).read_text().split('\n') for key, file in files.items()}

def key(text):
    return ''.join(c for c in unicodedata.normalize('NFD', text.lower()) if c.isalnum() or c.isspace()).strip()

def layout(lines):
    clean = [line.strip() for line in lines if not re.fullmatch(
        r'\s*(?:\d+|[~^_,]+|• (?:CAPÍTULO .+|IDADE DAS TREVAS: FÉE|DOMÍNIOS|PERSONAGENS E DRAMA) •|'
        r'Geist Devoradores de Pecados|CAÇADOR: A REVANCHE)\s*', line, re.I)]
    result = BookLayout(clean, 'expansions').format(1, len(clean) + 1)
    result = result.replace('Pré- requisitos', 'Pré-requisitos').replace('ami- gos', 'amigos')
    result = re.sub(r'\b(?:veja|consulte) p(?:ág\.|ágina) ?XX\.?', 'consulte a regra correspondente', result, flags=re.I)
    return re.sub(r'(?<=[.!?])\s+(?=(?:Custo|Sistema|Teste|Ação|Captura|Requisito|Condição prévia|Efeito|Dramática|Sucesso excepcional|Fracasso|Falha crítica|Modificadores sugeridos):)', '\n\n', result)

catalog = {edition: {'refs': {}, 'powers': []} for edition in files if edition != 'companion'}

def entry(edition, name, start, stop, source=None, first=''):
    source = source or edition
    text = layout(([first] if first else []) + rows[source][start - 1:stop - 1])
    catalog[edition]['refs'][name] = {'text': text, 'book': files[source], 'line': start}

def add_power(edition, group, level, name, start, stop, source=None, first='', **fields):
    ref = f'{group} · {name}' + (' (Companheiro)' if source == 'companion' else '')
    entry(edition, ref, start, stop, source, first)
    catalog[edition]['powers'].append(dict(id=ref, group=group, level=level, name=name, **fields))

hunter_traits = {}
for start, stop, group in [(8796,9310,'Talentos'), (9310,9862,'Perícias'), (9862,10393,'Conhecimentos')]:
    headings = [(i, rows['hunter1'][i-1].strip().title()) for i in range(start+1,stop)
                if re.fullmatch(r'[A-ZÇÁÉÍÓÚÃÕ][A-ZÇÁÉÍÓÚÃÕ ]{2,23}', rows['hunter1'][i-1].strip())
                and rows['hunter1'][i-1].strip() not in ('ATRIBUTOS','HABILIDADES','VANTAGENS','CONHECIMENTOS')]
    desired = {
        'Talentos': 'Briga Consciencia Empatia Esportes Esquiva Expressao Intimidacao Intuicao Labia Lideranca Manha Prontidao',
        'Perícias': 'Armas Brancas|Armas de Fogo|Conducao|Demolicoes|Empatia com Animais|Etiqueta|Furtividade|Oficios|Performance|Seguranca|Sobrevivencia|Tecnologia',
        'Conhecimentos': 'Academicos|Burocracia|Ciencia|Computador|Direito|Financas|Investigacao|Linguistica|Medicina|Ocultismo|Pesquisa|Politica',
    }[group].split('|' if group != 'Talentos' else ' ')
    accents = dict(zip('Briga Empatia Esportes Esquiva Expressao Intimidacao Labia Lideranca Manha Prontidao Conducao Oficios Seguranca Sobrevivencia Academicos Ciencia Financas Investigacao Linguistica Consciencia Intuicao Demolicoes Politica'.split(),
                       'Briga Empatia Esportes Esquiva Expressão Intimidação Lábia Liderança Manha Prontidão Condução Ofícios Segurança Sobrevivência Acadêmicos Ciência Finanças Investigação Linguística Consciência Intuição Demolições Política'.split()))
    headings = [(i, next(item for item in desired if key(item)==key(name))) for i,name in headings if key(name) in [key(item) for item in desired]]
    hunter_traits[group] = [accents.get(name, name) for name in desired]
    for (i,name), end in zip(headings,[*[i for i,_ in headings[1:]],stop]):
        entry('hunter1', accents.get(name,name), i+1,end)
catalog['hunter1']['skills'] = hunter_traits

paths = ['Inocência','Martírio','Redenção','Visão','Defesa','Julgamento','Vingança']
for source, ranges, groups in [
    ('hunter1',[13166,13366,13650,13936,14301,14595,14871,15100],paths),
    ('companion',[13813,14208,14548,14896,15242,15738,16064,16383,16722,17037],
     paths[:3]+['Desviante','Solidão']+paths[3:]),
]:
    for group, start, stop in zip(groups,ranges,ranges[1:]):
        headings = []
        for i in range(start,stop):
            row = rows[source][i-1].strip()
            if match := re.fullmatch(r'(•{1,5}) ([A-ZÇÁÉÍÓÚÃÕÂÊÔÜ -]{3,45})',row):
                headings.append((i, len(match[1]),match[2].title()))
        for (i,level,name),end in zip(headings,[*[i for i,_,_ in headings[1:]],stop]):
            repairs = {'Proteçao':'Proteção','Revelaçao':'Revelação','Devastaçao':'Devastação','Retaliaçao':'Retaliação','Probacao':'Provação',
                       'Augurio':'Augúrio','Campeao':'Campeão','Equilibrio':'Equilíbrio','Nevoa':'Névoa','Advertencia':'Advertência',
                       'Vigilancia':'Vigilância','Anatema':'Anátema','Confissao':'Confissão','Explosao':'Explosão','Arpao':'Arpão',
                       'Provaçao':'Provação','Musa De Chamas':'Musa de Chamas','Sorte De Tolo':'Sorte de Tolo','Caminhar Pelo Fogo':'Caminhar pelo Fogo'}
            add_power('hunter1',group,level,repairs.get(name,name),i+1,end,source,optional=source=='companion')
        if source == 'hunter1' and headings: entry('hunter1',group,start,headings[0][0])
for name,start,stop in zip(['Defensor','Inocente','Juiz','Mártir','Redentor','Vingador','Visionário'],
        [4858,5021,5202,5376,5533,5731,5921],[4970,5147,5331,5506,5701,5901,6093]):
    entry('hunter1',name,start,stop)
for title,start,stop in [('Desgarrado',2795,3045),('Eremita',1185,1260),('Opções do Companheiro',13769,13813),('Kiswah',10575,10804)]:
    entry('hunter1',title,start,stop,'companion')
kiswah=[]
for i in range(17037,17630):
    if m:=re.match(r'^PILAR .+? \(([^)]+)\) ([1-5]) [–-] (.+)$',rows['companion'][i-1]):
        kiswah.append((i,key(m[1]),int(m[2]),m[3].strip().title()))
kiswah_paths={'visionario':'Visão','vinganca':'Vingança','julgamento':'Julgamento','defesa':'Defesa','inocencia':'Inocência','redencao':'Redenção'}
for (i,group,level,name),stop in zip(kiswah,[*[row[0] for row in kiswah[1:]],17619]):
    if group in kiswah_paths: add_power('hunter1',kiswah_paths[group],level,name,i+1,stop,'companion',optional=True,kiswah=True)
hunter_bg='Aliados|Arsenal|Contatos|Destino|Espectadores|Exposição|Fama|Influência|Mentor|Patrono|Recursos'.split('|')
hunter_attrs='Força|Destreza|Vigor|Carisma|Manipulação|Aparência|Percepção|Inteligência|Raciocínio'.split('|')
for names,a,b in [(hunter_bg,10413,11085),(hunter_attrs,8372,8760)]:
    matches=[(i,n) for i in range(a,b) for n in names if key(rows['hunter1'][i-1])==key(n)]
    for (i,n),end in zip(matches,[*[i for i,n in matches[1:]],b]): entry('hunter1',n,i+1,end)
for n,a,b in [('Criação',6438,6470),('Virtudes',7048,7106),('Limiares',7106,7174),('Pontos de Bônus',6596,6605),
              ('Experiência',12688,12809),('Convicção',11130,11315),('Força de Vontade',11085,11130),('Natureza',6885,6938),('Comportamento',6870,6920)]:
    entry('hunter1',n,a,b)
archetypes='Arquiteto|Autocrata|Bon Vivant|Celebrante|Comediante|Conformista|Criança|Cuidador|Diretor|Esperto|Fanático|Galante|Jogador|Malandro|Pedagogo|Penitente|Perfeccionista|Ranzinza|Rebelde|Sobrevivente|Sonhador|Tradicionalista|Valentão|Viciado'.split('|')
companion_archetypes='Adepto|Analista|Artista|Cético|Conselheiro|Crente|Cruzado|Curandeiro|Demagogo|Estoico|Excêntrico|Exemplo|Explorador|Evangelista|Ganancioso|Imparcial|Intrometido|Máquina|Masoquista|Modelo|Monstro|Negociador|Otimista|Professor|Provedor|Soldado|Vigilante'.split('|')
companion_skills={
    'Talentos': ['Potência Muscular','Resistência','Saque Rápido'],
    'Perícias': ['Armadilhas','Construção','Disfarce','Tortura','Venenos'],
    'Conhecimentos': ['Controle Corporal','Localidade','Subcultura','Tática'],
}
companion_bg='Alma Gêmea|Arquivo|Banco de Dados|Calma sob Pressão|Companheiro Animal|Confraria|Culto|Exposição Contínua|Fortaleza|Fúria|Nervos de Aço|Normalidade|Peão|Raízes|Vontade de Ferro'.split('|')
catalog['hunter1'].update(companionArchetypes=companion_archetypes, companionSkills=companion_skills, companionBackgrounds=companion_bg)
for source,a,b,names in [
    ('hunter1',8065,8354,archetypes),('companion',10932,11444,companion_archetypes),
    ('companion',11444,12454,sum(companion_skills.values(),[])),('companion',12454,13712,companion_bg),
]:
    headings=[(i,n) for i in range(a,b) for n in names if key(rows[source][i-1]) == key(n)]
    for (i,n),end in zip(headings,[*[i for i,n in headings[1:]],b]): entry('hunter1',n,i+1,end,source)

for group,start,stop in [('Dia',11482,12292),('Noite',12292,13108),('Aurora',13108,13953),('Crepúsculo',13953,14693)]:
    headings=[]
    level=0
    for i in range(start,stop):
        row=rows['daFae'][i-1].strip()
        if match:=re.fullmatch(r'Truques de Nível (Um|Dois|Três|Quatro|Cinco)',row):
            level=['Um','Dois','Três','Quatro','Cinco'].index(match[1])+1
        elif level and re.match(r'^(?:Falhas Críticas|Desatar |Exemplos de Falha)',row):
            headings.append((i,0,'',''))
            break
        elif level and (m:=re.match(r'^• ([^:•]{3,68}):\s*(.*)',row)) and not row.isupper():
            headings.append((i,level,m[1],m[2]))
    entry('daFae',group,start,headings[0][0] if headings else stop)
    for (i,l,n,first),end in zip(headings,[*[i for i,*_ in headings[1:]],stop]):
        if l: add_power('daFae',group,l,n,i+1,end,first=first)
for n,a,b in [('Criação',7306,7366),('Brumas',7614,7627),('Tecitura',7614,7627),('Truques',7639,7669),('Domínios',10010,10160),
              ('Ecos',9773,9881),('Aspectos menores',9174,9278),('Aspectos maiores',9278,9390),
              ('Trocados',6701,6755),('Primogênitos',6755,6777),('Inanimae',6777,6809),
              ('Primavera',5372,5388),('Verão',5388,5401),('Outono',5401,5419),('Inverno',5419,5430),('Solstício',5430,5451),
              ('Tino',7775,7812),('Grimório',7880,7923),('Pontos de Bônus',7458,7468),('Qualidades e Defeitos',8381,8416)]:
    entry('daFae',n,a,b)

prom_groups=['Alquimicus','Corporeum','Engano','Inquietação','Eletrificação','Mesmerizar','Metamorfose','Sensorium','Vitalidade','Vulcanus']
prom_bounds=[2286,2534,2772,3057,3441,3729,4187,4695,5114,5562,5970]
for group,start,stop in zip(prom_groups,prom_bounds,prom_bounds[1:]):
    headings=[]
    for i in range(start+1,stop):
        if m:=re.fullmatch(r'([^:]{3,72}?)\s*\(\s*((?:[•●]\s*){1,5})\)\s*',rows['promethean1'][i-1].strip()):
            headings.append((i,m[1].strip(),len(re.sub(r'\s','',m[2]))))
    entry('promethean1',group,start+1,headings[0][0] if headings else stop)
    for (i,name,level),end in zip(headings,[*[i for i,_,_ in headings[1:]],stop]):
        add_power('promethean1',group,level,name,i+1,end)
for name,start,stop in [('Frankenstein',212,259),('Galateia',259,304),('Osíris',304,364),('Tammuz',364,414),('Ulgan',414,464),
                        ('Carne Efêmera',1985,2025),('Aparência Mesmerizante',2025,2057),('Revivificação',2057,2103),
                        ('Resistência Profana',2103,2137),('Força Profana',2137,2166),('Aurum',1558,1565),('Cuprum',1565,1572),('Ferrum',1572,1577),('Mercurius',1577,1582),('Stannum',1582,1589),('Centimani',1590,1594),
                        ('Criação',7775,7784),('Azoth',480,571),('Pyros',635,728),('Transmutações',2167,2246),('Experiência',7545,7620)]:
    entry('promethean1',name,start,stop)

# The condensed Lost file joins several separate paragraphs and clause headings on one physical line.
lost_groups = [
('Fumaça','Os passos errantes|Sem rastros|Shadowpatch|Murkblur|Luz tímida'),
('Espinhos e Rosas','Mordida das presas de madeira|Erva sanguessuga|Rota das roseiras espinhentas|Escudo de Espinhos|Barreira de cerca viva'),
('Espelho','Reflexões do Passado|Olhar rápido de um Espelho distante|O Aperto da reflexão|Passar pelo espelho|Roubar o reflexo Sólido'),
('Bestas','falar as linguas dos Pássaros e dos Lobos|Os Sensos Aguçados das bestas|Flauta do chamado das bestas|Passo rápido dos animais|Capa da Forma volumosa do urso'),
('Guarida','Localizar o transgressor|O Truque de Aranha fiandeira|O Ardil do cuco|Abençoando a toca|Desmoronando a Entrada'),
('Trevas','Medo rastejante|As Distrações Sutis da noite|Bálsamo do sono indespertável|Benefício da fuga da aranha|Toque do temor paralisante'),
('Sombra e Espírito','Presença fantasmagórica|Companheiro pavoroso|Intercessão assombrosa|Despertar os Mortos|Abrindo o Portão negro'),
('Elementos','Capa dos Elementos|Armadura da furia dos elementos|Controle Elementos|Chamando o Elemento|Tornar-se a Fundação primitiva'),
('Comunhão','Sentir o Elemento|Voz primordial|Conexão distante|Servo Elemental|Aliado elemental'),
('Pedra','Poder da terrível brutalidade|O golpe devastador do ogro|Exibição do Poder Grandioso|O saudável Banquete glutônico|A terrível vingança da raiva vermelha'),
('Juramento e Punição','O Pulo de Sete leguas do perseguidor|Sentir os votos quebrados|Perseguidor inexorável|Perseguição incansável|Vingança cruel'),
('Artífice','Fascinação do breve Conserto|O Toque da Ira do trabalhador|A benção da Perfeição|Olhar destrutivo|A oficina Tatterdemalion'),
('Animação','Toque instruído|Perícias imediatas|Comunhão inanimada|Dispositivo animado|Comandar o Inanimado'),
('Vanglória','Máscara da Superioridade|Canções Distantes de Arcádia|Esplendor da Proteção divina|Manto de Beleza Terrível|Palavras de Recordações Nunca Vividas'),
('Separação','Ande Ligeiramente|Evasão de Correntes|Quebrando barreiras|Proteção elegante|Glória de fantasma'),
('Primavera Fugaz','O Olho do Cupido|Crescimento da Hera|O Estranho facete da Wyrd|O Presente de Pandora|Despertando o Faerie Interno'),
('Força da Primavera','Fonte de Inspiração|O Presente das fabulas|Golpe comovente|Esporeie a Multidão|Verdejante Coração'),
('Primavera Eterna','O dom do sopro morno|O Beijo do novo amor|Calor do Sangue|O Nascimento de ontem|Mãe de Todas as Mortes'),
('Verão Fugaz','Senso da balança|Goblin Malignance|Língua da inimizade|Olhos de pôr-do-sol|As Chamas do Verão'),
('Verão Castigador','Olhar causticante|Batalha luminosa|Coroa da ira do Fogo|O malevolente ataque do sol de verão|Terra chamuscada'),
('Verão Eterno','Filho do Forno|O Coração de Ulf|Aperto do meio-dia|Revelação do solstício|O Olhar aterrorizante de Deus'),
('Outono Fugaz','Intuição das Bruxas|O Conto de Baba Yaga|Coração do Antlion|Cheiro da Colheita|Mien de Baba Yaga'),
('Outono Encantado','O olhar do feiticero|Susurro das tumbas|A Sabedoria do ferreiro|Ordem de Arcadia|A Honestidade do trangressor de juramentos'),
('Outono Eterno','O último suspiro de Isaac|Clarão murchante|Irmão ao Ágüe|Montando as Folhas cadentes|Lágrimas do Outono'),
('Inverno Fugaz','A sabedoria do Dragão|Nó corrediço dos sonhos|Faces na Água|Campos baldios, Colheita vazia|Toda Tristeza é como uma Jóia'),
('Tristeza do Coração Congelado','Um Mero Recipiente para Perda|O medo não é Nada|Aflição é mais Forte que Morte|Greve de remorso|Uma Mão Fria no Coração'),
('Inverno Eterno','O sopro de Jack|Toque de Inverno|Cavalgando os ossos do Diabo|Queda das geleiras|O Paraíso das bruxas'),
('Goblin','A barganha do atirador|A adivinhação insana|Entrada justa|O Ouro de tolo|Fardo da Vida|Dano demorado|Espelho, espelho|Oleo real|Boa e má sorte|Chamado para a caça|Perdido e Achado'),
]
lost_slice='\n'.join(rows['lost1'][364:611])
headings=[]
for group,names in lost_groups:
    for n in names.split('|'):
        if m:=re.search(re.escape(n)+r'\s*\(([•●]{1,5})\)',lost_slice,re.I):
            headings.append((m.start(),m.end(),group,n,len(m[1])))
for (start,body,group,n,l),end in zip(sorted(headings),[*[h[0] for h in sorted(headings)[1:]],len(lost_slice)]):
    corrected = {'Shadowpatch':'Manto de Sombra', 'Murkblur':'Véu de Penumbra',
                 'Goblin Malignance':'Malícia Goblin', 'Coração do Antlion':'Coração da Formiga-Leão',
                 'Mien de Baba Yaga':'Semblante de Baba Yaga', 'Controle Elementos':'Controlar os Elementos',
                 'A oficina Tatterdemalion':'A Oficina dos Trapos', 'Oleo real':'Óleo Real',
                 'falar as linguas dos Pássaros e dos Lobos':'Falar as Línguas dos Pássaros e dos Lobos'}
    name=corrected.get(n,n[0].upper()+n[1:])
    data=catalog['lost1']
    ref=f'{group} · {name}'
    description=lost_slice[body:end]
    description=re.split(r'\bContratos (?:da|de|do|das|dos|Elementais|goblin)\b(?=.{0,55}$)',description)[0]
    data['refs'][ref]={'text':layout(description.split('\n')),'book':files['lost1'],'line':365+lost_slice[:start].count('\n')}
    data['powers'].append(dict(id=ref,group=group,level=l,name=name))
lost_kiths=[
('Dorso Largo','Broadback'),('Coração de Caçador','Hunterheart'),('Corredor Veloz','Runnerswift'),('Escalador Inquieto','Skitterskulk'),
('Pele de Nadador','Swimmerskin'),('Olhos Claros','Cleareyes'),('Amigo Leal','Truefriend'),
('Guardião dos Túmulos','Gravewight'),('Dedo de Sanguessuga','Leechfinger'),('Rastejador de Túneis','Tunnelgrub'),
('Nascido da Lua','Moonborn'),('Mão de Navalha','Razorhand'),('Sussurrante','Whisperwisp'),
('Tocado pelo Ar','Airtouched'),('Manequim','Manikin'),('Pele de Neve','Snowskin'),('Nascido da Água','Waterborn'),
('Sangue de Madeira','Woodblood'),('Marcado pela Poluição','Blightbent'),('Relâmpago Vivo','Levinquick'),
('Iluminado','Iluminados'),('Dançarino','Dançarino'),('Dracônico','Draconico'),('Musa','Musa'),('Tesouro','Treasured'),
('Ciclope','Cyclopean'),('Caminhante Distante','Farwalker'),('Gigantesco','Gargantuan'),('Devorador','Gristlegrinder'),
('Ossos de Pedra','Stonebones'),('Brutamontes','Bloodbrute'),('Cervejeiro','Cervejeiro'),('Mordomo','Chatelaine'),
('Cirurgião','Chirurgeon'),('Jogador','Gameplayer'),('Oráculo','Oráculo'),('Soldado','Soldados'),('Ferreiro','Smith'),
('Andarilho da Mata','Woodwalker'),('Autor','Autor'),('Serviçal','drudge'),
]
kith_source='\n'.join(rows['lost1'][183:260])
kith_positions=[]
for name,alias in lost_kiths:
    if m:=re.search(r'\b'+re.escape(alias)+r'\s*[—–-]\s*',kith_source,re.I):
        kith_positions.append((m.start(),m.end(),name))
kith_positions.sort()
for (start,body,name),end in zip(kith_positions,[*[i for i,_,_ in kith_positions[1:]],len(kith_source)]):
    paragraph=re.split(r'\n(?:Benção:|Maldição:|Kiths|Elementais Elementais|Fairest:|Ogros:|Wizened Os)',kith_source[body:end],1)[0]
    catalog['lost1']['refs'][name]={'text':layout(paragraph.split('\n')),'book':files['lost1'],'line':184+kith_source[:start].count('\n')}
for n,a,b in [('Bestiais',185,196),('Noturnos',200,212),('Elementais',213,225),('Belíssimos',226,237),
              ('Ogros',238,248),('Sábios',249,261),('Primavera',102,123),('Verão',123,133),('Outono',133,145),('Inverno',145,154),
              ('Wyrd',261,266),('Glamour',275,309),('Claridade',330,349),('Contratos',364,369),('Manto',353,360)]:
    entry('lost1',n,a,b)

geist_ranges=[('Ossário',8422,9474),('Membrana',9474,10162),('Maldição',10162,10871),('Marionete',10871,11845),
              ('Oráculo',11845,12640),('Fúria',12640,13077),('Mortalha',13077,13771)]
for n,a,b in geist_ranges:
    entry('geist1',n,a,min(a+43,b))
    markers=[]
    for i in range(a,b):
        line=rows['geist1'][i-1].strip()
        if len(line)<65 and re.match(r'^(?:O |A )?(?:Oss.rio|Membrana|Maldi..o|Marionete|Or.culo|F.ria|Mortalha)\s',line,re.I) and re.search('[•●]',line):
            markers.append(i)
    for i,stop in zip(markers,[*markers[1:],b]):
        name=rows['geist1'][i-1].strip()
        entry('geist1',f'{n} · linha {i} · {name}',i+1,stop)
for n,a,b in [('Destroçados',2407,2412),('Silenciosos',2412,2417),('Presas',2417,2421),('Enfermos',2421,2424),('Esquecidos',2424,2429),
              ('Criação',2696,2781),('Chaves',2504,2544),('Psique',2429,2468),('Plasma',2614,2640),('Sinergia',2570,2614),('Cerimônias',6204,6245),('Experiência',2775,2791)]:
    entry('geist1',n,a,b)
ceremonies=[]
for i in range(13772,15600):
    if m:=re.fullmatch(r'([^():]{2,75})\s*\(\s*((?:[•●]\s*){1,5})\)',rows['geist1'][i-1].strip()):
        ceremonies.append((i,m[1].strip(),len(m[2].replace(' ',''))))
for (i,n,l),b in zip(ceremonies,[*[i for i,_,_ in ceremonies[1:]],15600]):
    add_power('geist1','Cerimônias',l,'Consertando as Moedas Mortais' if n=='tais' else n,i+1,b)

fae_traits=[]
for i in range(8404,8748):
    if m:=re.match(r'^(.+?) \((Qualidade/Defeito|Qualidade|Defeito) de ([1-7](?: (?:a|ou|e) [1-7])*) pontos?',rows['daFae'][i-1]):
        options=[int(v) for v in re.findall(r'[1-7]',m[3])]
        if ' a ' in m[3]: options=list(range(options[0],options[-1]+1))
        values=(options if 'Qualidade' in m[2] else [])+([-v for v in options] if 'Defeito' in m[2] else [])
        fae_traits.append((i,m[1],values))
for (i,n,values),end in zip(fae_traits,[*[i for i,_,_ in fae_traits[1:]],8748]):
    entry('daFae',n,i+1,end)
catalog['daFae']['traits']=[dict(name=n,values=values) for _,n,values in fae_traits]
for n,a,b in [('Experiência',10185,10212),('Herança · Trocados',4980,5004),('Herança · Primogênitos',5137,5178),
              ('Herança · Inanimae',5310,5344),('Posses',7929,8018),('Biblioteca',8018,8068),('Juramentos',8068,8111),
              ('Séquito',8111,8175),('Sprites',8175,8357),('Tesouros',8357,8381)]:
    entry('daFae',n,a,b)
for n,a,b in [('Elpis',1594,1640),('Memória Residual',1640,1690),('Reputação',1690,1730),('Cadáver Fresco',1730,1740),
              ('Ácido Estomacal',1740,1759),('Cérebro Bom',1759,1771),('Horroroso de Qualquer Maneira',1771,1782),
              ('Impermeável',1782,1797),('Objeto Azótico',1797,1839),('Pastor',1839,1872),('Peregrino',1872,1893)]:
    entry('promethean1',n,a,b)
def lost_inline(name, first, last, start_marker='', stop_marker=''):
    text = '\n'.join(rows['lost1'][first - 1:last])
    if start_marker:
        text = text[text.index(start_marker):]
    if stop_marker:
        text = text[:text.index(stop_marker)]
    catalog['lost1']['refs'][name] = {'text': layout(text.splitlines()), 'book': files['lost1'], 'line': first}

lost_inline('Claridade',330,348,stop_marker='Vantagens Benevolência da corte')
lost_inline('Benevolência da Corte',348,351,'Benevolência da corte (• para •••••)','Colheita (•')
lost_inline('Colheita',351,352,'Colheita (• para •••••)','Manto (•')
lost_inline('Manto',352,359,'Manto (• a •••••)','Identidade nova (•,')
lost_inline('Identidade Nova',359,360,'Identidade nova (•,','tokien (•+)')
entry('lost1','Vazio',95,96)
for edition,data in catalog.items():
    (root/'data'/f'{edition}Book.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
