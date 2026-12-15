import options from './historicalOptions.json' with { type: 'json' };

export const guideSecondary = options.secondary;
export const guideArchetypes = options.archetypes;

export const guideClans: Record<string, string[]> = {
  Assamita: ['Rapidez', 'Ofuscação', 'Quietus'],
  'Seguidores de Set': ['Ofuscação', 'Presença', 'Serpentis'],
  Giovanni: ['Dominação', 'Necromancia', 'Potência'],
  Ravnos: ['Animalismo', 'Quimerismo', 'Fortitude'],
  Salubri: ['Auspícios', 'Fortitude', 'Obeah'],
  'Filhas da Cacofonia': ['Fortitude', 'Melpominee', 'Presença'],
  Samedi: ['Necromancia', 'Ofuscação', 'Tanatose'],
};
export const ghoulLineages: Record<string, string[]> = {
  Servo: [], Independente: [],
  Bratovitch: ['Animalismo', 'Vicissitude'], Grimaldi: ['Rapidez', 'Dominação', 'Fortitude'],
  Obertus: ['Auspícios', 'Ofuscação', 'Vicissitude'], Zantosa: ['Auspícios', 'Presença', 'Vicissitude'],
};
export const historicTraits = (book: keyof typeof options.traits, kind: 'quality' | 'flaw'): [string, ...number[]][] =>
  Object.entries(options.traits[book]).filter(([, trait]) => trait.kinds.includes(kind)).map(([name, trait]) => [name, ...trait.dots]);
