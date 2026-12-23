import {
  c20Abilities,
  c20ArtNames,
  c20Attributes,
  c20BackgroundNames,
  c20FindHouse,
  c20FindKith,
  c20FindMerit,
  c20FreebieCosts,
  c20HealthLevels,
  c20Legacies,
  c20RealmNames,
  c20Seemings,
  c20XpCosts,
} from '../data/c20';

export const C20_TITLE = 'Changeling: O Sonhar — 20º Aniversário';
export const C20_KEY_PREFIX = 'ww_c20_';

export type C20Ratings = Record<string, number>;
export type C20BonusCategory = keyof typeof c20FreebieCosts;
export type C20XpCategory = keyof typeof c20XpCosts;

export type C20TraitEntry = {
  id: string;
  name: string;
  cost: number;
  note?: string;
};

export type C20XpEntry =
  | { award: number; note: string }
  | { category: C20XpCategory; name: string };

export interface C20Character {
  gameType: 'Changeling';
  edition: 'c20';
  schemaVersion: 1;
  name: string;
  concept: string;
  player: string;
  chronicle: string;
  motley: string;
  kith: string;
  court: 'Seelie' | 'Unseelie' | '';
  house: string;
  seeming: 'childling' | 'wilder' | 'grump' | '';
  wilderTemperChoice: 'glamour' | 'willpower';
  primaryLegacy: string;
  secondaryLegacy: string;
  thresholdType: 'musing' | 'ravaging' | '';
  threshold: string;
  antithesis: string;
  hobbyTalentLabel: string;
  professionalSkillLabel: string;
  expertKnowledgeLabel: string;
  notes: string;
  attributeOrder: string[];
  abilityOrder: string[];
  attributes: C20Ratings;
  abilities: C20Ratings;
  backgrounds: C20Ratings;
  arts: C20Ratings;
  realms: C20Ratings;
  bonus: Partial<Record<C20BonusCategory, C20Ratings>>;
  merits: C20TraitEntry[];
  flaws: C20TraitEntry[];
  specialties: Record<string, string>;
  xp: C20XpEntry[];
  step: number;
  complete: boolean;
}

export const c20Labels: Record<C20BonusCategory, string> = {
  attributes: 'Atributos',
  abilities: 'Habilidades',
  arts: 'Artes',
  realms: 'Reinos',
  backgrounds: 'Antecedentes',
  glamour: 'Glamour',
  willpower: 'Força de Vontade',
};

export const c20AttributeBudgets = [7, 5, 3] as const;
export const c20AbilityBudgets = [13, 9, 5] as const;

export function c20Key(): string {
  return `${C20_KEY_PREFIX}${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function newC20(): C20Character {
  return {
    gameType: 'Changeling',
    edition: 'c20',
    schemaVersion: 1,
    name: '',
    concept: '',
    player: '',
    chronicle: '',
    motley: '',
    kith: '',
    court: '',
    house: '',
    seeming: '',
    wilderTemperChoice: 'glamour',
    primaryLegacy: '',
    secondaryLegacy: '',
    thresholdType: '',
    threshold: '',
    antithesis: '',
    hobbyTalentLabel: '',
    professionalSkillLabel: '',
    expertKnowledgeLabel: '',
    notes: '',
    attributeOrder: [],
    abilityOrder: [],
    attributes: {},
    abilities: {},
    backgrounds: {},
    arts: {},
    realms: {},
    bonus: {},
    merits: [],
    flaws: [],
    specialties: {},
    xp: [],
    step: 0,
    complete: false,
  };
}

function sanitizeRatings(raw: unknown): C20Ratings {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: C20Ratings = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const n = Number(v);
    if (Number.isInteger(n) && n > 0 && n <= 10) result[k] = n;
  }
  return result;
}

function sanitizeTraits(raw: unknown): C20TraitEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map(item => ({
      id: typeof item.id === 'string' ? item.id : '',
      name: typeof item.name === 'string' ? item.name.slice(0, 200) : '',
      cost: Number.isInteger(Number(item.cost)) && Number(item.cost) > 0 ? Math.min(10, Number(item.cost)) : 1,
      ...(typeof item.note === 'string' && item.note.trim() ? { note: item.note.slice(0, 1000) } : {}),
    }))
    .filter(item => item.name.length > 0);
}

export function parseC20(raw: unknown): C20Character {
  const base = newC20();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const src = raw as Record<string, unknown>;
  const str = (key: string, max = 4000) => (typeof src[key] === 'string' ? (src[key] as string).slice(0, max) : '');
  const court = src.court === 'Seelie' || src.court === 'Unseelie' ? src.court : '';
  const seeming = src.seeming === 'childling' || src.seeming === 'wilder' || src.seeming === 'grump' ? src.seeming : '';
  const thresholdType = src.thresholdType === 'musing' || src.thresholdType === 'ravaging' ? src.thresholdType : '';
  const bonusRaw = src.bonus && typeof src.bonus === 'object' ? (src.bonus as Record<string, unknown>) : {};
  const bonus: Partial<Record<C20BonusCategory, C20Ratings>> = {};
  for (const cat of Object.keys(c20FreebieCosts) as C20BonusCategory[]) {
    const cleaned = sanitizeRatings(bonusRaw[cat]);
    if (Object.keys(cleaned).length > 0) bonus[cat] = cleaned;
  }
  const specialties: Record<string, string> = {};
  if (src.specialties && typeof src.specialties === 'object') {
    for (const [k, v] of Object.entries(src.specialties as Record<string, unknown>)) {
      if (typeof v === 'string' && v.trim()) specialties[k] = v.slice(0, 200);
    }
  }
  const xp: C20XpEntry[] = Array.isArray(src.xp)
    ? src.xp.filter((e): e is C20XpEntry => {
        if (!e || typeof e !== 'object') return false;
        const obj = e as Record<string, unknown>;
        if (typeof obj.award === 'number' && Number.isFinite(obj.award) && typeof obj.note === 'string') return true;
        return typeof obj.category === 'string' && obj.category in c20XpCosts && typeof obj.name === 'string' && obj.name.length > 0;
      })
    : [];

  return {
    ...base,
    name: str('name', 200),
    concept: str('concept', 400),
    player: str('player', 200),
    chronicle: str('chronicle', 200),
    motley: str('motley', 200),
    kith: str('kith', 100),
    court,
    house: str('house', 100),
    seeming,
    wilderTemperChoice: src.wilderTemperChoice === 'willpower' ? 'willpower' : 'glamour',
    primaryLegacy: str('primaryLegacy', 100),
    secondaryLegacy: str('secondaryLegacy', 100),
    thresholdType,
    threshold: str('threshold', 200),
    antithesis: str('antithesis', 400),
    hobbyTalentLabel: str('hobbyTalentLabel', 120),
    professionalSkillLabel: str('professionalSkillLabel', 120),
    expertKnowledgeLabel: str('expertKnowledgeLabel', 120),
    notes: str('notes', 8000),
    attributeOrder: Array.isArray(src.attributeOrder) ? src.attributeOrder.filter((x): x is string => typeof x === 'string' && x in c20Attributes).slice(0, 3) : [],
    abilityOrder: Array.isArray(src.abilityOrder) ? src.abilityOrder.filter((x): x is string => typeof x === 'string' && x in c20Abilities).slice(0, 3) : [],
    attributes: sanitizeRatings(src.attributes),
    abilities: sanitizeRatings(src.abilities),
    backgrounds: sanitizeRatings(src.backgrounds),
    arts: sanitizeRatings(src.arts),
    realms: sanitizeRatings(src.realms),
    bonus,
    merits: sanitizeTraits(src.merits),
    flaws: sanitizeTraits(src.flaws),
    specialties,
    xp,
    step: Number.isInteger(Number(src.step)) ? Math.max(0, Math.min(6, Number(src.step))) : 0,
    complete: Boolean(src.complete),
  };
}

export function listC20(storage: Storage): { key: string; name: string; complete: boolean }[] {
  const entries: { key: string; name: string; complete: boolean }[] = [];
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (!key || !key.startsWith(C20_KEY_PREFIX)) continue;
    try {
      const raw = JSON.parse(storage.getItem(key) ?? 'null');
      if (raw?.edition === 'c20') {
        const parsed = parseC20(raw);
        entries.push({ key, name: parsed.name || 'Changeling sem nome', complete: parsed.complete });
      }
    } catch {
      /* Ignora entradas corrompidas para não bloquear a lista. */
    }
  }
  return entries.sort((a, b) => a.key.localeCompare(b.key));
}

export const c20Sum = (ratings: C20Ratings) => Object.values(ratings).reduce((acc, n) => acc + n, 0);

export function c20NamesFor(category: C20BonusCategory): string[] {
  switch (category) {
    case 'attributes': return Object.values(c20Attributes).flat();
    case 'abilities': return Object.values(c20Abilities).flat();
    case 'arts': return c20ArtNames;
    case 'realms': return c20RealmNames;
    case 'backgrounds': return c20BackgroundNames;
    case 'glamour': return ['glamour'];
    case 'willpower': return ['willpower'];
  }
}

export function c20KithBonus(c: C20Character, attr: string): number {
  const kith = c20FindKith(c.kith);
  if (!kith) return 0;
  if (attr === 'Aparência') return kith.mechanics.appearanceBonus || 0;
  if (attr === 'Força') return kith.mechanics.strengthBonus || 0;
  if (attr === 'Vigor') return kith.mechanics.staminaBonus || 0;
  if (attr === 'Destreza' && kith.id === 'piskey') return 1;
  if (attr === 'Carisma' && kith.id === 'selkie') return 1;
  return 0;
}

export function c20MaxFor(c: C20Character, category: C20BonusCategory, name: string): number {
  if (category === 'glamour' || category === 'willpower') return 10;
  if (category === 'attributes') return 5 + c20KithBonus(c, name);
  return 5;
}

export function c20SeemingTempers(c: C20Character): { glamour: number; willpower: number; banality: number } {
  const seeming = c20Seemings.find(s => s.id === c.seeming);
  let glamour = 4;
  let willpower = 4;
  const banality = 3;
  if (seeming?.id === 'childling') glamour += 1;
  else if (seeming?.id === 'grump') willpower += 1;
  else if (seeming?.id === 'wilder') {
    if (c.wilderTemperChoice === 'willpower') willpower += 1;
    else glamour += 1;
  }
  return { glamour, willpower, banality };
}

export function c20BaseValue(c: C20Character, category: C20BonusCategory, name: string): number {
  if (category === 'glamour') return c20SeemingTempers(c).glamour;
  if (category === 'willpower') return c20SeemingTempers(c).willpower;
  if (category === 'attributes') return 1 + c20KithBonus(c, name) + (c.attributes[name] ?? 0);
  return c[category][name] ?? 0;
}

export function c20Total(c: C20Character, category: C20BonusCategory, name: string): number {
  return c20BaseValue(c, category, name) + (c.bonus[category]?.[name] ?? 0);
}

export function c20FlawCredit(c: C20Character): number {
  return Math.min(7, c.flaws.reduce((sum, item) => sum + item.cost, 0));
}

export function c20MeritSpent(c: C20Character): number {
  return c.merits.reduce((sum, item) => sum + item.cost, 0);
}

export function c20FreebieSpent(c: C20Character): number {
  let spent = c20MeritSpent(c);
  for (const cat of Object.keys(c20FreebieCosts) as C20BonusCategory[]) {
    spent += c20Sum(c.bonus[cat] ?? {}) * c20FreebieCosts[cat];
  }
  return spent;
}

export function c20FreebieBalance(c: C20Character): number {
  return 15 + c20FlawCredit(c) - c20FreebieSpent(c);
}

export function c20GroupSpent(c: C20Character, category: 'attributes' | 'abilities', group: string): number {
  const names = (category === 'attributes' ? c20Attributes : c20Abilities)[group] ?? [];
  return names.reduce((sum, name) => sum + (c[category][name] ?? 0), 0);
}

export function c20HealthTrack(c: C20Character): { label: string; penalty: number }[] {
  const kith = c20FindKith(c.kith);
  const extraKith = kith?.mechanics.extraHealthLevels ?? 0;
  const extraMerit = c.merits.some(m => m.id === 'huge-size' || m.name === 'Corpo Grande') ? 1 : 0;
  const extras = Array.from({ length: extraKith + extraMerit }, () => ({ label: 'Escoriado', penalty: 0 }));
  return [...extras, ...c20HealthLevels];
}

export function c20IsSidhe(c: C20Character): boolean {
  return c.kith === 'arcadian-sidhe' || c.kith === 'autumn-sidhe' || c.kith.toLowerCase().includes('sidhe');
}

export function c20HouseAllowed(c: C20Character): boolean {
  return c20IsSidhe(c) || c20Total(c, 'backgrounds', 'Título') > 0;
}

export function c20AbilityDisplay(c: C20Character, name: string): string {
  if (name === 'Talento de Passatempos' && c.hobbyTalentLabel.trim()) return `Passatempo (${c.hobbyTalentLabel.trim()})`;
  if (name === 'Ofício Profissional' && c.professionalSkillLabel.trim()) return `Ofício (${c.professionalSkillLabel.trim()})`;
  if (name === 'Conhecimento Especializado' && c.expertKnowledgeLabel.trim()) return `Conhecimento (${c.expertKnowledgeLabel.trim()})`;
  return name;
}

export function c20NeedsSpecialty(name: string, rating: number): boolean {
  if (rating >= 4) return true;
  if (rating > 0 && ['Ofícios', 'Performance', 'Ciência', 'Tecnologia'].includes(name)) return true;
  return false;
}

export function c20XpCost(category: C20XpCategory, current: number): number {
  const rule = c20XpCosts[category];
  if (current === 0 && rule.newCost > 0) return rule.newCost;
  return Math.max(1, current) * rule.mult;
}

export function c20Advancement(c: C20Character) {
  const ratings: Record<C20BonusCategory, C20Ratings> = {
    attributes: {},
    abilities: {},
    arts: {},
    realms: {},
    backgrounds: {},
    glamour: { glamour: c20Total(c, 'glamour', 'glamour') },
    willpower: { willpower: c20Total(c, 'willpower', 'willpower') },
  };
  for (const cat of ['attributes', 'abilities', 'arts', 'realms', 'backgrounds'] as const) {
    for (const name of c20NamesFor(cat)) {
      ratings[cat][name] = c20Total(c, cat, name);
    }
  }
  let xp = 0;
  const history: { name: string; points: number }[] = [];
  for (const entry of c.xp) {
    if ('award' in entry) {
      xp += entry.award;
      history.push({ name: entry.note || 'XP recebido', points: entry.award });
    } else {
      const current = ratings[entry.category][entry.name] ?? 0;
      const cost = c20XpCost(entry.category, current);
      xp -= cost;
      ratings[entry.category][entry.name] = current + 1;
      const label = entry.category === 'glamour' ? 'Glamour' : entry.category === 'willpower' ? 'Força de Vontade' : entry.name;
      history.push({ name: `${label} (${current} → ${current + 1})`, points: -cost });
    }
  }
  return { ratings, xp, history };
}

export function c20Issues(c: C20Character): string[] {
  const errors: string[] = [];
  if (!c.name.trim()) errors.push('Informe o nome do personagem.');
  if (!c.kith || !c20FindKith(c.kith)) errors.push('Escolha um Kith.');
  if (!c.seeming) errors.push('Escolha um Aspecto (Criança, Jovem ou Ancião).');
  if (c.court !== 'Seelie' && c.court !== 'Unseelie') errors.push('Escolha a Corte (Seelie ou Unseelie).');
  if (!c.primaryLegacy || !c20Legacies.some(l => l.id === c.primaryLegacy)) errors.push('Escolha o Legado primário.');
  if (!c.secondaryLegacy || !c20Legacies.some(l => l.id === c.secondaryLegacy)) errors.push('Escolha o Legado secundário.');
  if (c.house && !c20FindHouse(c.house)) errors.push('A Casa Nobre selecionada não foi encontrada.');

  if (c.attributeOrder.length !== 3 || new Set(c.attributeOrder).size !== 3) {
    errors.push('Defina a prioridade dos 3 grupos de Atributos (7/5/3).');
  } else {
    c.attributeOrder.forEach((group, idx) => {
      const spent = c20GroupSpent(c, 'attributes', group);
      if (spent !== c20AttributeBudgets[idx]) errors.push(`Atributos ${group}: ${spent}/${c20AttributeBudgets[idx]} pontos.`);
    });
  }

  if (c.abilityOrder.length !== 3 || new Set(c.abilityOrder).size !== 3) {
    errors.push('Defina a prioridade dos 3 grupos de Habilidades (13/9/5).');
  } else {
    c.abilityOrder.forEach((group, idx) => {
      const spent = c20GroupSpent(c, 'abilities', group);
      if (spent !== c20AbilityBudgets[idx]) errors.push(`Habilidades ${group}: ${spent}/${c20AbilityBudgets[idx]} pontos.`);
    });
  }

  if (c20Sum(c.backgrounds) !== 5) errors.push(`Antecedentes: ${c20Sum(c.backgrounds)}/5 pontos.`);
  if (c20Sum(c.arts) !== 3) errors.push(`Artes: ${c20Sum(c.arts)}/3 pontos.`);
  if (c20Sum(c.realms) !== 5) errors.push(`Reinos: ${c20Sum(c.realms)}/5 pontos.`);

  for (const trait of c.merits) {
    const def = c20FindMerit(trait.id || trait.name);
    if (def && (def.kind !== 'merit' || !def.costs.includes(trait.cost))) {
      errors.push(`Revise o custo da Qualidade ${trait.name}.`);
    }
  }
  for (const trait of c.flaws) {
    const def = c20FindMerit(trait.id || trait.name);
    if (def && (def.kind !== 'flaw' || !def.costs.includes(trait.cost))) {
      errors.push(`Revise o custo do Defeito ${trait.name}.`);
    }
  }

  const freebie = c20FreebieBalance(c);
  if (freebie < 0) errors.push(`Pontos de bônus negativos (${freebie}). Ajuste suas compras ou Qualidades.`);
  if (freebie > 0) errors.push(`Restam ${freebie} ponto(s) de bônus para distribuir.`);

  return errors;
}

export function c20DicePoolLabel(c: C20Character, artName: string, realmNames: string[]): { pool: number; difficulty: number; note: string } {
  const artRating = c20Advancement(c).ratings.arts[artName] ?? 0;
  const kith = c20FindKith(c.kith);
  const primaries = realmNames.filter(r => r !== 'Cena' && r !== 'Tempo');
  const modifiers = realmNames.filter(r => r === 'Cena' || r === 'Tempo');
  const lowestPrimary = primaries.length ? Math.min(...primaries.map(r => c20Advancement(c).ratings.realms[r] ?? 0)) : 0;
  const pool = artRating + lowestPrimary;
  let difficulty = 8 + modifiers.length;
  if (kith && realmNames.includes(kith.affinity)) difficulty -= 1;
  const missingRealms = primaries.filter(r => (c20Advancement(c).ratings.realms[r] ?? 0) === 0).length;
  const note = missingRealms > 0 ? `Gasta +${missingRealms} Glamour por Reino faltante.` : '';
  return { pool, difficulty: Math.max(3, Math.min(10, difficulty)), note };
}
