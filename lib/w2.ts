import { w3Backgrounds, w3Book, w3Deformities, w3Forms, w3Restricted, w3Skills, w3Title } from './w3Rules';
import book from '../data/w2Book.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';

export const w2Title = 'Lobisomem: O Apocalipse — 2ª edição';
export type GarouEdition = 'w2' | 'w3';
export const garouTitles = { w2: w2Title, w3: w3Title };
export const w2Steps = ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Bônus', 'Revisão'];
export const races = { Hominídeo: 1, Impuro: 3, Lupino: 5 };
export const renownNames = ['Glória', 'Honra', 'Sabedoria'] as const;
export const auspices = {
  Ragabash: { rage: 1, renown: null },
  Theurge: { rage: 2, renown: [0, 0, 3] },
  Philodox: { rage: 3, renown: [0, 3, 0] },
  Galliard: { rage: 4, renown: [2, 0, 1] },
  Ahroun: { rage: 5, renown: [2, 1, 0] },
};
type Tribe = { willpower: number; banned?: string[]; pureBreed?: number; lupineOnly?: boolean; noHomid?: boolean };
export const tribes: Record<string, Tribe> = {
  'Fúrias Negras': { willpower: 3 },
  'Roedores de Ossos': { willpower: 4, banned: ['Vida Passada', 'Raça Pura', 'Recursos'] },
  'Filhos de Gaia': { willpower: 4 },
  Fianna: { willpower: 3 },
  'Cria de Fenris': { willpower: 3, banned: ['Contatos', 'Mentor'] },
  'Andarilhos do Asfalto': { willpower: 3, banned: ['Mentor', 'Vida Passada', 'Raça Pura'] },
  'Garras Vermelhas': { willpower: 3, banned: ['Aliados', 'Contatos', 'Recursos'], lupineOnly: true },
  'Senhores das Sombras': { willpower: 3, banned: ['Aliados', 'Mentor'] },
  'Peregrinos Silenciosos': { willpower: 3, banned: ['Vida Passada', 'Recursos'] },
  'Presas de Prata': { willpower: 3, pureBreed: 3 },
  'Portadores da Luz Interior': { willpower: 5, banned: ['Aliados', 'Fetiche', 'Recursos'] },
  Uktena: { willpower: 3 },
  Wendigo: { willpower: 4, banned: ['Contatos', 'Recursos'] },
};
const revisedTribes: Record<string, Tribe> = {
  ...tribes,
  'Roedores de Ossos': { willpower: 4, banned: ['Ancestrais', 'Raça Pura', 'Recursos'] },
  'Cria de Fenris': { willpower: 3, banned: ['Contatos'] },
  'Andarilhos do Asfalto': { willpower: 3, banned: ['Mentor', 'Ancestrais', 'Raça Pura'] },
  'Garras Vermelhas': { willpower: 3, banned: ['Aliados', 'Contatos', 'Recursos'], noHomid: true },
  'Peregrinos Silenciosos': { willpower: 3, banned: ['Ancestrais', 'Recursos'] },
  'Portadores da Luz Interior': { willpower: 5, banned: ['Fetiche', 'Recursos'] },
};
export const deformities = ['Corcunda', 'Membros Deformados', 'Membros Desproporcionais', 'Loucura',
  'Doenças de Pelugem', 'Rosto Humano', 'Desprovido de Garras', 'Lábio Fendido', 'Odor', 'Cauda Deformada'];
export const attributes = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
};
export const skills = {
  Talentos: ['Prontidão', 'Esportes', 'Briga', 'Esquiva', 'Empatia', 'Expressão', 'Intimidação', 'Impulso Primitivo', 'Manha', 'Lábia'],
  Perícias: ['Empatia com Animais', 'Condução', 'Etiqueta', 'Armas de Fogo', 'Liderança', 'Armas Brancas', 'Atuação', 'Reparos', 'Furtividade', 'Sobrevivência'],
  Conhecimentos: ['Computador', 'Enigmas', 'Investigação', 'Direito', 'Lingüística', 'Medicina', 'Ocultismo', 'Política', 'Ritos', 'Ciências'],
};
const lupineRestricted = ['Condução', 'Etiqueta', 'Armas de Fogo', 'Computador', 'Direito', 'Lingüística', 'Medicina', 'Política', 'Ciências'];
export const backgrounds = ['Aliados', 'Contatos', 'Fetiche', 'Parentes', 'Mentor', 'Vida Passada', 'Raça Pura', 'Recursos', 'Rituais', 'Totem'];
export const traitGroups = { attributes, skills };
export const priorities = { attributes: [7, 5, 3], skills: [13, 9, 5] };
export const bonusCosts = { attributes: 5, skills: 2, backgrounds: 1, Fúria: 1, Gnose: 2, 'Força de Vontade': 1 };
export const vitalities = ['Escoriado', 'Machucado', 'Ferido', 'Ferido Gravemente', 'Espancado', 'Aleijado', 'Incapacitado'];

export const gifts = book.gifts;
export const rituals = book.rituals;
function catalog(source: { gifts: typeof gifts; rituals: typeof rituals; references: Record<string, { text: string; lines: string }> }) {
  return {
    ...source,
    giftsById: new Map(source.gifts.map(gift => [gift.id, gift])),
    ritualsByName: new Map(source.rituals.map(ritual => [ritual.name, ritual])),
    equipmentReferences: Object.keys(source.references).filter(name => /^(Fetiche|Totem) · /.test(name)),
  };
}
const w2Catalog = catalog(book);
const w3Catalog = catalog(w3Book);
export const equipmentReferences = w2Catalog.equipmentReferences;
export function garouRules(edition: GarouEdition) {
  return edition === 'w3'
    ? { ...w3Catalog, tribes: revisedTribes, groups: { attributes, skills: w3Skills }, backgrounds: w3Backgrounds,
        deformities: w3Deformities, restricted: w3Restricted, forms: w3Forms as typeof formModifiers, riteBackground: 'Ritos', riteSkill: 'Rituais' }
    : { ...w2Catalog, tribes, groups: traitGroups, backgrounds, deformities, restricted: lupineRestricted,
        forms: formModifiers, riteBackground: 'Rituais', riteSkill: 'Ritos' };
}
const revisedRestorations: Record<string, { url: string; restore: (text: string) => string }> = {
  'Ritmos Ósseos': {
    url: 'https://cityofhopemush.net/index.php/Minor_Rites#Bone_Rhythms',
    restore: text => text,
  },
  'Hominídeo/Mestre do Fogo': {
    url: 'https://www.wyrmfoe.com/25/gift-master-of-fire/',
    restore: text => text.split('Sistema:')[0].trimEnd() + '\n\nSistema: Gaste um ponto de Gnose. Até o fim da cena, o Garou sofre dano por contusão em vez de dano agravado quando atingido pelo fogo.',
  },
  Performance: {
    url: 'https://cityofhopemush.net/index.php/Abilities#Performance',
    restore: text => 'Esta Perícia cobre apresentações como canto, interpretação ou música. Ela mede tanto a técnica do personagem quanto sua capacidade de prender a atenção do público.\n\n' + text,
  },
  Furtividade: {
    url: 'https://www.scribd.com/doc/48703883/Werewolf-the-Apocalypse-Revised-Edition',
    restore: text => text.replace(/^faz uso de abrigos e sombras\./, 'Furtividade mede a capacidade de passar sem ser visto ou ouvido, aproveitando abrigos e sombras.'),
  },
};

export function w2Reference(id: string, edition: GarouEdition = 'w2'): ReferenceEntry | undefined {
  const { gifts, giftsById, ritualsByName, references } = garouRules(edition);
  const gift = giftsById.get(id);
  const entry = gift ?? ritualsByName.get(id) ?? (Object.hasOwn(references, id) ? references[id] : undefined);
  if (!entry) return;
  const restoration = edition === 'w3' && Object.hasOwn(revisedRestorations, id) ? revisedRestorations[id] : undefined;
  const text = restoration?.restore(entry.text) ?? entry.text;
  const linked = gift && /^Como (?:o |no |a |os? Nível )/i.test(gift.text)
    ? gifts.find(other => giftKey(other.name) === giftKey(gift.name) && !/^Como (?:o |no |a |os? Nível )/i.test(other.text)) : undefined;
  return {
    title: gift?.name ?? id, text: text + (linked ? `\n\n${linked.group} · ${linked.name}\n\n${linked.text}` : ''),
    language: 'pt-BR', source: `${garouTitles[edition]} · docs/Lobisomem${edition === 'w3' ? '3' : '2'}edPTBR, linhas ${entry.lines}${linked ? ` e ${linked.lines}` : ''}${restoration ? ' · conferido com a referência em inglês' : ''}`,
    sourceUrl: restoration?.url,
  };
}

const aliases: Record<string, string> = {
  'moldar objeto': 'remodelar objeto',
  'argumento de logica irrefutavel': 'argumento definitivo de logica',
  'simular o cheiro de agua corrente': 'simular odor de agua corrente',
  'simular cheiro de agua corrente': 'simular odor de agua corrente',
};
const normalized = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
export function giftKey(name: string) {
  const key = normalized(name);
  return Object.hasOwn(aliases, key) ? aliases[key] : key;
}

type Ratings = Record<string, number>;
type Category = keyof typeof traitGroups;
export type W2Bonus = keyof typeof bonusCosts;
export const stats = ['Fúria', 'Gnose', 'Força de Vontade'] as const;
export function newW2Character(edition: GarouEdition = 'w2') {
  return {
    edition, schemaVersion: 1, name: '', concept: '', race: '', auspice: '', tribe: '',
    stargazerApproved: false, pack: '', appearance: '', notes: '', gender: '', deformities: [] as string[], customDeformity: '',
    order: { attributes: [] as string[], skills: [] as string[] },
    attributes: {} as Ratings, skills: {} as Ratings, backgrounds: {} as Ratings,
    bonus: { attributes: {} as Ratings, skills: {} as Ratings, backgrounds: {} as Ratings,
      Fúria: {} as Ratings, Gnose: {} as Ratings, 'Força de Vontade': {} as Ratings },
    initialGifts: { race: '', auspice: '', tribe: '' }, extraGifts: [] as string[],
    rituals: [] as string[], renown: [0, 0, 0], specialties: {} as Record<string, string>,
    fetishes: [] as string[], totem: '', step: 0, complete: false,
  };
}
export type W2Character = ReturnType<typeof newW2Character>;
export const giftSources = ['race', 'auspice', 'tribe'] as const;
export const sumW2 = (values: Ratings) => Object.values(values).reduce((sum, n) => sum + n, 0);
export function spentW2Bonus(c: W2Character) {
  return (Object.keys(bonusCosts) as W2Bonus[]).reduce((sum, key) => sum + sumW2(c.bonus[key]) * bonusCosts[key], 7 * c.extraGifts.length);
}
export function baseStat(c: W2Character, name: typeof stats[number]) {
  if (name === 'Fúria') return auspices[c.auspice as keyof typeof auspices]?.rage ?? 0;
  if (name === 'Gnose') return races[c.race as keyof typeof races] ?? 0;
  return garouRules(c.edition).tribes[c.tribe]?.willpower ?? 0;
}
export function w2Rating(c: W2Character, category: W2Bonus, name: string) {
  const pool = category === 'attributes' ? 1 + (c.attributes[name] ?? 0) :
    category === 'skills' || category === 'backgrounds' ? c[category][name] ?? 0 : baseStat(c, category);
  return pool + (c.bonus[category][name] ?? 0);
}
export const w2Renown = (c: W2Character) => auspices[c.auspice as keyof typeof auspices]?.renown ?? c.renown;
export function tribeAllowed(c: W2Character, tribe: string) {
  const rule = garouRules(c.edition).tribes[tribe];
  return (!rule?.lupineOnly || c.race === 'Lupino') && (!rule?.noHomid || ['Lupino', 'Impuro'].includes(c.race))
    && (c.edition !== 'w3' || tribe !== 'Portadores da Luz Interior' || c.stargazerApproved)
    && (tribe !== 'Fúrias Negras' || c.gender !== 'Masculino' || c.race === 'Impuro');
}
export const skillAllowed = (c: W2Character, name: string) => c.race !== 'Lupino' || !garouRules(c.edition).restricted.includes(name);
export function backgroundAllowed(c: W2Character, name: string) {
  return !garouRules(c.edition).tribes[c.tribe]?.banned?.includes(name) && !(name === 'Raça Pura' && c.deformities.includes('Doenças de Pelugem'));
}
export const ritualUnits = (name: string, edition: GarouEdition = 'w2') => 2 * (garouRules(edition).ritualsByName.get(name)?.level ?? 0) || 1;
export const fetishLevel = (name: string, edition: GarouEdition = 'w2') => Number(garouRules(edition).references[name]?.text.match(/^Nível (\d)/)?.[1]) || 0;
export function chosenGifts(c: W2Character) {
  return [...giftSources.map(source => c.initialGifts[source]), ...c.extraGifts].filter(Boolean);
}
export function giftAllowed(c: W2Character, id: string, source?: typeof giftSources[number]) {
  const gift = garouRules(c.edition).giftsById.get(id);
  return !!gift && gift.level === 1 && (source ? c[source] === gift.group : giftSources.some(group => c[group] === gift.group));
}
export const formModifiers: Record<string, Record<string, number>> = {
  'Forma Hominídea': {}, 'Forma Glabro': { Força: 2, Vigor: 2, Manipulação: -1, Aparência: -1 },
  'Forma Crinos': { Força: 4, Vigor: 3, Destreza: 1, Manipulação: -3 },
  'Forma Hispo': { Força: 3, Vigor: 3, Destreza: 2, Manipulação: -3 },
  'Forma Lupina': { Força: 1, Vigor: 2, Destreza: 2, Manipulação: -3 },
};
export function attributeCap(c: W2Character, name: string) {
  return name === 'Aparência' && c.edition === 'w3' && c.deformities.includes('Couro Duro') ? 1 : 5;
}
export const garouVitalities = (c: W2Character) => c.edition === 'w3' && c.deformities.includes('Sistema Imunológico Fraco')
  ? vitalities.slice(1) : vitalities;
export function formRating(c: W2Character, form: string, name: string) {
  if ((form === 'Forma Crinos' && name === 'Aparência') ||
      (c.edition === 'w3' && ['Forma Crinos', 'Forma Hispo', 'Forma Lupina'].includes(form) && name === 'Manipulação')) return 0;
  return Math.max(0, w2Rating(c, 'attributes', name) + (garouRules(c.edition).forms[form]?.[name] ?? 0));
}
export function checkW2(c: W2Character) {
  const { tribes, groups: traitGroups, backgrounds, giftsById, ritualsByName, riteBackground, riteSkill } = garouRules(c.edition);
  const issues: string[] = [];
  if (!c.name.trim() || !c.concept.trim() || !c.race || !c.auspice || !c.tribe) issues.push('Preencha nome, conceito, raça, augúrio e tribo.');
  if (!tribeAllowed(c, c.tribe)) issues.push('A tribo escolhida é incompatível com a raça ou o personagem.');
  const deformationCount = c.deformities.length + Number(!!c.customDeformity.trim());
  if (c.race === 'Impuro' && (deformationCount === 0 || (c.edition === 'w3' && deformationCount !== 1))) {
    issues.push(c.edition === 'w3' ? 'Escolha uma deformidade para o impuro.' : 'Escolha pelo menos uma deformidade para o impuro.');
  }
  if (c.race !== 'Impuro' && (c.deformities.length || c.customDeformity.trim())) issues.push('Deformidades de raça só podem ser selecionadas por impuros.');
  for (const key of ['attributes', 'skills'] as const) {
    const groups: Record<string, string[]> = traitGroups[key];
    const order = c.order[key];
    if (order.length !== 3 || new Set(order).size !== 3 || order.some((group, i) =>
      groups[group]?.reduce((sum, name) => sum + (c[key][name] ?? 0), 0) !== priorities[key][i])) {
      issues.push(key === 'attributes' ? 'Distribua os Atributos nas três prioridades.' : 'Distribua as Habilidades nas três prioridades.');
    }
    if (Object.values(groups).flat().some(name => w2Rating(c, key, name) > (key === 'attributes' ? attributeCap(c, name) : 5) ||
      (key === 'skills' && (c.skills[name] ?? 0) > (skillAllowed(c, name) ? 3 : 0)))) issues.push('Revise as graduações e restrições das características.');
  }
  if (sumW2(c.backgrounds) !== 5 || (c.backgrounds['Raça Pura'] ?? 0) < (tribes[c.tribe]?.pureBreed ?? 0)
    || backgrounds.some(name => w2Rating(c, 'backgrounds', name) > 5 || (!backgroundAllowed(c, name) && w2Rating(c, 'backgrounds', name)))) {
    issues.push('Distribua os cinco pontos de Antecedentes respeitando a tribo e a raça.');
  }
  const selected = chosenGifts(c);
  if (giftSources.some(source => !giftAllowed(c, c.initialGifts[source], source))
      || c.extraGifts.some(id => !giftAllowed(c, id)) || new Set(selected.map(id => giftKey(giftsById.get(id)?.name ?? ''))).size !== selected.length) {
    issues.push('Escolha um Dom de nível um por origem, sem repetir Dons.');
  }
  if (c.auspice === 'Ragabash' && c.renown.reduce((sum, value) => sum + value, 0) !== 3) issues.push('Distribua os três pontos permanentes de Renome do Ragabash.');
  if (c.rituals.reduce((sum, name) => sum + ritualUnits(name, c.edition), 0) > 2 * w2Rating(c, 'backgrounds', riteBackground)
      || c.rituals.some(name => (ritualsByName.get(name)?.level ?? 0) > w2Rating(c, 'skills', riteSkill))) issues.push('Revise o custo e o nível dos Rituais.');
  if (c.totem && !w2Rating(c, 'backgrounds', 'Totem')) issues.push('Adquira Totem para registrar o espírito da matilha.');
  if (c.fetishes.reduce((sum, name) => sum + fetishLevel(name, c.edition), 0) > w2Rating(c, 'backgrounds', 'Fetiche')) issues.push('Revise o custo dos Fetiches.');
  if (spentW2Bonus(c) !== 15 || stats.some(name => w2Rating(c, name, name) > 10)) issues.push('Distribua os 15 pontos de bônus dentro dos limites.');
  return issues;
}

const prefix = (edition: GarouEdition) => `whitewolf_${edition}_character_v1:`;
export const w2SaveKey = (edition: GarouEdition = 'w2') => prefix(edition) + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
export function parseW2(input: unknown): W2Character {
  if (!input || typeof input !== 'object') throw new Error('Ficha inválida.');
  const raw = input as Record<string, unknown>;
  if ((raw.edition !== 'w2' && raw.edition !== 'w3') || raw.schemaVersion !== 1) throw new Error('Edição de ficha inválida.');
  const c = newW2Character(raw.edition);
  const { tribes, deformities, backgrounds, groups: traitGroups, gifts, ritualsByName, equipmentReferences } = garouRules(c.edition);
  const { attributes, skills } = traitGroups;
  c.stargazerApproved = raw.stargazerApproved === true;
  const object = (value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Estrutura da ficha inválida.');
    return value as Record<string, unknown>;
  };
  const text = (value: unknown, valid?: readonly string[]) => {
    if (typeof value !== 'string' || value.length > 4000 || (value !== '' && valid && !valid.includes(value))) throw new Error('Texto da ficha inválido.');
    return value;
  };
  const integer = (value: unknown, max: number) => {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > max) throw new Error('Graduação inválida.');
    return value;
  };
  const list = (value: unknown, max: number) => {
    if (!Array.isArray(value) || value.length > max) throw new Error('Lista da ficha inválida.');
    return value;
  };
  const names = { attributes: Object.values(attributes).flat(), skills: Object.values(skills).flat(), backgrounds };
  const ratings = (value: unknown, allowed: string[], cap: number) =>
    Object.fromEntries(Object.entries(object(value)).map(([name, n]) => [text(name, allowed), integer(n, cap)]));
  for (const key of ['name', 'concept', 'pack', 'appearance', 'notes', 'customDeformity'] as const) c[key] = text(raw[key]);
  c.gender = text(raw.gender, ['Feminino', 'Masculino', 'Outro']);
  c.race = text(raw.race, Object.keys(races));
  c.auspice = text(raw.auspice, Object.keys(auspices));
  c.tribe = text(raw.tribe, Object.keys(tribes));
  c.deformities = [...new Set(list(raw.deformities, deformities.length).map(item => text(item, deformities)))].filter(Boolean);
  const order = object(raw.order);
  for (const key of ['attributes', 'skills'] as Category[]) c.order[key] = list(order[key], 3).map(item => text(item, Object.keys(traitGroups[key])));
  const bonus = object(raw.bonus);
  for (const key of ['attributes', 'skills', 'backgrounds'] as const) {
    c[key] = ratings(raw[key], names[key], key === 'attributes' ? 4 : key === 'skills' ? 3 : 5);
    c.bonus[key] = ratings(bonus[key], names[key], 5);
  }
  for (const name of stats) c.bonus[name] = ratings(bonus[name], [name], 10);
  const initial = object(raw.initialGifts);
  const giftIds = gifts.map(gift => gift.id);
  for (const source of giftSources) c.initialGifts[source] = text(initial[source], giftIds);
  c.extraGifts = list(raw.extraGifts, 2).map(item => text(item, giftIds)).filter(Boolean);
  c.rituals = [...new Set(list(raw.rituals, 10).map(item => text(item, [...ritualsByName.keys()])))].filter(Boolean);
  c.renown = list(raw.renown, 3).map(value => integer(value, 3));
  if (c.renown.length !== 3) throw new Error('Renome inválido.');
  c.specialties = Object.fromEntries(Object.entries(object(raw.specialties)).map(([name, value]) =>
    [text(name, [...names.attributes, ...names.skills]), text(value)]));
  c.fetishes = list(raw.fetishes, 5).map(item => text(item, equipmentReferences.filter(name => name.startsWith('Fetiche · ')))).filter(Boolean);
  c.totem = text(raw.totem, equipmentReferences.filter(name => name.startsWith('Totem · ')));
  c.step = integer(raw.step, w2Steps.length - 1);
  if (typeof raw.complete !== 'boolean') throw new Error('Estado da ficha inválido.');
  c.complete = raw.complete;
  if (c.complete && checkW2(c).length) throw new Error('A ficha finalizada contém pendências.');
  return c;
}
export function w2Library(storage: Storage, edition: GarouEdition = 'w2') {
  const entries: { key: string; name: string; complete: boolean }[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(prefix(edition))) continue;
    try {
      const { name, complete } = parseW2(JSON.parse(storage.getItem(key) ?? 'null'));
      entries.push({ key, name, complete });
    } catch { /* Ignore malformed saves. */ }
  }
  return entries;
}
