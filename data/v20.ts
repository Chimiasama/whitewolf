// V20, capítulos 2, 4, 7 e 10. O apêndice lista Qualidades e Defeitos.
export const archetypes = [
  'Arquiteto', 'Autocrata', 'Bon Vivant', 'Caçador de Emoções', 'Camaleão', 'Capitalista', 'Celebrante',
  'Cientista', 'Competidor', 'Conformista', 'Criança', 'Diletante', 'Diretor', 'Enigma', 'Esperto',
  'Excêntrico', 'Fanático', 'Galante', 'Guru', 'Idealista', 'Juiz', 'Ladino', 'Malandro', 'Mártir',
  'Masoquista', 'Monstro', 'Olho da Tempestade', 'Pedagogo', 'Penitente', 'Perfeccionista',
  'Ranzinza', 'Rebelde', 'Sadista', 'Samaritano', 'Show de Horrores', 'Sociopata', 'Soldado',
  'Solitário', 'Sobrevivente', 'Tradicionalista', 'Valentão', 'Visionário',
];

export const weaknesses: Record<string, string> = {
  Assamita: 'A maldição reage ao sangue de outros vampiros.',
  Brujah: 'A dificuldade para resistir ao frenesi aumenta em 2.',
  Gangrel: 'O frenesi pode deixar traços animais temporários ou permanentes.',
  Giovanni: 'Alimentar-se de mortais causa dor e duplica o dano da alimentação.',
  Lasombra: 'Sem reflexo; a luz solar inflige um nível adicional de dano.',
  Malkaviano: 'Escolha uma perturbação permanente.',
  Nosferatu: 'Aparência 0, inclusive após a criação.',
  Ravnos: 'Escolha o vício ao qual tem dificuldade de resistir.',
  'Seguidores de Set': 'A luz solar causa dois níveis a mais de dano e luz intensa penaliza os testes.',
  Toreador: 'Beleza pode prender sua atenção e exigir um teste de Autocontrole ou Instinto.',
  Tremere: 'O primeiro gole de sangue conta como dois para formar o laço de sangue.',
  Tzimisce: 'Precisa repousar com terra de um local significativo. Registre a origem.',
  Ventrue: 'Alimenta-se somente do tipo de mortal escolhido.',
  Caitiff: 'Sem fraqueza de clã compartilhada. Disciplinas evoluem com multiplicador 6.',
  Samedi: 'Aparência 0 devido ao aspecto de cadáver.',
};

export const primaryPaths: Record<string, string[]> = {
  Taumaturgia: ['Linha do Sangue', 'Sedução das Chamas', 'Movimento da Mente', 'Linha da Conjuração', 'Mãos de Destruição', 'Poder de Netuno', 'Controle Elemental', 'Linha Verde', 'Tecnomancia'],
  Necromancia: ['Linha do Sepulcro', 'Linha dos Ossos', 'Linha das Cinzas', 'Linha Vítrea', 'Linha do Cadáver'],
};

export const firstRituals: Record<string, string[]> = {
  Taumaturgia: ['Amarrar a Língua Acusadora', 'Torrente de Sangue', 'Defesa do Refúgio Sagrado', 'Despertar com o Frescor do Anoitecer', 'Comunicação com o Senhor', 'Desvio da Morte de Madeira'],
  Necromancia: ['Chamado dos Mortos Famintos', 'Farol Misterioso'],
};

export const v20MoralPaths = {
  'Trilha do Sangue': { conviction: true, instinct: false },
  'Trilha dos Ossos': { conviction: true, instinct: false },
  'Trilha de Caim': { conviction: true, instinct: true },
  'Trilha de Cátari': { conviction: true, instinct: true },
  'Trilha da Morte e da Alma': { conviction: true, instinct: false },
  'Trilha do Coração Ferino': { conviction: true, instinct: true },
  'Trilha da Harmonia': { conviction: false, instinct: true },
  'Trilha do Acordo Honrado': { conviction: false, instinct: false },
  'Trilha de Lilith': { conviction: true, instinct: true },
  'Trilha do Poder e da Voz Interior': { conviction: true, instinct: true },
  'Trilha da Metamorfose': { conviction: true, instinct: true },
  'Trilha da Noite': { conviction: true, instinct: true },
  'Trilha do Paradoxo': { conviction: true, instinct: false },
  'Trilha de Tífon': { conviction: true, instinct: false },
};

type CatalogTrait = readonly [name: string, ...costs: number[]];
export const qualities: CatalogTrait[] = [
  ['Sentido Aguçado', 1], ['Ambidestro', 1], ['Brigão', 1], ['Equilíbrio Felino', 1], ['Madrugador', 1],
  ['Ingerir Comida', 1], ['Fisionomia Amigável', 1], ['Rubor de Saúde', 2], ['Voz Encantadora', 2],
  ['Temerário', 3], ['Digestão Eficiente', 3], ['Corpo Grande', 4],
  ['Frieza Lógica', 1], ['Bom Senso', 1], ['Concentração', 1], ['Introspecção', 1], ['Língua', 1],
  ['Noção Exata do Tempo', 1], ['Conhecimento Proveitoso', 1], ['Código de Honra', 2], ['Sono Leve', 2],
  ['Linguista Nato', 2], ['Aptidão com Computadores', 3], ['Memória Eidética', 3], ['Temperamento Calmo', 3],
  ['Vontade de Ferro', 3], ['Precoce', 3],
  ['Frequentador do Elísio', 1], ['Ex-Carniçal', 1], ['Inofensivo', 1], ['Líder Nato', 1],
  ['Senhor de Prestígio', 1], ['Protegido', 1], ['Reputação', 1], ['Veterano', 1], ['Favor', 1, 2, 3, 4, 5, 6],
  ['Valentão', 2], ['Velho Companheiro', 2], ['Amigo do Xerife', 2], ['Peregrino', 2], ['Santidade', 2],
  ['Informações Alheias', 2], ['Informações Sobre o Inimigo', 2], ['Conhecedor Subterrâneo', 3],
  ['Estrela Ascendente', 3], ['Amigo da Primigênie/Bispo', 4], ['Laços Quebrados', 4],
  ['Aura Enganosa', 1], ['Toque de Cura', 1], ['Inofensivo aos Animais', 1], ['Médium', 2],
  ['Resistência a Magia', 2], ['Diablerie Oculta', 3], ['Sorte', 3], ['Habilidade Oracular', 3],
  ['Mentor Espiritual', 3], ['Amor Verdadeiro', 4], ['Disciplina Adicional', 5],
  ['Imunidade ao Laço de Sangue', 5], ['Nove Vidas', 6], ['Fé Verdadeira', 7],
];

export const flaws: CatalogTrait[] = [
  ['Deficiência Auditiva', 1], ['Estatura Baixa', 1], ['Cheiro do Túmulo', 1], ['Tique Nervoso', 1],
  ['Deficiência Visual', 1, 3], ['Desfigurado', 2], ['Décima Quarta Geração', 2], ['Mordida Entorpecida', 2],
  ['Mordida Infecciosa', 2], ['Caolho', 2], ['Vulnerabilidade a Prata', 2], ['Ferimento Exposto', 2, 4],
  ['Olhos Incandescentes', 3], ['Vício', 3], ['Criança', 3], ['Deformidade', 3], ['Aleijado', 3],
  ['Preguiçoso', 3], ['Monstruoso', 3], ['Presas Permanentes', 3], ['Ferimento Permanente', 3],
  ['Cura Demorada', 3], ['Décima Quinta Geração', 4], ['Portador de Doença Contagiosa', 4],
  ['Surdez', 4], ['Mudo', 4], ['Sangue Fraco', 4], ['Pele Cadavérica', 5], ['Vitae Infértil', 5], ['Cegueira', 6],
  ['Sono Pesado', 1], ['Pesadelos', 1], ['Exclusão da Presa', 1], ['Timidez', 1], ['Coração Mole', 1],
  ['Dificuldade de Fala', 1], ['Teimoso', 1], ['Amnésia', 2], ['Vingança', 2], ['Lunático', 2],
  ['Fobia', 2], ['Cabeça Quente', 2], ['Estereótipo', 2], ['Bairrismo', 2], ['Sede de Inocência', 2],
  ['Vítima da Máscara', 2], ['Vontade Fraca', 3], ['Consumo Conspícuo', 4], ['Culpa Destruidora', 4], ['Flashbacks', 6],
  ['Apresentação Desastrosa', 1], ['Segredo Sombrio', 1], ['Dispensável', 1], ['Compreensão Falha', 1],
  ['Ressentimento do Senhor', 1], ['Senhor Indigno', 1], ['Responsabilidade Especial', 1],
  ['Identidade Trocada', 1], ['Simpatizante', 1], ['Recém-Chegado', 1], ['Novato', 1], ['Alvo de Recrutamento', 1],
  ['Inimigo', 1, 2, 3, 4, 5], ['Unido ao Sangue', 2], ['Joguete', 2], ['Pretendente Fugaz', 2],
  ['Fracassado', 2], ['Infrator da Máscara', 2], ['Chamas do Passado', 2], ['Senhores Rivais', 2],
  ['Insolente', 2], ['Desgraça para o Sangue', 3], ['Ex-Príncipe', 3], ['Caçado como um Cão', 3],
  ['Dedo-Duro', 3], ['Dormindo com o Inimigo', 3], ['Inimigo de um Clã', 3], ['Caçado', 4],
  ['Mestre Repugnante', 4], ['Visado', 4], ['Membro de Seita sob Observação', 4],
  ['Vítima de Caçada de Sangue', 4, 6], ['Alvo de Risos', 5],
  ['Imagem sem Reflexo', 1], ['Brisa Frígida', 1], ['Repulsa ao Alho', 1], ['Toque de Congelamento', 1],
  ['Amaldiçoado', 1, 2, 3, 4, 5], ['Marca do Amaldiçoado', 2], ['Visão Agonizante', 2],
  ['Presença Sinistra', 2], ['Senhor das Moscas', 2], ['Incapacidade de Atravessar Água Corrente', 3],
  ['Assombrado', 3], ['Repulsa a Cruzes', 3], ['Aperto dos Amaldiçoados', 4], ['Futuro Negro', 5], ['Sensibilidade à Luz', 5],
];

export const traitNotes: Record<string, string> = {
  'Sentido Aguçado': 'Escolha um sentido. Testes que dependem dele têm dificuldade reduzida em dois.',
  'Líder Nato': 'Requer Carisma 3. Adiciona dois dados a testes de Liderança.',
  'Disciplina Adicional': 'Escolha uma Disciplina aprovada pelo Narrador para tratá-la como Disciplina de clã.',
  'Resistência a Magia': 'Aumenta em dois a dificuldade de rituais dirigidos ao personagem. Impede aprender Taumaturgia e Necromancia.',
  'Imunidade ao Laço de Sangue': 'Impede laços de sangue. Indisponível para Tremere.',
  'Fé Verdadeira': 'Concede um ponto de Fé Verdadeira e requer Humanidade 9 ou superior.',
  'Cabeça Quente': 'Aumenta em dois a dificuldade para resistir ao frenesi. Indisponível para Brujah.',
  'Monstruoso': 'Aparência 0. Indisponível se a fraqueza da linhagem já fixa Aparência em zero.',
  'Décima Quarta Geração': 'Limita Disciplinas a 4. Impede comprar Geração e começar com Status.',
  'Décima Quinta Geração': 'Limita Disciplinas a 3. Impede comprar Geração e começar com Status.',
  'Exclusão da Presa': 'Escolha o tipo de presa que evita. Indisponível para Ventrue.',
};
