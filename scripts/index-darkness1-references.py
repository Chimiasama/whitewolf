"""Index the Portuguese first-edition core book from the supplied OCR PDF."""
import argparse
import json
import re
from pathlib import Path

import fitz

from book_reference_layout import BookLayout


# PDF page, column, top and bottom coordinates in the reviewed OCR scan.
# The index keys match the character data, including in older saved sheets.
MERITS = {
    'Bom Senso': [(112, 'r', 974, 1292)],
    'Conhecimento Enciclopédico': [(112, 'r', 1292, 1400), (113, 'l', 0, 533)],
    'Consciência Holística': [(113, 'l', 533, 1400), (113, 'r', 0, 326)],
    'Idioma': [(113, 'r', 326, 514)],
    'Memória Eidética': [(113, 'r', 514, 704)],
    'Mente Meditativa': [(113, 'r', 704, 867)],
    'Sentido de Perigo': [(113, 'r', 867, 1150)],
    'Sentido do Invisível': [(114, 'l', 63, 677)],
    'Ambidestria': [(114, 'l', 757, 881)],
    'Motorista Acrobático': [(114, 'l', 881, 1053)],
    'Costas Fortes': [(114, 'l', 1053, 1198)],
    'Desarme': [(114, 'l', 1198, 1400), (114, 'r', 0, 322)],
    'Esquiva com Armamento': [(114, 'r', 322, 725)],
    'Esquiva com Briga': [(114, 'r', 725, 1183)],
    'Estilo de Luta: Boxe': [(114, 'r', 1183, 1400), (115, 'l', 0, 984)],
    'Estilo de Luta: Duas Armas': [(115, 'l', 984, 1400), (115, 'r', 0, 984)],
    'Estilo de Luta: Kung Fu': [(115, 'r', 984, 1400), (116, 'l', 0, 1400), (116, 'r', 0, 230)],
    'Estômago de Ferro': [(116, 'r', 311, 548)],
    'Gigante': [(116, 'r', 548, 1400)],
    'Imunidade Natural': [(117, 'l', 111, 323)],
    'Pés Ligeiros': [(117, 'l', 323, 502)],
    'Pistoleiro': [(117, 'l', 502, 969)],
    'Pulmões Fortes': [(117, 'l', 969, 1266)],
    'Cura Rápida': [(117, 'l', 1266, 1400), (117, 'r', 0, 221)],
    'Precisão em Combate': [(117, 'r', 221, 490)],
    'Reflexos Rápidos': [(117, 'r', 490, 650)],
    'Resistência a Toxinas': [(117, 'r', 650, 927)],
    'Vigor de Ferro': [(117, 'r', 927, 1400), (118, 'l', 0, 132)],
    'Saque Rápido': [(118, 'l', 132, 374)],
    'Recomeço Rápido': [(118, 'l', 374, 725)],
    'Senso de Direção': [(118, 'l', 725, 906)],
    'Aliados': [(118, 'l', 988, 1400), (118, 'r', 0, 1234)],
    'Aparência Marcante': [(118, 'r', 1234, 1400), (119, 'l', 0, 388)],
    'Contatos': [(119, 'l', 388, 1400)],
    'Fama': [(119, 'r', 62, 519)],
    'Inspirador': [(119, 'r', 519, 806)],
    'Frequentador de Bares': [(119, 'r', 806, 982)],
    'Mentor': [(119, 'r', 982, 1400), (120, 'l', 0, 354)],
    'Recursos': [(120, 'l', 354, 1266)],
    'Lacaios': [(120, 'l', 1266, 1400), (120, 'r', 0, 1138)],
    'Status': [(120, 'r', 1138, 1400), (121, 'l', 0, 1360), (121, 'r', 0, 1360)],
}

# Source passages for the shared traits. Some pages in this PDF are blank.
TRAITS = {
    'Especialidades': ('Especializações', [(38, 'l', 1021, 1136)]),
    'Virtude': ('Virtude', [(38, 'r', 440, 517)]),
    'Vício': ('Vício', [(38, 'r', 440, 517)]),
    'Inteligência': ('Inteligência', [(48, 'l', 467, 536)]),
    'Raciocínio': ('Raciocínio', [(49, 'l', 979, 1080)]),
    'Determinação': ('Perseverança', [(50, 'r', 907, 1170)]),
    'Força': ('Força', [(51, 'r', 217, 386)]),
    'Destreza': ('Destreza', [(52, 'r', 269, 345)]),
    'Vigor': ('Vigor', [(52, 'r', 1214, 1240), (53, 'l', 62, 88)]),
    'Presença': ('Presença', [(53, 'r', 802, 851), (54, 'r', 62, 153)]),
    'Manipulação': ('Manipulação', [(54, 'r', 1058, 1146), (55, 'l', 54, 55)]),
    'Autocontrole': ('Autocontrole', [(55, 'l', 736, 875)]),
    'Ciência': ('Ciências', [(59, 'r', 741, 971)]),
    'Acadêmicos': ('Erudição', [(60, 'r', 594, 831)]),
    'Computador': ('Informática', [(61, 'r', 476, 761)]),
    'Medicina': ('Medicina', [(64, 'r', 986, 1191)]),
    'Armas de Fogo': ('Armas de Fogo', [(69, 'l', 1202, 1400), (69, 'r', 0, 297)]),
    'Briga': ('Briga', [(69, 'r', 1177, 1216), (71, 'l', 0, 245)]),
    'Condução': ('Condução', [(71, 'l', 1115, 1400), (71, 'r', 0, 375)]),
    'Furtividade': ('Dissimulação', [(74, 'l', 950, 1400), (74, 'r', 0, 1217)]),
    'Furto': ('Furto', [(79, 'l', 357, 617)]),
    'Sobrevivência': ('Sobrevivência', [(81, 'l', 1280, 1400), (81, 'r', 0, 435)]),
    'Empatia': ('Empatia', [(83, 'l', 668, 1014)]),
    'Expressão': ('Expressão', [(83, 'r', 504, 880)]),
    'Persuasão': ('Persuasão', [(86, 'l', 1158, 1400), (86, 'r', 0, 170)]),
    'Socialização': ('Socialização', [(89, 'r', 353, 613)]),
    'Investigação': ('Investigação', [(63, 'l', 83, 176)]),
    'Ofícios': ('Ofícios', [(67, 'l', 121, 166)]),
    'Armamento': ('Armamento', [(69, 'l', 85, 297)]),
    'Política': ('Política', [(67, 'r', 568, 817)]),
    'Esforço heróico': ('Esforço heróico', [(136, 'l', 750, 816)]),
    'Esportes': ('Esportes', [(75, 'l', 1065, 1280), (75, 'r', 68, 97)]),
    'Manha': ('Manha', [(85, 'r', 193, 411)]),
    'Moralidade': ('Moralidade', [(41, 'l', 904, 931)]),
    'Defesa': ('Defesa', [(94, 'r', 649, 1304)]),
    'Deslocamento': ('Deslocamento', [(94, 'r', 1371, 1400), (95, 'l', 79, 130)]),
    'Força de Vontade': ('Força de Vontade', [(95, 'l', 1113, 1202), (95, 'l', 1297, 1311), (95, 'r', 79, 487), (96, 'l', 62, 435)]),
    'Iniciativa': ('Iniciativa', [(96, 'r', 1305, 1306), (96, 'r', 1325, 1395)]),
    'Tamanho': ('Tamanho', [(100, 'l', 462, 541)]),
    'Vitalidade': ('Vitalidade', [(100, 'l', 914, 1073)]),
    'Fé': ('Fé', [(106, 'l', 161, 708), (106, 'r', 79, 116)]),
    'Fortaleza': ('Fortaleza', [(106, 'r', 242, 1400), (107, 'l', 0, 230)]),
    'Justiça': ('Justiça', [(107, 'l', 231, 961)]),
    'Prudência': ('Prudência', [(107, 'l', 962, 1400), (107, 'r', 0, 276)]),
    'Temperança': ('Temperança', [(107, 'r', 277, 1075)]),
    'Avareza': ('Avareza', [(107, 'r', 1273, 1438), (108, 'l', 0, 704)]),
    'Gula': ('Gula', [(108, 'l', 705, 1360)]),
    'Inveja': ('Inveja', [(108, 'r', 63, 1140)]),
    'Ira': ('Ira', [(108, 'r', 1141, 1370), (109, 'l', 0, 493)]),
    'Luxúria': ('Luxúria', [(109, 'l', 494, 1169)]),
    'Orgulho': ('Orgulho', [(109, 'l', 1170, 1400), (109, 'r', 0, 619)]),
    'Preguiça': ('Preguiça', [(109, 'r', 620, 1202)]),
}

COLUMN_SPLITS = {38: 580, 39: 475, 41: 475, 75: 475, 85: 470, 48: 570, 49: 470, 50: 580, 51: 470, 52: 580, 53: 470, 54: 620,
                 55: 470, 59: 470, 60: 580, 61: 470, 63: 465, 64: 570, 67: 450, 69: 470, 71: 470, 74: 570,
                 79: 470, 81: 470, 83: 470, 86: 570, 89: 470, 94: 480, 95: 470,
                 96: 580, 100: 560, 106: 600, 107: 470, 108: 600, 109: 470, 136: 550,
                 112: 490, 113: 480, 114: 600, 115: 465, 116: 600, 117: 435,
                 118: 600, 119: 465, 120: 570, 121: 525}


def read_lines(pdf, page, side, top, bottom):
    split = COLUMN_SPLITS[page]
    lines = []
    for block in pdf[page - 1].get_text('dict', flags=fitz.TEXTFLAGS_TEXT)['blocks']:
        for line in block.get('lines', []):
            x, y, _, _ = line['bbox']
            if top <= round(y, 1) < bottom and (x < split) == (side == 'l'):
                value = ''.join(span['text'] for span in line['spans']).replace('\x00', '•').strip()
                if value and not re.fullmatch(r'\d+|CAPÍTULO [0-9]: [A-ZÇÃÍ ]+|VANTAGENS[ :]+[A-ZÍ]+|VIRTUDES / VÍCIOS|VÍCIOS', value):
                    lines.append((y, x, value))
    return [value for _, _, value in sorted(lines)]


def extract(pdf, sections, named=False):
    excerpts = {}
    for name, section in sections.items():
        title, ranges = section if named else (None, section)
        lines = [line for region in ranges for line in read_lines(pdf, *region)]
        title = title or re.sub(r'\s*\(•[^)]*\)$', '', lines.pop(0))
        while lines and re.fullmatch(r'[()• oua]+', lines[0]):
            lines.pop(0)
        text = BookLayout(lines, 'darkness1').format(1, len(lines) + 1)
        # Some OCR lines contain discretionary hyphens inside complete words.
        text = re.sub(r'\b(com-pr(eende|eensão)|persona-gem|execu-tar|pro-fessores|perso-nagem|for-mação)\b',
                      lambda match: match[0].replace('-', ''), text)
        if len(text) < 55:
            raise ValueError(f'Texto incompleto para {name}')
        first, last = ranges[0][0] - 4, ranges[-1][0] - 4
        pages = str(first) if first == last else f'{first}–{last}'
        excerpts[name] = {'title': title, 'pages': pages, 'text': text}
    return excerpts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pdf', type=Path)
    args = parser.parse_args()
    with fitz.open(args.pdf) as pdf:
        excerpts = {**extract(pdf, MERITS), **extract(pdf, TRAITS, named=True)}
        costs = read_lines(pdf, 39, 'r', 395, 483)
        if len(costs) != 10:
            raise ValueError('Tabela de experiência incompleta')
        note = BookLayout(read_lines(pdf, 39, 'r', 173, 232), 'darkness1').format(1, 6)
        table = '\n'.join(f'{trait} — {cost}' for trait, cost in zip(costs[::2], costs[1::2]))
        excerpts['Experiência'] = {'title': 'Experiência', 'pages': '35', 'text': table + '\n\n' + note}
    output = Path(__file__).resolve().parents[1] / 'data/darkness1BookExcerpts.json'
    output.write_text(json.dumps(excerpts, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
