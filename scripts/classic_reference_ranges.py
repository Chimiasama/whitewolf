"""Source boundaries for passages with ambiguous headings in the PDF transcriptions."""

def index_ranges(record, sections):
    sections('v20', [
        ('Assamita', 3810), ('Brujah', 3944), ('Gangrel', 4109), ('Giovanni', 4272),
        ('Lasombra', 4454), ('Malkaviano', 4598), ('Nosferatu', 4762), ('Ravnos', 4915),
        ('Seguidores de Set', 5093), ('Toreador', 5243), ('Tremere', 5411),
        ('Tzimisce', 5591), ('Ventrue', 5750),
    ], 5929, 'cap. 2 · Clãs')
    sections('v20', [
        ('Baali', 32845), ('Irmãos de Sangue', 32958), ('Filhas da Cacofonia', 33066),
        ('Gárgulas', 33164), ('Precursores do Ódio', 33310), ('Kiasyd', 33420),
        ('Nagaraja', 33528), ('Salubri', 33662), ('Samedi', 33768),
    ], 33889, 'cap. 10 · Linhagens')
    sections('v20', [
        ('Ahrimanes', 34035), ('Anda', 34166), ('Capadócios', 34278),
        ('Lamia', 34508), ('Lhiannan', 34619),
    ], 34730, 'cap. 10 · Linhagens')
    # In these pages the OCR places the next discipline's title before the
    # previous discipline's closing column, and sometimes reads the intro
    # between two parts of a power. Reassemble those columns in reading order.
    for name, ranges in {
        'Animalismo': [(10346,10848),(10850,10879)],
        'Auspícios': [(10931,10946),(10880,10931),(10948,11568),(11569,11617)],
        'Rapidez': [(11619,11718),(11719,11749)],
        'Quimerismo': [(11798,11818),(11749,11798),(11820,12042),(12044,12096)],
        'Demência': [(12096,12365),(12367,12444)],
        'Dominação': [(12444,12981),(13007,13060)],
        'Fortitude': [(12981,13007),(13072,13133)],
        'Necromancia': [(13133,15386),(15388,15421)],
        'Ofuscação': [(15421,15788),(15790,15833)],
        'Tenebrosidade': [(15889,15894),(15833,15889),(15895,16151),(16153,16204)],
        'Potência': [(16204,16255),(16257,16306),(16345,16352)],
        'Presença': [(16306,16345),(16352,16758)],
        'Metamorfose': [(16758,17190)],
        'Quietus': [(17190,17709)],
        'Serpentis': [(17709,17947),(17949,17988)],
        'Taumaturgia': [(17988,20585)],
        'Vicissitude': [(20586,20614),(20666,20683),(20614,20665),(20683,20872)],
    }.items():
        record('v20', name, *ranges[0], 'cap. 4 · Disciplinas', *ranges[1:])

    for name, ranges in {
        'Bardo': [(36230,36516)],
        'Daimonion': [(36516,36768)],
        'Melpominee': [(37281,37305),(37231,37281),(37306,37407)],
        'Mytherceria': [(37407,37618),(37620,37644),(37672,37702)],
        'Obeah': [(37644,37671),(37703,38005)],
        'Ogham': [(38005,38248)],
        'Sanguinus': [(38248,38362),(38364,38454)],
        'Spiritus': [(38454,38666)],
        'Temporis': [(38666,39078)],
        'Tanatose': [(39078,39248),(39298,39328)],
        'Valeren': [(39328,39351),(39248,39297),(39404,39446)],
        'Visceratika': [(39446,39450),(39352,39404),(39452,39625)],
    }.items():
        record('v20', name, *ranges[0], 'cap. 10 · Disciplinas de linhagem', *ranges[1:])

    sections('v20', [
        ('Trilha da Sabedoria', 26722), ('Trilha do Sangue', 26932), ('Trilha dos Ossos', 27103),
        ('Trilha de Caim', 27258), ('Trilha de Cátari', 27452), ('Trilha do Coração Ferino', 27560),
        ('Trilha do Acordo Honrado', 27774), ('Trilha de Lilith', 27916),
        ('Trilha da Metamorfose', 28091), ('Trilha da Noite', 28250),
        ('Trilha do Paradoxo', 28368), ('Trilha do Poder e da Voz Interior', 28468),
        ('Trilha de Tífon', 28669),
    ], 28900, 'cap. 7 · Moralidade')
    for name, start, end in [
        ('Pontos de bônus', 6545, 6570), ('Vitalidade', 10010, 10114), ('Especialidades', 7762, 7793),
        ('Força de Vontade', 22782, 22893), ('Pontos de Sangue', 22894, 23117), ('Humanidade', 26441, 26722),
        ('Caitiff', 1586, 1610), ('Ritual inicial', 19603, 19648), ('Trilha primária', 18002, 18124),
        ('Linha do Sepulcro', 13181, 13439), ('Linha das Cinzas', 13439, 13543),
        ('Linha dos Ossos', 13543, 13692), ('Linha do Sangue', 18124, 18278),
        ('Linha da Conjuração', 18771, 18812),
    ]:
        record('v20', name, start, end, 'Vampiro 20 Anos')

    sections('m20', [
        ('Adeptos da Virtualidade', 15182), ('Coro Celestial', 15351), ('Culto do Êxtase', 15532),
        ('Chakravanti', 15705), ('Irmandade Akáshica', 16030), ('Oradores dos Sonhos', 16217),
        ('Ordem de Hermes', 16392), ('Verbena', 16575),
    ], 16761, 'cap. 5 · Tradições')
    sections('m20', [
        ('Engenheiros do Vácuo', 19276), ('Iteração X', 19468), ('Nova Ordem Mundial', 19651),
        ('Progenitores', 19827), ('Sindicato', 20018),
    ], 20210, 'cap. 5 · Convenções')
    sections('m20', [
        ('Ahl-i-Batin', 20720), ('Bata’a', 20889), ('Cavaleiros Templários', 21056),
        ('Crianças do Conhecimento', 21230), ('Irmãs de Hipólita', 21410), ('Kopa Loei', 21570),
        ('Ngoma', 21734), ('Órfãos', 21920), ('Taftâni', 22088), ('Vazios', 22253), ('Wu Lung', 22431),
    ], 22618, 'cap. 5 · Ofícios e Independentes')
    sections('m20', [
        ('Dinâmica', 27696), ('Estática', 27722), ('Investigadora', 27748), ('Primordial', 27775),
    ], 27806, 'cap. 6 · Essências')
    sections('m20', [
        ('Correspondência', 55727), ('Entropia', 55894), ('Espírito', 56029), ('Forças', 56184),
        ('Matéria', 56321), ('Mente', 56463), ('Primórdio', 56629), ('Tempo', 56794),
        ('Vida', 56952), ('Ciência Dimensional', 57105), ('Dados', 57287), ('Utilidade Primordial', 57459),
    ], 57660, 'cap. 10 · Esferas')
    for name, start, end in [
        ('Arete', 36082, 36221), ('Força de Vontade', 36221, 36440),
        ('Esfera de Afinidade', 26306, 26347), ('Quintessência', 36440, 36610),
        ('Paradoxo', 36440, 36610), ('Natureza', 27812, 27883), ('Comportamento', 27812, 27883),
        ('Tradições', 25576, 25620), ('União Tecnocrática', 25620, 25642),
        ('Ofícios Discrepantes', 25642, 25685), ('Independentes', 21920, 21948),
        ('Paradigma', 62611, 62718), ('Prática', 63154, 65195),
        ('Instrumentos', 65195, 65333), ('Sociedade do Éter', 15870, 16030),
    ]:
        record('m20', name, start, end, 'Mago 20 Anos')

    sections('v20', [
        ('Aliados', 9013), ('Contatos', 9146), ('Domínio', 9179), ('Fama', 9268),
        ('Geração', 9312), ('Rebanho', 9331), ('Influência', 9349), ('Mentor', 9381),
        ('Recursos', 9426), ('Lacaios', 9523), ('Status', 9618),
    ], 9648, 'cap. 3 · Antecedentes')
    for name, start, end in [
        ('Verdadeiros Brujah', 33889, 34035), ('Gangrel urbano', 34995, 35055),
        ('Salubri antitribu', 35222, 35324), ('Assamita feiticeiro', 35420, 35505),
        ('Assamita vizir', 35505, 35576), ('Trilha da Harmonia', 27780, 27803),
        ('Trilha da Morte e da Alma', 27248, 27258), ('Linha Vítrea', 14534, 14710),
        ('Controle Elemental', 18188, 18278), ('Linha Verde', 18278, 18400),
        ('Mãos de Destruição', 18497, 18553), ('Sedução das Chamas', 18553, 18589),
        ('Poder de Netuno', 18589, 18695), ('Movimento da Mente', 18691, 18771),
        ('Tecnomancia', 19136, 19325), ('Amarrar a Língua Acusadora', 19649, 19670),
        ('Torrente de Sangue', 19670, 19683), ('Comunicação com o Senhor', 19683, 19695),
        ('Defesa do Refúgio Sagrado', 19695, 19710), ('Desvio da Morte de Madeira', 19710, 19726),
        ('Despertar com o Frescor do Anoitecer', 19838, 19856),
        ('Chamado dos Mortos Famintos', 14807, 14817), ('Farol Misterioso', 14817, 14829),
    ]:
        record('v20', name, start, end, 'Vampiro 20 Anos')

    for name, start, end in [
        ('Direção', 29496, 29530), ('Computação', 29993, 30070),
        ('Cosmologia / Subdimensões', 30070, 30101), ('Adestrar Animal', 30660, 30723),
        ('Biotecnologia', 31399, 31461), ('Hipertecnologia', 31498, 31585),
        ('Mochila a Jato', 31585, 31615), ('Demolições', 31783, 31822),
        ('Farmacopeia / Venenos', 31822, 31870), ('Segredos / Dados TR', 31946, 32013),
        ('Aprimoramento', 32787, 32963), ('Arcano / Ocultação', 32963, 33031),
        ('Armas Secretas', 33031, 33106), ('Avatar', 33106, 33341),
        ('Familiar / Companheiro', 33990, 34304), ('Maravilha', 34575, 34649),
        ('Requisições', 35287, 35365), ('Servidores', 35565, 35623),
        ('Sonhos / Hypercram', 35623, 35704), ('Totem', 35785, 36020),
    ]:
        record('m20', name, start, end, 'cap. 6 · Características')

    for name, start, end in [
        ('Natureza', 6949, 6995), ('Comportamento', 6949, 6995),
        ('Segurança', 8534, 8561), ('Incapacidade de Atravessar Água Corrente', 40906, 40913),
        ('Linha do Cadáver', 13930, 14356),
    ]:
        record('v20', name, start, end, 'cap. 3 · Características')

    for name in ['Hobby', 'Profissão', 'Especialidade']:
        record('m20', name, 25698, 25712, 'cap. 6 · Habilidades secundárias')

    for name, start, end in [
        ('Experiência', 10055, 10239), ('Geração · Tabela', 23097, 23117),
    ]:
        record('v20', name, start, end, 'Vampiro 20 Anos')
    for name, start, end in [
        ('Pontos de bônus', 25808, 25823), ('Experiência', 25823, 25838),
        ('Pilotar', 44092, 44129),
    ]:
        record('m20', name, start, end, 'Mago 20 Anos')


    # These skills are catalogued here; the transcription has no individual primary description.
    for name in ['Conhecimento Cultural', 'Navegação', 'Segurança']:
        record('m20', name, 25698, 25712, 'cap. 6 · Lista de Habilidades secundárias')
