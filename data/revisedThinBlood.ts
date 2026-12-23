import excerpts from './revisedThinBloodExcerpts.json' with { type: 'json' };

// Tempo do Sangue Fraco, capítulo 3, pp. 71–91.
export const revisedThinBloodQualities = [
  ['Inofensivo aos Animais', 1], ['Enfrentar as Chamas', 3], ['Contato Sobrenatural', 3],
] as const;

export const revisedThinBloodFlaws = [
  ['Anos Devastadores', 2], ['Aversão ao Sangue', 4], ['Fraqueza de Clã', 2],
  ['Decrepitude', 3], ['Sem Presas', 2], ['Compulsão por Contar', 2],
  ['Aversão a Rosas Silvestres', 1], ['Fetiche Alimentar', 1], ['Fetiche de Poder', 3], ['Protegido', 3],
] as const;

export const dhampirQualities = [
  ['Perceber Vampiros', 2, 5],
] as const;

export const dhampirFlaws = [
  ['Ossos Frágeis', 5],
] as const;

export const revisedThinBloodArchetypes = [
  'Autarcas', 'Cleavers', 'Desgarrados', 'Arrivistas', 'Precursores', 'Videntes',
] as const;

export const revisedThinBloodXpCosts = [
  ['Nova Habilidade', '3'], ['Nova Trilha de Taumaturgia ou Necromancia', '10'],
  ['Nova Disciplina', '15'], ['Atributo', 'Atual × 4'], ['Habilidade', 'Atual × 2'],
  ['Disciplina do clã', 'Atual × 10'], ['Outra Disciplina', 'Atual × 14'],
  ['Disciplina de Caitiff', 'Atual × 12'], ['Trilha secundária', 'Atual × 8'],
  ['Virtude', 'Atual × 2'], ['Humanidade', 'Atual × 2'], ['Força de Vontade', 'Atual'],
] as const;

export const dhampirXpCosts = [
  ['Nova Habilidade', '3'], ['Nova Trilha de Taumaturgia', '20'], ['Nova Disciplina', '20'],
  ['Força de Vontade', 'Atual'], ['Humanidade', 'Atual × 2'], ['Virtude', 'Atual × 2'],
  ['Habilidade', 'Atual × 2'], ['Atributo', 'Atual × 5'], ['Trilha de Taumaturgia', 'Atual × 15'],
  ['Disciplina', 'Atual × 25'],
] as const;

type ThinBloodExcerpt = {
  title: string;
  text: string;
  details?: string[];
  source: string;
  sourceUrl: string;
  language: 'pt-BR';
};

const notes = excerpts as Record<string, ThinBloodExcerpt>;

export function revisedThinBloodReference(name: string): ThinBloodExcerpt | undefined {
  return Object.hasOwn(notes, name) ? notes[name] : undefined;
}
