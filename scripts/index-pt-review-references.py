"""Index fifth-edition trait descriptions and alternate banes from the supplied books."""
import json
import re
from pathlib import Path
from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
ids = 'Strength|Dexterity|Stamina|Charisma|Manipulation|Composure|Intelligence|Wits|Resolve|Athletics|Brawl|Craft|Drive|Firearms|Larceny|Melee|Stealth|Survival|Animal Ken|Etiquette|Insight|Intimidation|Leadership|Performance|Persuasion|Streetwise|Subterfuge|Academics|Awareness|Finance|Investigation|Medicine|Occult|Politics|Science|Technology'.split('|')
footer = re.compile(r'(?:COREBOOK(?:\s+[\d ]+)?|WEREWOLF: THE APOCALYPSE \d+|CHAPTER FOUR: CHARACTERS|C H A R A C T E R S|(?:\d\s*){1,3}|(?:VA\s*M\s*P\s*I\s*R\s*E).*PLAYER.*GUIDE|Chapter One: Clans)', re.I)

def layout(file):
    book = BookLayout((ROOT / 'docs' / file).read_text().split('\n'), file)
    book.removed.update(i for i, line in enumerate(book.lines) if footer.fullmatch(line))
    book.lines = [line.removeprefix("COREBOOK ") if line.startswith("COREBOOK •") else line for line in book.lines]
    return book

def passages(book, markers, stop):
    return {key: {'line': start, 'text': book.format(start + extra, end)}
            for (start, key, extra), (end, _, _) in zip(markers, markers[1:] + [(stop, '', 0)])
            if key}

def traits(file, start, stop, wolf):
    book = layout(file)
    markers = []
    groups = {'Social', 'Mental', 'Willpower', 'Physical Skills', 'Social Skills', 'Mental Skills', 'Advantages', 'Health', 'ADDING NEW SKILLS'}
    for index in range(start, stop):
        line = book.lines[index - 1]
        if line in groups or line in {'Social Attributes', 'Mental Attributes'}:
            markers.append((index, '', 1))
        key = next((key for key in ids if line == (('DRIVING' if key == 'Drive' else key.upper()) if wolf else key)), None)
        # The V5 specialty list immediately before Subterfuge ends in “Survival”.
        if key and (wolf or index != 8442):
            markers.append((index, key, 1))
    result = passages(book, markers, stop)
    assert set(result) == set(ids), (file, set(ids) - set(result))
    return result

guide = layout('Vampire5edPlayersGuide01')
banes = {}
for i in range(2275, 2570):
    if match := re.fullmatch(r'(Banu Haqim|Brujah|Gangrel|Hecata|Lasombra|Malkavian|Ministry|Nosferatu|Ravnos|Salubri|Toreador|Tremere|Tzimisce|Ventrue):.*', guide.lines[i - 1]):
        banes[i] = 'theministry' if match[1] == 'Ministry' else match[1].lower().replace(' ', '')
guide.removed.add(2481)
for i in range(2317, 2321):
    guide.removed.add(i - 1)
data = {
    'vampire': traits('Vapire5edenglish', 7534, 8772, False),
    'werewolf': traits('Werewolf5ed', 5376, 6226, True),
    'banes': passages(guide, [(i, clan, 2 if clan == 'malkavian' else 1) for i, clan in banes.items()], 2562),
}
assert len(data['banes']) == 14
(ROOT / 'data/ptReviewOriginals.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
