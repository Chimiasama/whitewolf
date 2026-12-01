"""Index short, source-attributed excerpts from the books supplied in docs."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
contents = {edition: (ROOT / 'docs' / file).read_text().splitlines() for edition, file in
            {'v20': 'Vampiro20AnosPTBR', 'm20': 'Mago20AnosPTBR'}.items()}
references = {edition: {} for edition in contents}

def excerpt(lines, maximum=75):
    parts = []
    for line in lines:
        line = line.strip()
        if not line or re.search(r'^\d+$|^CAPÍTULO |^VAMPIRO: A MÁSCARA|^MAGO:|^Especialidades|^[•●]', line):
            if parts:
                break
            continue
        parts.append(line)
    text = re.sub(r'(?<=\w)- (?=\w)', '', ' '.join(parts))
    sentences = re.split(r'(?<=[.!?])\s+(?=[A-ZÁ-Ú])', text)
    result = []
    for sentence in sentences:
        if len(' '.join([*result, sentence]).split()) > maximum:
            break
        result.append(sentence)
    candidate = ' '.join(result)
    return candidate if candidate.endswith(('.', '!', '?')) else candidate.rsplit('.', 1)[0] + '.' if '.' in candidate else ''

def add(edition, keys, start, end, chapter, aliases=None):
    lines = contents[edition]
    aliases = aliases or {}
    for key in keys.split('|'):
        target = aliases.get(key, key)
        for i in range(start - 1, min(end, len(lines))):
            if lines[i].strip().casefold() != target.casefold():
                continue
            text = excerpt(lines[i + 1:i + 17])
            if text:
                references[edition][key] = [text, chapter]
                break

archetypes = 'Arquiteto|Autocrata|Bon Vivant|Caçador de Emoções|Camaleão|Capitalista|Celebrante|Cientista|Competidor|Conformista|Criança|Diletante|Diretor|Enigma|Esperto|Excêntrico|Fanático|Galante|Guru|Idealista|Juiz|Ladino|Malandro|Mártir|Masoquista|Monstro|Olho da Tempestade|Pedagogo|Penitente|Perfeccionista|Ranzinza|Rebelde|Sadista|Samaritano|Show de Horrores|Sociopata|Soldado|Solitário|Sobrevivente|Tradicionalista|Valentão|Visionário'
add('v20', archetypes, 6995, 7759, 'cap. 3 · Arquétipos', {'Diletante':'Amador', 'Ladino':'Trapaceiro'})
arch_lines = contents['v20']
arch_names = set(archetypes.split('|')) | {'Amador', 'Trapaceiro'}
arch_positions = [i for i in range(6994, 7759) if arch_lines[i].strip() in arch_names]
for index, i in enumerate(arch_positions):
    end = arch_positions[index + 1] if index + 1 < len(arch_positions) else 7759
    name = {'Amador': 'Diletante', 'Trapaceiro': 'Ladino'}.get(arch_lines[i].strip(), arch_lines[i].strip())
    entry = references['v20'].get(name)
    for at in range(i + 1, end):
        if re.match(r"^[—–-]\s*Recupere", arch_lines[at]):
            recovery = excerpt([arch_lines[at].lstrip('—–- '), *arch_lines[at + 1:min(end, at + 5)]], 55)
            if entry and recovery:
                entry[0] += '\n\n' + recovery
            break

attributes = 'Força|Destreza|Vigor|Carisma|Manipulação|Aparência|Percepção|Inteligência|Raciocínio'
add('v20', attributes, 7760, 8109, 'cap. 3 · Atributos')
add('v20', 'Prontidão|Esportes|Acuidade|Briga|Empatia|Expressão|Intimidação|Liderança|Manha|Lábia|Empatia com Animais|Ofícios|Condução|Etiqueta|Armas de Fogo|Armas Brancas|Performance|Segurança|Furtividade|Sobrevivência|Acadêmicos|Computador|Finanças|Investigação|Direito|Medicina|Ocultismo|Política|Ciência|Tecnologia', 8110, 9475, 'cap. 3 · Habilidades')
add('v20', 'Aliados|Contatos|Domínio|Fama|Geração|Influência|Lacaios|Mentor|Rebanho|Recursos|Status', 9200, 9810, 'cap. 3 · Antecedentes')
add('v20', 'Consciência|Autocontrole|Coragem', 9811, 9910, 'cap. 3 · Virtudes')
add('v20', 'Convicção|Instinto', 26750, 26900, 'cap. 7 · Moralidade')
add('v20', 'Animalismo|Auspícios|Rapidez|Demência|Dominação|Fortitude|Necromancia|Ofuscação|Potência|Presença|Quimerismo|Metamorfose|Quietus|Serpentis|Taumaturgia|Tenebrosidade|Vicissitude', 10346, 20600, 'cap. 4 · Disciplinas')
add('v20', 'Bardo|Daimonion|Melpominee|Mytherceria|Obeah|Ogham|Sanguinus|Spiritus|Temporis|Tanatose|Valeren|Visceratika', 36230, 39700, 'cap. 10 · Disciplinas de linhagem', {'Tanatose':'Thanatose'})
for start, end, chapter in [(10340, 20400, 'cap. 4 · Disciplinas'), (36230, 39500, 'cap. 10 · Linhagens')]:
    for i in range(start - 1, end):
        match = re.match(r"^([• ]{1,16})\s+([A-ZÁ-Ú].{2,75})$", contents['v20'][i])
        if not match or match[1].count('•') < 1:
            continue
        title = match[2].strip()
        if text := excerpt(contents['v20'][i + 1:i + 12], 65):
            references['v20'].setdefault('Poder: ' + title.casefold(), [text, chapter + ' · nível ' + str(match[1].count('•'))])
for i, line in enumerate(contents['v20'][39500:41000],39500):
    match = re.match(r'^(.{2,70}?)\s*\((?:Qualidade|Defeito)\b', line)
    if match and (text := excerpt(contents['v20'][i+1:i+10])):
        references['v20'][match[1].strip()] = [text, 'Apêndice · Qualidades e Defeitos']

add('m20', attributes.replace('Vigor', 'Resistência'), 28499, 28813, 'cap. 6 · Atributos', {'Resistência':'Vigor'})
add('m20', 'Antagonista|Ativista|Benfeitor|Cientista Louco|Criança|Cruzado|Enganador|Hacker|Idealista|Inovador|Malandro|Máquina|Mártir|Monstro|Profeta|Sensual|Sobrevivente', 27882, 28498, 'cap. 6 · Arquétipos')
add('m20', 'Artes|Briga|Consciência|Empatia|Esportes|Expressão|Intimidação|Lábia|Liderança|Manha|Prontidão|Armas Brancas|Armas de Fogo|Artes Marciais|Direção|Etiqueta|Furtividade|Meditação|Ofícios|Pesquisa|Sobrevivência|Tecnologia|Ciência|Computação|Cosmologia / Subdimensões|Direito|Enigmas|Erudição|Esoterismo|Investigação|Medicina|Ocultismo|Política|Adestrar Animal|Alto Ritual|Charlatanismo|Do|Festejar|Sedução|Sonhos Lúcidos|Voo|Acrobacias|Arquearia|Armas de Energia|Biotecnologia|Cavalgar|Hipertecnologia|Mochila a Jato|Pilotar|Segurança|Tortura|Conhecimento Cultural|Conhecimento de Área|Criptografia|Demolições|Farmacopeia / Venenos|Finanças|Mídia|Navegação|Segredos / Dados TR|Sistemas de Crenças', 28814, 32087, 'cap. 6 · Habilidades', {'Voo':'Vôo'})
add('m20', 'Aliados|Aprimoramento|Apoio|Arcano / Ocultação|Armas Secretas|Avatar|Biblioteca|Certificação|Capela / Construto|Contatos|Culto|Destino|Espiões|Fama|Familiar / Companheiro|Influência|Identidade Alternativa|Lenda|Maravilha|Mentor|Nodo|Palácio Mental|Patrono|Posto|Recursos|Requisições|Santuário / Laboratório|Servidores|Sonhos / Hypercram|Totem|Vidas Passadas', 32088, 36140, 'cap. 6 · Antecedentes', {'Capela / Construto':'Capela', 'Arcano / Ocultação':'Arcano', 'Familiar / Companheiro':'Familiar', 'Santuário / Laboratório':'Santuário', 'Sonhos / Hypercram':'Sonhos'})
add('m20', 'Correspondência|Entropia|Espírito|Forças|Matéria|Mente|Primórdio|Tempo|Vida|Ciência Dimensional|Dados|Utilidade Primordial', 55200, 57600, 'cap. 10 · Esferas')
for i, line in enumerate(contents['m20'][72590:73460],72590):
    if re.match(r'^\(\d.*(?:Qualidade|Defeito)', line) and (text := excerpt(contents['m20'][i+1:i+12])):
        references['m20'][contents['m20'][i-1].strip()] = [text, 'Apêndice II · Qualidades e Defeitos']

for edition, dataset in references.items():
    (ROOT / 'data' / f'{edition}BookExcerpts.ts').write_text(
        '// Generated by scripts/index-classic-references.py.\nexport default ' +
        json.dumps(dataset, ensure_ascii=False, indent=2) + ';\n')
    print(edition, len(dataset))
