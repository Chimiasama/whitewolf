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
export const doSupport = (ratings: Ratings) => doSkills.reduce((sum, name) => sum + (ratings[name] ?? 0), 0);
export const essences = ['Dinâmica', 'Estática', 'Investigadora', 'Primordial'];
export const bonusCosts = { attributes: 5, skills: 2, backgrounds: 1, spheres: 7, arete: 4, willpower: 1, quintessence: 1 };
export const labels = { attributes: 'Atributos', skills: 'Habilidades', backgrounds: 'Antecedentes', spheres: 'Esferas', arete: 'Arete', willpower: 'Força de Vontade', quintessence: 'Quintessência (4 pontos)' };
export type Category = keyof typeof bonusCosts;
export type Ratings = Record<string, number>;
export type Trait = { name: string; cost: number };
export type XpEntry = { award: number; note: string } | { category: Exclude<Category, 'quintessence'>; name: string };

export function newMage() {
  return {
    gameType: 'Mage', edition: 'm20', schemaVersion: 1,
    name: '', concept: '', essence: '', nature: '', demeanor: '', faction: '', group: '', affinity: '',
    paradigm: '', practice: '', instruments: ['','','','','','',''], notes: '',
    attributeOrder: [] as string[], skillOrder: [] as string[],
    attributes: {} as Ratings, skills: {} as Ratings, backgrounds: {} as Ratings, spheres: {} as Ratings,
    bonus: {} as Partial<Record<Category, Ratings>>,
    alternatives: [] as string[], shamanic: false, backgroundXp: false, doTraining: false,
    merits: [] as Trait[], flaws: [] as Trait[], specialties: {} as Record<string, string>,
    xp: [] as XpEntry[], step: 0, complete: false,
  };
}

export type Mage = ReturnType<typeof newMage>;

export function mageMeritEffects(mage: Mage): readonly (readonly [string, string | number])[] {
  return [
    ...(mage.merits.some(item => item.name === 'Fé Verdadeira') ? [['Fé Verdadeira inicial', 1] as const] : []),
    ...(mage.merits.some(item => item.name === 'Duro de Matar') ? [['Absorção', 'Dano letal'] as const] : []),
  ];
}
export const sum = (ratings: Ratings) => Object.values(ratings).reduce((total, value) => total + value, 0);
const weighted = (ratings: Ratings) => Object.entries(ratings).reduce((total, [name, dots]) => total + dots * backgroundCost(name), 0);
export const eligibleAffinity = (mage: Mage) => Object.hasOwn(affiliations, mage.faction) && Object.hasOwn(affiliations[mage.faction], mage.group) ? affiliations[mage.faction][mage.group] : [];
const variants: Record<string, string> = { Correspondência: 'Dados', Espírito: 'Ciência Dimensional', Primórdio: 'Utilidade Primordial' };
export const canUseVariant = (mage: Mage, sphere: string) => Object.hasOwn(variants, sphere) && (mage.faction === 'União Tecnocrática' || sphere === 'Correspondência' && mage.group === 'Adeptos da Virtualidade');
export const sphereLabel = (mage: Mage, sphere: string) => mage.alternatives.includes(sphere) ? variants[sphere] : sphere;
export const backgroundAllowed = (mage: Mage, name: string) =>
  (!['Armas Secretas', 'Requisições'].includes(name) || mage.faction === 'União Tecnocrática') && (name !== 'Totem' || mage.shamanic);

// Each scalar uses its category name as its rating key.
export const namesFor = (category: Category): string[] => {
  if (category === 'attributes') return Object.values(attributes).flat();
  if (category === 'skills') return Object.values(skills).flat();
  if (category === 'backgrounds') return backgrounds;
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
export function balance(mage: Mage) {
  const spent = (Object.keys(bonusCosts) as Category[]).reduce((cost, category) => {
    const ratings = mage.bonus[category] ?? {};
    return cost + (category === 'backgrounds' ? weighted(ratings) : sum(ratings) * bonusCosts[category]);
  }, 0);
  return 15 + Math.min(7, mage.flaws.reduce((sum, trait) => sum + trait.cost, 0)) -
    mage.merits.reduce((sum, trait) => sum + trait.cost, 0) - spent;
}
export const backgroundSpent = (mage: Mage) => weighted(mage.backgrounds);
export const sphereSpent = (mage: Mage) => sum(mage.spheres) + (mage.affinity ? 1 : 0);

export function issues(mage: Mage) {
  const pending: string[] = [];
  if (![mage.name, mage.concept, mage.nature, mage.demeanor].every(value => value.trim()) || !essences.includes(mage.essence)) pending.push('Complete a identidade e a Essência.');
  if (!eligibleAffinity(mage).includes(mage.affinity)) pending.push('Escolha uma afiliação válida e uma Esfera de Afinidade permitida.');
  for (const [category, order, groups, budgets] of [
    ['attributes', mage.attributeOrder, attributes, [7, 5, 3]],
    ['skills', mage.skillOrder, skills, [13, 9, 5]],
  ] as const) {
    const groupsByName: Record<string, string[]> = groups;
    if (new Set(order).size !== 3 || order.length !== 3 || order.some((key, index) => !Object.hasOwn(groups, key) ||
      groupsByName[key].reduce((value, name) => value + (mage[category][name] ?? 0), 0) !== budgets[index])) pending.push(`Complete a distribuição de ${labels[category]}.`);
  }
  if (Object.values(mage.skills).some(value => value > 3)) pending.push('Habilidades iniciais só podem passar de 3 com pontos de bônus.');
  const doLevel = total(mage, 'skills', 'Do');
  if (doLevel && (mage.group !== 'Irmandade Akáshica' || doLevel > 2)) pending.push('Na criação padrão, apenas a Irmandade Akáshica pode começar com Do, até 2.');
  const skillTotals = Object.fromEntries(namesFor('skills').map(name => [name, total(mage, 'skills', name)]));
  if (doSupport(skillTotals) < doLevel * 2) pending.push('Cada ponto em Do exige dois pontos nas Habilidades dos membros associados.');
  if (backgroundSpent(mage) !== 7) pending.push('Distribua os 7 pontos iniciais de Antecedentes.');
  if (sphereSpent(mage) !== 6) pending.push('Distribua os 6 pontos iniciais de Esferas, incluindo a Afinidade.');
  if (!mage.paradigm.trim() || !mage.practice.trim() || new Set(mage.instruments.map(value => value.trim().toLocaleLowerCase('pt-BR')).filter(Boolean)).size < 7) pending.push('Defina paradigma, prática e pelo menos sete instrumentos distintos.');
  if (mage.alternatives.some(sphere => !canUseVariant(mage, sphere))) pending.push('Revise as Esferas alternativas para esta afiliação.');
  if (balance(mage) !== 0) pending.push('Ajuste o saldo de pontos de bônus.');
  for (const category of Object.keys(bonusCosts) as Category[]) {
    for (const name of namesFor(category)) {
      const value = total(mage, category, name);
      if (value > limit(mage, category)) pending.push(`Revise ${category === 'spheres' ? sphereLabel(mage, name) : (category === name ? labels[category] : name)}. Graduação acima do limite.`);
      if (category === 'backgrounds' && value && !backgroundAllowed(mage, name)) pending.push(`${name} indisponível para este personagem.`);
    }
  }
  return pending;
}

export function advancement(mage: Mage) {
  const ratings = Object.fromEntries((Object.keys(bonusCosts) as Category[]).map(category =>
    [category, Object.fromEntries(namesFor(category).map(name => [name, total(mage, category, name)]))])) as Record<Category, Ratings>;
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
    if (!namesFor(category).includes(name) || category === 'backgrounds' && (!mage.backgroundXp || !backgroundsWithXp.includes(name) || !backgroundAllowed(mage, name))) throw new Error('Característica indisponível para compra com XP.');
    const current = ratings[category][name];
    const maximum = category === 'spheres' ? Math.min(5, ratings.arete.arete) : ['arete', 'willpower'].includes(category) ? 10 : 5;
    if (current >= maximum) throw new Error('Graduação no limite. Esferas também dependem do Arete.');
    if (category === 'skills' && name === 'Do' && (mage.group !== 'Irmandade Akáshica' && !mage.doTraining || doSupport(ratings.skills) < (current + 1) * 2)) {
      throw new Error('Do exige acesso ao treinamento Akáshico e dois pontos em Habilidades dos membros por graduação.');
    }
    const costs = {
      attributes: current * 4, skills: current ? current * 2 : 3,
      backgrounds: Math.max(1, current) * 3 * backgroundCost(name),
      spheres: current ? current * (name === mage.affinity ? 7 : 8) : 10,
      arete: current * 8, willpower: current,
    };
    const cost = costs[category];
    if (cost > xp) throw new Error(`Saldo insuficiente para a compra de ${cost} XP.`);
    xp -= cost;
    ratings[category][name]++;
    history.push({ name: `${category === 'spheres' ? sphereLabel(mage, name) : category === name ? labels[category] : name} ${current + 1}`, points: -cost });
  }
  return { ratings, xp, history };
}

const prefix = 'whitewolf_m20_character:';
export const mageKey = () => prefix + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');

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
function ratings(value: unknown, category: Category, max: number): Ratings {
  return Object.fromEntries(Object.entries(object(value)).map(([name, dots]) => {
    if (!namesFor(category).includes(name)) throw new Error('Característica desconhecida na ficha M20.');
    return [name, integer(dots, 0, max)];
  }));
}

export function parseMage(input: unknown): Mage {
  const raw = object(input);
  const mage = newMage();
  if (raw.gameType !== mage.gameType || raw.edition !== mage.edition || raw.schemaVersion !== mage.schemaVersion) throw new Error('Formato de ficha M20 incompatível.');
  for (const key of ['name','concept','essence','nature','demeanor','faction','group','affinity','paradigm','practice','notes'] as const) mage[key] = string(raw[key]);
  for (const key of ['attributeOrder','skillOrder','alternatives'] as const) mage[key] = list(raw[key], 3, string);
  mage.instruments = list(raw.instruments, 40, string);
  for (const key of ['shamanic', 'backgroundXp', 'doTraining', 'complete'] as const) {
    if (typeof raw[key] !== 'boolean') throw new Error('Opção inválida na ficha M20.');
    mage[key] = raw[key];
  }
  mage.step = integer(raw.step, 0, 6);
  for (const key of ['attributes','skills','backgrounds','spheres'] as const) mage[key] = ratings(raw[key], key, key === 'skills' ? 3 : key === 'attributes' ? 4 : 5);
  mage.bonus = Object.fromEntries(Object.entries(object(raw.bonus)).map(([key, value]) => {
    if (!Object.hasOwn(bonusCosts, key)) throw new Error('Categoria de bônus desconhecida.');
    return [key, ratings(value, key as Category, 20)];
  }));
  for (const key of ['merits','flaws'] as const) mage[key] = list(raw[key], 100, value => {
    const trait = object(value);
    const name = string(trait.name).trim();
    if (!name) throw new Error('Qualidade ou Defeito sem nome.');
    return { name, cost: integer(trait.cost, 1, 7) };
  });
  mage.specialties = Object.fromEntries(Object.entries(object(raw.specialties)).map(([key, value]) => {
    if (![...namesFor('skills'), ...namesFor('attributes')].includes(key)) throw new Error('Especialidade desconhecida.');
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

export function listMages(storage: Storage) {
  const result: { key: string; name: string; complete: boolean }[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    try {
      const { name, complete } = parseMage(JSON.parse(storage.getItem(key) ?? 'null'));
      result.push({ key, name, complete });
    } catch { /* A damaged record does not hide the other characters. */ }
  }
  return result;
}
