import catalog from '../data/forsaken2Powers.json' with { type: 'json' };

export const auspices = {
  Cahalith: { moon: 'Lua Gibosa', renown: 'Glória', skills: ['Ofícios', 'Expressão', 'Persuasão'], first: ['Conhecimento', 'Inspiração'], second: ['Inspiração', 'Conhecimento'] },
  Elodoth: { moon: 'Meia-Lua', renown: 'Honra', skills: ['Empatia', 'Investigação', 'Política'], first: ['Intuição', 'Proteção'], second: ['Intuição', 'Proteção'] },
  Irraka: { moon: 'Lua Nova', renown: 'Sagacidade', skills: ['Furto', 'Furtividade', 'Lábia'], first: ['Dissimulação', 'Evasão'], second: ['Evasão', 'Dissimulação'] },
  Ithaeur: { moon: 'Lua Crescente', renown: 'Sabedoria', skills: ['Empatia com Animais', 'Medicina', 'Ocultismo'], first: ['Elementos', 'Modelagem'], second: ['Elementos', 'Modelagem'] },
  Rahu: { moon: 'Lua Cheia', renown: 'Pureza', skills: ['Briga', 'Intimidação', 'Sobrevivência'], first: ['Dominância', 'Força'], second: ['Dominância', 'Força'] },
};
export const tribes = {
  'Garras de Sangue': { renown: 'Glória', gifts: ['Inspiração', 'Fúria', 'Força'] },
  'Sombras Descarnadas': { renown: 'Sabedoria', gifts: ['Morte', 'Elementos', 'Intuição'] },
  'Aqueles que Caçam nas Trevas': { renown: 'Pureza', gifts: ['Natureza', 'Dissimulação', 'Proteção'] },
  'Mestres do Ferro': { renown: 'Sagacidade', gifts: ['Conhecimento', 'Modelagem', 'Tecnologia'] },
  'Senhores das Tempestades': { renown: 'Honra', gifts: ['Evasão', 'Dominância', 'Clima'] },
  'Lobos Fantasmas': { renown: '', gifts: [] },
};
export const renownNames = ['Glória', 'Honra', 'Pureza', 'Sabedoria', 'Sagacidade'];
export const forsakenPowers = catalog;
export const isForsakenEdition = (edition: string) => edition === 'forsaken1' || edition === 'forsaken2';

export function newForsakenTraits() {
  return {
    bonusSkill: '', specialty: '', renown: '', boneTouchstone: '', kuruth: '',
    gifts: ['', '', ''], rites: [] as string[], ritePoints: 0,
    classicGifts: ['', '', ''].map(() => ({name: '', group: '', level: 1})),
    ritualTraining: false, classicRites: [] as string[],
  };
}
type Traits = ReturnType<typeof newForsakenTraits>;
type Sheet = { edition: string; lineage: string; faction: string; skills: Record<string, number>; forsaken: Traits };
export function auspiceOf(c: Sheet) {
  return Object.hasOwn(auspices, c.lineage) ? auspices[c.lineage as keyof typeof auspices] : undefined;
}
export function tribeOf(c: Sheet) {
  return Object.hasOwn(tribes, c.faction) ? tribes[c.faction as keyof typeof tribes] : undefined;
}
export function forsakenRenown(c: Sheet) {
  const ratings: Record<string, number> = Object.fromEntries(renownNames.map(name => [name, 0]));
  for (const name of [auspiceOf(c)?.renown, tribeOf(c)?.renown, c.forsaken.renown]) {
    if (name && Object.hasOwn(ratings, name)) ratings[name]++;
  }
  return ratings;
}
export function skillDot(c: Sheet, name: string) {
  return Number(c.edition === 'forsaken2' && c.forsaken.bonusSkill === name &&
    !!auspiceOf(c)?.skills.includes(name) && (c.skills[name] ?? 0) < 5);
}
export function moonFacets(c: Sheet) {
  const auspice = auspiceOf(c);
  return auspice ? catalog.filter(p => p.kind === 'moon' && p.group === c.lineage &&
    (p.level ?? 0) <= (forsakenRenown(c)[auspice.renown] ?? 0)) : [];
}
export function secondGiftOptions(c: Sheet, slot: number) {
  const auspice = auspiceOf(c);
  if (!auspice) return [];
  const renown = forsakenRenown(c);
  if (slot === 2 && renown[auspice.renown] >= 2) return [];
  const other = catalog.find(p => p.id === c.forsaken.gifts[slot === 0 ? 1 : 0]);
  const affinities = [...auspice.second, ...(tribeOf(c)?.gifts ?? [])];
  return catalog.filter(p => !!renown[p.renown ?? ''] && (slot === 2 ? p.kind === 'wolf'
    : p.kind === 'shadow' && affinities.includes(p.group) && other?.group !== p.group));
}
export const firstGiftGroups = (c: Sheet, slot: number) => {
  const auspice = auspiceOf(c);
  if (!auspice) return [];
  if (slot === 0) return [auspice.moon, ...auspice.first];
  const tribe = tribeOf(c);
  if (slot === 1 && c.faction !== 'Lobos Fantasmas') {
    if (c.faction === 'Aqueles que Caçam nas Trevas') return ['Dissimulação', 'Elementos', 'Natureza'];
    if (c.faction === 'Sombras Descarnadas') return ['Intuição', 'Morte', 'Proteção'];
    return tribe?.gifts ?? [];
  }
  const common = ['Pai Lobo', 'Mãe Luna'];
  return slot === 1 ? common : [...new Set([...common, ...Object.values(auspices).flatMap(a => a.first),
    ...Object.values(tribes).flatMap(t => t.gifts), auspice.moon])].sort();
};
export const classicGiftLimit = (c: Sheet) => {
  const ratings = forsakenRenown(c);
  return Math.max(ratings[auspiceOf(c)?.renown ?? ''] ?? 0, ratings[tribeOf(c)?.renown ?? ''] ?? 0);
};
export function riteCost(ids: string[]) {
  return ids.reduce((sum, id) => sum + (catalog.find(p => p.kind === 'rite' && p.id === id)?.level ?? 0), 0);
}

export function forsakenPowerNames(c: Sheet) {
  if (c.edition === 'forsaken1') return [
    ...c.forsaken.classicGifts.slice(0, c.forsaken.ritualTraining ? 2 : 3)
      .filter(gift => gift.name.trim()).map(gift => `${gift.name} · ${gift.group} ${gift.level}`),
    ...c.forsaken.classicRites.filter(name => name.trim()).map(name => `Rito · ${name}`),
  ];
  return [
    ...moonFacets(c).map(power => `${power.name} · Lua ${power.level}`),
    ...c.forsaken.gifts.flatMap(id => catalog.filter(power => power.id === id).map(power => `${power.name} · ${power.group}`)),
    ...c.forsaken.rites.flatMap(id => catalog.filter(power => power.id === id).map(power => `Rito · ${power.name} ${power.level}`)),
  ];
}
