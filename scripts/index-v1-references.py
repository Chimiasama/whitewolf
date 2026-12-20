"""Extract first-edition passages without mixing in later editions."""
import json
from pathlib import Path
from book_reference_layout import BookLayout

root = Path(__file__).resolve().parents[1]
lines = (root / 'docs/Vampire1ed').read_text().split('\n')
layout = BookLayout(lines, 'v1')
# Standalone folios and damaged running headers verified against this transcription.
page_lines = (1259, 1285, 1301, 1355, 1366, 1670, 1716, 1788, 1868,
              1911, 1943, 1965, 1999, 2193, 2250, 2353, 2377, 2411, 2457,
              2498, 2519, 2538, 2650, 2751, 2763, 2806, 2834, 2922, 2985)
layout.removed.update(line - 1 for line in page_lines)
for index, line in enumerate(layout.lines):
    if line.startswith(('Book One: The Becoming', 'Book Two: The Hunger')) or line in (
        'Chapter Three: Character', 'Chapter Four: Traits', 'Gangrel', 'Malkavian Book Two: The Hunger 70', 'o.~~m~-', "• IO!:I I -el'",
    ):
        layout.removed.add(index)
layout.lines[2835] = layout.lines[2835].replace('ftrst', 'first').replace('butoften', 'but often')
entries = {}

def add(name, first, stop):
    entries[name] = {'text': layout.format(first, stop, name), 'lines': f'{first}–{stop - 1}'}

for name, first, stop in [
    ('Natureza', 1182, 1183),
    ('Atributos', 1240, 1268), ('Habilidades', 1279, 1283),
    ('Disciplinas', 1302, 1330), ('Antecedentes', 1331, 1352),
    ('Virtudes', 1352, 1362), ('Valores iniciais', 1364, 1372),
    ('Pontos de bônus', 1371, 1373), ('Experiência', 3193, 3220),
    ('Geração', 2936, 2938), ('Geração · Tabela', 2936, 2938),
    ('Pontos de Sangue', 1370, 1371), ('Força de Vontade', 1367, 1369),
    ('Humanidade', 1369, 1370), ('Ritual inicial', 2836, 2842),
    ('Gosto do Sangue', 2858, 2885), ('Sedução das Chamas', 2885, 2887),
    ('Movimento da Mente', 2887, 2890), ('Controle do Clima', 2890, 2906),
    ('Formas da Taumaturgia', 2852, 2858), ('Taumaturgia', 2832, 2906),
    ('Defesa do Refúgio Sagrado', 2842, 2843),
    ('Despertar com o Frescor do Anoitecer', 2844, 2845),
    ('Comunicação com o Senhor', 2847, 2848),
    ('Proteção contra a Estaca de Madeira', 2849, 2850),
    ('Toque do Demônio', 2851, 2852),
    ('Caitiff', 1165, 1166),
]:
    add(name, first, stop)

entries['Comportamento'] = {
    'text': layout.format(1183, 1185, 'Comportamento') + ' ' + layout.format(1190, 1191, 'Comportamento'),
    'lines': '1183–1190',
}

def index(labels, first, stop, prefix=False):
    found = []
    for pair in labels.split('|'):
        name, english = pair.split('=')
        norm = lambda text: ''.join(c for c in text.casefold() if c.isalpha())
        for line in range(first, stop):
            source = lines[line - 1].lstrip('• o').strip()
            if (prefix and norm(source.split(':')[0]) == norm(english) and ':' in source) or (
                not prefix and norm(source) == norm(english)
            ):
                found.append((line, name))
                break
    found.sort()
    for (start, name), (end, _) in zip(found, found[1:] + [(stop, '')]):
        add(name, start, end)

index('Interpretação=Acting|Prontidão=Alertness|Esportes=Athletics|Briga=BrawI|Esquiva=Dodge|Empatia=Empathy|Intimidação=Intimidation|Liderança=Leadership|Manha=Streetwise|Lábia=Subterfuge|Empatia com Animais=Animal Ken|Condução=Drive|Etiqueta=Etiquette|Armas de Fogo=Firearms|Armas Brancas=Melee|Música=Music|Reparos=Repair|Segurança=Security|Furtividade=Stealth|Sobrevivência=Survival|Burocracia=Bureaucracy|Computador=Computer|Finanças=Finance|Investigação=Investigation|Direito=Law|Linguística=Linguistics|Medicina=Medicine|Ocultismo=Occult|Política=Politics|Ciência=Science', 2050, 2370, True)
for name, start, stop in [
    ('Brujah', 1633, 1663), ('Gangrel', 1663, 1689), ('Malkaviano', 1689, 1714),
    ('Nosferatu', 1714, 1770), ('Toreador', 1770, 1802), ('Tremere', 1802, 1852), ('Ventrue', 1852, 1888),
    ('Animalismo', 2381, 2494), ('Auspícios', 2494, 2556), ('Rapidez', 2556, 2577),
    ('Dominação', 2577, 2668), ('Fortitude', 2668, 2686), ('Ofuscação', 2686, 2746),
    ('Potência', 2746, 2750), ('Presença', 2750, 2804), ('Metamorfose', 2804, 2832),
]:
    add(name, start, stop)

for name, start, stop in [
    ('Força', 1968, 1972), ('Destreza', 1972, 1982), ('Vigor', 1982, 1997),
    ('Carisma', 1997, 2008), ('Manipulação', 2008, 2018), ('Aparência', 2018, 2025),
    ('Percepção', 2025, 2039), ('Inteligência', 2039, 2048), ('Raciocínio', 2048, 2061),
    ('Aliados', 2904, 2914), ('Contatos', 2914, 2923), ('Fama', 2923, 2933),
    ('Rebanho', 2938, 2940), ('Influência', 2940, 2947), ('Mentor', 2947, 2958),
    ('Recursos', 2958, 2963), ('Lacaios', 2963, 2967), ('Status', 2967, 2975),
    ('Consciência', 2979, 2986), ('Autocontrole', 2986, 2993), ('Coragem', 2993, 3000),
]:
    add(name, start, stop)

index('Arquiteto=Architect|Bon Vivant=Bon Vivant|Valentão=Bfa v 0|Samaritano=Caregiver|Cavaleiro=Cavalier|Conformista=Conforn1ist|Criança=Child|Esperto=Conniver|Ranzinza=Curmudgeon|Excêntrico=Deviant|Diretor=Director|Fanático=Fanatic|Galante=G allan t|Bufão=Jester|Juiz=Judge|Solitário=Loner|Mártir=Martyr|Planejador=Plotter|Rebelde=Rebel|Sobrevivente=S urvi V or|Tradicionalista=Traditionalist|Visionário=Visionary', 1904, 1964, True)

out = 'const excerpts: Record<string, {text: string; lines: string}> = ' + json.dumps(entries, ensure_ascii=False, indent=2)
(root / 'data/v1BookExcerpts.ts').write_text('// Generated from docs/Vampire1ed.\n' + out + ';\nexport default excerpts;\n')
