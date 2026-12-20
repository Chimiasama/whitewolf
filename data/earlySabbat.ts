export const earlySabbatClans = {
  Lasombra: ['Dominação', 'Tenebrosidade', 'Potência'],
  Tzimisce: ['Animalismo', 'Auspícios', 'Vicissitude'],
  'Assamita antitribu': ['Rapidez', 'Ofuscação', 'Quietus'],
  'Brujah antitribu': ['Rapidez', 'Potência', 'Presença'],
  'Gangrel antitribu rural': ['Animalismo', 'Fortitude', 'Metamorfose'],
  'Gangrel antitribu urbano': ['Rapidez', 'Ofuscação', 'Metamorfose'],
  'Malkaviano antitribu': ['Auspícios', 'Demência', 'Ofuscação'],
  'Nosferatu antitribu': ['Animalismo', 'Ofuscação', 'Potência'],
  Pander: [],
  'Ravnos antitribu': ['Animalismo', 'Quimerismo', 'Fortitude'],
  'Serpentes da Luz': ['Ofuscação', 'Presença', 'Serpentis'],
  'Toreador antitribu': ['Auspícios', 'Rapidez', 'Presença'],
  'Tremere antitribu': ['Auspícios', 'Dominação', 'Taumaturgia'],
  'Ventrue antitribu': ['Auspícios', 'Dominação', 'Fortitude'],
};
export const earlySabbatPaths = Object.fromEntries([
  'Trilha de Caim', 'Trilha dos Cátaros', 'Trilha da Morte e da Alma', 'Trilha das Revelações Malignas',
  'Trilha da Harmonia', 'Trilha do Acordo Honrado', 'Trilha do Poder e da Voz Interior',
].map(name => [name, { conviction: false, instinct: false }]));
export const earlySabbatAbilities = {
  Talentos: ['Adivinhação', 'Esmola'],
  Perícias: ['Luta às Cegas', 'Alterações Corporais', 'Engolir Fogo', 'Caminhar sobre o Fogo', 'Encantar Serpentes', 'Tortura'],
  Conhecimentos: ['Conhecimento da Mão Negra', 'Cultura do Sabá', 'Cultura da Camarilla', 'Cultura do Esgoto'],
};

export const earlySabbatBackgrounds = ['Identidade Alternativa', 'Membro da Mão Negra', 'Reconhecimento do Bando'];
export const earlySabbatTraits: Record<'quality' | 'flaw', [string, ...number[]][]> = {
  quality: [
    ['Silêncio', 1], ['Aptidão Mística', 2], ['Santidade', 2], ['Líder Nato', 1],
    ['Aptidão Divinatória', 3], ['Voz Encantadora', 2], ['Influência Lunar', 1],
    ['Precognição', 4], ['Sensibilidade Mágica', 1], ['Aptidão Mágica Inata', 5],
    ['Harmonia Especial', 2], ['Nove Vidas', 6], ['Parente Vampiro', 1, 2, 3],
    ['Distinção no Bando', 2], ['Aliado Aceito', 1], ['Amizade Aprovada', 2],
    ['Equilíbrio Felino', 1], ['Madrugador', 1],
  ],
  flaw: [
    ['Lunático', 2], ['Punição do Bando', 1], ['Não Possui Reflexo', 2], ['Rival no Bando', 1],
    ['Responsabilidade Especial', 1], ['Presença Lúgubre', 2], ['Desgraça do Bando', 2], ['Inimigo no Bando', 2, 3],
    ['Membro da Seita sob Observação', 4], ['Preguiçoso', 1], ['Vulnerabilidade à Prata', 2],
    ['Vetor de Doenças', 4], ['Vitae Infértil', 3], ['Cura Lenta', 3], ['Vício', 3],
  ],
};
