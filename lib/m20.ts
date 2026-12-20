import { classicMageBackgrounds, classicMageEssences, classicMageSkills, classicTraditions, isMageEdition, mageResonanceTypes, type MageEdition } from '../data/ascensionClassic';
export const attributes = {
  Físicos: ['Força', 'Destreza', 'Resistência'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
};

export const primarySkills = {
  Talentos: ['Artes', 'Briga', 'Consciência', 'Empatia', 'Esportes', 'Expressão', 'Intimidação', 'Lábia', 'Liderança', 'Manha', 'Prontidão'],
  Perícias: ['Armas Brancas', 'Armas de Fogo', 'Artes Marciais', 'Direção', 'Etiqueta', 'Furtividade', 'Meditação', 'Ofícios', 'Pesquisa', 'Sobrevivência', 'Tecnologia'],
  Conhecimentos: ['Ciência', 'Computação', 'Cosmologia / Subdimensões', 'Direito', 'Enigmas', 'Erudição', 'Esoterismo', 'Investigação', 'Medicina', 'Ocultismo', 'Política'],
};

export const secondarySkills = {
  Talentos: ['Adestrar Animal', 'Alto Ritual', 'Charlatanismo', 'Do', 'Festejar', 'Sedução', 'Sonhos Lúcidos', 'Voo', 'Hobby'],
  Perícias: ['Acrobacias', 'Arquearia', 'Armas de Energia', 'Biotecnologia', 'Cavalgar', 'Hipertecnologia', 'Mochila a Jato', 'Pilotar', 'Segurança', 'Tortura', 'Profissão'],
  Conhecimentos: ['Conhecimento Cultural', 'Conhecimento de Área', 'Criptografia', 'Demolições', 'Farmacopeia / Venenos', 'Finanças', 'Mídia', 'Navegação', 'Segredos / Dados TR', 'Sistemas de Crenças', 'Especialidade'],
};

export const skills = Object.fromEntries(Object.entries(primarySkills).map(([group, names]) => [
  group, [...names, ...secondarySkills[group as keyof typeof secondarySkills]],
]));

export const spheres = ['Correspondência', 'Entropia', 'Espírito', 'Forças', 'Matéria', 'Mente', 'Primórdio', 'Tempo', 'Vida'];
export const affiliations: Record<string, Record<string, string[]>> = {
  Tradições: {
    'Adeptos da Virtualidade': ['Correspondência', 'Forças'],
    'Irmandade Akáshica': ['Mente', 'Vida'],
    'Coro Celestial': ['Espírito', 'Forças', 'Primórdio'],
    'Culto do Êxtase': ['Mente', 'Tempo', 'Vida'],
    Chakravanti: ['Entropia', 'Espírito', 'Vida'],
    'Ordem de Hermes': ['Forças'],
    'Oradores dos Sonhos': ['Espírito', 'Forças', 'Matéria', 'Vida'],
    'Sociedade do Éter': ['Forças', 'Matéria', 'Primórdio'],
    Verbena: ['Forças', 'Vida'],
  },
  'União Tecnocrática': {
    'Engenheiros do Vácuo': ['Espírito', 'Correspondência', 'Forças'],
    'Iteração X': ['Forças', 'Matéria', 'Tempo'],
    'Nova Ordem Mundial': ['Correspondência', 'Mente'],
    Progenitores: ['Primórdio', 'Vida'],
    Sindicato: ['Entropia', 'Mente', 'Primórdio'],
  },
  'Ofícios Discrepantes': {
    'Ahl-i-Batin': ['Correspondência', 'Mente'],
    'Bata’a': ['Espírito', 'Vida'],
    'Cavaleiros Templários': ['Forças', 'Mente', 'Primórdio', 'Vida'],
    'Crianças do Conhecimento': ['Entropia', 'Forças', 'Matéria', 'Primórdio'],
    'Irmãs de Hipólita': ['Mente', 'Vida'],
    'Kopa Loei': spheres,
    Ngoma: ['Espírito', 'Mente', 'Primórdio', 'Vida'],
    Taftâni: ['Espírito', 'Forças', 'Matéria', 'Primórdio'],
    'Wu Lung': ['Espírito', 'Forças', 'Matéria', 'Vida'],
  },
  Independentes: { Órfãos: spheres, Vazios: spheres },
};

export const backgrounds = ['Aliados', 'Aprimoramento', 'Apoio', 'Arcano / Ocultação', 'Armas Secretas', 'Avatar', 'Biblioteca', 'Certificação', 'Capela / Construto', 'Contatos', 'Culto', 'Destino', 'Espiões', 'Fama', 'Familiar / Companheiro', 'Influência', 'Identidade Alternativa', 'Lenda', 'Maravilha', 'Mentor', 'Nodo', 'Palácio Mental', 'Patrono', 'Posto', 'Recursos', 'Requisições', 'Santuário / Laboratório', 'Servidores', 'Sonhos / Hypercram', 'Totem', 'Vidas Passadas'];
export const backgroundCost = (name: string) => ['Aprimoramento', 'Santuário / Laboratório', 'Totem'].includes(name) ? 2 : 1;
export const backgroundsWithXp = ['Aliados', 'Apoio', 'Capela / Construto', 'Contatos', 'Aprimoramento', 'Influência', 'Biblioteca', 'Santuário / Laboratório', 'Espiões'];
const doSkills = ['Consciência', 'Enigmas', 'Meditação', 'Esoterismo', 'Medicina', 'Sobrevivência', 'Artes', 'Etiqueta', 'Ofícios', 'Cosmologia / Subdimensões', 'Erudição', 'Sistemas de Crenças', 'Armas Brancas', 'Furtividade', 'Manha', 'Acrobacias', 'Esportes'];
export const mageCanStartDo = (mage: Mage) => mage.group === (mage.edition === 'mage2' ? 'Irmandade de Akasha' : 'Irmandade Akáshica');
export const mageSkillLabel = (mage: Mage, name: string) => mage.edition === 'mage2' && name === 'Do' ? 'Dó' : name;
export const doSupport = (ratings: Ratings) => doSkills.reduce((sum, name) => sum + (ratings[name] ?? 0), 0);
export const essences = ['Dinâmica', 'Estática', 'Investigadora', 'Primordial'];
export const bonusCosts = { attributes: 5, skills: 2, backgrounds: 1, spheres: 7, arete: 4, willpower: 1, quintessence: 1 };
export const labels = { attributes: 'Atributos', skills: 'Habilidades', backgrounds: 'Antecedentes', spheres: 'Esferas', arete: 'Arete', willpower: 'Força de Vontade', quintessence: 'Quintessência (4 pontos)' };
export type Category = keyof typeof bonusCosts;
export type Ratings = Record<string, number>;
export const reducedAttributesName = 'Atributos Reduzidos';
export const geasName = 'Geas';
export type Geas = { category: 'merits' | 'flaws' | 'backgrounds'; name: string; condition: string };
export type Trait = { name: string; cost: number; sphere?: string; skillGroup?: string; attributeGroup?: string; geas?: Geas };
export const mageTraitNeedsSphere = (mage: Mage, name: string) =>
  mage.edition === 'mage3' && ['Esfera Natural', 'Inaptidão em Esfera'].includes(name);
export type XpEntry = { award: number; note: string } | { category: Exclude<Category, 'quintessence'>; name: string };

export function newMage(edition: MageEdition = 'm20') {
  return {
    gameType: 'Mage', edition, schemaVersion: 1,
    name: '', concept: '', essence: '', nature: '', demeanor: '', faction: '', group: '', affinity: '',
    paradigm: '', practice: '', focusBySphere: {} as Record<string, string>, resonance: {type: '', trait: ''}, instruments: ['','','','','','',''], notes: '',
    attributeOrder: [] as string[], skillOrder: [] as string[],
    attributes: {} as Ratings, skills: {} as Ratings, backgrounds: {} as Ratings, spheres: {} as Ratings,
    bonus: {} as Partial<Record<Category, Ratings>>,
    alternatives: [] as string[], shamanic: false, backgroundXp: false, doTraining: false,
    merits: [] as Trait[], flaws: [] as Trait[], specialties: {} as Record<string, string>,
    xp: [] as XpEntry[], step: 0, complete: false,
  };
}

export type Mage = ReturnType<typeof newMage>;

export const mageExtraWound = (mage: Mage) => mage.edition === 'mage3' && mage.merits.some(trait => trait.name === 'Corpo Grande' && trait.cost === 4);

export function mageMeritEffects(mage: Mage): readonly (readonly [string, string | number])[] {
  return [
    ...(mage.merits.some(item => item.name === 'Fé Verdadeira') ? [['Fé Verdadeira inicial', 1] as const] : []),
    ...(mage.merits.some(item => item.name === 'Duro de Matar') ? [['Absorção', 'Dano letal'] as const] : []),
  ];
}
export const sum = (ratings: Ratings) => Object.values(ratings).reduce((total, value) => total + value, 0);
const weighted = (ratings: Ratings, mage: Mage) => Object.entries(ratings).reduce((total, [name, dots]) => total + dots * mageBackgroundCost(mage, name), 0);
export const mageBackgroundCost = (mage: Mage, name: string) => mage.edition === 'm20' ? backgroundCost(name) : 1;
export const magePrimarySkills = (mage: Mage) => mage.edition === 'm20' ? primarySkills : classicMageSkills[mage.edition];
export const mageSkillGroups = (mage: Mage) => mage.edition === 'm20' ? skills : classicMageSkills[mage.edition];
export const mageAttributeGroups = (mage: Mage) => mage.edition === 'm20' ? attributes : { ...attributes, Físicos: ['Força','Destreza','Vigor'] };
export const mageBackgrounds = (mage: Mage) => mage.edition === 'm20' ? backgrounds : classicMageBackgrounds[mage.edition];
export const mageEssences = (mage: Mage) => mage.edition === 'm20' ? essences : classicMageEssences;
export const mageAffiliations = (mage: Mage): Record<string, Record<string, string[]>> => mage.edition === 'm20' ? affiliations
  : { Tradições: classicTraditions, Independentes: mage.edition === 'mage2' ? { Órfãos: spheres, Vazios: spheres } : { Órfãos: [], Vazios: [] } };
export const mageHasTraditionAffinity = (mage: Mage) => mage.edition === 'm20' || mage.faction === 'Tradições';
export const mageFreeSphere = (mage: Mage) => mage.edition !== 'mage3' || mageHasTraditionAffinity(mage);
export const mageXpBackgroundAllowed = (mage: Mage, name: string) => mage.edition === 'mage3' || (mage.edition === 'm20' && mage.backgroundXp && backgroundsWithXp.includes(name) && backgroundAllowed(mage,name));
export function mageBonusAllowed(mage: Mage, category: Category, name: string) {
  if (mage.edition !== 'mage2') return true;
  if (category === 'skills') return (mage.skills[name] ?? 0) > 0;
  if (category === 'backgrounds') return (mage.backgrounds[name] ?? 0) > 0;
  if (category === 'spheres') return (mage.spheres[name] ?? 0) > 0 || name === mage.affinity;
  return true;
}
export const eligibleAffinity = (mage: Mage) => {
  const factions = mageAffiliations(mage);
  return Object.hasOwn(factions, mage.faction) && Object.hasOwn(factions[mage.faction], mage.group) ? factions[mage.faction][mage.group] : [];
};
const variants: Record<string, string> = { Correspondência: 'Dados', Espírito: 'Ciência Dimensional', Primórdio: 'Utilidade Primordial' };
export const canUseVariant = (mage: Mage, sphere: string) => mage.edition === 'm20' && Object.hasOwn(variants, sphere) && (mage.faction === 'União Tecnocrática' || sphere === 'Correspondência' && mage.group === 'Adeptos da Virtualidade');
export const sphereLabel = (mage: Mage, sphere: string) => mage.alternatives.includes(sphere) ? variants[sphere] : sphere;
export const backgroundAllowed = (mage: Mage, name: string) =>
  mage.edition !== 'm20' ? mageBackgrounds(mage).includes(name) : (!['Armas Secretas', 'Requisições'].includes(name) || mage.faction === 'União Tecnocrática') && (name !== 'Totem' || mage.shamanic);

// Each scalar uses its category name as its rating key.
export const namesFor = (category: Category, mage = newMage()): string[] => {
  if (category === 'attributes') return Object.values(mageAttributeGroups(mage)).flat();
  if (category === 'skills') return Object.values(mageSkillGroups(mage)).flat();
  if (category === 'backgrounds') return mageBackgrounds(mage);
  if (category === 'spheres') return spheres;
  return [category];
};
export function total(mage: Mage, category: Category, name: string) {
  const extra = mage.bonus[category]?.[name] ?? 0;
  if (category === 'arete') return 1 + extra;
  if (category === 'willpower') return 5 + extra;
  if (category === 'quintessence') return total(mage, 'backgrounds', 'Avatar') + extra * 4;
  return (mage[category][name] ?? 0) + extra + (category === 'attributes' ? 1 : category === 'spheres' && name === mage.affinity ? 1 : 0);
}
export function limit(mage: Mage, category: Category) {
  if (category === 'spheres') return total(mage, 'arete', 'arete');
  if (category === 'arete') return 3;
  if (category === 'willpower') return 10;
  if (category === 'quintessence') return 20;
  return 5;
}
export const mageAttributeBudget = (mage: Mage, group: string, index: number) => [7, 5, 3][index] -
  (mage.edition === 'mage3' && group ? (mage.flaws.find(trait => trait.name === reducedAttributesName && trait.attributeGroup === group)?.cost ?? 0) / 3 : 0);

export function mageGeasSpent(mage: Mage, category: Geas['category'], name: string) {
  return mage.edition === 'mage3' ? mage.flaws.reduce((sum, trait) =>
    sum + (trait.geas?.category === category && trait.geas.name === name ? trait.cost : 0), 0) : 0;
}

export function mageGeasTargets(mage: Mage) {
  const traits = (['merits', 'flaws'] as const).flatMap(category => mage[category]
    .filter(trait => ![geasName, reducedAttributesName].includes(trait.name) && mage[category].filter(item => item.name === trait.name).length === 1)
    .map(trait => ({ category, name: trait.name, value: trait.cost })));
  return [...traits, ...mageBackgrounds(mage).map(name => ({ category: 'backgrounds' as const, name, value: total(mage, 'backgrounds', name) }))]
    .filter(target => target.value > 1);
}

export function mageTraitLabel(trait: Trait) {
  const detail = trait.geas ? `${trait.geas.name} — ${trait.geas.condition}`
    : trait.attributeGroup ? `${trait.attributeGroup} (−${trait.cost / 3} na distribuição)`
    : trait.sphere || trait.skillGroup;
  return detail ? `${trait.name} · ${detail}` : trait.name;
}

export function balance(mage: Mage) {
  const spent = (Object.keys(bonusCosts) as Category[]).reduce((cost, category) => {
    const ratings = mage.bonus[category] ?? {};
    return cost + (category === 'backgrounds' ? weighted(ratings, mage) : sum(ratings) * bonusCosts[category]);
  }, 0);
  const structuredFlaws = mage.edition === 'mage3' ? mage.flaws.filter(trait => trait.attributeGroup || trait.geas) : [];
  const ordinaryCredit = mage.flaws.filter(trait => !structuredFlaws.includes(trait)).reduce((sum, trait) =>
    sum + trait.cost - mageGeasSpent(mage, 'flaws', trait.name), 0);
  const specialCredit = structuredFlaws.reduce((sum, trait) =>
    sum + (trait.geas?.category === 'flaws' ? 0 : trait.cost), 0);
  return 15 + Math.min(7, ordinaryCredit) + specialCredit -
    mage.merits.reduce((sum, trait) => sum + trait.cost, 0) - spent;
}
export const mageSkillBudget = (mage: Mage, group: string, index: number) => [13, 9, 5][index] -
  (mage.edition === 'mage3' && mage.flaws.some(trait => trait.name === 'Déficit de Habilidade' && trait.skillGroup === group) ? 5 : 0);

export function mageStartingLimit(mage: Mage, category: Category, name: string) {
  if (mage.edition === 'mage3') {
    if (category === 'attributes' && name === 'Aparência' && mage.flaws.some(trait => trait.name === 'Desfigurado')) return 2;
    if (category === 'skills' && mage.flaws.some(trait => trait.name === 'Déficit de Habilidade' &&
      trait.skillGroup && (mageSkillGroups(mage) as Record<string, string[]>)[trait.skillGroup]?.includes(name))) return 2;
  }
  return limit(mage, category);
}

export const backgroundSpent = (mage: Mage) => weighted(mage.backgrounds, mage);
export const sphereSpent = (mage: Mage) => sum(mage.spheres) + (mage.affinity ? 1 : 0);

export function issues(mage: Mage) {
  const pending: string[] = [];
  if (![mage.name, mage.concept, mage.nature, mage.demeanor].every(value => value.trim()) || !mageEssences(mage).includes(mage.essence)) pending.push('Complete a identidade e a Essência.');
  const factions = mageAffiliations(mage);
  const validGroup = Object.hasOwn(factions, mage.faction) && Object.hasOwn(factions[mage.faction], mage.group);
  if (!validGroup || (mageFreeSphere(mage) ? !eligibleAffinity(mage).includes(mage.affinity) : !!mage.affinity)) pending.push('Escolha uma afiliação válida e uma Esfera de Afinidade permitida.');
  for (const [category, order, groups, budgets] of [
    ['attributes', mage.attributeOrder, mageAttributeGroups(mage), mage.attributeOrder.map((group, index) => mageAttributeBudget(mage, group, index))],
    ['skills', mage.skillOrder, mageSkillGroups(mage), mage.skillOrder.map((group, index) => mageSkillBudget(mage, group, index))],
  ] as const) {
    const groupsByName: Record<string, string[]> = groups;
    if (new Set(order).size !== 3 || order.length !== 3 || order.some((key, index) => !Object.hasOwn(groups, key) ||
      groupsByName[key].reduce((value, name) => value + (mage[category][name] ?? 0), 0) !== budgets[index])) pending.push(`Complete a distribuição de ${labels[category]}.`);
  }
  if (Object.values(mage.skills).some(value => value > 3)) pending.push('Habilidades iniciais só podem passar de 3 com pontos de bônus.');
  const doLevel = total(mage, 'skills', 'Do');
  if (doLevel && (!mageCanStartDo(mage) || doLevel > 2)) {
    pending.push(mage.edition === 'mage2'
      ? 'Na criação padrão, apenas a Irmandade de Akasha pode começar com Dó, até 2.'
      : 'Na criação padrão, apenas a Irmandade Akáshica pode começar com Do, até 2.');
  }
  const skillTotals = Object.fromEntries(namesFor('skills', mage).map(name => [name, total(mage, 'skills', name)]));
  if (mage.edition === 'm20' && doSupport(skillTotals) < doLevel * 2) pending.push('Cada ponto em Do exige dois pontos nas Habilidades dos membros associados.');
  if (backgroundSpent(mage) !== 7) pending.push('Distribua os 7 pontos iniciais de Antecedentes.');
  if (sphereSpent(mage) !== 6) pending.push('Distribua os 6 pontos iniciais de Esferas, incluindo a Afinidade.');
  if (mage.edition === 'm20' && (!mage.paradigm.trim() || !mage.practice.trim() || new Set(mage.instruments.map(value => value.trim().toLocaleLowerCase('pt-BR')).filter(Boolean)).size < 7)) pending.push('Defina paradigma, prática e pelo menos sete instrumentos distintos.');
  if (mage.edition !== 'm20' && (!mage.paradigm.trim() || spheres.some(name =>
    total(mage, 'spheres', name) > 0 && !mage.focusBySphere[name]?.trim()))) pending.push('Defina o paradigma e o foco de cada Esfera conhecida.');
  if (mage.edition === 'mage3' && mage.flaws.some(trait => trait.name === 'Déficit de Habilidade' &&
    (!trait.skillGroup || !Object.hasOwn(mageSkillGroups(mage), trait.skillGroup)))) pending.push('Escolha o grupo afetado por Déficit de Habilidade.');
  if (mage.edition === 'mage3') {
    const reduced = mage.flaws.filter(trait => trait.name === reducedAttributesName);
    const geasa = mage.flaws.filter(trait => trait.name === geasName);
    const targets = geasa.length ? mageGeasTargets(mage) : [];
    if (reduced.length > 1 || reduced.some(trait => !trait.attributeGroup || !mage.attributeOrder.includes(trait.attributeGroup) ||
      mageAttributeBudget(mage, trait.attributeGroup, mage.attributeOrder.indexOf(trait.attributeGroup)) < 0)) {
      pending.push('Ajuste o grupo e a redução de Atributos Reduzidos.');
    }
    if (reduced.length && mage.flaws.length > 2) pending.push('Atributos Reduzidos permite apenas um Defeito adicional.');
    if (geasa.some(({ geas }) => !geas || !geas.condition.trim() || !targets.some(target =>
      target.category === geas.category && target.name === geas.name &&
      target.value > mageGeasSpent(mage, geas.category, geas.name)))) {
      pending.push('Cada Geas precisa de uma condição e de um vínculo que ainda valha ao menos um ponto.');
    }
    const ordinary = mage.flaws.filter(trait => !reduced.includes(trait) && !geasa.includes(trait));
    if (mage.flaws.length > 2 && ordinary.reduce((sum, trait) => sum + trait.cost - mageGeasSpent(mage, 'flaws', trait.name), 0) > 7) {
      pending.push('Na Revisada, mais de dois Defeitos devem respeitar o teto normal de sete pontos.');
    }
  }
  if (mage.edition === 'mage3' && (!mageResonanceTypes.includes(mage.resonance.type) || !mage.resonance.trait.trim())) pending.push('Escolha uma Ressonância inicial e descreva seu traço.');
  if (mage.alternatives.some(sphere => !canUseVariant(mage, sphere))) pending.push('Revise as Esferas alternativas para esta afiliação.');
  if (balance(mage) !== 0) pending.push('Ajuste o saldo de pontos de bônus.');
  for (const category of Object.keys(bonusCosts) as Category[]) {
    for (const name of namesFor(category, mage)) {
      const value = total(mage, category, name);
      if (mage.bonus[category]?.[name] && !mageBonusAllowed(mage, category, name)) pending.push(`Distribua um ponto inicial em ${name} antes de gastar bônus.`);
      if (value > mageStartingLimit(mage, category, name)) pending.push(`Revise ${category === 'spheres' ? sphereLabel(mage, name) : (category === name ? labels[category] : name)}. Graduação acima do limite.`);
      if (category === 'backgrounds' && value && !backgroundAllowed(mage, name)) pending.push(`${name} indisponível para este personagem.`);
    }
  }
  return pending;
}

export function advancement(mage: Mage) {
  const ratings = Object.fromEntries((Object.keys(bonusCosts) as Category[]).map(category =>
    [category, Object.fromEntries(namesFor(category, mage).map(name => [name, total(mage, category, name)]))])) as Record<Category, Ratings>;
  let xp = 0;
  const history: { name: string; points: number }[] = [];
  for (const entry of mage.xp) {
    if ('award' in entry) {
      if (!Number.isSafeInteger(entry.award) || entry.award < 1 || entry.award > 10000 || !entry.note.trim()) throw new Error('Informe a quantidade e a origem do XP.');
      xp += entry.award;
      history.push({ name: entry.note, points: entry.award });
      continue;
    }
    const { category, name } = entry;
    if (!namesFor(category, mage).includes(name) || category === 'backgrounds' && !mageXpBackgroundAllowed(mage, name)) throw new Error('Característica indisponível para compra com XP.');
    const current = ratings[category][name];
    const maximum = category === 'spheres' ? Math.min(5, ratings.arete.arete)
      : ['arete', 'willpower'].includes(category) ? 10
      : category === 'attributes' ? mageStartingLimit(mage, category, name) : 5;
    if (current >= maximum) throw new Error('Graduação no limite. Esferas também dependem do Arete.');
    if (category === 'skills' && name === 'Do' && (!mageCanStartDo(mage) && !mage.doTraining || mage.edition === 'm20' && doSupport(ratings.skills) < (current + 1) * 2)) {
      throw new Error(mage.edition === 'mage2' ? 'Dó exige treinamento com a Irmandade de Akasha.' : 'Do exige acesso ao treinamento Akáshico e dois pontos em Habilidades dos membros por graduação.');
    }
    const basis = mage.edition === 'mage3' ? current + 1 : current;
    const discounted = name === mage.affinity && mageHasTraditionAffinity(mage);
    const costs = {
      attributes: basis * 4, skills: current ? basis * (mage.edition === 'mage2' && classicMageSkills.mage2.Conhecimentos.includes(name) ? 1 : 2) : 3,
      backgrounds: Math.max(1, basis) * 3 * mageBackgroundCost(mage, name),
      spheres: current ? basis * (discounted ? 7 : 8) : 10,
      arete: basis * 8, willpower: basis,
    };
    let cost = costs[category];
    if (mage.edition === 'mage3' && category === 'spheres') {
      if (mage.merits.some(trait => trait.name === 'Esfera Natural' && trait.sphere === name)) cost = Math.floor(cost * 3 / 4);
      if (mage.flaws.some(trait => trait.name === 'Inaptidão em Esfera' && trait.sphere === name)) cost = Math.ceil(cost * 5 / 4);
    }
    if (cost > xp) throw new Error(`Saldo insuficiente para a compra de ${cost} XP.`);
    xp -= cost;
    ratings[category][name]++;
    history.push({ name: `${category === 'spheres' ? sphereLabel(mage, name) : category === name ? labels[category] : name} ${current + 1}`, points: -cost });
  }
  return { ratings, xp, history };
}

const prefix = (edition: MageEdition) => `whitewolf_${edition}_character:`;
export const mageEditionFromKey = (key: string) => (['mage2','mage3','m20'] as const).find(edition => key.startsWith(prefix(edition))) ?? 'm20';
export const mageKey = (edition: MageEdition = 'm20') => prefix(edition) + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Ficha M20 inválida.');
  return value as Record<string, unknown>;
}
function string(value: unknown) {
  if (typeof value !== 'string' || value.length > 4000) throw new Error('Texto inválido na ficha M20.');
  return value;
}
function integer(value: unknown, min: number, max: number) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min || value > max) throw new Error('Graduação inválida na ficha M20.');
  return value;
}
function list<T>(value: unknown, max: number, decode: (item: unknown) => T) {
  if (!Array.isArray(value) || value.length > max) throw new Error('Lista inválida na ficha M20.');
  return value.map(decode);
}
function ratings(value: unknown, category: Category, max: number, mage: Mage): Ratings {
  return Object.fromEntries(Object.entries(object(value)).map(([name, dots]) => {
    if (!namesFor(category, mage).includes(name)) throw new Error('Característica desconhecida na ficha M20.');
    return [name, integer(dots, 0, max)];
  }));
}

export function parseMage(input: unknown): Mage {
  const raw = object(input);
  const mage = newMage(isMageEdition(raw.edition) ? raw.edition : 'm20');
  if (raw.gameType !== mage.gameType || raw.edition !== mage.edition || raw.schemaVersion !== mage.schemaVersion) throw new Error('Formato de ficha M20 incompatível.');
  for (const key of ['name','concept','essence','nature','demeanor','faction','group','affinity','paradigm','practice','notes'] as const) mage[key] = string(raw[key]);
  for (const key of ['attributeOrder','skillOrder','alternatives'] as const) mage[key] = list(raw[key], 3, string);
  mage.instruments = list(raw.instruments, 40, string);
  if (mage.edition !== 'm20') mage.focusBySphere = Object.fromEntries(Object.entries(object(raw.focusBySphere ?? {}))
    .filter(([name]) => spheres.includes(name)).map(([name, value]) => [name, string(value)]));
  if (mage.edition === 'mage3') {
    const resonance = object(raw.resonance ?? {});
    mage.resonance = { type: string(resonance.type ?? ''), trait: string(resonance.trait ?? '') };
  }
  for (const key of ['shamanic', 'backgroundXp', 'doTraining', 'complete'] as const) {
    if (typeof raw[key] !== 'boolean') throw new Error('Opção inválida na ficha M20.');
    mage[key] = raw[key];
  }
  mage.step = integer(raw.step, 0, 6);
  for (const key of ['attributes','skills','backgrounds','spheres'] as const) mage[key] = ratings(raw[key], key, key === 'skills' ? 3 : key === 'attributes' ? 4 : 5, mage);
  mage.bonus = Object.fromEntries(Object.entries(object(raw.bonus)).map(([key, value]) => {
    if (!Object.hasOwn(bonusCosts, key)) throw new Error('Categoria de bônus desconhecida.');
    return [key, ratings(value, key as Category, 20, mage)];
  }));
  for (const key of ['merits','flaws'] as const) mage[key] = list(raw[key], 100, value => {
    const trait = object(value);
    const name = string(trait.name).trim();
    if (!name) throw new Error('Qualidade ou Defeito sem nome.');
    const revisedFlaw = mage.edition === 'mage3' && key === 'flaws';
    const cost = integer(trait.cost, 1, revisedFlaw ? name === reducedAttributesName ? 21 : 10 : 7);
    if (trait.attributeGroup !== undefined) {
      if (!revisedFlaw || name !== reducedAttributesName || cost % 3 || typeof trait.attributeGroup !== 'string' ||
        !Object.hasOwn(mageAttributeGroups(mage), trait.attributeGroup)) throw new Error('Redução de Atributos inválida.');
      return { name, cost, attributeGroup: trait.attributeGroup };
    }
    if (trait.geas !== undefined) {
      const rawGeas = object(trait.geas);
      const { category } = rawGeas;
      const target = string(rawGeas.name).trim();
      const condition = string(rawGeas.condition).trim();
      if (!revisedFlaw || name !== geasName || cost > 5 || !target || !condition ||
        (category !== 'merits' && category !== 'flaws' && category !== 'backgrounds')) throw new Error('Geas inválido.');
      return { name, cost, geas: { category, name: target, condition } };
    }
    if (trait.skillGroup !== undefined) {
      if (mage.edition !== 'mage3' || key !== 'flaws' || name !== 'Déficit de Habilidade' || cost !== 5 ||
        typeof trait.skillGroup !== 'string' || !Object.hasOwn(mageSkillGroups(mage), trait.skillGroup)) {
        throw new Error('Grupo inválido para Déficit de Habilidade.');
      }
      return { name, cost, skillGroup: trait.skillGroup };
    }
    if (trait.sphere === undefined) return { name, cost };
    if (!mageTraitNeedsSphere(mage, name) || typeof trait.sphere !== 'string' || !spheres.includes(trait.sphere)) {
      throw new Error('Esfera inválida para a Qualidade ou Defeito.');
    }
    return { name, cost, sphere: trait.sphere };
  });
  mage.specialties = Object.fromEntries(Object.entries(object(raw.specialties)).map(([key, value]) => {
    if (![...namesFor('skills', mage), ...namesFor('attributes', mage)].includes(key)) throw new Error('Especialidade desconhecida.');
    return [key, string(value)];
  }));
  mage.xp = list(raw.xp, 2000, value => {
    const entry = object(value);
    if (Object.hasOwn(entry, 'award')) return { award: integer(entry.award, 1, 10000), note: string(entry.note) };
    const category = string(entry.category);
    if (!Object.hasOwn(bonusCosts, category) || category === 'quintessence') throw new Error('Categoria de XP desconhecida.');
    return { category: category as Exclude<Category, 'quintessence'>, name: string(entry.name) };
  });
  if (mage.complete && issues(mage).length || !mage.complete && mage.xp.length) throw new Error('A ficha M20 não atende às regras de criação.');
  if (mage.complete) advancement(mage);
  return mage;
}

export function listMages(storage: Storage, edition: MageEdition = 'm20') {
  const result: { key: string; name: string; complete: boolean }[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix(edition))) continue;
    try {
      const { name, complete } = parseMage(JSON.parse(storage.getItem(key) ?? 'null'));
      result.push({ key, name, complete });
    } catch { /* A damaged record does not hide the other characters. */ }
  }
  return result;
}
