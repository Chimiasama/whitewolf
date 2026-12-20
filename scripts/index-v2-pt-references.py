"""Extract the Portuguese Vampire second-edition passages used by the sheet."""
import json
from pathlib import Path

from book_reference_layout import BookLayout

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs/Vampiro2edPTBR"
# splitlines() treats U+0085 in the PDF transcription as a line break.
LINES = SOURCE.read_text(encoding="utf-8").split("\n")
entries = {}
layout = BookLayout(LINES, 'v2-pt')

def add(name, *ranges):
    if name in entries:
        raise ValueError(f"Duplicate entry: {name}")
    passages = []
    for start, stop in ranges:
        passage = layout.format(start, stop, name)
        if not passage:
            raise ValueError(f"Empty entry: {name}")
        passages.append(passage)
    entries[name] = {
        "text": "\n\n".join(passages),
        "lines": ", ".join(f"{start}–{stop - 1}" for start, stop in ranges),
    }


def group(stop, starts):
    for (name, first), (_, end) in zip(starts, starts[1:] + [(None, stop)]):
        add(name, (first, end))


group(9567, [
    ("Brujah", 8745), ("Gangrel", 8873), ("Malkaviano", 8989),
    ("Nosferatu", 9091), ("Toreador", 9221), ("Tremere", 9345), ("Ventrue", 9470),
])
add("Caitiff", (3186, 3199), (6294, 6304))
add("Geração · Tabela", (9567, 9588))
add("Natureza", (9622, 9658))
entries["Comportamento"] = entries["Natureza"]
group(9952, [
    ("Arquiteto", 9658), ("Bon Vivant", 9670), ("Valentão", 9686), ("Samaritano", 9706),
    ("Criança", 9719), ("Conformista", 9734), ("Esperto", 9747), ("Ranzinza", 9765),
    ("Excêntrico", 9779), ("Diretor", 9794), ("Fanático", 9805), ("Galante", 9818),
    ("Bufão", 9833), ("Juiz", 9850), ("Solitário", 9869), ("Mártir", 9884),
    ("Rebelde", 9901), ("Sobrevivente", 9914), ("Tradicionalista", 9925), ("Visionário", 9935),
])
group(10217, [
    ("Atributos", 9952), ("Físicos", 9953), ("Força", 9959), ("Destreza", 9978),
    ("Vigor", 9998), ("Sociais", 10016), ("Carisma", 10022), ("Manipulação", 10042),
    ("Aparência", 10079), ("Mentais", 10122), ("Percepção", 10126),
    ("Inteligência", 10151), ("Raciocínio", 10183),
])
group(10868, [
    ("Habilidades", 10217), ("Talentos", 10218), ("Interpretação", 10230),
    ("Prontidão", 10254), ("Esportes", 10277), ("Briga", 10298), ("Esquiva", 10319),
    ("Empatia", 10340), ("Intimidação", 10363), ("Liderança", 10381), ("Manha", 10401),
    ("Lábia", 10419), ("Perícias", 10442), ("Empatia com Animais", 10450), ("Condução", 10473),
    ("Etiqueta", 10491), ("Armas de Fogo", 10511), ("Armas Brancas", 10535),
    ("Música", 10555), ("Reparos", 10576), ("Segurança", 10597), ("Furtividade", 10620),
    ("Sobrevivência", 10636), ("Conhecimentos", 10657), ("Burocracia", 10672),
    ("Computador", 10694), ("Finanças", 10711), ("Investigação", 10736), ("Direito", 10754),
    ("Linguística", 10770), ("Medicina", 10787), ("Ocultismo", 10808), ("Política", 10831), ("Ciência", 10850),
])
# The PDF paste places the introduction between two columns of Animalism powers.
add("Disciplinas", (10874, 10875), (10928, 10961))
animalism_ranges = [(10961, 10982), (10875, 10928), (10983, 11131)]
add("Animalismo", *animalism_ranges)
entries["Animalismo"]["text"] = layout.format_ranges(animalism_ranges, "Animalismo")
group(12255, [
    ("Auspícios", 11131), ("Rapidez", 11361), ("Dominação", 11377), ("Fortitude", 11556),
    ("Ofuscação", 11574), ("Potência", 11704), ("Presença", 11718), ("Metamorfose", 11900),
    ("Taumaturgia", 12001), ("Ritual inicial", 12075), ("Defesa do Refúgio Sagrado", 12105),
    ("Despertar com o Frescor do Anoitecer", 12115), ("Comunicação com o Senhor", 12132),
    ("Proteção contra a Estaca de Madeira", 12148), ("Toque do Demônio", 12165),
    ("Trilhas de Taumaturgia", 12175), ("Sedução das Chamas", 12192),
    ("Movimento da Mente", 12212), ("Controle do Clima", 12239),
])
group(13001, [
    ("Antecedentes", 12255), ("Aliados", 12277), ("Contatos", 12308), ("Fama", 12332),
    ("Geração", 12367), ("Rebanho", 12385), ("Influência", 12402), ("Mentor", 12426),
    ("Recursos", 12463), ("Lacaios", 12494), ("Status", 12521), ("Virtudes", 12539),
    ("Consciência", 12556), ("Autocontrole", 12573), ("Coragem", 12591),
    ("Humanidade", 12608), ("Força de Vontade", 12686), ("Pontos de Sangue", 12810), ("Vitalidade", 12959),
])
entries["Sangue"] = entries["Pontos de Sangue"]
add("Especialidades", (8706, 8726))
add("Pontos de bônus", (6438, 6448), (6385, 6394))
add("Experiência", (13006, 13209))
add("Valores iniciais", (6409, 6438))
add("Perturbações", (14258, 14311))
group(14394, [
    ("Personalidades múltiplas", 14311), ("Fantasia", 14320), ("Regressão", 14325),
    ("Perfeccionismo", 14332), ("Supercompensação", 14337), ("Obsessão", 14353),
    ("Paranoia", 14359), ("Amnésia", 14365), ("Maníaco-depressão", 14375), ("Delírios de grandeza", 14388),
])

entries['Vitalidade']['text'] = entries['Vitalidade']['text'].replace(
    'Ferido -2 O personagem não pode cor-\n\nGravemente: rer, mas ainda pode caminhar.',
    'Ferido Gravemente: −2. O personagem não pode correr, mas ainda pode caminhar.',
)

output = json.dumps(entries, ensure_ascii=False, indent=2)
(ROOT / "data/v2PtBookExcerpts.ts").write_text(
    "// Generated by scripts/index-v2-pt-references.py from docs/Vampiro2edPTBR.\n"
    "const excerpts: Record<string, { text: string; lines: string }> = "
    + output + ";\n\nexport default excerpts;\n",
    encoding="utf-8",
)
