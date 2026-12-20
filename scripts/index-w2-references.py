"""Extract the creation references from docs/Lobisomem2edPTBR."""
import json
import re
from pathlib import Path

from book_reference_layout import BookLayout, WORD

root = Path(__file__).resolve().parents[1]
lines = (root / 'docs/Lobisomem2edPTBR').read_text().splitlines()
book_words = {word.casefold() for line in lines for word in WORD.findall(line)[1:-1]}
levels = dict(zip(('Um', 'Dois', 'Três', 'Quatro', 'Cinco'), range(1, 6)))
levels.update({str(n): n for n in range(1, 6)})
implicit_gift_levels = {
    'Gerar Ignorância': 2, 'Odor Repugnante': 2, 'Sentidos Cibernéticos': 2, 'Boneco Vodu': 5,
}
gift_groups = {
    9692: 'Hominídeo', 9840: 'Impuro', 9971: 'Lupino',
    10100: 'Ragabash', 10243: 'Theurge', 10404: 'Philodox',
    10544: 'Galliard', 10706: 'Ahroun', 10856: 'Fúrias Negras',
    10947: 'Roedores de Ossos', 11074: 'Filhos de Gaia', 11146: 'Fianna',
    11247: 'Cria de Fenris', 11346: 'Andarilhos do Asfalto', 11443: 'Garras Vermelhas',
    11517: 'Senhores das Sombras', 11624: 'Peregrinos Silenciosos', 11710: 'Presas de Prata',
    11789: 'Portadores da Luz Interior', 11885: 'Uktena', 11984: 'Wendigo',
}


def excerpt(start, end, first=None, skip=None):
    rows = ([first] if first else []) + [
        line.replace('\x97', '—').replace('\x93', '“').replace('\x94', '”')
        for number, line in enumerate(lines[start - 1:end - 1], start)
        if (skip is None or number not in skip) and line.strip() and not re.fullmatch(
            r'\d+|\d+ Lobisomem: O Apocalipse|Capítulo (Cinco|Seis|Oito):.*|Apêndice', line.strip())
    ]
    layout = BookLayout(rows, 'w2')
    layout.words = book_words
    text = layout.format(1, len(rows) + 1)
    return {'text': text, 'lines': f'{start}–{end - 1}'}


def ranges(starts, end):
    for (start, name), next_start in zip(starts.items(), [*list(starts)[1:], end]):
        yield start, next_start, name


references = {}
def index(starts, end):
    for start, stop, name in ranges(starts, end):
        references[name] = excerpt(start + 1, stop)

index({6800: 'Hominídeo', 6836: 'Impuro', 6952: 'Lupino'}, 6992)
index({7034: 'Ragabash', 7085: 'Theurge', 7134: 'Philodox',
       7180: 'Galliard', 7218: 'Ahroun'}, 7259)
index({7307: 'Fúrias Negras', 7365: 'Roedores de Ossos', 7435: 'Filhos de Gaia', 7503: 'Fianna',
       7572: 'Cria de Fenris', 7668: 'Andarilhos do Asfalto', 7770: 'Garras Vermelhas',
       7842: 'Senhores das Sombras', 7925: 'Peregrinos Silenciosos', 7995: 'Presas de Prata',
       8088: 'Portadores da Luz Interior', 8177: 'Uktena', 8265: 'Wendigo'}, 8344)
index({
    8367: 'Força', 8386: 'Destreza', 8406: 'Vigor', 8430: 'Carisma',
    8450: 'Manipulação', 8487: 'Aparência', 8530: 'Percepção', 8556: 'Inteligência', 8587: 'Raciocínio',
    8636: 'Prontidão', 8660: 'Esportes', 8679: 'Briga', 8699: 'Esquiva', 8720: 'Empatia',
    8743: 'Expressão', 8760: 'Intimidação', 8780: 'Impulso Primitivo', 8808: 'Manha', 8827: 'Lábia',
    8857: 'Empatia com Animais', 8879: 'Condução', 8898: 'Etiqueta', 8917: 'Armas de Fogo',
    8937: 'Liderança', 8958: 'Armas Brancas', 8978: 'Atuação', 9001: 'Reparos', 9022: 'Furtividade',
    9035: 'Sobrevivência', 9072: 'Computador', 9090: 'Enigmas', 9116: 'Investigação', 9132: 'Direito',
    9147: 'Lingüística', 9164: 'Medicina', 9184: 'Ocultismo', 9205: 'Política', 9222: 'Ritos',
    9243: 'Ciências', 9283: 'Aliados', 9310: 'Contatos', 9335: 'Fetiche', 9352: 'Parentes',
    9369: 'Mentor', 9391: 'Vida Passada', 9439: 'Raça Pura', 9469: 'Recursos', 9500: 'Rituais',
    9516: 'Totem',
}, 9584)
index({13782: 'Fúria', 13927: 'Gnose', 14018: 'Força de Vontade', 14126: 'Vitalidade'}, 14184)
index({16073: 'Experiência'}, 16216)
references['Raça'] = excerpt(6766, 6800)
references['Augúrio'] = excerpt(6993, 7034)
references['Tribo'] = excerpt(7260, 7307)
references['Dons iniciais'] = excerpt(9585, 9609)
references['Renome'] = excerpt(13574, 13617)
index({13617: 'Glória', 13632: 'Honra', 13661: 'Sabedoria', 13729: 'Posto'}, 13782)
references['Tabela de Renome'] = excerpt(16913, 16949)
references['Tabela de Experiência'] = {'text': '\n'.join(lines[16202:16211]).replace('Dom de outro Nível de Dom x 5\nraça/augúrio/tribo', 'Dom de outro raça/augúrio/tribo · Nível de Dom x 5'), 'lines': '16203–16211'}
index({18601: 'Forma Hominídea', 18609: 'Forma Glabro', 18639: 'Forma Crinos',
       18659: 'Forma Hispo', 18680: 'Forma Lupina'}, 18711)
for number in range(21473, 21800):
    if re.match(r'^Custo de Antecedentes: \d', lines[number - 1]):
        name = next(lines[n - 1] for n in range(number - 1, number - 8, -1)
                    if lines[n - 1].strip() and not lines[n - 1].isdigit()
                    and not lines[n - 1].startswith(('Capítulo', 'Apêndice')))
        end = next((n - 1 for n in range(number + 1, 21804)
                    if lines[n - 1].startswith('Custo de Antecedentes:')), 21803)
        end = next((n for n in range(number, end) if lines[n - 1].startswith(('Totens de ', 'Existem muitos outros totens'))), end)
        references['Totem · ' + name.replace('Uniocórnio', 'Unicórnio')] = excerpt(number, end)
for number in range(22431, 22540):
    if re.match(r'^Nível \d, Gnose', lines[number - 1]):
        end = next((n - 1 for n in range(number + 1, 22580)
                    if lines[n - 1].startswith(('Nível ', 'Talens'))), 22548)
        references['Fetiche · ' + lines[number - 2]] = (
            excerpt(number, 22589, skip=range(22541, 22573)) if number == 22533 else excerpt(number, end)
        )
references['Pontos de Bônus'] = {'text': '\n'.join(lines[6300:6307]), 'lines': '6301–6307'}

for match in re.finditer(r'^· ([^:\n]+): (.*)', '\n'.join(lines[6888:6951]), re.M):
    name, first = match.groups()
    start = 6889 + '\n'.join(lines[6888:6951])[:match.start()].count('\n')
    end = next((n for n in range(start + 1, 6952) if lines[n - 1].startswith('· ')), 6952)
    references[name] = excerpt(start + 1, end, first)

gifts = []
for start, end, group in ranges(gift_groups, 12110):
    section = '\n'.join(lines[start:end - 1])
    explicit = re.finditer(
        r'^(?:·[ \t]*|(?=Fraquezas Fatais|Sentir Magia))([^\n(]+(?:\n[^\n(]+)?)'
        r'\s*\(Nível\s+(Um|Dois|Três|Quatro|Cinco|[1-5])\)\s*[\x97—–-]?[^\S\n]*(.*)', section, re.M)
    implicit = re.finditer(r'^· (' + '|'.join(implicit_gift_levels) + r')() \x97 (.*)', section, re.M)
    titles = sorted([*explicit, *implicit], key=lambda match: match.start())
    for item, following in zip(titles, [*titles[1:], None]):
        name, level, first = item.groups()
        number = start + 1 + section[:item.start()].count('\n')
        stop = start + 1 + section[:following.start()].count('\n') if following else end
        gifts.append({'id': f'{group}/{" ".join(name.split())}', 'name': ' '.join(name.split()),
                      'group': group, 'level': levels[level] if level else implicit_gift_levels[name], **excerpt(number + item[0].count('\n') + 1, stop, first)})

rituals = []
for number in range(12294, 13476):
    match = re.fullmatch(r'(?:Nível )?(Um|Dois|Três|Quatro|Cinco)', lines[number - 1].strip())
    if match and lines[number - 2][0:1].isupper():
        rituals.append((number - 1, lines[number - 2], levels[match[1]]))
rituals.append((13346, 'Ritual do Novo Despertar', 2))
rituals.sort()
minors = ('Ritmos Ósseos', 'Hálito de Gaia', 'Saudação da Lua', 'Saudação do Sol', 'Oração da Caçada', 'Oração pela Presa')
rituals.extend((n, lines[n - 1], 0) for n in range(13475, 13580) if lines[n - 1] in minors)
rituals = [{'name': name, 'level': level, **excerpt(start + (1 if level == 0 or start == 13346 else 2), stop)}
           for (start, name, level), stop in zip(rituals, [*[n for n, _, _ in rituals[1:]], 13573])]
references['Hominídeo']['text'] = references['Hominídeo']['text'].replace(
    'tal- Características vez', 'talvez',
)

(root / 'data/w2Book.json').write_text(json.dumps(
    {'references': references, 'gifts': gifts, 'rituals': rituals}, ensure_ascii=False, indent=2) + '\n')
