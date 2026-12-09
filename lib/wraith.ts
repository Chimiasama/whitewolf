import wr1 from '../data/wraith1Book.json' with { type: 'json' };
import wr2 from '../data/wraith2Book.json' with { type: 'json' };
import wr20 from '../data/wraith20Book.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';
import { isWraithEdition, wraithTitles, type WraithEdition } from './wraithEditions';

export const wraithBooks = { wr1, wr2, wr20 };
export const wraithAttributes = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
};
export const wraithBudgets = { attributes: [7, 5, 3], skills: [13, 9, 5] };
export const arcLabel = (edition: WraithEdition) => edition === 'wr1' ? 'Mistérios' : 'Arcanoi';
export const anxietyLabel = (edition: WraithEdition) => edition === 'wr1' ? 'Angst' : 'Angústia';
export const wraithLabels = {
  attributes: 'Atributos', skills: 'Habilidades', backgrounds: 'Antecedentes', arcs: 'Arcanoi',
  passions: 'Paixões', fetters: 'Grilhões', willpower: 'Força de Vontade', pathos: 'Pathos', basic: 'Habilidades básicas de Arcanos',
} as const;
type RatedGroup = 'attributes' | 'skills' | 'arcs' | 'backgrounds';
type Ratings = Record<string, number>;
type Bond = { text: string; emotion: string; points: number; bonus: number };
export type WraithBonus = keyof typeof wraithLabels;
type XpPurchase = { group: 'attributes' | 'skills' | 'arcs' | 'basic' | 'willpower' | 'arts'; name: string; discount?: number; initiated?: string };
type Xp = { award: number; note: string } | XpPurchase;
export type Wraith = ReturnType<typeof newWraith>;

export function newWraith(edition: WraithEdition) {
  return {
    edition, schemaVersion: 1, name: '', concept: '', nature: '', demeanor: '', life: '', death: '', regret: '',
    player: '', chronicle: '', circle: '', notes: '', step: 0, complete: false,
    order: { attributes: Object.keys(wraithAttributes), skills: Object.keys(wraithBooks[edition].skills) },
    attributes: {} as Ratings, skills: {} as Ratings, arcs: {} as Ratings, backgrounds: {} as Ratings,
    bonus: {} as Partial<Record<WraithBonus, Ratings>>, passions: [] as Bond[], fetters: [] as Bond[],
    initiated: [] as string[], guildStatus: {} as Ratings, specialties: {} as Record<string, string>,
    shadowTrade: 0, shadow: { archetype: '', initial: 0, permanent: 0, temporary: 0, passions: [] as Bond[], thorns: {} as Ratings },
    xp: [] as Xp[],
  };
}

export function wraithReference(edition: WraithEdition, name: string): ReferenceEntry | undefined {
  const book = wraithBooks[edition];
  const refs: Record<string, { text: string; lines: string }> = book.refs;
  const key = ['Natureza', 'Comportamento'].includes(name) ? 'Arquétipos' : name;
  if (!Object.hasOwn(refs, key)) return;
  return { title: name, text: refs[key].text, source: `${book.book}, linhas ${refs[key].lines}`, language: 'pt-BR' };
}

export const wraithGroups = (edition: WraithEdition) => ({ attributes: wraithAttributes, skills: wraithBooks[edition].skills });
export const wraithSum = (ratings: Ratings) => Object.values(ratings).reduce((total, value) => total + value, 0);
export const bondTotal = (bonds: Bond[], bonus = false) => bonds.reduce((total, bond) => total + bond.points + (bonus ? bond.bonus : 0), 0);
const costs = { attributes: 5, skills: 2, backgrounds: 1, arcs: 5, passions: 2, fetters: 1, willpower: 2, pathos: 1, basic: 3 };
export const bonusCost = (group: WraithBonus) => costs[group];
export const bonusStep = (group: WraithBonus) => group === 'pathos' ? 2 : 1;
export const wraithTrait = (c: Wraith, group: RatedGroup, name: string) =>
  (group === 'attributes' ? 1 : 0) + (c[group][name] ?? 0) + (c.bonus[group]?.[name] ?? 0);
export const wraithWillpower = (c: Wraith) => 5 + (c.bonus.willpower?.['Força de Vontade'] ?? 0);
export const wraithPathos = (c: Wraith) => 5 + wraithTrait(c, 'backgrounds', 'Memoriam') + 2 * (c.bonus.pathos?.Pathos ?? 0);
export const bonusRemaining = (c: Wraith) => 15 + c.shadowTrade
  - Object.entries(c.bonus).reduce((total, [group, ratings]) => total + costs[group as WraithBonus] * wraithSum(ratings), 0)
  - c.passions.reduce((total, bond) => total + 2 * bond.bonus, 0) - c.fetters.reduce((total, bond) => total + bond.bonus, 0);

export const arcNames = (edition: WraithEdition) => wraithBooks[edition].arcanoi.map(arc => arc.name);
export const wraithNames = (edition: WraithEdition, group: RatedGroup) => group === 'attributes' || group === 'skills'
  ? Object.values(wraithGroups(edition)[group]).flat()
  : group === 'arcs' ? arcNames(edition) : wraithBooks[edition].backgrounds;
export const initialLimit = (group: RatedGroup, splitStatus = false) =>
  ({ attributes: 4, skills: 3, arcs: 3, backgrounds: splitStatus ? 7 : 5 })[group];
export const creationLimit = (group: RatedGroup, splitStatus = false) => splitStatus ? 29 : group === 'arcs' ? 3 : 5;
export const splitStatus = (c: Wraith, group: RatedGroup, name: string) => c.edition === 'wr20' && group === 'backgrounds' && name === 'Status';

const alliedGuilds: Record<string, readonly string[]> = {
  Alquimistas: ['Artífices', 'Procuradores'], Arautos: ['Artífices', 'Oráculos'], Artífices: ['Arautos', 'Alquimistas'],
  Assombradores: ['Assustadores', 'Mnemoi'], Assustadores: ['Assombradores', 'Titereiros'],
  Bardos: ['Oneiros', 'Procuradores'], Mascarados: ['Usurários', 'Oneiros'], Mnemoi: ['Perdoadores', 'Assombradores'],
  Monitores: ['Titereiros', 'Solicitadores'], Oneiros: ['Bardos', 'Mascarados'], Oráculos: ['Arautos', 'Usurários'],
  Perdoadores: ['Solicitadores', 'Mnemoi'], Procuradores: ['Alquimistas', 'Bardos'],
  Solicitadores: ['Perdoadores', 'Monitores'], Titereiros: ['Monitores', 'Assustadores'], Usurários: ['Mascarados', 'Oráculos'],
};

export function shadowRemaining(c: Wraith) {
  const thorns = wraithBooks[c.edition].thorns;
  return 10 + c.shadowTrade - 5 * c.shadow.permanent - 2 * c.shadow.temporary
    - c.shadow.passions.reduce((total, bond) => total + bond.bonus, 0)
    - Object.entries(c.shadow.thorns).reduce((total, [name, value]) => {
      const thorn = thorns.find(item => item.name === name);
      return total + (thorn?.variable ? value : (thorn?.cost ?? 0) * value);
    }, 0);
}

export function canChooseInitiated(c: Wraith, arc: string, level: number) {
  const guild = wraithBooks.wr20.arcanoi.find(item => item.name === arc)?.guild;
  if (c.edition !== 'wr20' || !guild || wraithSum(c.guildStatus) > wraithTrait(c, 'backgrounds', 'Status')) return false;
  return (c.guildStatus[guild] ?? 0) >= level || Object.entries(c.guildStatus).some(([ally, value]) =>
    value - 2 >= level && alliedGuilds[ally]?.includes(guild));
}

export function wraithIssues(c: Wraith) {
  const issues: string[] = [];
  const book = wraithBooks[c.edition];
  if (!c.name.trim() || !c.concept.trim() || !c.nature || !c.demeanor) issues.push('Defina nome, conceito, Natureza e Comportamento.');
  for (const group of ['attributes', 'skills'] as const) {
    const groups: Record<string, readonly string[]> = wraithGroups(c.edition)[group];
    c.order[group].forEach((name, index) => {
      if (groups[name].reduce((total, trait) => total + (c[group][trait] ?? 0), 0) !== wraithBudgets[group][index]) {
        issues.push(`Distribua ${wraithBudgets[group][index]} pontos em ${name.toLowerCase()}.`);
      }
    });
  }
  if (wraithSum(c.arcs) !== 5) issues.push(`Distribua 5 pontos em ${arcLabel(c.edition)}.`);
  if (wraithSum(c.backgrounds) !== 7) issues.push('Distribua 7 pontos em Antecedentes.');
  for (const group of ['attributes', 'skills', 'arcs', 'backgrounds'] as const) {
    if (wraithNames(c.edition, group).some(name => wraithTrait(c, group, name) > creationLimit(group, splitStatus(c, group, name)))) {
      issues.push(`A graduação de ${group === 'arcs' ? arcLabel(c.edition) : wraithLabels[group]} excede o limite inicial.`);
    }
  }
  for (const group of ['passions', 'fetters'] as const) {
    if (bondTotal(c[group]) !== 10 || c[group].some(bond => !bond.text.trim() || (group === 'passions' && !bond.emotion.trim()) || !bond.points && !bond.bonus)) {
      issues.push(`Distribua 10 pontos iniciais e descreva cada item em ${wraithLabels[group]}.`);
    }
  }
  if (bonusRemaining(c) < 0 || wraithPathos(c) > 10 || wraithWillpower(c) > 10) issues.push('Ajuste o gasto e os limites dos Pontos de Bônus.');
  const statusOutsideGuilds = wraithTrait(c, 'backgrounds', 'Status') - wraithSum(c.guildStatus);
  if (statusOutsideGuilds < 0 || (c.edition === 'wr20' && statusOutsideGuilds > 5)) issues.push('Distribua os pontos de Status entre as Guildas ou deixe até 5 para outra organização.');
  if (c.initiated.some(ref => !book.arcanoi.some(arc => arc.arts.some(art => art.ref === ref && art.initiated &&
    art.level <= wraithTrait(c, 'arcs', arc.name) && canChooseInitiated(c, arc.name, art.level))))) issues.push('Revise os pré-requisitos das artes iniciadas.');
  if (Object.keys(c.bonus.basic ?? {}).some(name => wraithTrait(c, 'arcs', name) > 0)) issues.push('Retire a compra básica dos Arcanos que já têm graduação.');
  const shadow = c.shadow;
  if (shadow.archetype) {
    if (bondTotal(shadow.passions) !== 7 || shadow.passions.some(bond => !bond.text.trim() || !bond.emotion.trim() || !bond.points && !bond.bonus)) {
      issues.push('Distribua 7 pontos iniciais e descreva cada Paixão da Sombra.');
    }
    const maxPassions = c.edition === 'wr1' ? 10 : bondTotal(c.passions, true);
    if (shadowRemaining(c) < 0 || shadow.initial < (c.edition === 'wr1' ? 0 : 1) ||
      shadow.initial + shadow.permanent > wraithWillpower(c) ||
      shadow.temporary > (c.edition === 'wr1' ? shadow.initial + shadow.permanent : 9) ||
      bondTotal(shadow.passions, true) > maxPassions) issues.push('Ajuste os limites e os Pontos de Bônus da Sombra.');
  } else if (c.shadowTrade) issues.push('Registre a Sombra para usar a transferência de Pontos de Bônus.');
  return issues;
}

export function wraithXp(c: Wraith) {
  const rating = Object.fromEntries((['attributes', 'skills', 'arcs', 'backgrounds'] as const)
    .map(group => [group, Object.fromEntries(wraithNames(c.edition, group).map(name => [name, wraithTrait(c, group, name)]))])) as Record<RatedGroup, Ratings>;
  const basic = new Set(Object.keys(c.bonus.basic ?? {}));
  const extraArts = new Set<string>();
  const initiated = new Set(c.initiated);
  let willpower = wraithWillpower(c);
  let balance = 0;
  const history: { label: string; delta: number }[] = [];
  for (const entry of c.xp) {
    if ('award' in entry) {
      balance += entry.award;
      history.push({ label: entry.note, delta: entry.award });
      continue;
    }
    const { group, name } = entry;
    const current = group === 'willpower' ? willpower : group === 'basic' || group === 'arts' ? 0 : rating[group][name];
    let cost: number;
    if (group === 'arts') {
      const arc = wraithBooks[c.edition].arcanoi.find(item => item.arts.some(art => art.ref === name));
      const art = arc?.arts.find(item => item.ref === name);
      if (c.edition !== 'wr20' || !arc || !art || rating.arcs[arc.name] < art.level || extraArts.has(name) ||
        (art.initiated ? !canChooseInitiated(c, arc.name, art.level) || initiated.has(name)
          : !arc.arts.some(alternate => alternate.level === art.level && initiated.has(alternate.ref)))) {
        throw new Error('Arte complementar indisponível.');
      }
      cost = art.level === 1 ? 7 : (art.level - 1) * 3;
    } else if (group === 'basic') {
      if (c.edition !== 'wr2' || !Object.hasOwn(rating.arcs, name) || rating.arcs[name] || basic.has(name)) throw new Error('Habilidade básica indisponível.');
      cost = 4;
    } else {
      if (current === undefined || current >= (group === 'willpower' ? 10 : 5) ||
        (group === 'willpower' && name !== 'Força de Vontade')) throw new Error('Graduação indisponível.');
      cost = group === 'attributes' ? current * 4 : group === 'skills' ? current ? current * 2 : 3
        : group === 'arcs' ? current ? current * 3 : basic.has(name) ? 3 : 7 : current;
    }
    if (entry.initiated) {
      const art = group === 'arcs' && wraithBooks[c.edition].arcanoi.find(arc => arc.name === name)?.arts.find(art =>
        art.ref === entry.initiated && art.initiated && art.level === current + 1);
      if (!art || !canChooseInitiated(c, name, art.level)) throw new Error('Arte iniciada indisponível para esta graduação.');
      initiated.add(art.ref);
    }
    if (entry.discount) {
      if (!['arcs', 'arts', 'basic'].includes(group) || entry.discount >= cost) throw new Error('Desconto de instrução inválido.');
      cost -= entry.discount;
    }
    if (cost > balance) throw new Error(`XP insuficiente. O custo é ${cost}.`);
    balance -= cost;
    if (group === 'arts') extraArts.add(name);
    else if (group === 'basic') basic.add(name);
    else if (group === 'willpower') willpower++;
    else {
      rating[group][name]++;
      if (group === 'arcs') basic.delete(name);
    }
    history.push({ label: entry.initiated || (group === 'basic' ? `${name} · Habilidades básicas` : name), delta: -cost });
  }
  return { rating, willpower, basic, extraArts, initiated, balance, history };
}

export function wraithKnownArts(c: Wraith, progress = wraithXp(c)) {
  return wraithBooks[c.edition].arcanoi.flatMap(arc => arc.arts.filter(art => art.level <= progress.rating.arcs[arc.name] &&
    (progress.extraArts.has(art.ref) || (art.initiated ? progress.initiated.has(art.ref) :
      !arc.arts.some(alternate => alternate.level === art.level && progress.initiated.has(alternate.ref))))));
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Registro de Aparição inválido.');
  return value as Record<string, unknown>;
}
function integer(value: unknown, min: number, max: number) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min || value > max) throw new Error('Pontuação de Aparição inválida.');
  return value;
}
function text(value: unknown) {
  if (typeof value !== 'string' || value.length > 4000) throw new Error('Texto de Aparição inválido.');
  return value;
}
function choice(value: unknown, names: readonly string[]) {
  const key = text(value);
  if (!names.includes(key)) throw new Error('Opção indisponível nesta edição de Aparição.');
  return key;
}
function array<T>(value: unknown, max: number, read: (item: unknown) => T) {
  if (!Array.isArray(value) || value.length > max) throw new Error('Lista de Aparição inválida.');
  return value.map(read);
}
function ratings(value: unknown, names: readonly string[], max: number | ((name: string) => number)) {
  return Object.fromEntries(Object.entries(record(value)).flatMap(([name, entry]) => {
    choice(name, names);
    const score = integer(entry, 0, typeof max === 'function' ? max(name) : max);
    return score ? [[name, score]] : [];
  })) as Ratings;
}
function bonds(value: unknown) {
  return array(value, 25, item => {
    const raw = record(item);
    const points = integer(raw.points, 0, 5);
    return { text: text(raw.text), emotion: text(raw.emotion), points, bonus: integer(raw.bonus, 0, 5 - points) };
  });
}

export function parseWraith(value: unknown): Wraith {
  const raw = record(value);
  if (!isWraithEdition(raw.edition) || raw.schemaVersion !== 1 || typeof raw.complete !== 'boolean') throw new Error('Ficha de Aparição inválida.');
  const c = newWraith(raw.edition);
  const book = wraithBooks[c.edition];
  for (const field of ['name', 'concept', 'life', 'death', 'regret', 'player', 'chronicle', 'circle', 'notes'] as const) c[field] = text(raw[field]);
  for (const field of ['nature', 'demeanor'] as const) c[field] = choice(raw[field], ['', ...book.archetypes]);
  c.step = integer(raw.step, 0, 6);
  c.complete = raw.complete;
  for (const group of ['attributes', 'skills'] as const) {
    const names = Object.keys(wraithGroups(c.edition)[group]);
    c.order[group] = array(record(raw.order)[group], 3, item => choice(item, names));
    if (new Set(c.order[group]).size !== 3) throw new Error('Prioridades incompletas.');
  }
  for (const group of ['attributes', 'skills', 'arcs', 'backgrounds'] as const) c[group] = ratings(raw[group], wraithNames(c.edition, group), name => initialLimit(group, splitStatus(c, group, name)));
  const bonusGroups = record(raw.bonus);
  for (const [group, value] of Object.entries(bonusGroups)) {
    switch (group) {
      case 'attributes': case 'skills': case 'arcs': case 'backgrounds':
        c.bonus[group] = ratings(value, wraithNames(c.edition, group), name => splitStatus(c, group, name) ? 22 : 5);
        break;
      case 'willpower': c.bonus[group] = ratings(value, ['Força de Vontade'], 5); break;
      case 'pathos': c.bonus[group] = ratings(value, ['Pathos'], 2); break;
      case 'basic': c.bonus[group] = ratings(value, c.edition === 'wr2' ? arcNames(c.edition) : [], 1); break;
      default: throw new Error('Grupo de bônus indisponível.');
    }
  }
  c.passions = bonds(raw.passions);
  c.fetters = bonds(raw.fetters);
  c.guildStatus = ratings(raw.guildStatus, c.edition === 'wr20' ? wraithBooks.wr20.arcanoi.map(arc => arc.guild) : [], 5);
  c.initiated = [...new Set(array(raw.initiated, 80, item => choice(item,
    c.edition === 'wr20' ? book.arcanoi.flatMap(arc => arc.arts.filter(art => art.initiated).map(art => art.ref)) : [])))];
  c.specialties = Object.fromEntries(Object.entries(record(raw.specialties)).map(([name, entry]) =>
    [choice(name, [...wraithNames(c.edition, 'attributes'), ...wraithNames(c.edition, 'skills')]), text(entry)]));
  c.shadowTrade = integer(raw.shadowTrade, -10, 7);
  const shadow = record(raw.shadow);
  c.shadow = {
    archetype: choice(shadow.archetype, ['', ...book.shadows]), initial: integer(shadow.initial, 0, 10),
    permanent: integer(shadow.permanent, 0, 3), temporary: integer(shadow.temporary, 0, c.edition === 'wr1' ? 10 : 9), passions: bonds(shadow.passions),
    thorns: ratings(shadow.thorns, book.thorns.map(thorn => thorn.name), 5),
  };
  for (const thorn of book.thorns) {
    const bought = c.shadow.thorns[thorn.name] ?? 0;
    if (bought && (thorn.variable ? bought < thorn.cost || bought > thorn.max : bought !== 1)) throw new Error('Custo de Espinho inválido.');
  }
  c.xp = array(raw.xp, 500, value => {
    const entry = record(value);
    if (Object.hasOwn(entry, 'award')) {
      const note = text(entry.note).trim();
      if (!note) throw new Error('Indique a origem do XP.');
      return { award: integer(entry.award, 1, 10000), note };
    }
    const group = entry.group;
    if (group !== 'attributes' && group !== 'skills' && group !== 'arcs' && group !== 'basic' && group !== 'willpower' && group !== 'arts') throw new Error('Compra de XP desconhecida.');
    return { group, name: text(entry.name), discount: integer(entry.discount ?? 0, 0, 20), initiated: text(entry.initiated ?? '') };
  });
  if (c.complete && wraithIssues(c).length) throw new Error('A ficha finalizada contém pendências.');
  wraithXp(c);
  return c;
}
