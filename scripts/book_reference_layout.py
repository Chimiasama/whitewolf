"""Repair layout artifacts from the PDF transcriptions used by book references."""
import re

PAGE_NUMBER = re.compile(r"\d{1,3}")
VAMPIRE_V20_FOOTER = re.compile(
    r"(?:\d+\s+)?(?:VAMPIRO: A MÁSCARA\s*[-–—]\s*EDIÇÃO DE 20[º°] ANIVERSÁRIO|"
    r"VAMPIRE(?:\s*:\s*A)?\s+THE MASQUERADE 20TH ANNIVERSARY EDITION)(?:\s+\d+)?",
    re.I,
)
CHAPTER_FOOTER = re.compile(r"(?:(?:\d+\s+)?(?:CAPÍTULO|CHAPTER)\s+[^:]+:\s*[^.!?]+)", re.I)
VAMPIRE_PT_FOOTER = re.compile(
    r"(?:Capítulo (?:Sete: Características|Oito: Sistemas)|(?:\d+\s+)?b\s+(?:VAMPIRO: A Máscara|\d+))",
    re.I,
)
SF_CHAPTER = re.compile(
    r"^(?:\d+\s+)?Capítulo \d+: (?:Criação de Personagem|Características e Sistemas|"
    r"Manobras de Combate|Regras Expandidas|Introdução|Regras|Estilos|Combate|Narrando)(?=\s|$)",
    re.I,
)
SF_SPLIT_CHAPTER = re.compile(r'\d+\s+Capítulo 4: Características e', re.I)
SF_CHAPTER_NUMBER = re.compile(r'Capítulo \d+', re.I)
MAGE_FOOTER = re.compile(r"(?:\d+\s+)?(?:Mago: A Ascensão|Mage: The Ascension)(?:\s+\d+)?", re.I)
ENGLISH_FOOTER = re.compile(r"Vampire The Masquerade 2nd edition", re.I)
PUNCTUATION = str.maketrans({
    "\x91": "‘", "\x92": "’", "\x93": "“", "\x94": "”", "\x95": "•",
    "\x96": "–", "\x97": "—", "\x85": "…", "\u00ad": "",
})

LIST = re.compile(r"^(?:[•●▪◦]+|[—–-](?=\s)|\d+[.)](?=\s))")
FIELD = re.compile(r"^[A-ZÀ-Ý][\w /()'’–-]{1,42}:")
TABLE = re.compile(
    r"^(?:\d+(?:\s+sucessos?|\s+success(?:es)?)?\s+|[A-ZÀ-Ý][\w À-ÿ.+/-]{0,60}\s+)"
    r"(?:[+-]?\d+|\?+)(?:\s+(?:[+-]?\d+|\?+)){1,7}(?:\s+.*)?$",
    re.I,
)
WORD = re.compile(r'[^\W\d_]+')
DESCRIPTOR = re.compile(r'^(?:Especialidades(?: Sugeridas)?|Possuído [Pp]or|Disciplinas do Clã):')
BREAKABLE_FIELD = re.compile(r'^(?:Pontos de Poder|Pré-requisitos?)\s*:', re.I)
RESULT_ROW = re.compile(r"^\d+\s+(?:sucessos?|success(?:es)?)\b", re.I)
END_SENTENCE = re.compile(r"[.!?…][”’\"')\]]?$")
NEW_PARAGRAPH = re.compile(
    r"^(?:Além disso|Por exemplo|Em termos de jogo|Na prática|No entanto|"
    r"Contudo|Entretanto|Embora|However|For example|In game terms|In addition)\b"
)
HYPHENATED = re.compile(r"\b[^\W\d_]+(?:-[^\W\d_]+)+\b")
LEFT_WORD = re.compile(r"([^\W\d_]+)-$")
RIGHT_WORD = re.compile(r"^([^\W\d_]+)")
PRONOUNS = {'me', 'te', 'se', 'lhe', 'lhes', 'nos', 'vos', 'lo', 'la', 'los', 'las',
            'o', 'a', 'os', 'as', 'no', 'na', 'nas'}


class BookLayout:
    def __init__(self, lines, edition):
        self.lines = [line.translate(PUNCTUATION).strip() for line in lines]
        self.edition = edition
        self.compounds = {
            word.casefold() for line in self.lines for word in HYPHENATED.findall(line)
        }
        self.words = set()
        if edition == 'v2-pt':
            # Interior words are reliable examples of complete spellings in the transcription.
            self.words = {'comentário'} | {
                word.casefold() for line in self.lines for word in WORD.findall(line)[1:-1]
            }
        self.removed = set()
        self.joined = set()
        self.clean_pages()

    def clean_pages(self):
        for index, line in enumerate(self.lines):
            following = self.lines[index + 1] if index + 1 < len(self.lines) else ''
            if self.edition == 'v2-en' and ENGLISH_FOOTER.fullmatch(line):
                self.removed.add(index)
                if PAGE_NUMBER.fullmatch(following):
                    self.removed.add(index + 1)
            elif self.edition == 'v2-pt':
                self.clean_v2_page(index, line, following)
            elif self.edition == 'v20' and (
                VAMPIRE_V20_FOOTER.fullmatch(line) or CHAPTER_FOOTER.fullmatch(line)
                or PAGE_NUMBER.fullmatch(line)
            ):
                self.removed.add(index)
            elif self.edition == 'm20' and MAGE_FOOTER.fullmatch(line):
                self.removed.add(index)
            elif self.edition == 'sf20':
                if header := SF_CHAPTER.match(line):
                    self.lines[index] = line[header.end():].strip()
                    if not self.lines[index]:
                        self.removed.add(index)
                if SF_SPLIT_CHAPTER.fullmatch(line) and following == 'Sistemas':
                    self.removed.update((index, index + 1))
                if SF_CHAPTER_NUMBER.fullmatch(line) and (SF_CHAPTER.match(following) or SF_SPLIT_CHAPTER.fullmatch(following)):
                    self.removed.add(index)
                if PAGE_NUMBER.fullmatch(line) and (SF_CHAPTER.match(following) or SF_CHAPTER_NUMBER.fullmatch(following)):
                    self.removed.add(index)

    def clean_v2_page(self, index, line, following):
        if line.startswith('Oclã '):
            self.lines[index] = 'O clã ' + line[5:]
        if VAMPIRE_PT_FOOTER.fullmatch(line):
            self.removed.add(index)
        elif line.endswith('b') and PAGE_NUMBER.fullmatch(following):
            body = line[:-1].rstrip()
            self.lines[index] = body
            self.removed.add(index + 1)
            if not body:
                self.removed.add(index)
            elif not line.endswith(' b') and index + 2 < len(self.lines):
                # The glyph b from the footer was attached to the first half of a word.
                self.joined.add(index + 2)

    def format(self, start, stop, title=''):
        return self.format_ranges([(start, stop)], title)

    def format_ranges(self, ranges, title=''):
        parts = []
        paragraph = ''
        previous = ''
        table_block = False
        lines = [(i, self.lines[i]) for start, stop in ranges
                 for i in range(start - 1, stop - 1) if i not in self.removed]

        def flush():
            nonlocal paragraph
            if paragraph:
                parts.append(paragraph)
                paragraph = ''

        for position, (index, line) in enumerate(lines):
            following = lines[position + 1][1] if position + 1 < len(lines) else ''
            if not line:
                flush()
            elif self.is_table_row(line):
                flush()
                # Consecutive rows remain aligned vertically.
                if table_block:
                    parts[-1] += '\n' + line
                else:
                    parts.append(line)
                table_block = True
                previous = line
                continue
            elif table_block and line[0].islower():
                parts[-1] = self.join_lines(parts[-1], line)
                previous = line
                continue
            elif self.is_heading(line, following, title, previous):
                flush()
                parts.append(line)
            elif not paragraph:
                paragraph = line
            elif index in self.joined:
                paragraph = paragraph.rstrip('-') + line
            elif self.is_new_paragraph(line, previous, paragraph):
                flush()
                paragraph = line
            else:
                paragraph = self.join_lines(paragraph, line)
            previous = line
            table_block = False

        flush()
        return '\n\n'.join(parts)

    def is_heading(self, line, following, title, previous):
        if line.casefold() == title.casefold() or (previous == '' and line.startswith(('Tabela ', 'Arete/ '))):
            return True
        if len(line) <= 70 and line.isupper() and not END_SENTENCE.search(line):
            return True
        if not END_SENTENCE.search(line) and following and following[0].isupper():
            return bool(len(line) <= 45 and (line.isalpha() or line.endswith(':')) and
                        line[0].isupper() and (not previous or END_SENTENCE.search(previous)))
        return False

    @staticmethod
    def is_table_row(line):
        return bool(TABLE.fullmatch(line) or RESULT_ROW.match(line) or PAGE_NUMBER.fullmatch(line))

    @staticmethod
    def is_new_paragraph(line, previous, paragraph):
        if LIST.match(line) and not line.startswith(('— ', '– ', '- ')):
            return True
        if FIELD.match(line) or (DESCRIPTOR.match(paragraph) and NEW_PARAGRAPH.match(line)):
            return True
        if BREAKABLE_FIELD.match(paragraph) and re.search(r'\d[.]?$', previous) and line[0].isupper():
            return True
        return bool(not LIST.match(paragraph) and END_SENTENCE.search(previous) and line[0].isupper()
                    and (len(previous) <= 40 or NEW_PARAGRAPH.match(line)))

    def join_lines(self, paragraph, line):
        if self.words and paragraph[-1].isalpha() and line[0].islower():
            left_word = paragraph.split()[-1].casefold()
            right_word = WORD.match(line)
            if right_word and left_word not in self.words and left_word + right_word[0].casefold() in self.words:
                return paragraph + line
        left = LEFT_WORD.search(paragraph)
        right = RIGHT_WORD.match(line)
        if not left or not right or not right[1][0].islower():
            return paragraph + ' ' + line
        compound = f'{left[1]}-{right[1]}'.casefold()
        if compound in self.compounds or (self.edition != 'v2-en' and right[1].casefold() in PRONOUNS):
            return paragraph + line
        return paragraph[:-1] + line
