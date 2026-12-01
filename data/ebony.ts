// Vampiros do Reino de Ébano, capítulos 2–4 e apêndice.
export const ebonyLegacies: Record<string, string[]> = {
  Akunanse: ['Abombwe', 'Animalismo', 'Fortitude'],
  'Seguidores de Set': ['Presença', 'Ofuscação', 'Serpentis'],
  Guruhi: ['Animalismo', 'Potência', 'Presença'],
  Ishtarri: ['Rapidez', 'Fortitude', 'Presença'],
  Kinyonyi: ['Animalismo', 'Quimerismo', 'Fortitude'],
  Naglopers: ['Animalismo', 'Auspícios', 'Vicissitude'],
  Osebo: ['Auspícios', 'Rapidez', 'Potência'],
  Shango: ['Rapidez', 'Dur-An-Ki', 'Ofuscação'],
  'Xi Dundu': ['Dominação', 'Tenebrosidade', 'Potência'],
};
export const ebonyAppendix: Record<string, string[]> = {
  Malkaviano: ['Auspícios', 'Demência', 'Ofuscação'],
  'Mla Watu': ['Auspícios', 'Fortitude', 'Necromancia'],
  'Nkulu Zao': ['Auspícios', 'Fortitude', 'Obeah'],
  Ventrue: ['Dominação', 'Fortitude', 'Presença'],
};

export const ebonyPaths = ['Mau-olhado', 'Linha do Abombo'];
export const ebonyQualities: (readonly [string, ...number[]])[] = [
  ['Bem Marcado', 1], ['Leite Nutrido', 2], ['Excelente Sede', 3], ['Visagem Moldável', 4], ['Dia Estranho', 5],
];
export const ebonyFlaws: (readonly [string, ...number[]])[] = [
  ['Marca do Mal', 1], ['Assolado', 2], ['Sem Sentimentos', 2], ['Contaminação Estranha', 2], ['Visão Contrária', 3],
  ['Abraço Corrompido', 3], ['Geração Fixa', 3], ['Medo Rural', 3], ['Atado à Terra', 3], ['Abraço Infeliz', 4],
];
