import entries from '../data/sf20Maneuvers';
import { weapons } from '../data/sf20Weapons';
export { weapons };

export const styleResources: Record<string, [number, number]> = {
  'Aikidô': [5, 2], Baraqah: [4, 3], Boxe: [1, 6], Capoeira: [2, 5],
  'Forças Especiais': [1, 6], 'Jeet Kune Dô': [1, 6], 'Jiu Jitsu': [3, 4],
  Kabaddi: [5, 2], 'Karatê Shotokan': [3, 4], 'Kickboxing Ocidental': [2, 5],
  'Kung Fu': [4, 3], 'Kung Fu do Corvo Majestoso': [3, 4], 'Ler Drit': [5, 2],
  Lua: [3, 4], 'Luta Livre': [1, 6], 'Luta Livre Nativo Americana': [3, 4],
  'Muay Thai': [2, 5], Ninjitsu: [5, 2], 'Ninjitsu Espanhol': [2, 5],
  'Pancrácio': [1, 6], Sambo: [1, 6], Savate: [2, 5], Silat: [4, 3],
  'Soul Power': [5, 2], 'Sumô': [2, 5], 'Tai Chi Chuan': [6, 1], 'Wu Shu': [3, 4],
};
export const styles = Object.keys(styleResources);
export const attributes = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
};
export const skills = {
  Talentos: ['Prontidão', 'Interrogação', 'Intimidação', 'Perspicácia', 'Manha', 'Lábia', 'Administrar', 'Instrução', 'Procurar'],
  Perícias: ['Luta às Cegas', 'Condução', 'Liderança', 'Segurança', 'Furtividade', 'Sobrevivência', 'Apostar', 'Demolições', 'Disfarce'],
  Conhecimentos: ['Arena', 'Computador', 'Investigação', 'Medicina', 'Mistérios', 'Conhecimento de Estilo', 'Ciência', 'Cibernética', 'Direito', 'Publicidade', 'Reparos', 'Finanças', 'Linguística'],
};
export const techniques = ['Soco', 'Chute', 'Bloqueio', 'Apresamento', 'Esportes', 'Foco'];
export const weaponTechniques = [...new Set(Object.values(weapons).map(([technique]) => technique))].filter(name => !techniques.includes(name));
export const backgrounds = ['Aliados', 'Mascote', 'Arena', 'Apoio', 'Contatos', 'Fama', 'Empresário', 'Recursos', 'Sensei', 'Staff', 'Híbrido Animal', 'Cibernético', 'Elemental'];
export const bonusCosts = { attributes: 5, skills: 2, backgrounds: 1, techniques: 5, power: 4, renown: 1, chi: 1, willpower: 1, health: 3 };
export const labels = { attributes: 'Atributos', skills: 'Habilidades', backgrounds: 'Antecedentes', techniques: 'Técnicas', power: 'Pontos de Poder', renown: 'Renome temporário', chi: 'Chi', willpower: 'Força de Vontade', health: 'Saúde' };
export type Category = keyof typeof bonusCosts;
export type Allocated = 'attributes' | 'skills' | 'backgrounds' | 'techniques';
type Ratings = Record<string, number>;
export type Maneuver = { id: string; name: string; category: string; page: number; line: number; requirements: string; rules: string; costs: Record<string, number>; Custo: string; Velocidade: string; Dano: string; Movimento: string };
export const maneuvers: Maneuver[] = entries;
export type Combo = { moves: string[]; dizzy: boolean };
export type XpEntry = { award: number; note: string } | { category: Exclude<Category, 'power' | 'renown'>; name: string } | { maneuver: string } | { combo: Combo };
export const elements = ['Ar', 'Água', 'Fogo', 'Terra'];
export const naturalPowers = ['Resistência ao Calor', 'Resistência ao Frio', 'Escalar Paredes', 'Voo', 'Natação', 'Corrida', 'Guelras', 'Regeneração', 'Braços extras', 'Pernas extras'];
export const cyberParts = ['Cabeça', 'Torso', 'Braço esquerdo', 'Braço direito', 'Perna esquerda', 'Perna direita'];
export const origins = ['Humano', 'Híbrido Animal', 'Cibernético', 'Elemental'];

export function newFighter() {
  return {
    gameType: 'StreetFighter', edition: 'sf20', schemaVersion: 1, step: 0, complete: false,
    name: '', concept: '', player: '', school: '', team: '', notes: '', style: '', formerStyle: '', equipment: '' as string,
    origin: 'Humano', element: '', cyborgGroup: 'Físicos', hybridMoves: [] as string[], natural: [] as string[], implants: [] as string[], cyberFocusPhysical: false,
    attributeOrder: [] as string[], skillOrder: [] as string[],
    attributes: {} as Ratings, skills: {} as Ratings, backgrounds: {} as Ratings, techniques: {} as Ratings,
    bonus: {} as Partial<Record<Category, Ratings>>, honor: 0, glory: 0,
    maneuvers: [] as string[], combos: [] as Combo[], xp: [] as XpEntry[],
  };
}
export type Fighter = ReturnType<typeof newFighter>;
export const sum = (values: Ratings) => Object.values(values).reduce((a, b) => a + b, 0);
const norm = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const styleKey = (name: string) => ({ kabbadi: 'kabaddi', sanbo: 'sambo' }[norm(name)] ?? norm(name));
export const maneuverLabel = (move: Maneuver) => maneuvers.some(other => other.id !== move.id && other.name === move.name) ? `${move.name} (${move.category}, p. ${move.page})` : move.name;
export const byId = Object.fromEntries(maneuvers.map(move => [move.id, move])) as Record<string, Maneuver>;
const canonicalMove = (name: string) => ({ chikunhealing: 'chikunghealing', shikanken: 'shikankenninjaknucklefist' }[norm(name)] ?? norm(name));
export function namesFor(category: Category) {
  switch (category) {
    case 'attributes': return Object.values(attributes).flat();
    case 'skills': return Object.values(skills).flat();
    case 'backgrounds': return backgrounds;
    case 'techniques': return [...techniques, ...weaponTechniques];
    case 'renown': return ['Honra', 'Glória'];
    default: return [category];
  }
}
export function grant(fighter: Fighter, category: Category, name: string) {
  if (category === 'attributes') return 1;
  if (category === 'health') return fighter.origin === 'Cibernético' ? 12 : 10;
  if (category === 'chi') return styleResources[fighter.style]?.[0] ?? 0;
  if (category === 'willpower') return styleResources[fighter.style]?.[1] ?? 0;
  if (category === 'power') return 7;
  if (fighter.origin === 'Híbrido Animal' && category === 'backgrounds' && name === 'Mascote') return 2;
  if (fighter.origin === 'Híbrido Animal' && category === 'techniques') {
    return Number(name === 'Esportes') + Number(fighter.natural.includes('Braços extras') && ['Soco','Apresamento'].includes(name)) +
      Number(fighter.natural.includes('Pernas extras') && ['Chute','Esportes'].includes(name));
  }
  if (fighter.origin === 'Cibernético' && category === 'skills') return ({ Interrogação: 1, Intimidação: 2, Computador: 1, Medicina: 1 } as Ratings)[name] ?? 0;
  return 0;
}
export function total(fighter: Fighter, category: Category, name: string) {
  const base = category === 'attributes' || category === 'skills' || category === 'backgrounds' || category === 'techniques' ? fighter[category][name] ?? 0 : 0;
  return grant(fighter, category, name) + base + (fighter.bonus[category]?.[name] ?? 0);
}
export function allowedBackground(fighter: Fighter, name: string) {
  return !origins.slice(1).includes(name) || fighter.origin === name;
}
export function budget(fighter: Fighter, category: 'attributes' | 'skills', group: string, index: number) {
  if (category === 'skills') return [9, 7, 4][index];
  if (fighter.origin === 'Híbrido Animal') return ({ Físicos: 9, Sociais: 2, Mentais: 4 })[group];
  return [7, 5, 3][index] + (fighter.origin === 'Cibernético' ? group === 'Sociais' ? -1 : group === fighter.cyborgGroup ? 1 : 0 : 0);
}
export function creationMax(fighter: Fighter, category: Category, name: string, initial = false) {
  if (category === 'health') return 20;
  if (category === 'chi' || category === 'willpower') return 10;
  if (category === 'power') return 10;
  if (category === 'renown') return 9;
  if (category === 'attributes' && fighter.origin === 'Híbrido Animal') {
    if (attributes.Físicos.includes(name)) return 6;
    if (attributes.Sociais.includes(name)) return 4;
  }
  if (category === 'skills' && fighter.origin === 'Híbrido Animal') {
    if (['Manha', 'Lábia', 'Condução', 'Segurança', 'Computador'].includes(name)) return 1;
    if (['Interrogação', 'Arena', 'Investigação'].includes(name)) return 2;
  }
  if (category === 'skills' && fighter.origin === 'Cibernético' && ['Manha', 'Investigação'].includes(name)) return 2;
  if (initial && (category === 'skills' || category === 'techniques')) return 3 + grant(fighter, category, name);
  return 5;
}
export const bonusLeft = (fighter: Fighter) => 15 - (Object.keys(bonusCosts) as Category[]).reduce((value, category) => value + sum(fighter.bonus[category] ?? {}) * bonusCosts[category], 0);

export function startingHonor(fighter: Fighter) {
  return fighter.honor - (fighter.origin === 'Cibernético' ? 2 : 0);
}

export function elementalAbsorption(fighter: Fighter) {
  if (fighter.origin !== 'Elemental' || total(fighter, 'backgrounds', 'Elemental') < 1) return undefined;
  return ({
    Água: ['água', 'terra'],
    Ar: ['ar ou manobras aéreas', 'fogo'],
    Fogo: ['fogo', 'água'],
    Terra: ['terra ou manobras que derrubam', 'ar'],
  } as Record<string, [string, string]>)[fighter.element];
}

const basicTuple = [
  ['jab', 'Soco Jab', 'Soco', '+2', '-1', '+0'], ['strong', 'Soco Strong', 'Soco', '+0', '+1', '+0'], ['fierce', 'Soco Fierce', 'Soco', '-1', '+3', '-1'],
  ['short', 'Chute Short', 'Chute', '+1', '+0', '+0'], ['forward', 'Chute Forward', 'Chute', '+0', '+2', '-1'], ['roundhouse', 'Chute Roundhouse', 'Chute', '-2', '+4', '-1'],
  ['block', 'Bloqueio', 'Bloqueio', '+4', 'Nenhum', 'Nenhum'], ['move', 'Movimento', 'Esportes', '+3', 'Nenhum', '+3'],
  ['grab', 'Apresamento', 'Apresamento', '+0', '+0', 'Um'],
  ['bite', 'Mordida', 'Híbrido Animal', '+1', '+1', '-1'], ['tail', 'Caudada', 'Híbrido Animal', '-1', '+1', '+1'],
  ['claw', 'Garra', 'Híbrido Animal', '-1', '+2', '+0'],
];
export const basic = basicTuple.map(([id, name, category, Velocidade, Dano, Movimento]) => ({ id, name, category, Velocidade, Dano, Movimento, Custo: 'Nenhum', page: category === 'Híbrido Animal' ? 39 : 118 }));
export const hybridOptions = basic.slice(9);
export const hybridLimit = (fighter: Fighter) => {
  const level = total(fighter, 'backgrounds', 'Híbrido Animal');
  return level >= 5 ? 3 : level >= 3 ? 2 : level >= 1 ? 1 : 0;
};
export const availableBasics = (fighter: Fighter) => basic.filter(move => move.category !== 'Híbrido Animal' || fighter.origin === 'Híbrido Animal' && fighter.hybridMoves.includes(move.id));
export const freeMoves = (fighter: Fighter) => fighter.style === 'Jiu Jitsu' ? maneuvers.filter(move => ['Throw', 'Breakfall'].includes(move.name)).map(move => move.id) : [];
export const comboCost = (combo: Combo) => combo.moves.length - 1 + Number(combo.dizzy);

function cyberFocusAvailable(fighter: Fighter, move: Maneuver, level: number) {
  const requirement = /(?:^|,\s*)Foco\s+(•+)/.exec(move.requirements)?.[1].length ?? 0;
  return fighter.origin === 'Cibernético' && move.category === 'Foco' && level >= Math.max(1, requirement)
    && Object.keys(move.costs).some(name => !styleKey(name).startsWith('elemental') && styleKey(name) !== 'hibridoanimal');
}

export function powerCost(fighter: Fighter, move: Maneuver, read = (category: Category, name: string) => total(fighter, category, name)) {
  const costs = Object.entries(move.costs).map(([name, cost]) => [styleKey(name), cost] as const);
  const other = costs.find(([name]) => name === 'outros' || name === 'qualquerestilo')?.[1];
  const elemental = costs.filter(([name]) => read('backgrounds', 'Elemental') > 0 && ['elementalqualquer', 'elemental' + styleKey(fighter.element)].includes(name));
  const isHybrid = read('backgrounds', 'Híbrido Animal') > 0;
  const allowed = costs.filter(([name]) => name === styleKey(fighter.style) || isHybrid && name === 'hibridoanimal');
  if (fighter.style === 'Jeet Kune Dô' && fighter.formerStyle) allowed.push(...costs.filter(([name]) => name === styleKey(fighter.formerStyle)));
  if (elemental.length) allowed.push(...elemental);
  if (other !== undefined && !allowed.some(([name]) => name === styleKey(fighter.style))) allowed.push(['outros', other]);
  const highest = Math.max(...costs.map(([, cost]) => cost));
  const focusRank = /(?:^|,\s*)Foco\s+(•+)/.exec(move.requirements)?.[1].length ?? 0;
  const cyber = cyberFocusAvailable(fighter, move, read('backgrounds', 'Cibernético'));
  if (cyber && (!allowed.length || read('techniques', 'Foco') < focusRank)) return highest;
  if (allowed.length) return Math.min(...allowed.map(([, cost]) => cost));
  if (fighter.style === 'Jeet Kune Dô' && !costs.every(([name]) => name.startsWith('elemental') || name === 'hibridoanimal')) return highest + 1;
  return undefined;
}
export function unmet(fighter: Fighter, move: Maneuver, acquired: string[], read = (category: Category, name: string) => total(fighter, category, name)) {
  return move.requirements.split(',').map(value => value.trim()).filter(value => {
    const rank = /^(.*?)\s+(•+)\.?$/.exec(value);
    if (rank) {
      const level = rank[2].length;
      const name = rank[1];
      if (name.startsWith('Elemental')) {
        const required = /\((.*?)\)/.exec(name)?.[1];
        return read('backgrounds', 'Elemental') < level || Boolean(required && required !== 'qualquer' && required !== fighter.element);
      }
      if (name === 'Força') return read('attributes', name) < level;
      if (name === 'Foco' && cyberFocusAvailable(fighter, move, read('backgrounds', 'Cibernético'))) return false;
      return read('techniques', name) < level;
    }
    if (norm(value) === 'bite') return !availableBasics(fighter).some(item => item.id === 'bite');
    return !acquired.some(id => byId[id] && norm(byId[id].name) === canonicalMove(value));
  });
}

export function prerequisiteManeuvers(requirement: string) {
  const key = canonicalMove(requirement);
  return maneuvers.filter(move => norm(move.name) === key);
}

export function maneuverRemovalBlockers(fighter: Fighter, id: string) {
  const owned = [...freeMoves(fighter), ...fighter.maneuvers];
  const remaining = owned.filter(move => move !== id);
  const dependents = fighter.maneuvers.filter(move => move !== id && byId[move]).filter(move => {
    const before = unmet(fighter, byId[move], owned);
    return unmet(fighter, byId[move], remaining).some(requirement => !before.includes(requirement));
  }).map(move => maneuverLabel(byId[move]));
  const combos = fighter.combos.filter(combo => combo.moves.includes(id)).map(combo => {
    const names = combo.moves.map(move => byId[move]?.name ?? basic.find(item => item.id === move)?.name ?? move);
    return `Combo ${names.join(' → ')}`;
  });
  return [...dependents, ...combos];
}

function validateCombo(combo: Combo, owned: string[]) {
  return [2, 3].includes(combo.moves.length) && combo.moves.every(move => owned.includes(move));
}

export function creation(fighter: Fighter) {
  const issues: string[] = [];
  if (!fighter.name.trim() || !fighter.concept.trim() || !styles.includes(fighter.style)) issues.push('Preencha nome, conceito e estilo.');
  if (fighter.formerStyle && (fighter.style !== 'Jeet Kune Dô' || fighter.formerStyle === fighter.style)) issues.push('Estilo anterior indisponível.');
  if (fighter.origin !== 'Humano' && total(fighter, 'backgrounds', fighter.origin) < 1) issues.push('Compre o Antecedente Único escolhido.');
  if (fighter.origin === 'Elemental' && [fighter.style, fighter.formerStyle].includes('Ler Drit')) issues.push('Elementalistas não podem praticar Ler Drit.');
  if (fighter.origin === 'Elemental' && !elements.includes(fighter.element)) issues.push('Escolha o elemento.');
  if (fighter.origin === 'Híbrido Animal' && fighter.hybridMoves.length !== hybridLimit(fighter)) issues.push('Escolha as manobras básicas do híbrido.');
  if (fighter.natural.length && (fighter.origin !== 'Híbrido Animal' || total(fighter, 'backgrounds', 'Híbrido Animal') < 4)) issues.push('Habilidades naturais usam o perfil Híbrido Animal 4 ou 5.');
  const cyberLevel = total(fighter, 'backgrounds', 'Cibernético');
  if (fighter.implants.length && (fighter.origin !== 'Cibernético' || fighter.implants.length > (cyberLevel === 5 ? 6 : cyberLevel))) issues.push('Revise as áreas cibernéticas.');
  if (fighter.equipment && !total(fighter, 'techniques', weapons[fighter.equipment][0])) issues.push('Distribua pelo menos um ponto na Técnica do equipamento escolhido.');
  for (const [category, order, groups] of [['attributes', fighter.attributeOrder, attributes], ['skills', fighter.skillOrder, skills]] as const) {
    const effective = category === 'attributes' && fighter.origin === 'Híbrido Animal' ? Object.keys(attributes) : order;
    const groupMap: Record<string, string[]> = groups;
    if (effective.length !== 3 || new Set(effective).size !== 3 || effective.some((group, index) => !Object.hasOwn(groupMap, group) ||
      groupMap[group].reduce((value, name) => value + (fighter[category][name] ?? 0), 0) !== budget(fighter, category, group, index))) issues.push(`Distribua os pontos de ${labels[category]} por grupo.`);
  }
  if (sum(fighter.backgrounds) !== 5) issues.push('Distribua 5 pontos iniciais em Antecedentes.');
  if (sum(fighter.techniques) !== 8) issues.push('Distribua 8 pontos iniciais em Técnicas.');
  if (fighter.honor + fighter.glory !== 3) issues.push('Distribua 3 pontos permanentes entre Honra e Glória.');
  if (fighter.style === 'Jiu Jitsu' && ['Apresamento', 'Esportes'].some(name => total(fighter, 'techniques', name) < 2)) issues.push('Jiu Jitsu exige Apresamento 2 e Esportes 2.');
  if (bonusLeft(fighter) !== 0) issues.push('Ajuste o saldo de pontos de bônus.');
  for (const category of Object.keys(labels) as Category[]) {
    for (const name of namesFor(category)) {
      if (total(fighter, category, name) > creationMax(fighter, category, name)) issues.push(`Revise a graduação em ${name === category ? labels[category] : name}.`);
      if ((category === 'skills' || category === 'techniques' || category === 'attributes') &&
          (fighter[category][name] ?? 0) + grant(fighter, category, name) > creationMax(fighter, category, name, true)) issues.push(`Revise a distribuição inicial de ${name}.`);
      if (category === 'backgrounds' && total(fighter, category, name) && !allowedBackground(fighter, name)) issues.push(`Antecedente indisponível: ${name}.`);
    }
  }
  const acquired = freeMoves(fighter);
  const pending = new Set<string>();
  let spent = 0;
  for (const id of fighter.maneuvers) {
    const move = byId[id];
    const cost = move && powerCost(fighter, move);
    if (!move || cost === undefined || acquired.includes(id) || pending.has(id)) {
      issues.push(`Revise a compra de ${move ? maneuverLabel(move) : 'manobra'}.`);
      continue;
    }
    spent += cost;
    pending.add(id);
  }
  // Older drafts may have lost a prerequisite and re-add it after the dependent maneuver.
  // Resolve the dependency graph while retaining the cost of each selected maneuver.
  let changed = true;
  while (changed && pending.size > 0) {
    changed = false;
    for (const id of pending) {
      if (unmet(fighter, byId[id], acquired).length) continue;
      pending.delete(id);
      acquired.push(id);
      changed = true;
    }
  }
  for (const id of pending) issues.push(`Revise a compra de ${maneuverLabel(byId[id])}.`);
  const owned = [...availableBasics(fighter).map(move => move.id), ...acquired];
  for (const combo of fighter.combos) {
    if (!validateCombo(combo, owned)) issues.push('Revise as manobras do combo.');
    spent += comboCost(combo);
  }
  if (spent > total(fighter, 'power', 'power')) issues.push('Pontos de Poder insuficientes.');
  return { issues: [...new Set(issues)], powerLeft: total(fighter, 'power', 'power') - spent, acquired };
}

export function reconcileOriginTraits(fighter: Fighter): Fighter {
  const hybridMoves = fighter.origin === 'Híbrido Animal' ? fighter.hybridMoves.slice(0, hybridLimit(fighter)) : [];
  const natural = fighter.origin === 'Híbrido Animal' && total(fighter, 'backgrounds', 'Híbrido Animal') >= 4 ? fighter.natural : [];
  const cyber = fighter.origin === 'Cibernético' ? total(fighter, 'backgrounds', 'Cibernético') : 0;
  const implants = cyber === 5 ? [...cyberParts] : fighter.implants.slice(0, cyber);
  return { ...fighter, hybridMoves, natural, implants };
}

export function changeOrigin(fighter: Fighter, origin: string, cyborgGroup = fighter.cyborgGroup): Fighter {
  if (origin === fighter.origin && cyborgGroup === fighter.cyborgGroup) return fighter;
  const changed = origin !== fighter.origin;
  let next = { ...fighter, origin, cyborgGroup, bonus: { ...fighter.bonus } };
  if (changed) {
    const keep = (ratings: Ratings = {}) => Object.fromEntries(Object.entries(ratings).filter(([name]) => allowedBackground(next, name)));
    next = {
      ...next, element: '', ...(origin === 'Elemental' && next.style === 'Ler Drit' ? { style: '' } : {}),
      ...(origin === 'Elemental' && next.formerStyle === 'Ler Drit' ? { formerStyle: '' } : {}), cyberFocusPhysical: false, hybridMoves: [], natural: [], implants: [],
      backgrounds: keep(fighter.backgrounds), bonus: { ...fighter.bonus, backgrounds: keep(fighter.bonus.backgrounds) },
    };
    if (origin === 'Híbrido Animal') {
      // The two granted dots replace paid dots already assigned to the same trait.
      const paid = next.bonus.backgrounds!;
      const refund = Math.min(2, paid.Mascote ?? 0);
      if (refund) paid.Mascote -= refund;
      if (next.backgrounds.Mascote) next.backgrounds.Mascote = Math.max(0, next.backgrounds.Mascote - (2 - refund));
    }
  }
  for (const category of ['attributes', 'skills', 'backgrounds', 'techniques'] as const) {
    const allocations = { ...next[category] };
    const bonuses = { ...next.bonus[category] };
    for (const name of Object.keys(allocations)) {
      allocations[name] = Math.min(allocations[name], Math.max(0, creationMax(next, category, name, true) - grant(next, category, name)));
    }
    if (category === 'attributes') {
      const order = origin === 'Híbrido Animal' ? Object.keys(attributes) : next.attributeOrder;
      order.forEach((group, index) => {
        const names = attributes[group as keyof typeof attributes];
        let excess = names.reduce((sum, name) => sum + (allocations[name] ?? 0), 0) - budget(next, category, group, index);
        for (const name of [...names].reverse()) {
          if (excess <= 0) break;
          const refund = Math.min(excess, allocations[name] ?? 0);
          if (refund) allocations[name] -= refund;
          excess -= refund;
        }
      });
    }
    for (const name of Object.keys(bonuses)) {
      bonuses[name] = Math.min(bonuses[name], Math.max(0, creationMax(next, category, name) - grant(next, category, name) - (allocations[name] ?? 0)));
    }
    next = { ...next, [category]: allocations, bonus: { ...next.bonus, [category]: bonuses } };
  }
  next = reconcileOriginTraits(next);
  const previous = new Set(creation(fighter).acquired);
  const current = new Set(creation(next).acquired);
  const maneuvers = next.maneuvers.filter(id => !previous.has(id) || current.has(id));
  const owned = [...availableBasics(next).map(move => move.id), ...freeMoves(next), ...maneuvers];
  return { ...next, maneuvers, combos: next.combos.filter(combo => validateCombo(combo, owned)) };
}

export function advancement(fighter: Fighter) {
  const ratings = Object.fromEntries((Object.keys(labels) as Category[]).map(category => [category, Object.fromEntries(namesFor(category).map(name => [name, total(fighter, category, name)]))])) as Record<Category, Ratings>;
  const acquired = [...creation(fighter).acquired];
  const combos = [...fighter.combos];
  let xp = 0;
  const history: { name: string; points: number }[] = [];
  const read = (category: Category, name: string) => ratings[category][name] ?? 0;
  for (const entry of fighter.xp) {
    if ('award' in entry) {
      if (!Number.isSafeInteger(entry.award) || entry.award < 1 || entry.award > 10000 || !entry.note.trim()) throw new Error('Informe quantidade e origem do XP.');
      xp += entry.award;
      history.push({ name: entry.note, points: entry.award });
      continue;
    }
    let cost: number;
    let label: string;
    if ('maneuver' in entry) {
      const move = byId[entry.maneuver];
      const price = move && powerCost(fighter, move, read);
      if (!move || price === undefined || acquired.includes(move.id) || unmet(fighter, move, acquired, read).length) throw new Error('Estilo ou pré-requisito da manobra inválido.');
      cost = price * 4;
      label = maneuverLabel(move);
      acquired.push(move.id);
    } else if ('combo' in entry) {
      if (!validateCombo(entry.combo, [...availableBasics(fighter).map(move => move.id), ...acquired])) throw new Error('Combo inválido.');
      cost = comboCost(entry.combo) * 4;
      label = 'Combo';
      combos.push(entry.combo);
    } else {
      const { category, name } = entry;
      if (!namesFor(category).includes(name) || category === 'backgrounds' && !allowedBackground(fighter, name)) throw new Error('Característica indisponível.');
      const current = read(category, name);
      const maximum = category === 'health' ? 20 : category === 'backgrounds' ? 5 : 10;
      if (current >= maximum) throw new Error('Graduação no limite.');
      const cyborgSocial = fighter.origin === 'Cibernético' && attributes.Sociais.includes(name);
      const highAttribute = fighter.origin !== 'Cibernético' && current >= 5;
      const skillPenalty = fighter.origin === 'Híbrido Animal' && ['Manha', 'Lábia', 'Condução', 'Segurança', 'Computador', 'Interrogação', 'Arena', 'Investigação'].includes(name) ||
        fighter.origin === 'Cibernético' && ['Manha', 'Investigação'].includes(name);
      cost = ({ attributes: current * (cyborgSocial || highAttribute ? 6 : 4), skills: current ? current * (skillPenalty ? 3 : current >= 5 ? 4 : 2) : 3,
        backgrounds: current || 2, techniques: current ? current * (current >= 5 ? 5 : 3) : 3,
        chi: current, willpower: current, health: 4 })[category];
      ratings[category][name]++;
      label = `${name === category ? labels[category] : name} ${current + 1}`;
    }
    if (cost > xp) throw new Error(`Saldo insuficiente. Custo: ${cost} XP.`);
    xp -= cost;
    history.push({ name: label, points: -cost });
  }
  return { ratings, acquired, combos, xp, history };
}

export function cards(fighter: Fighter, result = advancement(fighter)) {
  const { ratings, acquired } = result;
  const deck = [...availableBasics(fighter), ...acquired.map(id => byId[id])].map(move => {
    const focus = move.category === 'Foco';
    const special = byId[move.id];
    const cyber = special && cyberFocusAvailable(fighter, special, ratings.backgrounds.Cibernético);
    const mental = focus && !(cyber && fighter.cyberFocusPhysical);
    const technique = move.category === 'Híbrido Animal' ? ratings.backgrounds[move.category] :
      cyber ? Math.max(ratings.techniques.Foco, ratings.backgrounds.Cibernético) : ratings.techniques[move.category] ?? 0;
    const convert = (modifier: string, base: number) => {
      if (/^[+-]\d+$/.test(modifier)) return String(base + Number(modifier));
      return ({ Um: '1', Dois: '2', Nenhum: '—', Nenhuma: '—' } as Record<string, string>)[modifier] ?? modifier;
    };
    return {
      id: move.id, name: byId[move.id] ? maneuverLabel(byId[move.id]) : move.name, page: move.page,
      speed: convert(move.Velocidade, ratings.attributes[mental ? 'Raciocínio' : 'Destreza']),
      damage: convert(move.Dano, ratings.attributes[mental ? 'Inteligência' : 'Força'] + technique),
      movement: convert(move.Movimento, ratings.techniques.Esportes),
      cost: cyber ? move.Custo.replace(/(\d+) Chi\b/, '$1 Chi ou $1 Saúde') : move.Custo,
    };
  });
  const weapon = weapons[fighter.equipment];
  if (!weapon) return deck;
  const [technique, speed, damage, movement] = weapon;
  const dots = ratings.techniques[technique];
  if (!dots) return deck;
  if (technique === 'Armas de Fogo') {
    deck.push({ id: 'weapon', name: fighter.equipment, page: 123,
      speed: String(ratings.attributes.Raciocínio + speed), damage: String(dots + damage),
      movement: '—', cost: fighter.equipment === 'Escopeta' ? 'Dois testes de dano' : '—' });
    return deck;
  }
  const attacks = technique === 'Soco' ? ['Jab', 'Strong', 'Fierce'] : ['Jab', 'Strong', 'Fierce', 'Furioso'];
  attacks.forEach((attack, index) => deck.push({
    id: `weapon-${index}`, name: `${fighter.equipment} · ${attack}`, page: 129,
    speed: String(ratings.attributes.Destreza + speed + [2, 0, -1, -2][index]),
    damage: String(ratings.attributes.Força + dots + damage + [-1, 1, 3, 4][index]),
    movement: movement === null ? '—' : String(ratings.techniques.Esportes + movement + [0, 0, -1, -3][index]),
    cost: index === 3 ? '1 Força de Vontade' : '—',
  }));
  return deck;
}

const prefix = 'whitewolf_sf20_character:';
export const fighterKey = () => prefix + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');

function object(input: unknown): Record<string, unknown> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Ficha SF20 inválida.');
  return input as Record<string, unknown>;
}
function string(value: unknown) {
  if (typeof value !== 'string' || value.length > 4000) throw new Error('Texto inválido na ficha SF20.');
  return value;
}
function integer(value: unknown, low: number, high: number) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < low || value > high) throw new Error('Valor numérico inválido na ficha SF20.');
  return value;
}
function array<T>(value: unknown, maximum: number, parse: (item: unknown) => T): T[] {
  if (!Array.isArray(value) || value.length > maximum) throw new Error('Lista inválida na ficha SF20.');
  return value.map(parse);
}
function known(value: unknown, options: string[], blank = false) {
  const key = string(value);
  if (!options.includes(key) && !(blank && key === '')) throw new Error('Opção desconhecida na ficha SF20.');
  return key;
}
function payouts(value: unknown, category: Category) {
  return Object.fromEntries(Object.entries(object(value)).map(([key, dots]) => [known(key, namesFor(category)), integer(dots, 0, 15)]));
}
function comboFrom(input: unknown): Combo {
  const raw = object(input);
  if (typeof raw.dizzy !== 'boolean') throw new Error('Combo SF20 inválido.');
  return { moves: array(raw.moves, 3, value => known(value, [...basic.map(item => item.id), ...Object.keys(byId)])), dizzy: raw.dizzy };
}

export function parseFighter(input: unknown) {
  const raw = object(input);
  const fighter = newFighter();
  if (raw.edition !== fighter.edition || raw.gameType !== fighter.gameType || raw.schemaVersion !== fighter.schemaVersion) throw new Error('Formato de ficha SF20 incompatível.');
  for (const key of ['name','concept','player','school','team','notes'] as const) fighter[key] = string(raw[key]);
  for (const key of ['style', 'formerStyle'] as const) fighter[key] = known(raw[key], styles, true);
  fighter.equipment = known(raw.equipment, Object.keys(weapons), true);
  fighter.origin = known(raw.origin, origins);
  fighter.element = known(raw.element, elements, true);
  fighter.cyborgGroup = known(raw.cyborgGroup, ['Físicos', 'Mentais']);
  fighter.attributeOrder = array(raw.attributeOrder, 3, value => known(value, Object.keys(attributes)));
  fighter.skillOrder = array(raw.skillOrder, 3, value => known(value, Object.keys(skills)));
  fighter.natural = [...new Set(array(raw.natural, naturalPowers.length, item => known(item, naturalPowers)))];
  fighter.implants = [...new Set(array(raw.implants, cyberParts.length, item => known(item, cyberParts)))];
  if (typeof raw.cyberFocusPhysical !== 'boolean') throw new Error('Opção cibernética inválida.');
  fighter.cyberFocusPhysical = raw.cyberFocusPhysical;
  fighter.hybridMoves = [...new Set(array(raw.hybridMoves, 3, value => known(value, hybridOptions.map(item => item.id))))];
  for (const key of ['attributes','skills','backgrounds','techniques'] as const) fighter[key] = payouts(raw[key], key);
  fighter.bonus = Object.fromEntries(Object.entries(object(raw.bonus)).map(([key, value]) => {
    const category = known(key, Object.keys(labels)) as Category;
    return [category, payouts(value, category)];
  }));
  fighter.honor = integer(raw.honor, 0, 3);
  fighter.glory = integer(raw.glory, 0, 3);
  fighter.step = integer(raw.step, 0, 6);
  if (typeof raw.complete !== 'boolean') throw new Error('Estado inválido na ficha SF20.');
  fighter.complete = raw.complete;
  fighter.maneuvers = array(raw.maneuvers, maneuvers.length, value => known(value, Object.keys(byId)));
  fighter.combos = array(raw.combos, 20, comboFrom);
  fighter.xp = array(raw.xp, 2000, value => {
    const entry = object(value);
    if (Object.hasOwn(entry, 'award')) return { award: integer(entry.award, 1, 10000), note: string(entry.note) };
    if (Object.hasOwn(entry, 'maneuver')) return { maneuver: known(entry.maneuver, Object.keys(byId)) };
    if (Object.hasOwn(entry, 'combo')) return { combo: comboFrom(entry.combo) };
    const category = known(entry.category, Object.keys(labels).filter(key => !['power','renown'].includes(key))) as Exclude<Category, 'power' | 'renown'>;
    return { category, name: known(entry.name, namesFor(category)) };
  });
  if (fighter.complete && creation(fighter).issues.length || !fighter.complete && fighter.xp.length) throw new Error('A ficha não atende às regras de criação SF20.');
  if (fighter.complete) advancement(fighter);
  return fighter.origin === 'Cibernético' && total(fighter, 'backgrounds', 'Cibernético') === 5
    ? { ...fighter, implants: [...cyberParts] } : fighter;
}

export function listFighters(storage: Storage) {
  const result: { key: string; name: string; complete: boolean }[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    try {
      const { name, complete } = parseFighter(JSON.parse(storage.getItem(key) ?? 'null'));
      result.push({ key, name, complete });
    } catch { /* An invalid record does not hide other characters. */ }
  }
  return result;
}
