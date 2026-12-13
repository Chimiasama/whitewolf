import { attributes, healthLevels, vampireRules, woundPenalties, sum } from './v20';
import { v2Archetypes } from '../data/v2';

export const orientTitle = 'Vampiros do Oriente';
export const orientAttributes = attributes;
const skills = vampireRules('v2').abilities;
export const orientSkills = {
  Talentos: skills.Talentos,
  Perícias: [...new Set([...skills.Perícias.filter(name => name !== 'Música'), 'Acrobacia', 'Ofícios', 'Artes Marciais', 'Meditação', 'Atuação', 'Predição', 'Tortura'])],
  Conhecimentos: [...skills.Conhecimentos, 'Enigmas', 'Rituais'],
};
export const demonArts = ['Vento Negro', 'Shintai Demoníaco'];
export const orientPowers = {
  Shintai: ['Shintai do Sangue', 'Shintai dos Ossos', 'Shintai do Jade', 'Shintai da Carne', 'Shintai da Chama-Fantasma'],
  Chi: ['Equilíbrio', 'Prana Yang', 'Prana Yin', 'Trama'],
  Alma: ['Cultivo', 'Chi’iu Muh', 'Interiorizar', 'Obrigação'],
  'Artes Demoníacas': demonArts,
};
export const demonFeatures: Record<string, number> = {
  Garras: 1, 'Armadura Demoníaca': 5, 'Arma Demoníaca': 1, 'Braços Extras': 1,
  Imundície: 1, Horror: 2, Hoste: 1, 'Tamanho Enorme': 1, Bocarra: 1, Espinhos: 1,
  Cauda: 1, 'Ferrão de Escorpião': 1, 'Terceiro Olho': 1, Asas: 1,
};
export function orientHealthTrack(c: OrientCharacter, demonForm = false) {
  const base = healthLevels.map((label, index) => ({ label, penalty: woundPenalties[index + 1] }));
  return demonForm && c.demonForm.includes('Tamanho Enorme') ? [...Array.from({ length: 3 }, () => base[0]), ...base] : base;
}
export const orientChoices = {
  direction: ['Norte', 'Oeste', 'Centro', 'Sul', 'Leste'],
  dharma: ['O Uivo do Tigre-Demônio', 'O Caminho do Grou Resplandecente', 'O Canto das Sombras', 'A Trilha dos Mil Sussurros', 'A Dança do Dragão Inquieto'],
  nature: v2Archetypes, demeanor: v2Archetypes,
  poNature: ['Bandido', 'Bárbaro', 'Enganador', 'Demônio', 'Tolo', 'Legalista', 'Macaco', 'Escravo'],
};
export const orientBackgrounds = [...vampireRules('v2').backgrounds.filter(n => !['Geração', 'Status'].includes(n)), 'Horóscopo', 'Talismã de Jade', 'Artefato Mágico', 'Nushi', 'Ritos'];
export const nativeTraits = {
  quality: { 'Mentor Demoníaco': 5 },
  flaw: { Akuma: 3, Contaminado: 6, 'Corpo Diferente': 1, Analfabeto: 3, 'Ancestrais Vingativos': 4 },
};
export const orientCatalog: Record<'attributes' | 'skills' | 'powers' | 'backgrounds' | 'chi' | 'soul', readonly string[]> = {
  attributes: Object.values(orientAttributes).flat(), skills: Object.values(orientSkills).flat(),
  powers: Object.values(orientPowers).flat(), backgrounds: orientBackgrounds,
  chi: ['Yin', 'Yang'], soul: ['Hun', 'P’o', 'Força de Vontade'],
};
export type OrientGroup = keyof typeof orientCatalog;
const groups = Object.keys(orientCatalog) as OrientGroup[];
type Ratings = Record<string, number>;
const blank = (): Record<OrientGroup, Ratings> => ({ attributes: {}, skills: {}, powers: {}, backgrounds: {}, chi: {}, soul: {} });
export type OrientTrait = { kind: 'quality' | 'flaw'; name: string; cost: number };
export function newOrient() {
  return {
    edition: 'orient' as const, schemaVersion: 1, name: '', concept: '', court: '', wu: '', notes: '', direction: '', dharma: '', nature: '', demeanor: '', poNature: '',
    martialStyle: '', demonForm: [] as string[], rites: [] as { name: string; level: number }[], attributeOrder: [] as string[], skillOrder: [] as string[],
    base: blank(), bonus: blank(), traits: [] as OrientTrait[], step: 0, complete: false,
  };
}
export type OrientCharacter = ReturnType<typeof newOrient>;
export function orientRating(c: OrientCharacter, group: OrientGroup, name: string): number {
  const innate = name === 'Força de Vontade' ? orientRating(c, 'soul', 'Hun') :
    name === 'P’o' ? 3 : group === 'attributes' || group === 'chi' || name === 'Hun' ? 1 : 0;
  return innate + (c.base[group][name] ?? 0) + (c.bonus[group][name] ?? 0);
}
export function orientBalance(c: OrientCharacter) {
  const difference = orientRating(c, 'chi', 'Yin') - orientRating(c, 'chi', 'Yang');
  return difference >= 2 ? 'Yin' : difference <= -2 ? 'Yang' : 'Equilibrado';
}
export const orientCost = (group: OrientGroup, name: string) =>
  group === 'attributes' ? 5 : group === 'skills' ? name === 'Artes Marciais' ? 3 : 2 : group === 'powers' ? 10 : group === 'chi' || name === 'Hun' ? 3 : 1;
export const orientXp = [
  ['Atributo', 'Atual × 4'], ['Nova Habilidade', '3'], ['Habilidade', 'Atual × 2'],
  ['Artes Marciais', '150% do custo normal da Habilidade'], ['Nova Disciplina', '10'], ['Disciplina', 'Atual × 8'],
  ['Yin, Yang ou Hun', 'Atual × 3'], ['P’o ou Força de Vontade', 'Atual'],
] as const;
const flaws = (c: OrientCharacter) => c.traits.filter(t => t.kind === 'flaw').reduce((total, t) => total + t.cost, 0);
export const orientBonusLeft = (c: OrientCharacter) => 15 + flaws(c)
  - c.traits.filter(t => t.kind === 'quality').reduce((total, t) => total + t.cost, 0)
  - groups.reduce((total, group) => total + Object.entries(c.bonus[group]).reduce((cost, [name, dots]) => cost + orientCost(group, name) * dots, 0), 0);
export function orientPool(c: OrientCharacter, group: 'attributes' | 'skills', label: string, names: readonly string[]) {
  const order = group === 'attributes' ? c.attributeOrder : c.skillOrder;
  const limit = (group === 'attributes' ? [7, 5, 3] : [13, 9, 5])[order.indexOf(label)] ?? 0;
  const used = names.reduce((total, name) => total + (name === 'Artes Marciais' ? 2 : 1) * (c.base[group][name] ?? 0), 0);
  return { limit, used };
}
export const orientFixedPools = [['powers', 3, 'Disciplinas'], ['backgrounds', 5, 'Antecedentes'], ['chi', 4, 'Virtudes do Chi'], ['soul', 0, 'Virtudes da Alma']] as const;
export function orientIssues(c: OrientCharacter, finish = false) {
  const errors: string[] = [];
  for (const [group, catalog] of [['attributes', orientAttributes], ['skills', orientSkills]] as const) {
    for (const [label, names] of Object.entries(catalog)) {
      const { used, limit } = orientPool(c, group, label, names);
      if (used > limit || (finish && used !== limit)) errors.push(`Confira os pontos de ${label}.`);
    }
  }
  for (const [group, limit, label] of orientFixedPools) {
    const used = sum(c.base[group]);
    if (used > limit || (finish && used !== limit)) errors.push(`Confira os pontos de ${label}.`);
  }
  const po = orientRating(c, 'soul', 'P’o');
  for (const group of groups) for (const name of orientCatalog[group]) {
    const value = orientRating(c, group, name);
    if (value > (group === 'soul' || group === 'chi' ? 10 : 5) || (group === 'skills' && (c.base.skills[name] ?? 0) > 3) ||
        (group === 'powers' && demonArts.includes(name) && value > po)) errors.push(`Graduação inválida em ${name}.`);
  }
  if (orientRating(c, 'chi', 'Yin') + orientRating(c, 'chi', 'Yang') > 10 || orientRating(c, 'soul', 'Hun') + po > 10) errors.push('Cada par de Virtudes pode somar até 10.');
  if (sum(c.base.powers) === 3 && !demonArts.some(name => c.base.powers[name] > 0)) errors.push('Reserve um ponto inicial para uma Arte Demoníaca.');
  if (flaws(c) > 7 || orientBonusLeft(c) < 0) errors.push('Confira o saldo de bônus e o limite de 7 pontos em Defeitos.');
  if (c.traits.some(t => t.name === 'Mentor Demoníaco') && !c.traits.some(t => t.name === 'Akuma')) errors.push('Mentor Demoníaco exige o Defeito Akuma.');
  if (c.rites.some(r => r.level > orientRating(c, 'skills', 'Rituais')) ||
      c.rites.reduce((total, r) => total + r.level, 0) > orientRating(c, 'backgrounds', 'Ritos')) errors.push('Confira o Conhecimento Rituais e o Antecedente Ritos.');
  if (orientRating(c, 'powers', 'Interiorizar') > orientRating(c, 'skills', 'Rituais')) errors.push('Interiorizar não pode ultrapassar o Conhecimento Rituais.');
  const formRating = orientRating(c, 'powers', 'Shintai Demoníaco');
  if (c.demonForm.length > formRating || (finish && c.demonForm.length !== formRating)) errors.push('Escolha uma característica de forma demoníaca por ponto de Shintai Demoníaco.');
  if (c.demonForm.includes('Ferrão de Escorpião') && !c.demonForm.includes('Cauda')) errors.push('Ferrão de Escorpião exige Cauda.');
  if (finish) {
    if (!c.name.trim() || !c.concept.trim() || Object.keys(orientChoices).some(key => !c[key as keyof typeof orientChoices])) errors.push('Preencha a identificação e os arquétipos.');
    if (c.attributeOrder.length !== 3 || c.skillOrder.length !== 3) errors.push('Defina todas as prioridades.');
    if (orientRating(c, 'soul', 'Força de Vontade') < 5) errors.push('A Força de Vontade inicial precisa ser pelo menos 5.');
    if (orientRating(c, 'skills', 'Artes Marciais') && !c.martialStyle) errors.push('Escolha um estilo de Artes Marciais.');
    if (c.rites.some(r => !r.name.trim())) errors.push('Nomeie os ritos escolhidos.');
  }
  return errors;
}
export function changeOrientRating(c: OrientCharacter, pool: 'base' | 'bonus', group: OrientGroup, name: string, delta: number) {
  const value = (c[pool][group][name] ?? 0) + delta;
  if (value < 0 || !orientCatalog[group].includes(name)) return;
  const next = { ...c, [pool]: { ...c[pool], [group]: { ...c[pool][group], [name]: value } } };
  if (!orientIssues(next).length) return next;
}
export function parseOrient(input: unknown): OrientCharacter {
  const raw = input as OrientCharacter;
  const invalid = () => { throw new Error('Ficha de Vampiros do Oriente inválida.'); };
  if (raw?.edition !== 'orient' || raw.schemaVersion !== 1) return invalid();
  const c = newOrient();
  for (const key of ['name', 'concept', 'court', 'wu', 'notes', 'direction', 'dharma', 'nature', 'demeanor', 'poNature', 'martialStyle'] as const) {
    if (typeof raw[key] !== 'string' || raw[key].length > 4000) return invalid();
    c[key] = raw[key];
  }
  for (const [key, options] of Object.entries(orientChoices)) {
    const value = c[key as keyof typeof orientChoices];
    if (value && !options.includes(value)) return invalid();
  }
  if (!['', 'Duro', 'Suave'].includes(c.martialStyle)) return invalid();
  for (const [key, catalog] of [['attributeOrder', orientAttributes], ['skillOrder', orientSkills]] as const) {
    const order = raw[key];
    if (!Array.isArray(order) || new Set(order).size !== order.length || order.some(group => typeof group !== 'string' || !Object.hasOwn(catalog, group))) return invalid();
    c[key] = order;
  }
  for (const pool of ['base', 'bonus'] as const) for (const group of groups) {
    const ratings = raw[pool]?.[group];
    if (!ratings || typeof ratings !== 'object' || Array.isArray(ratings)) return invalid();
    for (const [name, value] of Object.entries(ratings)) {
      if (!orientCatalog[group].includes(name) || !Number.isInteger(value) || value < 0 || value > 10) return invalid();
      c[pool][group][name] = value;
    }
  }
  if (!Array.isArray(raw.demonForm) || raw.demonForm.length > 5) return invalid();
  for (const feature of raw.demonForm) {
    if (!Object.hasOwn(demonFeatures, feature) || c.demonForm.filter(name => name === feature).length >= demonFeatures[feature]) return invalid();
    c.demonForm.push(feature);
  }
  if (!Array.isArray(raw.traits) || raw.traits.length > 22 || !Array.isArray(raw.rites) || raw.rites.length > 5) return invalid();
  for (const trait of raw.traits) {
    if (!trait || !['quality', 'flaw'].includes(trait.kind) || typeof trait.name !== 'string' || !trait.name.trim() || trait.name.length > 120 ||
        !Number.isInteger(trait.cost) || trait.cost < 1 || trait.cost > 7) return invalid();
    const fixed = Object.entries(nativeTraits).flatMap(([kind, entries]) => Object.entries(entries).map(([name, cost]) => ({ kind, name, cost }))).find(t => t.name === trait.name);
    if (fixed && (fixed.kind !== trait.kind || fixed.cost !== trait.cost)) return invalid();
    c.traits.push({ kind: trait.kind, name: trait.name, cost: trait.cost });
  }
  if (new Set(c.traits.map(t => t.name.toLocaleLowerCase('pt-BR'))).size !== c.traits.length) return invalid();
  for (const rite of raw.rites) {
    if (!rite || typeof rite.name !== 'string' || rite.name.length > 120 || ![1, 2, 3].includes(rite.level)) return invalid();
    c.rites.push({ name: rite.name, level: rite.level });
  }
  if (typeof raw.complete !== 'boolean' || !Number.isInteger(raw.step) || raw.step < 0 || raw.step > 4) return invalid();
  c.complete = raw.complete;
  c.step = raw.step;
  if (orientIssues(c, c.complete).length) return invalid();
  return c;
}

const orientPrefix = 'whitewolf_orient_character_v1:';
export const orientSaveKey = () => orientPrefix + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
export function orientLibrary(storage: Storage) {
  const characters: { key: string; name: string; complete: boolean }[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(orientPrefix)) continue;
    try {
      const { name, complete } = parseOrient(JSON.parse(storage.getItem(key) ?? 'null'));
      characters.push({ key, name, complete });
    } catch { /* Continue reading saved sheets. */ }
  }
  return characters;
}
