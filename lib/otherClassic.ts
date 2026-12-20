import { demonIssues, immortalMeritCost, isImmortalTemplate, isMummy, mummyDecree, mummyExperienceBudget, mummyExperienceGroups, mummyExperiencePrice, mummyIssues, type MummyExperienceGroup, newImmortalTraits, pillars, type ImmortalEdition } from './immortalTemplates';
import { geistAttributes, geistHaunts, geistIssues, hasMageOrder, isRevisedTemplate, mageArcana, mageIssues, mageResistance, newRevisedTraits, revisedMeritCost, type RevisedTemplateEdition } from './revisedTemplates';
import { isVigil, newVigilTraits, professions, undertakingOf, vigilExperienceProfiles, type VigilEdition } from './vigil';
import { auspiceOf, classicGiftLimit, firstGiftGroups, forsakenPowers, forsakenRenown, isForsakenEdition, newForsakenTraits, renownNames, riteCost, secondGiftOptions, skillDot, tribeOf } from './forsaken';
import darkness2Merits from '../data/darkness2Merits.json' with { type: 'json' };
import { darkness1Label } from '../data/darkness1Labels';
import { darkness1Merits } from '../data/darkness1Merits';
import { changeling2Traits } from '../data/changeling2Traits';
import { attributes as storytellerAttributes } from './v20';

export type OtherEdition = ImmortalEdition | RevisedTemplateEdition | VigilEdition | 'darkness1' | 'darkness2' | 'forsaken1' | 'forsaken2' | 'requiem1' | 'requiem2' | 'changeling2';
export const otherTitles: Record<OtherEdition, string> = {
  mummy1: 'Múmia: A Maldição — 1ª edição',
  mummy2: 'Múmia: A Maldição — 2ª edição',
  demon: 'Demônio: A Descida',
  awakening2: 'Mago: O Despertar — 2ª edição',
  geist2: 'Geist: Os Devoradores de Pecados — 2ª edição',
  vigil1: 'Caçador: A Vigília — 1ª edição',
  vigil2: 'Caçador: A Vigília — 2ª edição',
  slasher: 'Slasher — suplemento da 1ª edição',
  forsaken1: 'Lobisomem: Os Destituídos — 1ª edição',
  forsaken2: 'Lobisomem: Os Destituídos — 2ª edição',
  darkness2: 'Crônicas das Trevas — 2ª edição',
  darkness1: 'Crônicas das Trevas — 1ª edição',
  requiem1: 'Vampiro: O Réquiem — 1ª edição',
  requiem2: 'Vampiro: O Réquiem — 2ª edição',
  changeling2: 'Changeling: O Sonhar — 2ª edição',
};
export const isOtherEdition = (value: unknown): value is OtherEdition => typeof value === 'string' && Object.hasOwn(otherTitles, value);

export const requiemClans: Record<string, { favored: string[]; disciplines: string[] }> = {
  Daeva: { favored: ['Destreza', 'Manipulação'], disciplines: ['Celeridade', 'Majestade', 'Ímpeto'] },
  Gangrel: { favored: ['Autocontrole', 'Vigor'], disciplines: ['Animalismo', 'Metamorfose', 'Resiliência'] },
  Mekhet: { favored: ['Inteligência', 'Raciocínio'], disciplines: ['Auspícios', 'Celeridade', 'Ofuscação'] },
  Nosferatu: { favored: ['Autocontrole', 'Força'], disciplines: ['Pesadelo', 'Ofuscação', 'Ímpeto'] },
  Ventrue: { favored: ['Presença', 'Determinação'], disciplines: ['Animalismo', 'Dominação', 'Resiliência'] },
};
export const covenants = ['Movimento Cartiano', 'Círculo da Anciã', 'Invictus', 'Lancea et Sanctum', 'Ordo Dracul'];
export const covenantArts: Record<string, string[]> = {
  'Círculo da Anciã': ['Crúac'], 'Lancea et Sanctum': ['Feitiçaria Tebana'],
  'Ordo Dracul': ['Espiral das Maldições', 'Espiral da Besta', 'Espiral do Sangue'],
};
const requiem2Coils = ['Espiral do Ascendente', 'Espiral da Serpe', 'Espiral do Voivoda'];
export const requiemDisciplines = [...new Set(Object.values(requiemClans).flatMap(clan => clan.disciplines))].sort();
export const virtues = ['Caridade', 'Fé', 'Fortaleza', 'Esperança', 'Justiça', 'Prudência', 'Temperança'];
export const vices = ['Avareza', 'Gula', 'Inveja', 'Ira', 'Luxúria', 'Orgulho', 'Preguiça'];
export const requiemArchetypes = ['Autoritário', 'Criança', 'Competidor', 'Conformista', 'Conspirador', 'Cortesão', 'Líder de culto', 'Excêntrico', 'Seguidor', 'Guru', 'Idealista', 'Bufão', 'Viciado', 'Mártir', 'Masoquista', 'Monstro', 'Nômade', 'Samaritano', 'Perfeccionista', 'Penitente', 'Questionador', 'Rebelde', 'Estudioso', 'Camaleão social', 'Espião', 'Sobrevivente', 'Visionário'];

const requiemAttributes = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Presença', 'Manipulação', 'Autocontrole'],
  Mentais: ['Inteligência', 'Raciocínio', 'Determinação'],
};
const requiemSkills = {
  Físicas: ['Esportes', 'Briga', 'Condução', 'Armas de Fogo', 'Furto', 'Furtividade', 'Sobrevivência', 'Armamento'],
  Sociais: ['Empatia com Animais', 'Empatia', 'Expressão', 'Intimidação', 'Persuasão', 'Socialização', 'Manha', 'Lábia'],
  Mentais: ['Acadêmicos', 'Computador', 'Ofícios', 'Investigação', 'Medicina', 'Ocultismo', 'Política', 'Ciência'],
};
const changelingSkills = {
  Talentos: ['Prontidão', 'Esportes', 'Briga', 'Esquiva', 'Empatia', 'Intimidação', 'Kenning', 'Persuasão', 'Manha', 'Lábia'],
  Perícias: ['Artesanato', 'Direção', 'Etiqueta', 'Armas de Fogo', 'Liderança', 'Armas Brancas', 'Performance', 'Segurança', 'Furtividade', 'Sobrevivência'],
  Conhecimentos: ['Computador', 'Enigmas', 'Grimório', 'Investigação', 'Direito', 'Linguística', 'Sabedoria', 'Medicina', 'Política', 'Ciência'],
};
export const kiths = ['Boggan', 'Eshu', 'Nocker', 'Pooka', 'Redcap', 'Satyr', 'Sidhe', 'Sluagh', 'Troll'];
export const houses = ['Dougal', 'Eiluned', 'Fiona', 'Gwydion', 'Liam'];
export const seemings: Record<string, [number, number, number]> = { Childling: [5, 1, 1], Wilder: [4, 2, 3], Grump: [3, 5, 5] };
export const seelie = ['Caipira', 'Cortesão', 'Artesão', 'Elegante', 'Eremita', 'Órfão', 'Paladino', 'Alcoviteiro', 'Regente', 'Conselheiro', 'Santo', 'Escudeiro', 'Trovador', 'Andarilho'];
export const unseelie = ['Besta', 'Fatalista', 'Tolo', 'Grotesco', 'Enganoso', 'Fora-da-Lei', 'Pandora', 'Narciso', 'Avarento', 'Enigmático', 'Líder', 'Vigarista', 'Selvagem', 'Miserável'];
export const arts = ['Ardil', 'Prestidigitação', 'Primal', 'Adivinhação', 'Soberania', 'Viagem'];
export const realms = ['Ator', 'Natureza', 'Fada', 'Objetos', 'Cena', 'Tempo'];
export const changelingBackgrounds = ['Quimera', 'Contatos', 'Sonhadores', 'Propriedades', 'Mentor', 'Recordação', 'Recursos', 'Acompanhantes', 'Título', 'Tesouros'];

export const meritRatings: Record<string, number[]> = {
  Aliados: [1, 2, 3, 4, 5], Contatos: [1, 2, 3, 4, 5], Mentor: [1, 2, 3, 4, 5], Recursos: [1, 2, 3, 4, 5],
  Lacaios: [1, 2, 3, 4, 5], Rebanho: [1, 2, 3, 4, 5], 'Status no clã': [1, 2, 3, 4, 5],
  'Status na cidade': [1, 2, 3, 4, 5], 'Status na facção': [1, 2, 3, 4, 5],
};
const vampireMerits = {
  Rebanho: meritRatings.Rebanho, 'Status no clã': meritRatings['Status no clã'],
  'Status na cidade': meritRatings['Status na cidade'], 'Status na facção': meritRatings['Status na facção'],
  'Tamanho do refúgio': [1, 2, 3, 4, 5], 'Segurança do refúgio': [1, 2, 3, 4, 5], 'Localização do refúgio': [1, 2, 3, 4, 5],
};
export function requiemMerits(edition: OtherEdition): Record<string, number[]> {
  if (isImmortalTemplate(edition)) {
    const base = requiemMerits(edition === 'mummy1' ? 'darkness1' : 'darkness2');
    for (const name of ['Memória Eidética','Idioma','Multilíngue','Médium','Sentidos Sobrenaturais']) {
      if (edition === 'demon' || name !== 'Idioma') delete base[name];
    }
    if (edition === 'demon') return {
      ...base, Refúgio: [1,2,3,4,5], 'Profissional Consumado': [2], Cultistas: [2,3,4,5], 'Múltiplas Agendas': [2],
      'Infraestrutura Subornada': [1,2,3], 'Forma Terrível': [1,2,3,4], 'Transformação Versátil': [1],
    };
    return { ...base, Culto: [1,2,3,4,5], Tumba: [1,2,3,4,5], 'Status na Guilda': [1,2,3,4,5], Relíquia: [1,2,3,4,5], Vestígio: [1,2,3,4,5] };
  }
  if (isRevisedTemplate(edition)) {
    const base = requiemMerits('darkness2');
    return edition === 'geist2' ? { ...base, 'Geist Temível': [3] } : {
      ...base, 'Adepto do Astral': [3], Artefato: [3,4,5], Destino: [1,2,3,4,5], Familiar: [2,4],
      Grimório: [1,2,3,4,5], 'Feitiços Rápidos': [2], 'Nimbus Potente': [1,2],
    };
  }
  if (isVigil(edition)) return {
    ...requiemMerits(edition === 'vigil2' ? 'darkness2' : 'darkness1'),
    ...(edition === 'vigil2' ? { 'Treinamento Profissional': [1, 2, 3, 4, 5] } : {}),
  };
  if (edition === 'darkness2' || edition === 'forsaken2') {
    const base = Object.fromEntries(Object.entries(darkness2Merits)
      .filter(([, merit]) => edition === 'darkness2' || merit.first < 4670).map(([name, merit]) => [name, merit.dots]));
    return edition === 'darkness2' ? base : { ...base, Totem: [1, 2, 3, 4], Fama: [1, 2, 3], Servidor: [1, 2, 3, 4, 5] };
  }
  if (edition === 'darkness1' || edition === 'requiem1' || edition === 'forsaken1') {
    const base = Object.fromEntries(Object.entries(darkness1Merits)
      .filter(([name, merit]) => name !== 'Idioma' && (edition === 'darkness1' || !merit.mortal)).map(([name, merit]) => [name, merit.dots]));
    return edition === 'darkness1' ? base : edition === 'forsaken1' ? { ...base, Fetiche: [1, 2, 3, 4, 5], Totem: [1, 2, 3, 4, 5] } : { ...base, ...vampireMerits };
  }
  return { ...meritRatings, 'Pés Ligeiros': darkness1Merits['Pés Ligeiros'].dots, Refúgio: [1, 2, 3, 4, 5], 'Território de caça': [1, 2, 3, 4, 5], 'Sentidos Aguçados': [1], Altar: [3], 'Pedras de Toque adicionais': [1, 2, 3, 4, 5], 'Sonhos Premonitórios': [1] };
}

type Ratings = Record<string, number>;
export type Allocation = 'attributes' | 'skills' | 'powers' | 'realms' | 'backgrounds';
type Bonus = Allocation | 'glamour' | 'willpower';
export const changelingCosts: Record<Bonus, number> = { attributes: 5, skills: 2, powers: 5, realms: 3, backgrounds: 1, glamour: 3, willpower: 2 };
export const allocationLabels: Record<Bonus, string> = { attributes: 'Atributos', skills: 'Habilidades', powers: 'Artes', realms: 'Reinos', backgrounds: 'Antecedentes', glamour: 'Glamour', willpower: 'Força de Vontade' };

export function newOtherCharacter(edition: OtherEdition) {
  return {
    edition, schemaVersion: 1, name: '', concept: '', lineage: '', faction: '', favored: '',
    nature: '', demeanor: '', seeming: '', house: '', touchstone: '', extraTouchstones: [] as string[], notes: '', changelingSpecialties: {} as Record<string, string>, aspirations: ['', '', ''],
    attributes: {} as Ratings, skills: {} as Ratings, powers: {} as Ratings, realms: {} as Ratings, backgrounds: {} as Ratings,
    attributeOrder: [] as string[], skillOrder: [] as string[],
    breakingPoints: [] as string[], immortal: newImmortalTraits(), revised: newRevisedTraits(), forsaken: newForsakenTraits(), vigil: { ...newVigilTraits(), morality: edition === 'vigil1' ? 7 : 4 },
    specialties: ['', '', ''].map(() => ({ skill: '', name: '' })),
    meritLanguages: [] as string[], merits: (edition === 'vigil2' ? { 'Treinamento Profissional': 1 } : edition === 'mummy2' ? { Culto: 1, Tumba: 1 } : {}) as Ratings, customMerits: [] as { name: string; dots: number }[],
    traits: [] as { kind: 'quality' | 'flaw'; name: string; dots: number }[],
    bonus: {} as Partial<Record<Bonus, Ratings>>, potency: 1, vitae: null as number | null, ritual: '',
    step: 0, complete: false,
  };
}
export type OtherCharacter = ReturnType<typeof newOtherCharacter>;
export const isMortal = (c: OtherCharacter) => c.edition === 'darkness1' || c.edition === 'darkness2' || isVigil(c.edition) || isRevisedTemplate(c.edition) || isImmortalTemplate(c.edition);
export const usesDarkness1 = (c: OtherCharacter) => c.edition === 'darkness1' || c.edition === 'requiem1' || c.edition === 'forsaken1' || c.edition === 'vigil1' || c.edition === 'slasher' || c.edition === 'mummy1';
export const isChangeling = (c: OtherCharacter) => c.edition === 'changeling2';
export const dotSum = (values: Ratings) => Object.values(values).reduce((total, value) => total + value, 0);
export const attributeGroups = (c: OtherCharacter): Record<string, readonly string[]> => isChangeling(c) ? storytellerAttributes : requiemAttributes;
export const skillGroups = (c: OtherCharacter): Record<string, readonly string[]> => isChangeling(c) ? changelingSkills : requiemSkills;
export const attributeBudget = (c: OtherCharacter) => isChangeling(c) ? [7, 5, 3] : [5, 4, 3];
export const skillBudget = (c: OtherCharacter) => isChangeling(c) ? [13, 9, 5] : [11, 7, 4];
export const purchasedCost = (c: OtherCharacter, value: number, attribute = false) =>
  value + (usesDarkness1(c) && value >= (attribute ? 4 : 5) ? 1 : 0);
export function allocationCost(c: OtherCharacter, key: Allocation, name: string, dots = c[key][name] ?? 0) {
  if (key === 'attributes' && c.edition === 'slasher' && baseDots(c, key, name) === 4 && dots === 1) return 2;
  return purchasedCost(c, dots, key === 'attributes');
}
export const isRequiem = (c: OtherCharacter) => c.edition === 'requiem1' || c.edition === 'requiem2';

export function favoredAttributes(c: OtherCharacter) {
  if (!Object.hasOwn(requiemClans, c.lineage)) return [];
  return requiemClans[c.lineage].favored.filter(name => (c.attributes[name] ?? 0) < 4);
}

export function selectFavoredAttribute(c: OtherCharacter) {
  const options = favoredAttributes(c);
  if (options.includes(c.favored)) return c.favored;
  return options.sort((a, b) => (c.attributes[b] ?? 0) - (c.attributes[a] ?? 0))[0] ?? '';
}

export function baseDots(c: OtherCharacter, key: Bonus, name: string) {
  if (key === 'attributes') {
    const heritage = isChangeling(c) ? c.lineage === 'Sidhe' && name === 'Aparência' ? 2
      : c.lineage === 'Satyr' && name === 'Vigor' ? 1
        : c.lineage === 'Troll' && name === 'Força' ? c.seeming === 'Grump' ? 2 : c.seeming === 'Wilder' ? 1 : 0 : 0 : Number(isRequiem(c) && c.favored === name && favoredAttributes(c).includes(name));
    const undertaking = c.edition === 'slasher' ? undertakingOf(c.vigil.undertaking) : undefined;
    if (undertaking?.attributes.includes(name) && c.vigil.attribute === name) return undertaking.prior ? 5 : 4;
    const awakened = c.edition === 'awakening2' && mageResistance.includes(name) && c.revised.resistance === name && (c.attributes[name] ?? 0) < 4;
    const mummy = isMummy(c.edition) && c.immortal.favored === name && mummyDecree(c.immortal.decree)?.attributes.includes(name);
    return 1 + heritage + Number(awakened || mummy);
  }
  if (key === 'glamour' || key === 'willpower') return seemings[c.seeming]?.[key === 'glamour' ? 0 : 1] ?? 0;
  return 0;
}
export const hasChangelingTrait = (c: OtherCharacter, kind: 'quality' | 'flaw', name: string) =>
  isChangeling(c) && c.traits.some(trait => trait.kind === kind && trait.name === name);

export function rating(c: OtherCharacter, key: Bonus, name: string) {
  if (key === 'attributes' && name === 'Aparência' && hasChangelingTrait(c, 'flaw', 'Desfigurado')) return 0;
  const allocation = key === 'glamour' || key === 'willpower' ? 0 : (key === 'attributes' && c.edition === 'slasher' ? Math.min(c[key][name] ?? 0, 5 - baseDots(c, key, name)) : c[key][name] ?? 0) + (key === 'skills' ? skillDot(c, name) + Number(c.edition === 'awakening2' && name === 'Ocultismo' &&
    hasMageOrder(c.revised.order) && (c.skills[name] ?? 0) < 5) + Number(
    c.edition === 'vigil2' && (c.merits['Treinamento Profissional'] ?? 0) >= 4 &&
    c.vigil.trainingDot === name && c.vigil.trainingSkills.includes(name)) : 0);
  const xp = isMummy(c.edition) && (key === 'attributes' || key === 'skills') ? c.immortal.experience[key][name] ?? 0 : 0;
  return baseDots(c, key, name) + allocation + (c.bonus[key]?.[name] ?? 0) + xp;
}
export function allowedPowers(c: OtherCharacter) {
  if (isMortal(c) || isForsakenEdition(c.edition)) return [];
  if (isChangeling(c)) return arts;
  const restricted = c.merits['Status na facção'] > 0
    ? c.faction === 'Ordo Dracul' && c.edition === 'requiem2' ? requiem2Coils : covenantArts[c.faction] ?? [] : [];
  return [...requiemDisciplines, ...restricted];
}
export function vigilStatusCost(c: OtherCharacter, status = c.vigil.status) {
  if (!isVigil(c.edition) || c.vigil.tier <= 1 || !status) return 0;
  return c.edition === 'vigil2' ? status - 1 : purchasedCost(c, status);
}
export function spentMerits(c: OtherCharacter) {
  return Object.values(c.merits).concat(c.customMerits.map(item => item.dots))
    .reduce((sum, dots) => sum + purchasedCost(c, dots), 0) + c.meritLanguages.length + (c.potency - 1) * (usesDarkness1(c) ? 3 : 5)
    + (isImmortalTemplate(c.edition) ? immortalMeritCost(c.edition, c.immortal) : 0)
    - (c.edition === 'mummy2' ? Number(!!c.merits.Culto) + Number(!!c.merits.Tumba) : 0)
    + vigilStatusCost(c)
    + (isRevisedTemplate(c.edition) ? revisedMeritCost(c.revised) : 0)
    - (c.edition === 'slasher' && ['Incomum', 'Mutante'].includes(c.vigil.undertaking) ? (c.merits['Senso de Direção'] ?? 0) : 0)
    - (c.edition === 'vigil2' && c.merits['Treinamento Profissional'] ? 1 : 0)
    + (isForsakenEdition(c.edition) ? c.forsaken.ritePoints : 0);
}
export const meritBudget = (c: OtherCharacter) => usesDarkness1(c) || (isMortal(c) && !isRevisedTemplate(c.edition) && !isImmortalTemplate(c.edition)) ? 7 : 10;
export function spentBonus(c: OtherCharacter) {
  return (Object.keys(changelingCosts) as Bonus[]).reduce((sum, key) => sum + dotSum(c.bonus[key] ?? {}) * changelingCosts[key], 0)
    + c.traits.filter(t => t.kind === 'quality').reduce((sum, t) => sum + t.dots, 0)
    - c.traits.filter(t => t.kind === 'flaw').reduce((sum, t) => sum + t.dots, 0);
}
export function effectiveMerits(c: OtherCharacter): Ratings {
  if (!isMummy(c.edition)) return c.merits;
  const merged = { ...c.merits };
  for (const [name, dots] of Object.entries(c.immortal.experience.merits)) merged[name] = (merged[name] ?? 0) + dots;
  return merged;
}
export function mummyExperienceBase(c: OtherCharacter, group: MummyExperienceGroup, name: string) {
  if (group === 'attributes' || group === 'skills') return baseDots(c, group, name) + (c[group][name] ?? 0);
  if (group === 'merits') return c.merits[name] ?? 0;
  return c.immortal.pillars[name] ?? 0;
}
export function mummyExperienceSpent(c: OtherCharacter) {
  return mummyExperienceGroups.reduce((sum, group) => sum + Object.entries(c.immortal.experience[group]).reduce((total, [name, dots]) => {
    const base = mummyExperienceBase(c, group, name);
    return total + Array.from({ length: dots }, (_, index) =>
      mummyExperiencePrice(c.edition, group, name, base + index + 1, c.immortal.decree)).reduce((a, b) => a + b, 0);
  }, 0), 0);
}
export function derived(c: OtherCharacter): Record<string, number> {
  const attr = (name: string) => rating(c, 'attributes', name);
  const merits = effectiveMerits(c);
  const bonusResilience = c.edition === 'requiem2' ? c.powers.Resiliência ?? 0 : 0;
  const revisedMortal = c.edition === 'darkness2' || c.edition === 'vigil2' || c.edition === 'forsaken2' || isRevisedTemplate(c.edition) || (isImmortalTemplate(c.edition) && c.edition !== 'mummy1');
  const size = 5 + Number((usesDarkness1(c) || revisedMortal) && !!merits.Gigante)
    - Number(revisedMortal && !!merits.Pequeno);
  const initiativeBonus = usesDarkness1(c) || revisedMortal ? merits['Reflexos Rápidos'] ?? 0 : 0;
  const speedBonus = usesDarkness1(c) || c.edition === 'requiem2' ? merits['Pés Ligeiros'] ?? 0 : revisedMortal ? merits.Ligeiro ?? 0 : 0;
  if (isMortal(c) || isForsakenEdition(c.edition)) {
    return {
      ...(isForsakenEdition(c.edition) ? { Harmonia: 7, Essência: 7, 'Instinto Primitivo': c.potency,
        ...(c.edition === 'forsaken2' ? { Totem: 1 + (merits.Totem ?? 0), 'Língua Primeva': 1 } : { Rituais: Number(c.forsaken.ritualTraining) }), ...forsakenRenown(c) }
        : c.edition === 'demon' ? { Cobertura: 7, Primum: c.immortal.primum, 'Éter inicial': 7, 'Éter máximo': 9 + c.immortal.primum }
        : c.edition === 'mummy1' ? { Memória: 3, Sekhem: c.immortal.sekhem, 'XP disponível': 20 - mummyExperienceSpent(c) }
        : c.edition === 'mummy2' ? { Memória: 3, Sekhem: c.immortal.sekhem, 'Experiências disponíveis': 10 - mummyExperienceSpent(c) }
        : c.edition === 'awakening2' ? { Sabedoria: 7, Gnose: c.revised.potency, Mana: 9 + c.revised.potency,
            ...(hasMageOrder(c.revised.order) ? { 'Status na Ordem': 1, 'Língua Sublime': 1 } : {}) }
          : c.edition === 'geist2' ? { Sinergia: c.revised.potency, Plasma: 9 + c.revised.potency, 'Tolerância à Biologia': 1, 'Posto do Geist': merits['Geist Temível'] ? 4 : 3 }
          : revisedMortal ? { Integridade: 7, ...(c.edition === 'vigil2' ? { 'Experiências iniciais': 3, 'Contatos da Profissão': 2 } : {}) } : { Moralidade: c.edition === 'slasher' || c.edition === 'vigil1' ? c.vigil.morality : 7,
          ...(c.edition === 'slasher' && ['Incomum','Mutante'].includes(c.vigil.undertaking) ? { 'Senso de Direção': 1 } : {}),
          ...(c.edition === 'vigil1' ? { 'Experiência inicial': vigilExperienceProfiles[c.vigil.experienceProfile].experience + (7 - c.vigil.morality) * 5,
            'Experiência Prática inicial': vigilExperienceProfiles[c.vigil.experienceProfile].practical } : {}) }), 'Força de Vontade': attr('Determinação') + attr('Autocontrole'),
      Vitalidade: size + attr('Vigor'), Tamanho: size, Defesa: Math.min(attr('Destreza'), attr('Raciocínio')) + (revisedMortal ? rating(c, 'skills', 'Esportes') : 0),
      Iniciativa: attr('Destreza') + attr('Autocontrole') + initiativeBonus,
      Deslocamento: 5 + attr('Força') + attr('Destreza') + speedBonus,
    };
  }
  return isChangeling(c) ? {
    Glamour: rating(c, 'glamour', 'Glamour'), 'Força de Vontade': rating(c, 'willpower', 'Força de Vontade'),
    Banalidade: seemings[c.seeming]?.[2] ?? 0,
    Vitalidade: 7 + (c.lineage === 'Troll' ? c.seeming === 'Grump' ? 2 : c.seeming === 'Wilder' ? 1 : 0 : 0) + Number(hasChangelingTrait(c, 'quality', 'Corpo Grande')),
    'Vitalidade mortal': 7 + Number(hasChangelingTrait(c, 'quality', 'Corpo Grande')),
  } : {
    Humanidade: 7, 'Força de Vontade': attr('Determinação') + attr('Autocontrole'),
    Vitalidade: size + attr('Vigor') + bonusResilience, Tamanho: size,
    Defesa: Math.min(attr('Destreza'), attr('Raciocínio')) + (c.edition === 'requiem2' ? (c.skills.Esportes ?? 0) + (c.powers.Celeridade ?? 0) : 0),
    Iniciativa: attr('Destreza') + attr('Autocontrole') + initiativeBonus, Deslocamento: 5 + attr('Força') + attr('Destreza') + speedBonus + (c.edition === 'requiem2' ? c.powers.Ímpeto ?? 0 : 0),
    'Potência do Sangue': c.potency, 'Reserva de Vitae': [0, 10, 11, 12][c.potency],
  };
}
export function forsakenForms(c: OtherCharacter) {
  const base = derived(c);
  const dexterity = rating(c, 'attributes', 'Destreza');
  const wits = rating(c, 'attributes', 'Raciocínio');
  const athletics = c.edition === 'forsaken2' ? rating(c, 'skills', 'Esportes') : 0;
  return [
    ['Hishu', 0, 0, 0, 0],
    ['Dalu', 0, 1, 2, 1],
    ['Gauru', 1, 2, 4, 4],
    ['Urshul', 2, 1, 3, 7],
    ['Urhan', 2, -1, 0, 5],
  ].map(([name, dexterityModifier, size, health, speed]) => ({
    name, size: base.Tamanho + Number(size), health: base.Vitalidade + Number(health),
    speed: base.Deslocamento + Number(speed), initiative: base.Iniciativa + Number(dexterityModifier),
    defense: Math.min(dexterity + Number(dexterityModifier), wits) + athletics,
  }));
}
export function meritRequirement(c: OtherCharacter, name: string) {
  if (c.edition === 'darkness2' || c.edition === 'forsaken2' || c.edition === 'vigil2' || isRevisedTemplate(c.edition) || c.edition === 'mummy2' || c.edition === 'demon') {
    if (name === 'Gigante' && c.merits.Pequeno) return 'remover Pequeno';
    if (name === 'Pequeno' && c.merits.Gigante) return 'remover Gigante';
    if (!Object.hasOwn(darkness2Merits, name)) return;
    const merit = darkness2Merits[name as keyof typeof darkness2Merits];
    if (!('requires' in merit)) return;
    const requirements = merit.requires as [string, number][];
    const attrs = Object.values(attributeGroups(c)).flat();
    if (!requirements.some(([trait, minimum]) => (attrs.includes(trait)
      ? rating(c, 'attributes', trait) : c.skills[trait] ?? 0) >= minimum)) {
      return requirements.map(([trait, minimum]) => `${darkness1Label(trait)} ${minimum}`).join(' ou ');
    }
    return;
  }
  if (c.edition === 'requiem2' && name === 'Pés Ligeiros') return (c.skills.Esportes ?? 0) < 2 ? 'Esportes 2' : undefined;
  if (!usesDarkness1(c)) return;
  const requires = Object.hasOwn(darkness1Merits, name) ? darkness1Merits[name].requires : undefined;
  if (!requires) return;
  const attrs = Object.values(attributeGroups(c)).flat();
  if (requires.some(group => group.every(([trait, minimum]) =>
    (attrs.includes(trait) ? rating(c, 'attributes', trait) : c.skills[trait] ?? c.merits[trait] ?? 0) >= minimum))) return;
  return requires.map(group => group.map(([trait, minimum]) => `${darkness1Label(trait)} ${minimum}`).join(' e ')).join(' ou ');
}

const meritName = (name: string) => name.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export function customMeritAllowed(c: OtherCharacter, name: string) {
  const key = meritName(name);
  if (!key) return false;
  if (isVigil(c.edition) || isImmortalTemplate(c.edition)) return !Object.keys(requiemMerits(c.edition)).some(merit => meritName(merit) === key || meritName(darkness1Label(merit)) === key);
  if (c.edition === 'darkness2' || c.edition === 'forsaken2') return ![...Object.keys(darkness2Merits), ...Object.keys(vampireMerits)].some(merit => meritName(merit) === key);
  if (!usesDarkness1(c)) return !Object.hasOwn(requiemMerits(c.edition), name);
  const reserved = [...Object.keys(darkness1Merits), ...Object.keys(vampireMerits)];
  return !reserved.some(name => meritName(name) === key || meritName(darkness1Label(name)) === key) &&
    (isMortal(c) || !['medium', 'unseen sense'].includes(key));
}

export function creationIssues(c: OtherCharacter) {
  const errors: string[] = [];
  if (!c.name.trim() || !c.concept.trim()) errors.push('Preencha o nome e o conceito.');
  if (isChangeling(c)) {
    if (!kiths.includes(c.lineage) || !Object.hasOwn(seemings, c.seeming) || !['Seelie', 'Unseelie'].includes(c.faction) || !seelie.includes(c.nature) || !unseelie.includes(c.demeanor)) errors.push('Escolha kith, aparência, corte e os dois Legados.');
  } else {
    if (isRequiem(c) && !favoredAttributes(c).includes(c.favored)) errors.push('Escolha clã e Atributo favorecido com menos de cinco pontos na base humana.');
    if (c.edition === 'forsaken2') {
      if (!c.nature.trim() || !c.demeanor.trim()) errors.push('Defina Sangue e Osso.');
      if (c.aspirations.some(value => !value.trim())) errors.push('Registre as três Aspirações.');
    } else if (c.edition === 'mummy2' || c.edition === 'demon') {
      if (!c.nature.trim() || !c.demeanor.trim()) errors.push(c.edition === 'mummy2' ? 'Defina Equilíbrio e Fardo.' : 'Defina Virtude e Vício.');
      if (c.aspirations.some(value => !value.trim())) errors.push('Registre as três Aspirações.');
    } else if (c.edition === 'geist2') {
      if (!c.nature.trim() || !c.demeanor.trim()) errors.push('Defina Raiz e Florescimento.');
      if (c.aspirations.some(value => !value.trim())) errors.push('Registre as três Aspirações.');
    } else if (c.edition === 'darkness2' || c.edition === 'vigil2' || c.edition === 'awakening2') {
      if (!c.nature.trim() || !c.demeanor.trim()) errors.push('Defina a Virtude e o Vício.');
      if (c.aspirations.some(value => !value.trim())) errors.push('Registre as três Aspirações.');
    } else if (usesDarkness1(c) ? !virtues.includes(c.nature) || !vices.includes(c.demeanor) : !c.nature.trim() || !c.demeanor.trim()) errors.push(usesDarkness1(c) ? 'Escolha Virtude e Vício.' : 'Escolha Máscara e Réquiem.');
    if (c.edition === 'requiem2' && (!c.touchstone.trim() || c.aspirations.some(value => !value.trim()))) errors.push('Registre a Pedra de Toque e as três Aspirações.');
    if (c.edition === 'requiem2' && Array.from({ length: c.merits['Pedras de Toque adicionais'] ?? 0 },
      (_, index) => c.extraTouchstones[index]).some(value => !value?.trim())) errors.push('Registre as Pedras de Toque adicionais compradas com Méritos.');
    if (c.specialties.some(item => !item.name.trim() || !c.skills[item.skill]) ||
        new Set(c.specialties.map(item => `${item.skill}:${item.name.trim().toLowerCase()}`)).size !== 3) errors.push('Registre três Especialidades distintas em Habilidades que você possui.');
  }
  if (c.edition === 'mummy1' || c.edition === 'mummy2') {
    errors.push(...mummyIssues(c.edition, c.immortal));
    const merits = effectiveMerits(c);
    const purchases = c.immortal.experience;
    if (mummyExperienceSpent(c) > mummyExperienceBudget(c.edition) ||
        Object.entries(purchases.merits).some(([name, dots]) => dots && !requiemMerits(c.edition)[name]?.includes(merits[name])) ||
        Object.entries(purchases.pillars).some(([name,dots]) => dots + (c.immortal.pillars[name] ?? 0) > 5)) errors.push('Revise os gastos de experiência e os limites dos traços.');
    if (c.edition === 'mummy1' && ['Culto','Tumba','Status na Guilda'].some(name => !merits[name])) errors.push('Registre pelo menos um ponto em Culto, Tumba e Status na Guilda.');
    if (c.edition === 'mummy2' && (!c.merits.Culto || !c.merits.Tumba)) errors.push('Registre os pontos gratuitos de Culto e Tumba.');
  }
  if (c.edition === 'demon') {
    errors.push(...demonIssues(c.immortal, c.skills, !!c.merits['Múltiplas Agendas']));
    if (c.specialties.some(item => item.skill === c.immortal.coverSpecialty.skill && item.name.trim().toLowerCase() === c.immortal.coverSpecialty.name.trim().toLowerCase())) errors.push('A Especialidade de Cobertura deve ser distinta das outras três.');
  }
  if (c.edition === 'awakening2') errors.push(...mageIssues(c.revised, { resistance: 1 + (c.attributes[c.revised.resistance] ?? 0), occult: c.skills.Ocultismo ?? 0 }));
  if (c.edition === 'geist2') errors.push(...geistIssues(c.revised, c.touchstone));
  if (isVigil(c.edition)) {
    const v = c.vigil;
    if (c.edition === 'slasher') {
      const undertaking = undertakingOf(v.undertaking);
      if (!undertaking?.attributes.includes(v.attribute)) errors.push('Escolha uma Senda e seu Atributo característico.');
      if (undertaking?.attributes.includes(v.attribute) && (c.attributes[v.attribute] ?? 0) > 5 - baseDots(c, 'attributes', v.attribute)) errors.push('Redistribua os pontos acima do limite do Atributo característico.');
      if (new Set(v.skills).size !== 2 || v.skills.some(skill => !undertaking?.skills.includes(skill) || rating(c, 'skills', skill) < 2)) errors.push('Escolha duas Habilidades da Senda com pelo menos dois pontos.');
      if (!c.specialties.some(item => v.skills.includes(item.skill) && item.name.trim())) errors.push('Registre ao menos uma Especialidade em Habilidade da Senda.');
    } else {
      if (v.tier > 1 && (!v.organization.trim() || v.status < 1)) errors.push('Escolha a organização e registre seu Status.');
      if (c.edition === 'vigil1' && (!Object.hasOwn(professions, v.profession) || !professions[v.profession].includes(v.specialtySkill) || !v.specialty.trim() || !c.skills[v.specialtySkill])) errors.push('Escolha a Profissão e sua Especialidade gratuita.');
      if (c.edition === 'vigil2' && (!v.profession.trim() || !c.touchstone.trim() || !c.merits['Treinamento Profissional'])) errors.push('Registre a área de Treinamento Profissional e a Pedra de Toque.');
      if (c.edition === 'vigil2') {
        const training = c.merits['Treinamento Profissional'] ?? 0;
        const trained = v.trainingSkills.slice(0, training >= 3 ? 3 : 2);
        const known = Object.values(skillGroups(c)).flat();
        if (new Set(trained).size !== trained.length || trained.some(name => !known.includes(name))) errors.push('Escolha Habilidades profissionais distintas.');
        if (training >= 3 && (v.trainingSpecialties.some(item => !item.name.trim() || !trained.includes(item.skill) || !rating(c, 'skills', item.skill)) ||
          new Set(v.trainingSpecialties.map(item => `${item.skill}:${item.name.trim().toLowerCase()}`)).size < 2)) errors.push('Registre duas Especialidades do Treinamento Profissional.');
        if (training >= 4 && !trained.includes(v.trainingDot)) errors.push('Escolha a Habilidade que recebe o ponto do Treinamento Profissional.');
      }
      if (c.edition === 'vigil2' && v.tier === 3 && (v.endowments.some(value => !value.trim()) || new Set(v.endowments.map(value => value.trim().toLowerCase())).size < 2)) errors.push('Registre os dois Dons da conspiração.');
    }
  }
  for (const [key, order, groups, budget] of [
    ['attributes', c.attributeOrder, attributeGroups(c), attributeBudget(c)],
    ['skills', c.skillOrder, skillGroups(c), skillBudget(c)],
  ] as const) {
    const valid = order.length === 3 && new Set(order).size === 3 && order.every((group, index) =>
      groups[group]?.reduce((sum, name) => sum + allocationCost(c, key, name), 0) === budget[index]);
    const capped = Object.values(groups).flat().every(name =>
      rating(c, key, name) <= (isMummy(c.edition) && key === 'attributes' && c.immortal.favored === name ? 6 : isChangeling(c) && key === 'attributes' && !(c.bonus.attributes?.[name] ?? 0) ? 4 + baseDots(c, key, name) : 5));
    if (!valid || !capped) errors.push(`Complete as prioridades e a distribuição de ${allocationLabels[key]}.`);
  }
  if (dotSum(c.powers) !== (isMortal(c) || isForsakenEdition(c.edition) ? 0 : 3) || Object.entries(c.powers).some(([name, value]) => value && !allowedPowers(c).includes(name))) errors.push(isChangeling(c) ? 'Distribua os três pontos de Artes.' : 'Distribua os três pontos em Disciplinas permitidas.');
  if (isChangeling(c)) {
    if (dotSum(c.realms) !== 5 || dotSum(c.backgrounds) !== 5) errors.push('Distribua cinco pontos em Reinos e cinco em Antecedentes.');
    if (c.traits.filter(t => t.kind === 'flaw').reduce((sum, item) => sum + item.dots, 0) > 7) errors.push('O crédito de Defeitos está acima do limite de 7.');
    if (c.traits.some(item => Object.hasOwn(changeling2Traits, item.name) &&
      (changeling2Traits[item.name].kind !== item.kind || !changeling2Traits[item.name].dots.includes(item.dots)))) errors.push('Revise o custo de Qualidades e Defeitos.');
    if (spentBonus(c) !== 15) errors.push('Distribua os 15 pontos de bônus, considerando Qualidades e Defeitos.');
  } else {
    if (isRequiem(c) && Object.entries(c.powers).filter(([name]) => requiemClans[c.lineage]?.disciplines.includes(name)).reduce((sum, [, value]) => sum + value, 0) < 2) errors.push('Gaste pelo menos dois pontos nas Disciplinas do clã.');
    if (spentMerits(c) !== meritBudget(c)) errors.push(isForsakenEdition(c.edition)
      ? `Distribua os ${meritBudget(c)} pontos entre Vantagens, Ritos e Instinto Primitivo.`
      : isMortal(c) ? `Distribua os ${meritBudget(c)} pontos em Vantagens e compras do modelo.` : `Distribua os ${meritBudget(c)} pontos entre Méritos e Potência do Sangue.`);
    if (Object.entries(c.merits).some(([name, dots]) => dots > 0 && !requiemMerits(c.edition)[name]?.includes(dots)) ||
        c.customMerits.some(item => !customMeritAllowed(c, item.name))) errors.push('Revise os Méritos.');
    if (usesDarkness1(c)) {
      const languages = c.meritLanguages.map(meritName).filter(Boolean);
      if ((!c.complete && languages.length !== c.meritLanguages.length) || new Set(languages).size !== languages.length) {
        errors.push('Informe um idioma diferente para cada aquisição da Vantagem Idiomas.');
      }
    }
    for (const [name, dots] of Object.entries(effectiveMerits(c))) {
      const requirement = dots > 0 && meritRequirement(c, name);
      if (requirement) errors.push(`${name} exige ${requirement}.`);
    }
    if (c.merits.Altar && (c.faction !== 'Círculo da Anciã' || !c.merits['Status na facção'])) errors.push('Altar exige Status no Círculo da Anciã.');
    if (c.merits['Status na facção'] && !c.faction) errors.push('Status na facção exige escolher uma facção.');
    if ((c.powers.Crúac || c.powers['Feitiçaria Tebana']) && !c.ritual.trim()) errors.push('Registre o ritual de nível inicial.');
  }
  if (isForsakenEdition(c.edition)) {
    const template = c.forsaken;
    const auspice = auspiceOf(c);
    if (!auspice || !tribeOf(c) || !renownNames.includes(template.renown)) errors.push('Escolha Auspício, Tribo e Renome adicional.');
    if (c.edition === 'forsaken2') {
      if (Object.values(forsakenRenown(c)).some(value => value > 2)) errors.push('O Renome inicial não pode passar de dois pontos em uma categoria.');
      if (!auspice?.skills.includes(template.bonusSkill) || (c.skills[template.bonusSkill] ?? 0) >= 5) errors.push('Escolha o círculo grátis de uma Habilidade do Auspício abaixo de cinco.');
      if (!c.touchstone.trim() || !template.boneTouchstone.trim() || !template.kuruth.trim()) errors.push('Registre as duas Pedras de Toque e os gatilhos de Kuruth.');
      const secondMoon = auspice && forsakenRenown(c)[auspice.renown] >= 2;
      if (template.gifts.some((id, slot) => slot === 2 && secondMoon ? Boolean(id)
        : !secondGiftOptions(c, slot).some(power => power.id === id))) errors.push('Escolha as Facetas iniciais conforme Auspício, Tribo e Renome.');
      if (new Set(template.rites).size !== template.rites.length || template.rites.some(id => !forsakenPowers.some(power => power.kind === 'rite' && power.id === id)) ||
        riteCost(template.rites) !== 2 + template.ritePoints) errors.push('Escolha dois círculos em Ritos, mais os círculos comprados com Vantagens.');
    } else {
      const eligible = auspice?.skills.filter(name => (c.skills[name] ?? 0) > 0) ?? [];
      if (eligible.length && (!eligible.includes(template.bonusSkill) || !template.specialty.trim())) errors.push('Escolha a Especialização gratuita de uma Habilidade de Auspício que possui.');
      const gifts = template.classicGifts.slice(0, template.ritualTraining ? 2 : 3);
      if (gifts.some((gift, slot) => !gift.name.trim() || !firstGiftGroups(c, slot).includes(gift.group) || gift.level > classicGiftLimit(c))
          || new Set(gifts.map(gift => gift.name.trim().toLowerCase())).size !== gifts.length) errors.push('Registre os Dons iniciais de listas válidas, respeitando o Renome primário.');
      if ((!template.ritualTraining && template.ritePoints > 0) || template.classicRites.length !== Number(template.ritualTraining) + template.ritePoints ||
          new Set(template.classicRites.map(name => name.trim().toLowerCase())).size !== template.classicRites.length ||
          template.classicRites.some(name => !name.trim())) errors.push('Registre os Ritos de nível 1 obtidos durante a criação.');
    }
  }
  return errors;
}

const prefix = (edition: OtherEdition) => `whitewolf_${edition}_character_v1:`;
export const otherSaveKey = (edition: OtherEdition) =>
  prefix(edition) + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
export function parseOtherCharacter(input: unknown): OtherCharacter {
  if (!input || typeof input !== 'object') throw new Error('Ficha inválida.');
  const raw = input as Record<string, unknown>;
  if (!isOtherEdition(raw.edition) || raw.schemaVersion !== 1) throw new Error('Edição de ficha inválida.');
  const c = newOtherCharacter(raw.edition);
  const text = (value: unknown) => {
    if (typeof value !== 'string' || value.length > 4000) throw new Error('Texto inválido.');
    return value;
  };
  const integer = (value: unknown, min: number, max: number) => {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) throw new Error('Graduação inválida.');
    return value;
  };
  const list = (value: unknown, max: number) => {
    if (!Array.isArray(value) || value.length > max) throw new Error('Lista inválida.');
    return value;
  };
  const ratings = (data: unknown, names: readonly string[], cap: number) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Graduações inválidas.');
    return Object.fromEntries(Object.entries(data).map(([name, value]) => {
      if (!names.includes(name)) throw new Error('Característica desconhecida.');
      return [name, integer(value, 0, cap)];
    }));
  };
  for (const key of ['name', 'concept', 'lineage', 'faction', 'favored', 'nature', 'demeanor', 'seeming', 'house', 'touchstone', 'notes', 'ritual'] as const) c[key] = text(raw[key]);
  c.potency = integer(raw.potency, 1, 3);
  c.vitae = raw.vitae === null ? null : integer(raw.vitae, 1, 12);
  if (isForsakenEdition(c.edition)) {
    if (!raw.forsaken || typeof raw.forsaken !== 'object' || Array.isArray(raw.forsaken)) throw new Error('Modelo Uratha inválido.');
    const t = raw.forsaken as Record<string, unknown>;
    for (const key of ['bonusSkill', 'specialty', 'renown', 'boneTouchstone', 'kuruth'] as const) c.forsaken[key] = text(t[key]);
    c.forsaken.gifts = list(t.gifts, 3).map(text);
    c.forsaken.rites = list(t.rites, 7).map(text);
    c.forsaken.ritePoints = integer(t.ritePoints, 0, c.edition === 'forsaken2' ? 5 : 7);
    c.forsaken.classicGifts = list(t.classicGifts, 3).map(gift => ({name: text(gift?.name), group: text(gift?.group), level: integer(gift?.level, 1, 5)}));
    if (c.forsaken.gifts.length !== 3 || c.forsaken.classicGifts.length !== 3 || typeof t.ritualTraining !== 'boolean') throw new Error('Dons iniciais inválidos.');
    c.forsaken.ritualTraining = t.ritualTraining;
    c.forsaken.classicRites = list(t.classicRites, 8).map(text);
    if (c.vitae !== null) throw new Error('Modelo Uratha inválido.');
  }
  c.step = integer(raw.step, 0, isMortal(c) ? 4 : 5);
  if (isMortal(c) && (c.lineage || c.faction || c.favored || c.ritual || c.potency !== 1 || c.vitae !== null)) throw new Error('Ficha mortal contém características vampíricas.');
  if (typeof raw.complete !== 'boolean') throw new Error('Estado da ficha inválido.');
  c.complete = raw.complete;
  const attr = Object.values(attributeGroups(c)).flat(), skills = Object.values(skillGroups(c)).flat();
  if (raw.changelingSpecialties !== undefined) {
    if (!raw.changelingSpecialties || typeof raw.changelingSpecialties !== 'object' || Array.isArray(raw.changelingSpecialties)) throw new Error('Especialidades inválidas.');
    for (const [name, value] of Object.entries(raw.changelingSpecialties)) {
      if (!isChangeling(c) || ![...attr, ...skills].includes(name)) throw new Error('Característica de especialidade inválida.');
      c.changelingSpecialties[name] = text(value);
    }
  }
  c.attributeOrder = list(raw.attributeOrder, 3).map(text);
  c.skillOrder = list(raw.skillOrder, 3).map(text);
  if (isImmortalTemplate(c.edition) && raw.immortal && typeof raw.immortal === 'object') {
    const t = raw.immortal as Record<string, unknown>;
    for (const key of ['decree','guild','judge','favored','incarnation','agenda','secondAgenda','compromises','firstKey'] as const) c.immortal[key] = text(t[key] ?? '');
    c.immortal.pillars = ratings(t.pillars ?? {}, pillars, 5);
    if (isMummy(c.edition) && t.experience && typeof t.experience === 'object') {
      const xp = t.experience as Record<string, unknown>;
      const options = { attributes: Object.values(attributeGroups(c)).flat(), skills: Object.values(skillGroups(c)).flat(),
        merits: Object.keys(requiemMerits(c.edition)), pillars };
      for (const group of mummyExperienceGroups) c.immortal.experience[group] = ratings(xp[group] ?? {}, options[group], 5);
    }
    c.immortal.sekhem = integer(t.sekhem ?? 10, c.edition === 'mummy1' ? 1 : 8, 10);
    c.immortal.primum = integer(t.primum ?? 1, 1, 4);
    c.immortal.pillarExtra = integer(t.pillarExtra ?? 0, 0, 2);
    for (const key of ['affinities','utterances','covers'] as const) {
      const values = list(t[key] ?? [], key === 'covers' ? 4 : c.immortal[key].length).map(text);
      c.immortal[key] = key === 'covers' && values.length ? values : c.immortal[key].map((_, index) => values[index] ?? '');
    }
    const specialty = t.coverSpecialty as Record<string, unknown> | undefined;
    c.immortal.coverSpecialty = { skill: text(specialty?.skill ?? ''), name: text(specialty?.name ?? '') };
    const powers = list(t.powers ?? [], 4);
    c.immortal.powers = c.immortal.powers.map((_, index) => ({
      name: text(powers[index]?.name ?? ''), kind: text(powers[index]?.kind ?? ''), prerequisite: text(powers[index]?.prerequisite ?? ''),
    }));
    const form = list(t.form ?? [], 4);
    c.immortal.form = c.immortal.form.map((slots, at) => {
      const values = list(form[at] ?? [], slots.length).map(text);
      return slots.map((_, index) => values[index] ?? '');
    });
  }
  if (isRevisedTemplate(c.edition) && raw.revised && typeof raw.revised === 'object') {
    const t = raw.revised as Record<string, unknown>;
    for (const key of ['path','order','resistance','nimbus','tool','burden','burdenAspiration','key','secondTouchstone','companion','remembrance',
      'remembranceTrait','geistVirtue','geistVice','geistTrigger','geistBan','geistBane','geistKey'] as const) c.revised[key] = text(t[key] ?? '');
    c.revised.potency = integer(t.potency, 1, 3);
    c.revised.dots = ratings(t.dots, c.edition === 'awakening2' ? mageArcana : geistHaunts, 3);
    c.revised.geistStats = ratings(t.geistStats ?? {}, geistAttributes, 8);
    const obsessions = list(t.obsessions ?? [], 2).map(text);
    c.revised.obsessions = c.revised.obsessions.map((_, index) => obsessions[index] ?? '');
    for (const key of ['rotes','praxes'] as const) {
      const spells = list(t[key] ?? [], 3);
      c.revised[key] = c.revised[key].map((fallback, index) => {
        const item = spells[index];
        return item ? { name: text(item.name), arcana: text(item.arcana), dots: integer(item.dots, 1, 3) } : fallback;
      });
    }
    if (c.edition === 'geist2') c.revised.ceremonies = list(t.ceremonies ?? [], 10).map(item => ({
      name: text(item?.name), dots: integer(item?.dots, 1, 5),
    }));
  }
  if (isVigil(c.edition) && raw.vigil && typeof raw.vigil === 'object') {
    const v = raw.vigil as Record<string, unknown>;
    for (const key of ['organization','profession','specialtySkill','specialty','undertaking','attribute','role','pastProfession','tell','trainingDot'] as const) c.vigil[key] = text(v[key] ?? c.vigil[key]);
    for (const key of ['endowments','tactics'] as const) {
      const values = list(v[key], key === 'endowments' ? 2 : 3).map(text);
      c.vigil[key] = c.vigil[key].map((_, index) => values[index] ?? '');
    }
    c.vigil.skills = list(v.skills, 2).map(text);
    const trainingSkills = list(v.trainingSkills ?? [], 3).map(text);
    c.vigil.trainingSkills = c.vigil.trainingSkills.map((_, index) => trainingSkills[index] ?? '');
    const trainingSpecialties = list(v.trainingSpecialties ?? [], 2);
    c.vigil.trainingSpecialties = c.vigil.trainingSpecialties.map((_, index) => ({
      skill: text(trainingSpecialties[index]?.skill ?? ''), name: text(trainingSpecialties[index]?.name ?? ''),
    }));
    c.vigil.tier = integer(v.tier, 1, 3);
    c.vigil.status = integer(v.status, 0, 5);
    c.vigil.morality = c.edition === 'vigil1' ? integer(v.morality, 5, 7) : integer(v.morality, 0, 4);
    c.vigil.experienceProfile = integer(v.experienceProfile ?? 0, 0, vigilExperienceProfiles.length - 1);
    if (!['Personagem de jogador','Antagonista','Coadjuvante'].includes(c.vigil.role)) c.vigil.role = 'Personagem de jogador';
  }
  c.extraTouchstones = list(raw.extraTouchstones ?? [], 5).map(text);
  c.aspirations = list(raw.aspirations, 3).map(text);
  c.breakingPoints = list(raw.breakingPoints ?? [], c.edition === 'darkness2' ? 5 : 0).map(text);
  c.specialties = list(raw.specialties, 3).map(item => ({ skill: text(item?.skill), name: text(item?.name) }));
  if (c.aspirations.length !== 3 || c.specialties.length !== 3) throw new Error('Quantidade de Aspirações ou Especialidades inválida.');
  const names = {
    attributes: attr, skills, powers: isMortal(c) || isForsakenEdition(c.edition) ? [] : isChangeling(c) ? arts : [...requiemDisciplines, ...Object.values(covenantArts).flat(), ...requiem2Coils],
    realms: isChangeling(c) ? realms : [], backgrounds: isChangeling(c) ? changelingBackgrounds : [],
    glamour: ['Glamour'], willpower: ['Força de Vontade'],
  };
  for (const key of ['attributes', 'skills', 'powers', 'realms', 'backgrounds'] as const) c[key] = ratings(raw[key], names[key], key === 'attributes' ? 4 : key === 'skills' && isChangeling(c) ? 3 : 5);
  if (isRequiem(c) && !c.complete) c.favored = selectFavoredAttribute(c);
  const meritKeys = isChangeling(c) ? [] : Object.keys(requiemMerits(c.edition));
  c.merits = ratings(raw.merits, usesDarkness1(c) ? [...meritKeys, 'Idioma'] : meritKeys, 5);
  c.meritLanguages = list(raw.meritLanguages ?? [], usesDarkness1(c) ? 7 : 0).map(text);
  if (usesDarkness1(c) && Object.hasOwn(c.merits, 'Idioma')) {
    if (c.meritLanguages.length && c.merits.Idioma) throw new Error('Aquisições de Idiomas duplicadas.');
    if (c.merits.Idioma) c.meritLanguages = Array(c.merits.Idioma).fill('');
    delete c.merits.Idioma;
  }
  if (!raw.bonus || typeof raw.bonus !== 'object' || Array.isArray(raw.bonus)) throw new Error('Bônus inválidos.');
  for (const [key, value] of Object.entries(raw.bonus)) {
    if (!isChangeling(c) || !Object.hasOwn(names, key)) throw new Error('Categoria de bônus inválida.');
    const category = key as Bonus;
    c.bonus[category] = ratings(value, names[category], category === 'glamour' || category === 'willpower' ? 10 : 5);
    if (names[category].some(name => rating(c, category, name) > (category === 'glamour' || category === 'willpower' ? 10 : 5) &&
      !(category === 'attributes' && baseDots(c, category, name) > 1 && !(c.bonus.attributes?.[name] ?? 0)))) throw new Error('Bônus acima do limite.');
  }
  c.customMerits = list(raw.customMerits, isChangeling(c) ? 0 : 20).map(item => ({ name: text(item?.name), dots: integer(item?.dots, 1, 5) }));
  // Older saves could record these book Merits as custom entries.
  if (isRequiem(c)) {
    const catalog = c.edition === 'requiem1' ? requiemMerits(c.edition) : { 'Pés Ligeiros': requiemMerits(c.edition)['Pés Ligeiros'] };
    c.customMerits = c.customMerits.filter(item => {
      const name = Object.keys(catalog).find(name => meritName(name) === meritName(item.name) || meritName(darkness1Label(name)) === meritName(item.name));
      if (!name || c.merits[name] || !catalog[name].includes(item.dots)) return true;
      c.merits[name] = item.dots;
      return false;
    });
  }
  c.traits = list(raw.traits, isChangeling(c) ? 30 : 0).map(item => {
    if (item?.kind !== 'quality' && item?.kind !== 'flaw') throw new Error('Tipo de traço inválido.');
    return { kind: item.kind, name: text(item.name), dots: integer(item.dots, 1, 7) };
  });
  if (c.complete && creationIssues(c).length) throw new Error('A ficha finalizada contém pendências.');
  return c;
}
export function otherLibrary(storage: Storage, edition: OtherEdition) {
  const results: { key: string; name: string; complete: boolean }[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix(edition))) continue;
    try {
      const c = parseOtherCharacter(JSON.parse(storage.getItem(key) ?? 'null'));
      if (c.edition === edition) results.push({ key, name: c.name, complete: c.complete });
    } catch { /* Read the remaining sheets. */ }
  }
  return results;
}
