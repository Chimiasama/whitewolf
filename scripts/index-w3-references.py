"""Index the reviewed ranges in docs/Lobisomem3edPTBR."""
import json
import re
from pathlib import Path

from book_reference_layout import BookLayout, WORD

root = Path(__file__).resolve().parents[1]
lines = (root / 'docs/Lobisomem3edPTBR').read_text().splitlines()
words = {word.casefold() for line in lines for word in WORD.findall(line)[1:-1]}
refs = {}

def excerpt(start, end, first=''):
    rows = []
    for line in [first, *lines[start - 1:end - 1]]:
        line = line.strip()
        if not line or re.fullmatch(r'=== Página \d+ ===|\d+|\|+|\[Página com imagem\]|[.oO©* ]{1,8}', line):
            continue
        if re.match(r'(?:Cap.tulo (?:Tr.s|Quatro|Cinco)|Lobisom[em]+: O Apocalipse|Apêndice: Aliados)', line):
            continue
        line = re.sub(r'\b([^\W\d_]{2,})- ([^\W\d_]+)', lambda m:
                      m[1] + m[2] if (m[1] + m[2]).casefold() in words else m[0], line)
        rows.append(line)
    layout = BookLayout(rows, 'w3')
    layout.words = words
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
refs['Filhos de Gaia']['text'] = 'Por constituírem a mais moderada das tribos, os Filhos de Gaia se consideram mediadores e defensores da humanidade.\n\n' + refs['Filhos de Gaia']['text']
refs['Portadores da Luz Interior'] = excerpt(19414, 19461)
index({2478: 'Acessos de Loucura', 2482: 'Albino', 2486: 'Alopécico', 2492: 'Cego', 2496: 'Convulsões',
       2500: 'Corcunda', 2504: 'Cornos', 2517: 'Couro Duro', 2521: 'Doença Debilitante',
       2525: 'Membro Atrofiado', 2529: 'Sem Cauda', 2533: 'Sem Olfato', 2537: 'Sistema Imunológico Fraco'}, 2541)
index({5375: 'Força', 5405: 'Destreza', 5423: 'Vigor', 5450: 'Carisma', 5482: 'Manipulação',
       5539: 'Aparência', 5575: 'Percepção', 5600: 'Inteligência', 5614: 'Raciocínio'}, 5642)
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
index({12723: 'Forma Hominídea', 12733: 'Forma Glabro', 12762: 'Forma Crinos',
       12786: 'Forma Hispo', 12818: 'Forma Lupina'}, 12845)
refs['Pontos de Bônus'] = {'text': '\n'.join(lines[5027:5040]).strip(), 'lines': '5028–5040'}
refs['Dons iniciais'] = excerpt(7282, 7290)
refs['Experiência'] = excerpt(10303, 10348)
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
(root / 'data/w3Book.json').write_text(json.dumps({'references': refs, 'gifts': gifts, 'rituals': rituals}, ensure_ascii=False, indent=2) + '\n')
