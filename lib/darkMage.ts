import { attributes } from './v20';
import { historicTraits } from '../data/historicalVampire';

export const darkMageTitle = 'Mago: Idade das Trevas — 3ª edição';
export const darkMageAttributes = attributes;
export const darkMageSkills = {
  Talentos: ['Prontidão', 'Esportes', 'Consciência', 'Briga', 'Esquiva', 'Empatia', 'Expressão', 'Intimidação', 'Liderança', 'Manha', 'Lábia'],
  Perícias: ['Empatia com Animais', 'Arqueirismo', 'Ofícios', 'Etiqueta', 'Herbalismo', 'Armas Brancas', 'Performance', 'Cavalgar', 'Furtividade', 'Sobrevivência', 'Comércio'],
  Conhecimentos: ['Acadêmicos', 'Cosmologia', 'Enigmas', 'Sabedoria Popular', 'Investigação', 'Linguística', 'Medicina', 'Ocultismo', 'Política', 'Teologia', 'Direito', 'Senescalia'],
};
export const societies: Record<string, { foundation: string; pillars: string[] }> = {
  'Ahl-i-Batin': { foundation: 'Al-Ikhlas', pillars: ['Al-Anbiya', 'Al-Fatiha', 'Al-Hajj', 'Al-Layl'] },
  'Antiga Fé': { foundation: 'Espontaneidade', pillars: ['Outono', 'Primavera', 'Verão', 'Inverno'] },
  'Ordem de Hermes': { foundation: 'Modus', pillars: ['Anima', 'Corona', 'Primus', 'Vires'] },
  'Porta-vozes dos Espíritos': { foundation: 'Sensitividade', pillars: ['Chefe', 'Embusteiro', 'Guerreiro', 'Sábio'] },
  Valdaermen: { foundation: 'Sacrifício (Blôt)', pillars: ['Fara', 'Forlog', 'Galdrar', 'Hjaldar'] },
  'Vozes Messiânicas': { foundation: 'Divindade', pillars: ['Gavri-El', 'Mikha-El', 'Repha-El', 'Uri-El'] },
};
export const darkMageBackgrounds = ['Aliados', 'Contatos', 'Influência', 'Mentor', 'Recursos', 'Chantria', 'Cray', 'Familiar', 'Fonte', 'Destino', 'Biblioteca', 'Santuário', 'Servos', 'Talismã'];
export const darkMagePriorities = { attributes: [7, 5, 3], skills: [13, 9, 5] };
export const darkMageCosts = { attributes: 5, skills: 2, backgrounds: 1, foundation: 5, pillars: 3, willpower: 1 };
export type DarkMageCategory = keyof typeof darkMageCosts;
type Ratings = Record<string, number>;
export function newDarkMage() {
  return {
    edition: 'darkMage' as const, schemaVersion: 1, name: '', player: '', concept: '', society: '', nature: '', demeanor: '', notes: '',
    step: 0, complete: false, age: '', naturalPillar: '',
    order: { attributes: Object.keys(darkMageAttributes), skills: Object.keys(darkMageSkills) },
    attributes: {} as Ratings, skills: {} as Ratings, backgrounds: {} as Ratings, pillars: {} as Ratings,
    bonus: {} as Partial<Record<DarkMageCategory, Ratings>>,
    specialties: [] as { skill: string; name: string }[],
    traits: [] as { kind: 'quality' | 'flaw'; name: string; cost: number }[],
  };
}
export type DarkMage = ReturnType<typeof newDarkMage>;
const total = (ratings: Ratings) => Object.values(ratings).reduce((sum, n) => sum + n, 0);
export function darkMageNames(c: DarkMage, group: DarkMageCategory): readonly string[] {
  switch (group) {
    case 'attributes': return Object.values(darkMageAttributes).flat();
    case 'skills': return Object.values(darkMageSkills).flat();
    case 'backgrounds': return darkMageBackgrounds;
    case 'pillars': return Object.hasOwn(societies, c.society) ? societies[c.society].pillars : [];
    case 'foundation': return Object.hasOwn(societies, c.society) ? [societies[c.society].foundation] : [];
    case 'willpower': return ['Força de Vontade'];
  }
}
export const darkMageMax = (group: DarkMageCategory) => group === 'foundation' || group === 'pillars' ? 3 : group === 'willpower' ? 10 : 5;
export function darkMageBase(c: DarkMage, group: DarkMageCategory, name: string) {
  if (group === 'foundation') return 1;
  if (group === 'willpower') return 5;
  return (group === 'attributes' ? 1 : 0) + (c[group][name] ?? 0);
}
export const darkMageRating = (c: DarkMage, group: DarkMageCategory, name: string) => darkMageBase(c, group, name) + (c.bonus[group]?.[name] ?? 0);
export const darkMageQuintessence = (c: DarkMage) => Math.max(5, darkMageRating(c, 'backgrounds', 'Cray') + darkMageRating(c, 'backgrounds', 'Fonte'));
export const darkMageAura = (c: DarkMage) => [0, 0, 1, 1, 2, 3][darkMageRating(c, 'foundation', darkMageNames(c, 'foundation')[0])];
export const darkMageBonusLeft = (c: DarkMage) => 15 - c.specialties.length + c.traits.reduce((sum, trait) => sum + (trait.kind === 'flaw' ? trait.cost : -trait.cost), 0)
  - (Object.keys(darkMageCosts) as DarkMageCategory[]).reduce((sum, group) => sum + total(c.bonus[group] ?? {}) * darkMageCosts[group], 0);

export function darkMageIssues(c: DarkMage) {
  const errors = [];
  if (![c.name, c.concept, c.nature, c.demeanor].every(value => value.trim()) || !Object.hasOwn(societies, c.society)) errors.push('Defina nome, conceito, Sociedade, Natureza e Comportamento.');
  for (const [group, groups] of [['attributes', darkMageAttributes], ['skills', darkMageSkills]] as const) {
    const traits: Record<string, readonly string[]> = groups;
    if (!c.order[group].every((name, index) => traits[name].reduce((sum, key) => sum + (c[group][key] ?? 0), 0) === darkMagePriorities[group][index]))
      errors.push(`Complete a distribuição de ${group === 'attributes' ? 'Atributos' : 'Habilidades'}.`);
  }
  if (total(c.backgrounds) !== 5) errors.push('Distribua 5 pontos de Antecedentes.');
  if (total(c.pillars) !== 3) errors.push('Distribua 3 pontos de Pilares.');
  if (darkMageBonusLeft(c) !== 0) errors.push('Ajuste o saldo de pontos de bônus.');
  for (const group of Object.keys(darkMageCosts) as DarkMageCategory[]) {
    if (darkMageNames(c, group).some(name => darkMageRating(c, group, name) > darkMageMax(group))) errors.push('Revise os limites de graduação.');
  }
  if (c.specialties.some(({ skill }) => darkMageRating(c, 'skills', skill) < 1)) errors.push('Especializações exigem uma Habilidade conhecida.');
  if (c.traits.some(t => t.name === 'Fonte Viva') && darkMageRating(c, 'backgrounds', 'Fonte') < 1) errors.push('Fonte Viva exige o Antecedente Fonte.');
  if (c.traits.some(t => t.name === 'Pilar Natural') && !darkMageNames(c, 'pillars').includes(c.naturalPillar)) errors.push('Escolha o Pilar Natural da sua Sociedade.');
  if (c.traits.filter(t => t.kind === 'flaw').reduce((sum, trait) => sum + trait.cost, 0) > 7) errors.push('O limite de Defeitos é de 7 pontos.');
  return [...new Set(errors)];
}

export function parseDarkMage(input: unknown): DarkMage {
  const invalid = () => { throw new Error('Ficha de Idade das Trevas: Mago inválida.'); };
  const object = (value: unknown) => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : invalid();
  const string = (value: unknown) => typeof value === 'string' && value.length <= 4000 ? value : invalid();
  const rating = (value: unknown, max: number) => typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max ? value : invalid();
  const list = (value: unknown, max: number): unknown[] => Array.isArray(value) && value.length <= max ? value : invalid();
  const raw = object(input);
  if (raw.edition !== 'darkMage' || raw.schemaVersion !== 1 || typeof raw.complete !== 'boolean') return invalid();
  const c = newDarkMage();
  for (const key of ['name', 'player', 'concept', 'society', 'nature', 'demeanor', 'notes', 'age', 'naturalPillar'] as const) c[key] = string(raw[key] ?? '');
  if (c.society && !Object.hasOwn(societies, c.society)) return invalid();
  c.step = rating(raw.step, 5);
  c.complete = raw.complete;
  const order = object(raw.order);
  for (const group of ['attributes', 'skills'] as const) {
    const values = list(order[group], 3).map(string);
    if (new Set(values).size !== 3 || values.some(value => !c.order[group].includes(value))) return invalid();
    c.order[group] = values;
  }
  const ratings = (group: DarkMageCategory, value: unknown, maximum: number) => Object.fromEntries(Object.entries(object(value)).map(([name, dots]) =>
    darkMageNames(c, group).includes(name) ? [name, rating(dots, maximum)] : invalid()));
  for (const group of ['attributes', 'skills', 'backgrounds', 'pillars'] as const) c[group] = ratings(group, raw[group], group === 'attributes' ? 4 : group === 'backgrounds' ? 5 : 3);
  for (const [key, value] of Object.entries(object(raw.bonus))) {
    if (!Object.hasOwn(darkMageCosts, key)) return invalid();
    const group = key as DarkMageCategory;
    c.bonus[group] = ratings(group, value, darkMageMax(group));
  }
  c.specialties = list(raw.specialties, 15).map(item => {
    const { skill, name } = object(item);
    const entry = { skill: string(skill), name: string(name).trim() };
    if (!entry.name || !darkMageNames(c, 'skills').includes(entry.skill)) return invalid();
    return entry;
  });
  if (new Set(c.specialties.map(item => `${item.skill}:${item.name.toLowerCase()}`)).size !== c.specialties.length ||
    c.specialties.some(item => c.specialties.filter(other => other.skill === item.skill).length > 3)) return invalid();
  c.traits = list(raw.traits, 22).map(item => {
    const { kind, name, cost } = object(item);
    if (kind !== 'quality' && kind !== 'flaw') return invalid();
    if (!historicTraits('darkMage', kind).some(([key, ...dots]) => key === name && dots.includes(cost as number))) return invalid();
    return { kind, name: string(name), cost: rating(cost, 7) };
  });
  if (new Set(c.traits.map(t => t.name)).size !== c.traits.length || (c.complete && darkMageIssues(c).length)) return invalid();
  return c;
}

const prefix = 'whitewolf_darkMage_v1:';
export const darkMageSaveKey = () => prefix + crypto.randomUUID();
export function darkMageLibrary(storage: Storage) {
  const result: { key: string; name: string; complete: boolean }[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(prefix)) continue;
    try {
      const { name, complete } = parseDarkMage(JSON.parse(storage.getItem(key) ?? 'null'));
      result.push({ key, name, complete });
    } catch { /* Keep unreadable saves available for recovery. */ }
  }
  return result;
}
