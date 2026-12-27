import { firstMummyJudge } from '../data/mummyJudges';
import { firstMummySoulPowers } from '../data/mummyPowers';
import { demonCatalogEntry } from '../data/demonCatalog';
import { awakeningLegacies, eleventhQuestionAttainments, eleventhQuestionSkills } from '../data/awakeningLegacies';
import { firstEditionGiftCatalog, firstEditionGifts, firstEditionRiteCatalog } from '../data/forsaken1Powers';
import { ephemeralAttributes, kreweArchetypes, kreweAttributeCaps, kreweMeritCaps, parseKrewe } from './geistKrewe';
import awakeningSpells from '../data/awakening2SpellIndex.json' with { type: 'json' };
import { firstMummyJudgeGrant, demonIssues, immortalMeritCost, mummySecondaryProfiles, isImmortalTemplate, isMummy, mummyDecree, mummyExperienceBudget, mummyExperienceGroups, mummyExperiencePrice, mummyIssues, type MummyExperienceGroup, newImmortalTraits, pillars, type ImmortalEdition } from './immortalTemplates';
import { geistAttributes, geistBurdens, geistCeremonies, geistHaunts, magePaths, geistIssues, hasMageOrder, isRevisedTemplate, mageArcana, mageIssues, mageResistance, newRevisedTraits, revisedMeritCost, type RevisedTemplateEdition } from './revisedTemplates';
import lost2ContractsJson from '../data/lost2Contracts.json' with { type: 'json' };
import { lost2Issues, lost2MeritCost, newLost2Traits, type Lost2ContractEntry } from './lost2';
import promethean2TransJson from '../data/promethean2Transmutations.json' with { type: 'json' };
import { newPromethean2Traits, promethean2Issues, type Promethean2TransmutationEntry } from './promethean2';
import beastPowersJson from '../data/beastPowers.json' with { type: 'json' };
import { beastIssues, beastMeritCost, newBeastTraits, type BeastPowerEntry } from './beast';
import deviantPowersJson from '../data/deviantPowers.json' with { type: 'json' };
import { deviantIssues, newDeviantTraits, type DeviantPowerEntry } from './deviant';
import { hasRevisedExperience, usesExperienceLedger, isVigil, scalableVigilEndowments, newVigilTraits, professions, undertakingOf, vigilExperienceProfiles, vigilExperienceStart, vigilPurchaseGroups, vigilPurchasePrice, type VigilExperienceEntry, type VigilPurchaseGroup, type VigilEdition } from './vigil';
import { auspiceOf, classicGiftLimit, firstGiftGroups, forsakenPowers, forsakenRenown, isForsakenEdition, newForsakenTraits, renownNames, riteCost, secondGiftOptions, skillDot, tribeOf } from './forsaken';
import { revisedMeritCatalog, revisedMeritRequirement } from '../data/darkness2MeritRules';
import { darkness1Label } from '../data/darkness1Labels';
import { darkness1Merits } from '../data/darkness1Merits';
import { changeling2Traits } from '../data/changeling2Traits';
import { attributes as storytellerAttributes } from './v20';

export type OtherEdition = ImmortalEdition | RevisedTemplateEdition | VigilEdition | 'darkness1' | 'darkness2' | 'forsaken1' | 'forsaken2' | 'requiem1' | 'requiem2' | 'changeling2' | 'lost2' | 'promethean2' | 'beast' | 'deviant';
export const otherTitles: Record<OtherEdition, string> = {
  mummy1: 'Múmia: A Maldição — 1ª edição',
  mummy2: 'Múmia: A Maldição — 2ª edição',
  demon: 'Demônio: A Descida',
  awakening2: 'Mago: O Despertar — 2ª edição',
  geist2: 'Geist: Os Devoradores de Pecados — 2ª edição',
  lost2: 'Changeling: Os Perdidos — 2ª edição',
  promethean2: 'Promethean: Os Criados — 2ª edição',
  beast: 'Beast: The Primordial',
  deviant: 'Deviant: The Renegades',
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
export const requiem2Coils = ['Espiral do Ascendente', 'Espiral da Serpe', 'Espiral do Voivoda'];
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
    ...(edition === 'vigil2' ? { 'Treinamento Profissional': [1, 2, 3, 4, 5], Contatos: [1, 2, 3, 4, 5] } : {}),
  };
  if (edition === 'darkness2' || edition === 'forsaken2') {
    const base = Object.fromEntries(Object.entries(revisedMeritCatalog)
      .filter(([, merit]) => edition === 'darkness2' || merit.first < 4670 || merit.first >= 5112).map(([name, merit]) => [name, merit.dots]));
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
    breakingPoints: [] as string[], immortal: newImmortalTraits(), revised: newRevisedTraits(), lost2: newLost2Traits(), promethean2: newPromethean2Traits(), beast: newBeastTraits(), deviant: newDeviantTraits(), forsaken: newForsakenTraits(), vigil: { ...newVigilTraits(), morality: edition === 'vigil1' ? 7 : 4 },
    specialties: ['', '', ''].map(() => ({ skill: '', name: '' })),
    meritDetails: {} as Record<string, string>, meritLanguages: [] as string[], merits: (edition === 'vigil2' ? { 'Treinamento Profissional': 1 } : edition === 'mummy2' ? { Culto: 1, Tumba: 1 } : {}) as Ratings, customMerits: [] as { name: string; dots: number }[],
    traits: [] as { kind: 'quality' | 'flaw'; name: string; dots: number }[],
    bonus: {} as Partial<Record<Bonus, Ratings>>, potency: 1, vitae: null as number | null, ritual: '', coilMystery: '',
    step: 0, complete: false,
  };
}
export type OtherCharacter = ReturnType<typeof newOtherCharacter>;
export const isLost2 = (c: OtherCharacter) => c.edition === 'lost2';
export const isPromethean2 = (c: OtherCharacter) => c.edition === 'promethean2';
export const isBeast = (c: OtherCharacter) => c.edition === 'beast';
export const isDeviant = (c: OtherCharacter) => c.edition === 'deviant';
export const isMortal = (c: OtherCharacter) => c.edition === 'darkness1' || c.edition === 'darkness2' || isVigil(c.edition) || isRevisedTemplate(c.edition) || isImmortalTemplate(c.edition) || isLost2(c) || isPromethean2(c) || isBeast(c) || isDeviant(c);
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
    const secondary = c.edition === 'mummy2' && c.immortal.secondaryProfile;
    return 1 + heritage + Number(awakened || (secondary ? mummySecondaryProfiles[secondary]?.favored === name : mummy));
  }
  if (key === 'glamour' || key === 'willpower') return seemings[c.seeming]?.[key === 'glamour' ? 0 : 1] ?? 0;
  return 0;
}
export const hasChangelingTrait = (c: OtherCharacter, kind: 'quality' | 'flaw', name: string) =>
  isChangeling(c) && c.traits.some(trait => trait.kind === kind && trait.name === name);

export function rating(c: OtherCharacter, key: Bonus, name: string, includeExperience = true) {
  if (key === 'attributes' && name === 'Aparência' && hasChangelingTrait(c, 'flaw', 'Desfigurado')) return 0;
  const allocation = key === 'glamour' || key === 'willpower' ? 0 : (key === 'attributes' && c.edition === 'slasher' ? Math.min(c[key][name] ?? 0, 5 - baseDots(c, key, name)) : c[key][name] ?? 0) + (key === 'skills' ? skillDot(c, name) + Number(c.edition === 'awakening2' && name === 'Ocultismo' &&
    hasMageOrder(c.revised.order) && (c.skills[name] ?? 0) < 5) + Number(
    c.edition === 'vigil2' && (includeExperience ? vigilPurchasedRating(c, 'merits', 'Treinamento Profissional', c.merits['Treinamento Profissional'] ?? 0) : c.merits['Treinamento Profissional'] ?? 0) >= 4 &&
    c.vigil.trainingDot === name && c.vigil.trainingSkills.includes(name)) : 0);
  const xp = isMummy(c.edition) && (key === 'attributes' || key === 'skills') ? c.immortal.experience[key][name] ?? 0 : 0;
  const created = baseDots(c, key, name) + allocation + (c.bonus[key]?.[name] ?? 0) + xp;
  return includeExperience && usesExperienceLedger(c.edition) && (key === 'attributes' || key === 'skills' || key === 'powers')
    ? vigilPurchasedRating(c, key === 'powers' ? 'power' : key, name, created) : created;
}
export function allowedPowers(c: OtherCharacter) {
  if (isMortal(c) || isForsakenEdition(c.edition)) return [];
  if (isChangeling(c)) return arts;
  const restricted = effectiveMerits(c)['Status na facção'] > 0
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
    - (c.edition === 'mummy2' && !c.immortal.secondaryProfile ? Number(!!c.merits.Culto) + Number(!!c.merits.Tumba) : 0)
    + vigilStatusCost(c)
    + (isRevisedTemplate(c.edition) ? revisedMeritCost(c.revised) : 0)
    + (isLost2(c) ? lost2MeritCost(c.lost2) : 0)
    + (isBeast(c) ? beastMeritCost(c.beast) : 0)
    - (c.edition === 'slasher' && ['Incomum', 'Mutante'].includes(c.vigil.undertaking) ? (c.merits['Senso de Direção'] ?? 0) : 0)
    - (c.edition === 'vigil2' && c.merits['Treinamento Profissional'] ? 1 : 0)
    + (isForsakenEdition(c.edition) ? c.forsaken.ritePoints : 0);
}
export const meritBudget = (c: OtherCharacter) => usesDarkness1(c) || (isMortal(c) && !isRevisedTemplate(c.edition) && !isImmortalTemplate(c.edition) && !isLost2(c) && !isPromethean2(c) && !isBeast(c) && !isDeviant(c)) ? 7 : c.edition === 'mummy2' && c.immortal.secondaryProfile && !mummySecondaryProfiles[c.immortal.secondaryProfile]?.favored ? 7 : 10;
export function spentBonus(c: OtherCharacter) {
  return (Object.keys(changelingCosts) as Bonus[]).reduce((sum, key) => sum + dotSum(c.bonus[key] ?? {}) * changelingCosts[key], 0)
    + c.traits.filter(t => t.kind === 'quality').reduce((sum, t) => sum + t.dots, 0)
    - c.traits.filter(t => t.kind === 'flaw').reduce((sum, t) => sum + t.dots, 0);
}
export function vigilPurchasedRating(c: OtherCharacter, group: VigilPurchaseGroup, name: string, base: number) {
  return c.vigil.experience.reduce((value, item) =>
    item.type === 'purchase' && item.group === group && item.name === name ? item.target : value, base);
}

export function vigilSpecialties(c: OtherCharacter) {
  return [...c.specialties, ...c.vigil.experience.flatMap(item =>
    item.type === 'purchase' && item.group === 'specialty' ? [{ skill: item.name, name: item.detail }] : [])];
}

export function vigilEndowments(c: OtherCharacter) {
  const rated = c.edition === 'vigil2' && c.vigil.tier === 3 ? scalableVigilEndowments[c.vigil.organization] : '';
  return [...(rated ? [`${rated} ${vigilPurchasedRating(c, 'endowmentRating', rated, 2)}`] : []),
    ...c.vigil.endowments.filter(Boolean), ...c.vigil.experience.flatMap(item =>
    item.type === 'purchase' && item.group === 'endowment' ? [item.detail] : [])];
}

export function effectiveMerits(c: OtherCharacter): Ratings {
  if (usesExperienceLedger(c.edition)) {
    const merged = { ...c.merits };
    if (c.edition === 'mummy2' && c.immortal.secondaryProfile === 'Eterno') merged.Relíquia = (merged.Relíquia ?? 0) + 1;
    if (isMummy(c.edition)) for (const [name, dots] of Object.entries(c.immortal.experience.merits)) merged[name] = (merged[name] ?? 0) + dots;
    for (const entry of c.vigil.experience) if (entry.type === 'purchase' && entry.group === 'merits') merged[entry.name] = entry.target;
    return merged;
  }
  if (!isMummy(c.edition)) return c.merits;
  const merged = { ...c.merits };
  for (const [name, dots] of Object.entries(c.immortal.experience.merits)) merged[name] = (merged[name] ?? 0) + dots;
  return merged;
}

const lostWillpower = (c: OtherCharacter) => c.vigil.experience.reduce((total, item) => total +
  (item.type !== 'purchase' ? 0 : item.group === 'willpowerLoss' ? 1 : item.group === 'willpowerRestore' ? -1 : 0), 0);

const mageLegacy = (c: OtherCharacter) => c.vigil.experience.find(
  (item): item is Extract<VigilExperienceEntry, { type: 'purchase' }> => item.type === 'purchase' && item.group === 'legacy');
const mageRuling = (c: OtherCharacter, arcana: string) => !!magePaths[c.revised.path]?.ruling.includes(arcana) || mageLegacy(c)?.affinity === arcana;

const requiemScales: Record<string, [number, number]> = {
  'Condicionamento para Vigília Diurna': [0, 1], 'Banho de Proteção Epidérmica': [0, 5], 'Tratamento por Enxerto': [0, 4],
  'Dose de Vitae Aprimorada': [1, 4], 'Dádiva dos Sentidos dos Membros': [1, 2], 'Remoção Cirúrgica do Coração': [1, 5],
  'Ritual de Purificação do Sangue': [2, 1], 'Recompensa da Lealdade': [2, 3], 'Abraço em Massa': [2, 5], 'Revigoramento Sanguíneo': [2, 2],
};

export function chosenCoil(c: OtherCharacter) {
  return c.coilMystery || requiem2Coils.find(coil => c.powers[coil] > 0) || '';
}

const requiemDevotions: Record<string, { cost: number; prerequisites: Ratings }> = {
  'Corpo de Vontade': { cost: 2, prerequisites: { Resiliência: 3, Ímpeto: 1 } },
  'Cadeia de Comando': { cost: 2, prerequisites: { Dominação: 3, Ímpeto: 1 } },
  'Manto da Reunião': { cost: 2, prerequisites: { Ofuscação: 5 } },
  Condicionamento: { cost: 2, prerequisites: { Dominação: 4 } },
  'Contaminação Cruzada': { cost: 1, prerequisites: { Majestade: 1, Pesadelo: 1 } },
  'Culto da Personalidade': { cost: 4, prerequisites: { Majestade: 4, Ímpeto: 3 } },
  Encantamento: { cost: 2, prerequisites: { Majestade: 4, Ofuscação: 2 } },
  'Aura Debilitante': { cost: 3, prerequisites: { Majestade: 1, Resiliência: 1 } },
  'Sepultura Profana': { cost: 1, prerequisites: { Metamorfose: 1, Pesadelo: 1 } },
  'Força da Natureza': { cost: 5, prerequisites: { Metamorfose: 4, Resiliência: 4, Ímpeto: 2 } },
  'Vigilância da Gárgula': { cost: 1, prerequisites: { Auspícios: 1, Resiliência: 2 } },
  'Vigilância da Gárgula (Estátua)': { cost: 4, prerequisites: { Auspícios: 1, Resiliência: 2, Metamorfose: 5 } },
  'Resquício de Medo': { cost: 2, prerequisites: { Celeridade: 2, Pesadelo: 2 } },
  'Marcha Irrefreável': { cost: 4, prerequisites: { Resiliência: 5, Ímpeto: 3 } },
  'Visão Acelerada': { cost: 1, prerequisites: { Auspícios: 1, Celeridade: 1 } },
  'Salão da Razão': { cost: 3, prerequisites: { Animalismo: 4, Resiliência: 2 } },
  Tumulto: { cost: 5, prerequisites: { Animalismo: 4, Majestade: 5 } },
  'Visão Compartilhada': { cost: 2, prerequisites: { Auspícios: 4, Dominação: 1 } },
  'Romper o Véu': { cost: 2, prerequisites: { Auspícios: 2, Ímpeto: 1 } },
  'Servo Resistente': { cost: 2, prerequisites: { Dominação: 3, Resiliência: 1 } },
  'Subjugar a Besta Menor': { cost: 3, prerequisites: { Animalismo: 4, Dominação: 2 } },
  'Convocação (Dominação)': { cost: 2, prerequisites: { Dominação: 4 } },
  'Convocação (Majestade)': { cost: 2, prerequisites: { Majestade: 4 } },
  'Pesadelo Brutal do Sol': { cost: 4, prerequisites: { Pesadelo: 5, Resiliência: 2 } },
  'Toque da Privação': { cost: 3, prerequisites: { Ofuscação: 4, Dominação: 2 } },
  'Familiar Imortal': { cost: 1, prerequisites: { Animalismo: 2, Resiliência: 2 } },
  'Sonho Erótico': { cost: 2, prerequisites: { Majestade: 2, Pesadelo: 2 } },
  'O Desejo': { cost: 2, prerequisites: { Celeridade: 2, Majestade: 4, Ímpeto: 2 } },
  'Enxurrada de Vermes': { cost: 4, prerequisites: { Animalismo: 3, Celeridade: 2, Ímpeto: 2 } },
  'Presença Espectral': { cost: 2, prerequisites: { Ofuscação: 3, Pesadelo: 1 } },
};

const requiemRituals = {
  Crúac: [
    ['Dores de Prosérpina', 'Rigor Mortis'], ['Cheval', 'A Vitae da Hidra'],
    ['Desvio da Ruína de Madeira', 'Toque da Morrigan'],
    ['Preço do Sangue', 'Vitae Obstinada', 'Praga do Sangue', 'Alimentar a Anciã'],
  ],
  'Feitiçaria Tebana': [
    ['Flagelo de Sangue', 'Relicário de Vitae', 'Seduções do Pecado'], ['Maldição de Babel', 'Praga do Mentiroso'],
    ['Maldição do Desespero'], ['Dádiva de Lázaro', 'Estigmas'], ['Transubstanciação'],
  ],
};

function availableRequiemRituals(c: OtherCharacter, free: boolean) {
  if (!(effectiveMerits(c)['Status na facção'] > 0)) return [];
  const path = c.faction === 'Círculo da Anciã' ? 'Crúac' : c.faction === 'Lancea et Sanctum' ? 'Feitiçaria Tebana' : null;
  if (!path) return [];
  const dots = rating(c, 'powers', path);
  const purchased = c.vigil.experience.flatMap(entry =>
    entry.type === 'purchase' && (entry.group === 'ritual' || entry.group === 'freeRitual') ? [entry] : []);
  if (free && dots <= Number(Boolean(c.ritual.trim())) + purchased.filter(entry => entry.group === 'freeRitual').length) return [];
  return requiemRituals[path].slice(0, dots).flat().filter(name =>
    meritName(name) !== meritName(c.ritual) && !purchased.some(entry => entry.name === name));
}

export function evolvedKrewe(c: OtherCharacter) {
  const krewe = c.revised.krewe;
  const merits = { 'Lugar Seguro': 1, ...Object.fromEntries(krewe.merits.map(item =>
    [item.name, item.dots + Number(item.name === 'Lugar Seguro')])) };
  for (const name of Object.keys(kreweMeritCaps)) merits[name] = vigilPurchasedRating(c, 'kreweMerit', name, merits[name] ?? 0);
  return {
    ...krewe,
    esotery: vigilPurchasedRating(c, 'esotery', 'Esoteria', 1),
    attributes: ephemeralAttributes.map((name, index) => vigilPurchasedRating(c, 'kreweAttribute', name, krewe.attributes[index])),
    merits: Object.entries(merits).filter(([, dots]) => dots > 0)
      .map(([name, dots]) => ({ name, dots: dots - Number(name === 'Lugar Seguro') })),
    learnedCeremonies: learnedExperienceTraits(c, 'kreweRitual'),
  };
}

function classicRelatedGifts(c: OtherCharacter) {
  return new Set([...firstGiftGroups(c, 0), ...firstGiftGroups(c, 1), 'Pai Lobo', 'Mãe Luna']);
}

const classicGiftRenown = (c: OtherCharacter) => [auspiceOf(c)?.renown, tribeOf(c)?.renown].filter(Boolean);
const classicRitualRating = (c: OtherCharacter) => vigilPurchasedRating(c, 'ritualTraining', 'Rituais', Number(c.forsaken.ritualTraining));

function classicGiftOptions(c: OtherCharacter, free: boolean) {
  const related = classicRelatedGifts(c);
  const experience = c.vigil.experience;
  const initial = c.forsaken.classicGifts.slice(0, c.forsaken.ritualTraining ? 2 : 3).map(item => item.name);
  const known = new Set([...initial, ...learnedExperienceTraits(c, 'classicGift'), ...learnedExperienceTraits(c, 'classicFreeGift')]);
  const limit = Math.max(0, ...classicGiftRenown(c).map(name => vigilPurchasedRating(c, 'renown', name!, forsakenRenown(c)[name!] ?? 0)));
  return firstEditionGiftCatalog.filter(gift => {
    if (known.has(gift.name) || (!related.has(gift.group) && /Lua (Cheia|Crescente|Gibosa|Nova)|Meia-Lua/.test(gift.group))) return false;
    if (!free) return gift.level <= limit;
    if (!related.has(gift.group)) return false;
    const earned = experience.filter(entry => entry.type === 'purchase' && entry.group === 'renown' && entry.target === gift.level).length;
    const spent = experience.filter(entry => entry.type === 'purchase' && entry.group === 'classicFreeGift' && entry.target === gift.level).length;
    return earned > spent;
  }).map(gift => gift.name);
}

export function learnedDemonEmbeds(c: OtherCharacter) {
  return [
    ...c.immortal.powers.filter(entry => entry.name.trim() && entry.kind !== 'Exploração').map(entry => entry.name),
    ...c.vigil.experience.flatMap(entry => entry.type === 'purchase' && entry.group === 'embed' && entry.name === 'Embutido' ? [entry.detail] : []),
  ];
}

export function vigilPurchaseOptions(c: OtherCharacter, group: VigilPurchaseGroup) {
  if (c.edition === 'forsaken1') {
    if (group === 'ritualTraining') return ['Rituais'];
    if (group === 'morality') return ['Harmonia'];
    if (group === 'classicGift' || group === 'classicFreeGift') return classicGiftOptions(c, group === 'classicFreeGift');
    if (group === 'ritual' || group === 'classicFreeRite') {
      const known = new Set([...c.forsaken.classicRites, ...learnedExperienceTraits(c, 'ritual'), ...learnedExperienceTraits(c, 'classicFreeRite')]);
      return Object.entries(firstEditionRiteCatalog).filter(([name, dots]) => !known.has(name) && dots <= classicRitualRating(c) &&
        (group !== 'classicFreeRite' || (dots > Number(c.forsaken.ritualTraining) && !c.vigil.experience.some(entry =>
          entry.type === 'purchase' && entry.group === 'classicFreeRite' && entry.target === dots)))).map(([name]) => name);
    }
  }
  if (c.edition === 'geist2' && c.revised.krewe.name.trim()) {
    if (group === 'esotery') return ['Esoteria'];
    if (group === 'kreweAttribute') return [...ephemeralAttributes];
    if (group === 'kreweMerit') return Object.keys(kreweMeritCaps);
    if (group === 'kreweRitual') return Object.keys(geistCeremonies).filter(name =>
      !(kreweArchetypes[c.revised.krewe.archetype] ?? []).includes(name) && !learnedExperienceTraits(c, 'kreweRitual').includes(name));
  }
  if (group === 'willpowerLoss' && (hasRevisedExperience(c.edition) || c.edition === 'forsaken1') &&
    rating(c, 'attributes', 'Determinação') + rating(c, 'attributes', 'Autocontrole') > lostWillpower(c)) return ['Força de Vontade'];
  if (group === 'willpowerRestore' && (hasRevisedExperience(c.edition) || c.edition === 'forsaken1') && lostWillpower(c) > 0) return ['Força de Vontade'];
  if (group === 'attributes') return Object.values(attributeGroups(c)).flat();
  if (group === 'skills' || group === 'specialty') return Object.values(skillGroups(c)).flat()
    .filter(name => group === 'skills' || rating(c, 'skills', name) > 0);
  if (group === 'merits') return Object.keys(requiemMerits(c.edition)).filter(name => name !== 'Idioma');
  if (group === 'morality') {
    const name = { requiem2: 'Humanidade', awakening2: 'Sabedoria', mummy2: c.immortal.secondaryProfile ? 'Integridade' : '', darkness2: 'Integridade', vigil2: 'Integridade' }[c.edition as string];
    return name ? [name] : hasRevisedExperience(c.edition) || c.edition === 'mummy1' ? [] : ['Moralidade'];
  }
  if (group === 'power') {
    if (c.edition === 'requiem2') return [...new Set([...allowedPowers(c), ...Object.keys(c.powers).filter(name => c.powers[name] > 0)])];
    if (c.edition === 'awakening2') return mageArcana;
    if (c.edition === 'geist2') return geistHaunts;
  }
  if (group === 'potency' && c.edition === 'mummy2' && mummySecondaryProfiles[c.immortal.secondaryProfile]?.favored) return ['Sekhem'];
  if (group === 'potency') return [{ requiem2: 'Potência do Sangue', forsaken1: 'Instinto Primitivo', forsaken2: 'Instinto Primitivo', awakening2: 'Gnose',
    geist2: 'Sinergia', demon: 'Primum' }[c.edition as string]].filter((name): name is string => !!name);
  if (group === 'tactic' && c.edition === 'vigil1') return ['Tática'];
  if (group === 'legacy' && c.edition === 'awakening2' && !mageLegacy(c) && evolvedPotency(c) >= 2) return ['Legado'];
  if (group === 'attainment' && c.edition === 'awakening2' && mageLegacy(c)) return ['Dote'];
  if (group === 'affinity' && isMummy(c.edition) && !c.immortal.secondaryProfile) return ['Afinidade'];
  if (group === 'utterance' && isMummy(c.edition) && !c.immortal.secondaryProfile) return ['Elocução'];
  if (group === 'pillar' && isMummy(c.edition) && !c.immortal.secondaryProfile) return [...pillars];
  if (group === 'memory' && c.edition === 'mummy2' && !c.immortal.secondaryProfile) return ['Memória'];
  if (group === 'cover' && c.edition === 'demon') return c.immortal.covers.filter(name =>
    name.trim() && c.immortal.covers.filter(cover => cover === name).length === 1);
  if (group === 'embed' && c.edition === 'demon') return ['Embutido', 'Exploração'];
  if (group === 'renown' && isForsakenEdition(c.edition)) return renownNames;
  if ((group === 'praxis' || group === 'freePraxis') && c.edition === 'awakening2') {
    const gained = learnedExperienceTraits(c, 'freePraxis');
    if (group === 'freePraxis' && evolvedPotency(c) - c.revised.potency <= gained.length) return [];
    const known = new Set([...c.revised.praxes.map(item => item.name), ...gained, ...learnedExperienceTraits(c, 'praxis')].map(meritName));
    return awakeningSpells.filter(spell =>
      !known.has(meritName(spell.name)) && vigilPurchasedRating(c, 'power', spell.arcana, c.revised.dots[spell.arcana] ?? 0) >= spell.dots)
      .map(spell => spell.name);
  }
  if ((group === 'facet' || group === 'renownFacet') && c.edition === 'forsaken2') {
    const prior = c.vigil.experience;
    const owned = forsakenPowers.filter(power => c.forsaken.gifts.includes(power.id) ||
      prior.some(item => item.type === 'purchase' && ['facet', 'renownFacet'].includes(item.group) && item.name === power.name));
    return forsakenPowers.filter(power => {
      if (power.kind !== 'shadow' && power.kind !== 'wolf' || !power.renown || owned.includes(power)) return false;
      const base = forsakenRenown(c)[power.renown] ?? 0;
      if (group === 'facet') return vigilPurchasedRating(c, 'renown', power.renown, base) > 0;
      const unlocked = power.kind === 'wolf' || owned.some(entry => entry.group === power.group);
      const earned = prior.filter(item => item.type === 'purchase' && item.group === 'renown' && item.name === power.renown).length;
      const used = prior.filter(item => item.type === 'purchase' && item.group === 'renownFacet' &&
        forsakenPowers.some(facet => facet.name === item.name && facet.renown === power.renown)).length;
      return unlocked && earned > used;
    }).map(power => power.name);
  }
  if (c.edition === 'requiem2' && group === 'scale' && c.faction === 'Ordo Dracul' && effectiveMerits(c)['Status na facção'] > 0) {
    return Object.keys(requiemScales).filter(name => !learnedExperienceTraits(c, 'scale').includes(name));
  }
  if (c.edition === 'requiem2' && group === 'devotion') return Object.entries(requiemDevotions)
    .filter(([name, { prerequisites }]) => Object.entries(prerequisites).every(([discipline, dots]) =>
      rating(c, 'powers', discipline) >= dots) && !learnedExperienceTraits(c, 'devotion').includes(name))
    .map(([name]) => name);
  if (c.edition === 'requiem2' && (group === 'ritual' || group === 'freeRitual')) return availableRequiemRituals(c, group === 'freeRitual');
  if (group === 'ritual' && c.edition === 'forsaken2') return forsakenPowers.filter(power =>
    power.kind === 'rite' && !c.forsaken.rites.includes(power.id)).map(power => power.name);
  if (group === 'ritual' && c.edition === 'geist2') return Object.keys(geistCeremonies).filter(name => !c.revised.ceremonies.some(item => item.name === name));
  if (group === 'endowmentRating' && c.edition === 'vigil2' && c.vigil.tier === 3 && c.vigil.status > 0) {
    const rated = scalableVigilEndowments[c.vigil.organization];
    return rated ? [rated] : [];
  }
  if (group === 'endowment') return isVigil(c.edition) && c.vigil.tier === 3 && c.vigil.status > 0 ? ['Dom'] : [];
  return [];
}

export function evolvedPotency(c: OtherCharacter) {
  const name = vigilPurchaseOptions(c, 'potency')[0];
  if (!name) return c.potency;
  const initial = c.edition === 'mummy2' && c.immortal.secondaryProfile ? c.immortal.sekhem : c.edition === 'demon' ? c.immortal.primum : isRevisedTemplate(c.edition) ? c.revised.potency : c.potency;
  return vigilPurchasedRating(c, 'potency', name, initial);
}

export function vigilPurchaseTargets(c: OtherCharacter, group: VigilPurchaseGroup, name: string) {
  if (group === 'classicGift' || group === 'classicFreeGift') {
    const level = firstEditionGiftCatalog.find(gift => gift.name === name)?.level;
    return level ? [level] : [];
  }
  if (group === 'classicFreeRite') return firstEditionRiteCatalog[name] ? [firstEditionRiteCatalog[name]] : [];
  if (group === 'ritualTraining') return classicRitualRating(c) < 5 ? [classicRitualRating(c) + 1] : [];
  if (group === 'esotery' || group === 'kreweAttribute' || group === 'kreweMerit') {
    const krewe = evolvedKrewe(c);
    const current = group === 'esotery' ? krewe.esotery : group === 'kreweAttribute' ? krewe.attributes[ephemeralAttributes.indexOf(name as typeof ephemeralAttributes[number])]
      : (krewe.merits.find(item => item.name === name)?.dots ?? 0) + Number(name === 'Lugar Seguro');
    const maximum = group === 'esotery' ? 10 : group === 'kreweAttribute' ? kreweAttributeCaps[krewe.esotery - 1] : kreweMeritCaps[name];
    return current < maximum ? [current + 1] : [];
  }
  if (group === 'attributes' || group === 'skills') {
    const current = rating(c, group, name);
    const limit = c.edition === 'awakening2' ? Math.max(5, evolvedPotency(c)) : 5;
    return current < limit ? [current + 1] : [];
  }
  if (group === 'merits') return (requiemMerits(c.edition)[name] ?? []).filter(value => value > (effectiveMerits(c)[name] ?? 0)).slice(0, 1);
  if (group === 'endowmentRating') {
    const current = vigilPurchasedRating(c, group, name, 2);
    return current < 5 ? [current + 1] : [];
  }
  if (group === 'attainment') {
    const rank = 2 + c.vigil.experience.filter(item => item.type === 'purchase' && item.group === 'attainment').length;
    return rank <= 5 ? [rank] : [];
  }
  if (group === 'potency') return evolvedPotency(c) < (c.edition === 'mummy2' ? 5 : 10) ? [evolvedPotency(c) + 1] : [];
  if (group === 'pillar' || group === 'cover' || group === 'memory') {
    const initial = group === 'pillar' ? (c.immortal.pillars[name] ?? 0) + (c.immortal.experience.pillars[name] ?? 0)
      : group === 'cover' ? 7 : 3;
    const current = vigilPurchasedRating(c, group, name, initial);
    return current < (group === 'pillar' ? 5 : 10) ? [current + 1] : [];
  }
  if (group === 'renown') {
    const current = vigilPurchasedRating(c, group, name, forsakenRenown(c)[name] ?? 0);
    return current < 5 ? [current + 1] : [];
  }
  if (group === 'power') {
    const base = c.edition === 'requiem2' ? c.powers[name] : c.revised.dots[name];
    const current = vigilPurchasedRating(c, group, name, base ?? 0);
    const gnosis = evolvedPotency(c);
    const ruling = mageRuling(c, name);
    const cap = c.edition === 'requiem2' && requiem2Coils.includes(name) && name !== chosenCoil(c)
      ? Math.min(5, effectiveMerits(c)['Status na facção'] ?? 0) : c.edition === 'awakening2' ? ruling ? Math.min(5, 3 + Math.floor((gnosis - 1) / 2)) : gnosis < 2 ? 2 : gnosis < 4 ? 3 : gnosis < 6 ? 4 : 5 : 5;
    return current < cap ? [current + 1] : [];
  }
  if (group === 'morality') {
    const starting = c.edition === 'mummy2' && c.immortal.secondaryProfile ? mummySecondaryProfiles[c.immortal.secondaryProfile]?.integrity ?? 7
      : hasRevisedExperience(c.edition) || c.edition === 'forsaken1' ? 7 : c.vigil.morality;
    const current = vigilPurchasedRating(c, group, name, starting);
    return current < (c.edition === 'slasher' ? 4 : 10) ? [current + 1] : [];
  }
  if (group === 'praxis' || group === 'ritual') {
    if (c.vigil.experience.some(item => item.type === 'purchase' && item.group === group && item.name === name) ||
      group === 'praxis' && c.revised.praxes.some(item => item.name === name)) return [];
  }
  return [1];
}

export function vigilAdvancement(c: OtherCharacter) {
  if (!usesExperienceLedger(c.edition)) throw new Error('Ficha sem registro de evolução.');
  const edition = c.edition;
  const initial = isMummy(edition) && !c.immortal.secondaryProfile ? mummyExperienceBudget(edition) - mummyExperienceSpent(c)
    : edition === 'mummy2' && mummySecondaryProfiles[c.immortal.secondaryProfile]?.favored ? 10 : 0;
  const balances = { ...(isVigil(edition) ? vigilExperienceStart(edition, c.vigil) : { regular: initial, practical: 0 }), arcane: 0, special: 0, krewe: 0 };
  let beats = 0, arcaneBeats = 0, specialBeats = 0, kreweBeats = 0;
  const prior: VigilExperienceEntry[] = [];
  const history: { label: string; points: number; practical: boolean; beats?: boolean; arcane?: number; special?: boolean; krewe?: number; synergy?: number }[] = [];
  for (const item of c.vigil.experience) {
    const pool = item.practical ? 'practical' : 'regular';
    if (item.practical && edition !== 'vigil1') throw new Error('Experiência Prática é exclusiva de Vigília 1ª edição.');
    if (item.special && edition !== 'demon' && edition !== 'mummy2' && edition !== 'geist2') throw new Error('Reserva especial indisponível nesta edição.');
    if (item.type === 'award') {
      if (item.krewe && (edition !== 'geist2' || item.special || item.arcane)) throw new Error('Reserva da Krewe indisponível.');
      const threshold = item.players === undefined ? 5 : 5 * item.players;
      if (item.players !== undefined && (edition !== 'geist2' || !item.beats || !Number.isInteger(item.players) || item.players < 1 || item.players > 20)) {
        throw new Error('Informe de 1 a 20 jogadores para a reserva coletiva de Atos.');
      }
      if (!Number.isSafeInteger(item.points) || item.points < 1 || item.points > 10000 || !item.note.trim()) throw new Error('Informe a quantidade e a origem da experiência.');
      if (item.beats) {
        if (!hasRevisedExperience(edition) || item.practical) throw new Error('A ficha não usa Atos nesta reserva.');
        if (item.krewe) {
          kreweBeats += item.points;
          balances.krewe += Math.floor(kreweBeats / threshold);
          kreweBeats %= threshold;
        } else if (item.special) {
          specialBeats += item.points;
          balances.special += Math.floor(specialBeats / threshold);
          specialBeats %= threshold;
        } else if (item.arcane) {
          if (edition !== 'awakening2') throw new Error('Atos Arcanos exigem Despertar 2ª edição.');
          arcaneBeats += item.points;
          balances.arcane += Math.floor(arcaneBeats / 5);
          arcaneBeats %= 5;
        } else {
          beats += item.points;
          balances.regular += Math.floor(beats / threshold);
          beats %= threshold;
        }
      } else {
        if (item.arcane && (edition !== 'awakening2' || item.practical)) throw new Error('Reserva de Experiências Arcanas indisponível.');
        balances[item.krewe ? 'krewe' : item.special ? 'special' : item.arcane ? 'arcane' : pool] += item.points;
      }
      history.push({ label: item.note, points: item.points, practical: item.practical, beats: item.beats, arcane: item.arcane ? item.points : undefined, special: item.special, krewe: item.krewe ? item.points : undefined });
    } else {
      const sheet = { ...c, vigil: { ...c.vigil, experience: prior } };
      if (!vigilPurchaseOptions(sheet, item.group).includes(item.name) || !vigilPurchaseTargets(sheet, item.group, item.name).includes(item.target)) {
        throw new Error('Característica indisponível ou graduação já atingida.');
      }
      if (item.practical && !['skills', 'merits', 'endowment', 'tactic'].includes(item.group)) throw new Error('Experiência Prática compra Habilidades, Vantagens e Dons.');
      let current = 0;
      let title = item.name;
      if (item.group === 'attributes' || item.group === 'skills') current = rating(sheet, item.group, item.name);
      if (item.group === 'merits') {
        current = effectiveMerits(sheet)[item.name] ?? 0;
        const requirement = meritRequirement(sheet, item.name, true);
        if (requirement) throw new Error(`Requisito: ${requirement}.`);
        if (edition === 'vigil2' && item.name === 'Treinamento Profissional' && item.target === 3) {
          const trained = c.vigil.trainingSkills;
          const options = Object.values(skillGroups(c)).flat();
          if (new Set(trained).size !== 3 || trained.some(name => !options.includes(name)) ||
            c.vigil.trainingSpecialties.some(specialty => !specialty.name.trim() || !trained.includes(specialty.skill) || rating(sheet, 'skills', specialty.skill) < 1) ||
            new Set(c.vigil.trainingSpecialties.map(specialty => specialty.skill + ':' + meritName(specialty.name))).size !== 2) {
            throw new Error('Escolha a terceira Habilidade profissional e duas Especialidades distintas.');
          }
        }
        if (edition === 'vigil2' && item.name === 'Treinamento Profissional' && item.target === 4 &&
          (!c.vigil.trainingSkills.includes(c.vigil.trainingDot) || rating(sheet, 'skills', c.vigil.trainingDot) >= 5)) {
          throw new Error('Escolha a Habilidade profissional que recebe o círculo gratuito.');
        }
      }
      if (item.group === 'morality') current = item.target - 1;
      if (item.group === 'specialty' || item.group === 'endowment') {
        if (!item.detail.trim()) throw new Error('Informe o nome da Especialidade ou do Dom.');
        const key = meritName(item.detail);
        if (item.group === 'specialty' && vigilSpecialties(sheet).some(entry => entry.skill === item.name && meritName(entry.name) === key) ||
          item.group === 'endowment' && vigilEndowments(sheet).some(name => meritName(name) === key)) {
          throw new Error('Esta compra já foi registrada.');
        }
        title = `${item.name} · ${item.detail}`;
      }
      let arcaneLimit = 0;
      let arcaneOnly = false;
      let cost: number;
      if (item.group === 'esotery' || item.group === 'kreweAttribute' || item.group === 'kreweMerit' || item.group === 'kreweRitual') {
        cost = item.group === 'esotery' ? 5 : item.group === 'kreweAttribute' ? 6 : item.group === 'kreweMerit' ? 1 : 2 * geistCeremonies[item.name];
      } else if (item.group === 'potency') {
        cost = edition === 'forsaken1' ? item.target * 8 : 5;
        if (edition === 'awakening2') arcaneLimit = 5;
      } else if (item.group === 'power') {
        if (edition === 'requiem2') {
          const natural = ['Animalismo', 'Celeridade', 'Ofuscação', 'Resiliência', 'Ímpeto'];
          if (!requiemClans[c.lineage]?.disciplines.includes(item.name) && !natural.includes(item.name) && !(covenantArts[c.faction] ?? []).includes(item.name) && !requiem2Coils.includes(item.name) && !item.detail.trim()) {
            throw new Error('Registre o tutor e, quando exigida, a vitae necessária para aprender este poder.');
          }
          cost = requiemClans[c.lineage]?.disciplines.includes(item.name) || item.name === chosenCoil(c) ? 3 : 4;
        } else if (edition === 'geist2') {
          cost = geistBurdens[c.revised.burden]?.includes(item.name) ? 3 : 4;
        } else {
          const path = magePaths[c.revised.path];
          const threshold = mageRuling(sheet, item.name) ? 5 : path?.inferior === item.name ? 2 : 4;
          cost = item.target <= threshold ? 4 : 5;
          arcaneLimit = cost === 4 ? 4 : 0;
          if (cost === 5 && !item.detail.trim()) throw new Error('Registre o tutor com a graduação necessária neste Arcano.');
        }
      } else if (item.group === 'willpowerLoss' || item.group === 'willpowerRestore') {
        cost = item.group === 'willpowerLoss' ? 0 : edition === 'forsaken1' ? 8 : 1;
        title = item.group === 'willpowerLoss' ? 'Perda permanente de Força de Vontade' : 'Recompra de Força de Vontade';
      } else if (item.group === 'endowmentRating') {
        cost = 3;
      } else if (item.group === 'tactic') {
        if (!item.practical || !item.approvedCost || !Number.isInteger(item.approvedCost) || item.approvedCost > 100 ||
          !item.detail.trim() || c.vigil.tactics.some(name => meritName(name) === meritName(item.detail)) ||
          prior.some(entry => entry.type === 'purchase' && entry.group === 'tactic' && meritName(entry.detail) === meritName(item.detail))) {
          throw new Error('Registre uma Tática inédita, com o custo em Experiência Prática aprovado pela célula.');
        }
        cost = item.approvedCost;
        title = item.detail;
      } else if (item.group === 'legacy' || item.group === 'attainment') {
        const legacy = mageLegacy(sheet);
        const founding = item.method === 'Fundação';
        const methods = item.group === 'legacy' ? ['Tutela', 'Fundação', 'Demonomicom', 'Estudo de alma'] : ['Tutela', 'Desenvolvimento próprio'];
        if (!methods.includes(item.method ?? '') || !item.detail.trim()) throw new Error('Registre o nome e o método aprovado de aprendizado.');
        const affinity = item.group === 'legacy' ? item.affinity : legacy?.affinity;
        const rank = item.target;
        const selfTaught = item.method !== 'Tutela';
        const minimum = item.group === 'legacy' ? founding ? 3 : 2 : [0, 2, 2, 4, 6, 8][rank] + Number(selfTaught);
        if (!affinity || !mageArcana.includes(affinity) || evolvedPotency(sheet) < minimum ||
          vigilPurchasedRating(sheet, 'power', affinity, c.revised.dots[affinity] ?? 0) < rank) {
          throw new Error(`Este aprendizado exige Gnose ${minimum} e Arcano Regente ${rank}.`);
        }
        const canonical = item.group === 'legacy' && Object.hasOwn(awakeningLegacies, item.detail) ? awakeningLegacies[item.detail] : undefined;
        if (canonical && affinity !== canonical) throw new Error(`Este Legado tem ${canonical} como Arcano Regente.`);
        if (item.group === 'legacy' && item.detail === 'A Décima Primeira Questão') {
          if (affinity !== 'Tempo' || !['Moros', 'Guardiões do Véu', 'Mysterium'].some(value => [c.revised.path, c.revised.order].includes(value)) ||
            vigilPurchasedRating(sheet, 'power', 'Tempo', c.revised.dots.Tempo ?? 0) < 2 || rating(sheet, 'skills', 'Investigação') < 2 ||
            !eleventhQuestionSkills.some(name => rating(sheet, 'skills', name) >= 2)) {
            throw new Error('Décima Primeira Questão exige sua filiação, Tempo 2, Investigação 2 e outra Habilidade indicada no livro em 2.');
          }
        }
        if (item.group === 'attainment' && legacy?.detail === 'A Décima Primeira Questão') {
          const levels = eleventhQuestionSkills.map(name => rating(sheet, 'skills', name)).sort((a, b) => b - a);
          const additional = rank < 3 || (rank < 5 ? levels[0] >= 3 || levels[1] >= 2 : levels[0] >= 4 || levels[1] >= 3 || levels[2] >= 2);
          if (item.detail !== eleventhQuestionAttainments[rank - 1] || rating(sheet, 'skills', 'Investigação') < (rank < 4 ? 3 : 4) || !additional) {
            throw new Error(`O Dote ${eleventhQuestionAttainments[rank - 1]} exige Investigação ${rank < 4 ? 3 : 4} e as Habilidades complementares do Legado.`);
          }
        }
        cost = 1;
        arcaneLimit = 1;
        arcaneOnly = selfTaught;
        title = item.group === 'legacy' ? `${item.detail} · ${affinity}` : item.detail;
      } else if (item.group === 'cover' || item.group === 'memory') {
        if (!item.special) throw new Error('Use a reserva específica da característica.');
        cost = 3;
      } else if (item.group === 'pillar') {
        cost = mummyExperiencePrice(edition, 'pillars', item.name, item.target, c.immortal.decree);
      } else if (['affinity', 'utterance', 'embed'].includes(item.group)) {
        const existing = [...c.immortal.affinities, firstMummyJudgeGrant(c.immortal), ...c.immortal.utterances, ...c.immortal.powers.map(power => power.name)];
        if (!item.detail.trim() || [...existing, ...prior.flatMap(entry => entry.type === 'purchase' ? [entry.detail] : [])].some(name => meritName(name) === meritName(item.detail))) {
          throw new Error('Informe um poder aprovado que ainda não esteja na ficha.');
        }
        if (item.group === 'embed') {
          const power = demonCatalogEntry(item.detail);
          if (power && (power.group === 'Exploração' ? item.name !== 'Exploração' : ['Modificações', 'Tecnologias', 'Propulsões', 'Processos'].includes(power.group) || item.name !== 'Embutido')) {
            throw new Error('Selecione a categoria correta do poder demoníaco.');
          }
          if (item.name === 'Exploração' && item.affinity !== undefined && !learnedDemonEmbeds(sheet).includes(item.affinity)) {
            throw new Error('Escolha um Embutido conhecido como pré-requisito da Exploração.');
          }
        }
        title = item.detail;
        if (item.group === 'affinity' && edition === 'mummy1') {
          const soul = Object.hasOwn(firstMummySoulPowers, item.detail) ? firstMummySoulPowers[item.detail] : undefined;
          const favored = item.method?.startsWith('Favorecida') || soul?.pillar === mummyDecree(c.immortal.decree)?.pillar && !!soul ||
            firstMummyJudge(c.immortal.judge)?.affinities.includes(item.detail);
          const fate = item.method === 'Pelo Destino' || item.method === 'Favorecida, pelo Destino';
          cost = 17 - (favored ? 2 : 0) - (fate ? 2 : 0);
        } else {
          cost = item.group === 'embed' ? 2 : edition === 'mummy2' ? 4 : 15;
        }
      } else if (item.group === 'renown') {
        cost = edition === 'forsaken1' ? item.target * (classicGiftRenown(c).includes(item.name) ? 6 : 8) : 3;
      } else if (item.group === 'ritualTraining') {
        cost = item.target * 5;
      } else if (item.group === 'classicGift' || item.group === 'classicFreeGift') {
        const gift = firstEditionGiftCatalog.find(candidate => candidate.name === item.name)!;
        const known = new Set([...c.forsaken.classicGifts.slice(0, c.forsaken.ritualTraining ? 2 : 3).map(entry => entry.name),
          ...learnedExperienceTraits(sheet, 'classicGift'), ...learnedExperienceTraits(sheet, 'classicFreeGift')]);
        const missing = firstEditionGifts[gift.group].slice(0, gift.level - 1).filter(name => !known.has(name)).length;
        cost = item.group === 'classicFreeGift' ? 0 : gift.level * (classicRelatedGifts(c).has(gift.group) ? 5 : 7) + missing * 3;
      } else if (item.group === 'classicFreeRite') {
        cost = 0;
      } else if (item.group === 'facet' || item.group === 'renownFacet') {
        const power = forsakenPowers.find(entry => entry.name === item.name)!;
        const affinities = [...(auspiceOf(c)?.second ?? []), ...(tribeOf(c)?.gifts ?? [])];
        const unlocked = forsakenPowers.some(entry => entry.group === power.group &&
          (c.forsaken.gifts.includes(entry.id) || prior.some(purchase => purchase.type === 'purchase' &&
            ['facet', 'renownFacet'].includes(purchase.group) && purchase.name === entry.name)));
        cost = item.group === 'renownFacet' ? 0 : power.kind === 'wolf' ? 1 : unlocked ? 2 : affinities.includes(power.group) ? 3 : 5;
      } else if (item.group === 'ritual') {
        cost = edition === 'forsaken1' ? 2 * firstEditionRiteCatalog[item.name] : edition === 'requiem2' ? 2 : edition === 'geist2' ? 2 * geistCeremonies[item.name]
          : forsakenPowers.find(power => power.kind === 'rite' && power.name === item.name)?.level ?? 1;
      } else if (item.group === 'scale') {
        const [coil, dots] = requiemScales[item.name];
        cost = rating(sheet, 'powers', requiem2Coils[coil]) >= dots ? 1 : 2;
      } else if (item.group === 'devotion') {
        cost = requiemDevotions[item.name].cost;
      } else if (item.group === 'freeRitual' || item.group === 'freePraxis') {
        cost = 0;
      } else if (item.group === 'praxis') {
        cost = 1;
        arcaneLimit = 1;
        arcaneOnly = true;
      } else {
        cost = edition === 'forsaken1' && item.group === 'merits' && item.name === 'Totem' ? 3 * (item.target - current) : edition === 'mummy1' && (item.group === 'attributes' || item.group === 'skills' || item.group === 'merits')
          ? Array.from({ length: item.target - current }, (_, index) => mummyExperiencePrice(edition, item.group as MummyExperienceGroup, item.name, current + index + 1, c.immortal.decree)).reduce((sum, price) => sum + price, 0)
          : vigilPurchasePrice(hasRevisedExperience(edition) ? 'vigil2' : edition as VigilEdition, item.group, current, item.target);
        if (edition === 'awakening2' && item.group === 'morality') {
          arcaneLimit = cost;
          arcaneOnly = true;
        }
      }
      if (item.special && !['cover', 'memory'].includes(item.group)) throw new Error('Esta compra não usa a reserva especial.');
      const chargedPool = item.special ? 'special' : pool;
      const arcane = item.arcane ?? 0;
      const kreweShare = item.kreweShare ?? 0;
      if (!Number.isInteger(kreweShare) || kreweShare < 0 || kreweShare > cost ||
        (kreweShare > 0 && !['esotery', 'kreweAttribute', 'kreweMerit', 'kreweRitual'].includes(item.group)) ||
        (item.group === 'esotery' && kreweShare !== cost)) throw new Error('Use a reserva da Krewe para comprar Esoteria.');

      const synergy = item.synergy ?? 0;
      if (!Number.isInteger(synergy) || synergy < 0 || (synergy > 0 && (edition !== 'geist2' || item.group !== 'potency' || synergy > cost))) {
        throw new Error('Experiências de Sinergia só podem ser gastas em Sinergia.');
      }
      if (!Number.isInteger(arcane) || arcane < 0 || arcane > arcaneLimit || arcaneOnly && arcane !== cost) {
        throw new Error(arcaneOnly ? 'Esta compra é paga integralmente com Experiências Arcanas.' : 'Parcela arcana incompatível com a compra.');
      }
      if (cost - arcane - synergy - kreweShare > balances[chargedPool] || arcane > balances.arcane || synergy > balances.special || kreweShare > balances.krewe) throw new Error(`Saldo insuficiente para a compra de ${cost}.`);
      balances[chargedPool] -= cost - arcane - synergy - kreweShare;
      balances.krewe -= kreweShare;
      balances.special -= synergy;
      balances.arcane -= arcane;
      if (edition === 'vigil2' && item.group === 'skills' && (effectiveMerits(sheet)['Treinamento Profissional'] ?? 0) >= 4 &&
        c.vigil.trainingSkills.includes(item.name)) {
        beats++;
        if (beats >= 5) { balances.regular++; beats -= 5; }
        history.push({ label: 'Treinamento Profissional', points: 1, beats: true, practical: false });
      }
      if (item.group === 'power' && mageLegacy(sheet)?.affinity === item.name && magePaths[c.revised.path]?.ruling.includes(item.name)) {
        balances.arcane += 1;
        history.push({ label: 'Afinidade reforçada pelo Legado', points: 1, practical: false, arcane: 1 });
      }
      history.push({ label: `${title}${['specialty', 'endowment'].includes(item.group) ? '' : ` ${item.target}`}`, points: -cost, practical: item.practical, arcane: arcane || undefined, special: item.special, krewe: kreweShare || undefined, synergy: synergy || undefined });
    }
    prior.push(item);
  }
  return { ...balances, beats, arcaneBeats, specialBeats, kreweBeats, history };
}

export function evolvedRevisedTraits(c: OtherCharacter) {
  const t = c.revised;
  if (!isRevisedTemplate(c.edition)) return t;
  return {
    ...t,
    dots: Object.fromEntries(vigilPurchaseOptions(c, 'power').map(name => [name, vigilPurchasedRating(c, 'power', name, t.dots[name] ?? 0)])),
  };
}

export function learnedExperienceTraits(c: OtherCharacter, group: 'praxis' | 'freePraxis' | 'kreweRitual' | 'ritual' | 'freeRitual' | 'classicGift' | 'classicFreeGift' | 'classicFreeRite' | 'devotion' | 'scale' | 'facet' | 'renownFacet' | 'affinity' | 'utterance' | 'embed' | 'legacy' | 'attainment' | 'tactic' | 'power') {
  return c.vigil.experience.flatMap(item => {
    if (item.type !== 'purchase') return [];
    if (group === 'attainment' && item.group === 'legacy' && item.detail === 'A Décima Primeira Questão') return [eleventhQuestionAttainments[0]];
    return item.group === group ? [group === 'power' ? item.name : item.detail || item.name] : [];
  });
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
  if (c.edition === 'demon') {
    for (const [name, cover] of Object.entries(c.immortal.coverMerits)) {
      if (cover !== c.immortal.activeCover) delete merits[name];
    }
  }
  const bonusResilience = c.edition === 'requiem2' ? rating(c, 'powers', 'Resiliência') : 0;
  const revisedMortal = c.edition === 'darkness2' || c.edition === 'vigil2' || c.edition === 'forsaken2' || isRevisedTemplate(c.edition) || (isImmortalTemplate(c.edition) && c.edition !== 'mummy1');
  const size = 5 + Number((usesDarkness1(c) || revisedMortal) && !!merits.Gigante)
    - Number(revisedMortal && !!merits.Pequeno);
  const initiativeBonus = usesDarkness1(c) || revisedMortal ? merits['Reflexos Rápidos'] ?? 0 : 0;
  const speedBonus = usesDarkness1(c) || c.edition === 'requiem2' ? merits['Pés Ligeiros'] ?? 0 : revisedMortal ? merits.Ligeiro ?? 0 : 0;
  if (isMortal(c) || isForsakenEdition(c.edition)) {
    return {
      ...(isForsakenEdition(c.edition) ? { Harmonia: vigilPurchasedRating(c, 'morality', 'Harmonia', 7), Essência: 7, 'Instinto Primitivo': evolvedPotency(c),
        ...(c.edition === 'forsaken2' ? { Totem: 1 + (merits.Totem ?? 0), 'Língua Primeva': 1 } : { Rituais: classicRitualRating(c) }), ...Object.fromEntries(Object.entries(forsakenRenown(c)).map(([name, value]) => [name, vigilPurchasedRating(c, 'renown', name, value)])) }
        : c.edition === 'demon' ? { Cobertura: 7, Primum: evolvedPotency(c), 'Éter inicial': 7, 'Éter máximo': 9 + evolvedPotency(c) }
        : c.edition === 'mummy1' ? { Memória: 3, Sekhem: c.immortal.sekhem, 'XP disponível': 20 - mummyExperienceSpent(c) }
        : c.edition === 'mummy2' && c.immortal.secondaryProfile ? {
          Integridade: vigilPurchasedRating(c, 'morality', 'Integridade', mummySecondaryProfiles[c.immortal.secondaryProfile]?.integrity ?? 7),
          ...(mummySecondaryProfiles[c.immortal.secondaryProfile]?.favored ? { Sekhem: evolvedPotency(c), 'Potência dos Eternos': 1 } :
            c.immortal.secondaryProfile === 'Sadikh' ? { 'Sekhem defensivo': Math.ceil(c.immortal.patronSekhem / 2) } : {}),
        } : c.edition === 'mummy2' ? { Memória: vigilPurchasedRating(c, 'memory', 'Memória', 3), Sekhem: c.immortal.sekhem, 'Experiências disponíveis': 10 - mummyExperienceSpent(c) }
        : c.edition === 'awakening2' ? { Sabedoria: vigilPurchasedRating(c, 'morality', 'Sabedoria', 7), Gnose: evolvedPotency(c), Mana: [0,10,11,12,13,15,20,25,30,50,75][evolvedPotency(c)],
            ...(hasMageOrder(c.revised.order) ? { 'Status na Ordem': 1, 'Língua Sublime': 1 } : {}) }
          : c.edition === 'geist2' ? { Sinergia: evolvedPotency(c), Plasma: 9 + evolvedPotency(c), 'Tolerância à Biologia': 1, 'Posto do Geist': merits['Geist Temível'] ? 4 : 3 }
          : revisedMortal ? { Integridade: vigilPurchasedRating(c, 'morality', 'Integridade', 7), ...(c.edition === 'vigil2' ? { 'Experiências iniciais': 3, 'Contatos da Profissão': 2 } : {}) } : { Moralidade: c.edition === 'slasher' || c.edition === 'vigil1' ? vigilPurchasedRating(c, 'morality', 'Moralidade', c.vigil.morality) : 7,
          ...(c.edition === 'slasher' && ['Incomum','Mutante'].includes(c.vigil.undertaking) ? { 'Senso de Direção': 1 } : {}),
          ...(c.edition === 'vigil1' ? { 'Experiência inicial': vigilExperienceProfiles[c.vigil.experienceProfile].experience + (7 - c.vigil.morality) * 5,
            'Experiência Prática inicial': vigilExperienceProfiles[c.vigil.experienceProfile].practical } : {}) }), 'Força de Vontade': Math.max(0, Math.min(10, attr('Determinação') + attr('Autocontrole') + Number(c.edition === 'mummy2' && c.immortal.secondaryProfile === 'Sadikh')) - lostWillpower(c)),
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
    Humanidade: vigilPurchasedRating(c, 'morality', 'Humanidade', 7), 'Força de Vontade': Math.max(0, Math.min(10, attr('Determinação') + attr('Autocontrole')) - lostWillpower(c)),
    Vitalidade: size + attr('Vigor') + bonusResilience, Tamanho: size,
    Defesa: Math.min(attr('Destreza'), attr('Raciocínio')) + (c.edition === 'requiem2' ? rating(c, 'skills', 'Esportes') + rating(c, 'powers', 'Celeridade') : 0),
    Iniciativa: attr('Destreza') + attr('Autocontrole') + initiativeBonus, Deslocamento: 5 + attr('Força') + attr('Destreza') + speedBonus + (c.edition === 'requiem2' ? rating(c, 'powers', 'Ímpeto') : 0),
    'Potência do Sangue': evolvedPotency(c), 'Reserva de Vitae': [0, 10, 11, 12, 13, 15, 20, 25, 30, 50, 75][evolvedPotency(c)],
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
export function meritRequirement(c: OtherCharacter, name: string, experience = false) {
  const merits = experience ? effectiveMerits(c) : c.merits;
  const skill = (name: string) => experience ? rating(c, 'skills', name) : c.skills[name] ?? 0;
  if (c.edition === 'darkness2' || c.edition === 'forsaken2' || c.edition === 'vigil2' || isRevisedTemplate(c.edition) || c.edition === 'mummy2' || c.edition === 'demon') {
    if (name === 'Gigante' && merits.Pequeno) return 'remover Pequeno';
    if (name === 'Pequeno' && merits.Gigante) return 'remover Gigante';
    if (name === 'Anonimato' && merits.Fama) return 'remover Fama';
    if (name === 'Fama' && merits.Anonimato) return 'remover Anonimato';
    const attrs = Object.values(attributeGroups(c)).flat();
    const requirement = revisedMeritRequirement(name, trait => attrs.includes(trait) ? rating(c, 'attributes', trait, experience)
      : skill(trait) || (merits[trait] ?? 0), c.meritDetails);
    if (requirement) return requirement;
    if (!Object.hasOwn(revisedMeritCatalog, name)) return;
    const merit = revisedMeritCatalog[name];
    if (!('requires' in merit)) return;
    const requirements = merit.requires as [string, number][];
    if (!requirements.some(([trait, minimum]) => (attrs.includes(trait)
      ? rating(c, 'attributes', trait, experience || !usesExperienceLedger(c.edition)) : skill(trait)) >= minimum)) {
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
    (attrs.includes(trait) ? rating(c, 'attributes', trait, experience || !usesExperienceLedger(c.edition)) : skill(trait) || merits[trait] || 0) >= minimum))) return;
  return requires.map(group => group.map(([trait, minimum]) => `${darkness1Label(trait)} ${minimum}`).join(' e ')).join(' ou ');
}

const meritName = (name: string) => name.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export function customMeritAllowed(c: OtherCharacter, name: string) {
  const key = meritName(name);
  if (!key) return false;
  if (isVigil(c.edition) || isImmortalTemplate(c.edition)) return !Object.keys(requiemMerits(c.edition)).some(merit => meritName(merit) === key || meritName(darkness1Label(merit)) === key);
  if (c.edition === 'darkness2' || c.edition === 'forsaken2') return ![...Object.keys(revisedMeritCatalog), ...Object.keys(vampireMerits)].some(merit => meritName(merit) === key);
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
  if (c.edition === 'mummy2' && c.immortal.secondaryProfile) {
    const profile = mummySecondaryProfiles[c.immortal.secondaryProfile];
    if (!profile || profile.favored && !c.immortal.curse.trim() ||
      c.immortal.secondaryProfile === 'Sadikh' && (!c.immortal.patron.trim() || c.immortal.patronSekhem < 1)) errors.push('Complete o modelo secundário de Múmia.');
  } else if (c.edition === 'mummy1' || c.edition === 'mummy2') {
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
    if (Object.entries(c.immortal.coverMerits).some(([, cover]) => cover > c.immortal.covers.length)) errors.push('Revise os vínculos das Vantagens às Coberturas.');
    if ((c.merits['Identidade Alternativa'] ?? 0) > 0 && !c.immortal.coverMerits['Identidade Alternativa']) errors.push('Identidade Alternativa deve pertencer a uma Cobertura.');
    errors.push(...demonIssues(c.immortal, c.skills, !!c.merits['Múltiplas Agendas']));
    if (c.specialties.some(item => item.skill === c.immortal.coverSpecialty.skill && item.name.trim().toLowerCase() === c.immortal.coverSpecialty.name.trim().toLowerCase())) errors.push('A Especialidade de Cobertura deve ser distinta das outras três.');
  }
  if (c.edition === 'awakening2') errors.push(...mageIssues(c.revised, { resistance: 1 + (c.attributes[c.revised.resistance] ?? 0), occult: c.skills.Ocultismo ?? 0 }));
  if (c.edition === 'geist2') errors.push(...geistIssues(c.revised, c.touchstone));
  if (c.edition === 'lost2') errors.push(...lost2Issues(c.lost2, c.touchstone, lost2ContractsJson as Record<string, Lost2ContractEntry>));
  if (c.edition === 'promethean2') errors.push(...promethean2Issues(c.promethean2, promethean2TransJson as Record<string, Promethean2TransmutationEntry>));
  if (c.edition === 'beast') errors.push(...beastIssues(c.beast, beastPowersJson as Record<string, BeastPowerEntry>));
  if (c.edition === 'deviant') errors.push(...deviantIssues(c.deviant, c.touchstone, deviantPowersJson as Record<string, DeviantPowerEntry>));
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
      if (c.edition === 'vigil2' && v.tier === 3 && !scalableVigilEndowments[v.organization] && (v.endowments.some(value => !value.trim()) || new Set(v.endowments.map(value => value.trim().toLowerCase())).size < 2)) errors.push('Registre os dois Dons da conspiração.');
    }
  }
  for (const [key, order, groups, budget] of [
    ['attributes', c.attributeOrder, attributeGroups(c), attributeBudget(c)],
    ['skills', c.skillOrder, skillGroups(c), skillBudget(c)],
  ] as const) {
    const valid = order.length === 3 && new Set(order).size === 3 && order.every((group, index) =>
      groups[group]?.reduce((sum, name) => sum + allocationCost(c, key, name), 0) === budget[index]);
    const capped = Object.values(groups).flat().every(name =>
      rating(c, key, name, !usesExperienceLedger(c.edition)) <= (isMummy(c.edition) && key === 'attributes' && c.immortal.favored === name ? 6 : isChangeling(c) && key === 'attributes' && !(c.bonus.attributes?.[name] ?? 0) ? 4 + baseDots(c, key, name) : 5));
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
    if (c.edition === 'requiem2' && requiem2Coils.some(name => (c.powers[name] ?? 0) > (name === chosenCoil(c) ? 1 : 0))) {
      errors.push('Na criação, compre no máximo um círculo da Espiral do seu Mistério.');
    }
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
  for (const key of ['name', 'concept', 'lineage', 'faction', 'favored', 'nature', 'demeanor', 'seeming', 'house', 'touchstone', 'notes', 'ritual', 'coilMystery'] as const) c[key] = text(raw[key]);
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
    if (c.edition === 'mummy2') {
      c.immortal.secondaryProfile = text(t.secondaryProfile ?? '');
      if (c.immortal.secondaryProfile && !Object.hasOwn(mummySecondaryProfiles, c.immortal.secondaryProfile)) throw new Error('Perfil secundário desconhecido.');
      c.immortal.curse = text(t.curse ?? '');
      c.immortal.patron = text(t.patron ?? '');
      c.immortal.patronSekhem = integer(t.patronSekhem ?? 0, 0, 10);
    }
    c.immortal.sekhem = integer(t.sekhem ?? (c.immortal.secondaryProfile ? 1 : 10),
      c.edition === 'mummy1' || c.immortal.secondaryProfile ? 1 : 8, c.immortal.secondaryProfile ? 5 : 10);
    c.immortal.primum = integer(t.primum ?? 1, 1, 4);
    c.immortal.pillarExtra = integer(t.pillarExtra ?? 0, 0, 2);
    for (const key of ['affinities','utterances','covers'] as const) {
      const values = list(t[key] ?? [], key === 'covers' ? 4 : c.immortal[key].length).map(text);
      c.immortal[key] = key === 'covers' && values.length ? values : c.immortal[key].map((_, index) => values[index] ?? '');
    }
    if (c.edition === 'demon') {
      c.immortal.activeCover = integer(t.activeCover ?? 0, 0, c.immortal.covers.length);
      if (t.coverMerits !== undefined) {
        if (!t.coverMerits || typeof t.coverMerits !== 'object' || Array.isArray(t.coverMerits)) throw new Error('Vínculos de Cobertura inválidos.');
        c.immortal.coverMerits = Object.fromEntries(Object.entries(t.coverMerits).filter(([name]) => !!name.trim()).map(([name, cover]) =>
          [text(name), integer(cover, 1, c.immortal.covers.length)]));
      } else if ((raw.merits as Ratings | undefined)?.['Identidade Alternativa']) {
        c.immortal.coverMerits['Identidade Alternativa'] = 1;
      }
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
  if (c.edition === 'lost2' && raw.lost2 && typeof raw.lost2 === 'object') {
    const t = raw.lost2 as Record<string, unknown>;
    for (const key of ['seeming','kith','court','bonusAttribute','secondRegalia','needle','thread','mien','frailties'] as const) {
      c.lost2[key] = text(t[key] ?? '');
    }
    c.lost2.wyrd = integer(t.wyrd, 1, 3);
    const catalog = lost2ContractsJson as Record<string, Lost2ContractEntry>;
    c.lost2.contracts = list(t.contracts ?? [], 12).map(text).filter(name => Object.hasOwn(catalog, name));
  }
  if (c.edition === 'promethean2' && raw.promethean2 && typeof raw.promethean2 === 'object') {
    const t = raw.promethean2 as Record<string, unknown>;
    for (const key of ['lineage','refinement','bestowment','role','elpis','torment'] as const) {
      c.promethean2[key] = text(t[key] ?? '');
    }
    c.promethean2.azoth = integer(t.azoth, 1, 10);
    const catalog = promethean2TransJson as Record<string, Promethean2TransmutationEntry>;
    c.promethean2.transmutations = list(t.transmutations ?? [], 12).map(text).filter(name => Object.hasOwn(catalog, name));
  }
  if (c.edition === 'beast' && raw.beast && typeof raw.beast === 'object') {
    const t = raw.beast as Record<string, unknown>;
    for (const key of ['family','hunger','legend','life','horror'] as const) c.beast[key] = text(t[key] ?? '');
    c.beast.lair = integer(t.lair, 1, 3);
    c.beast.satiety = integer(t.satiety, 2, 7);
    const catalog = beastPowersJson as Record<string, BeastPowerEntry>;
    c.beast.atavisms = list(t.atavisms ?? [], 6).map(text).filter(name => Object.hasOwn(catalog, name));
    c.beast.nightmares = list(t.nightmares ?? [], 6).map(text).filter(name => Object.hasOwn(catalog, name));
  }
  if (c.edition === 'deviant' && raw.deviant && typeof raw.deviant === 'object') {
    const t = raw.deviant as Record<string, unknown>;
    for (const key of ['origin','clade','form'] as const) c.deviant[key] = text(t[key] ?? '');
    c.deviant.conviction = integer(t.conviction, 0, 5);
    c.deviant.loyalty = integer(t.loyalty, 0, 5);
    c.deviant.acclimation = integer(t.acclimation, 0, 5);
    const catalog = deviantPowersJson as Record<string, DeviantPowerEntry>;
    c.deviant.variations = list(t.variations ?? [], 20).map(text).filter(name => Object.hasOwn(catalog, name));
    c.deviant.scars = list(t.scars ?? [], 20).map(text).filter(name => Object.hasOwn(catalog, name));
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
    if (c.edition === 'geist2') c.revised.krewe = parseKrewe(t.krewe);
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
  if (raw.meritDetails && typeof raw.meritDetails === 'object' && !Array.isArray(raw.meritDetails)) {
    c.meritDetails = Object.fromEntries(Object.entries(raw.meritDetails).filter(([name]) => meritKeys.includes(name))
      .map(([name, choice]) => [name, text(choice)]));
  }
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
  if (hasRevisedExperience(c.edition)) c.customMerits = c.customMerits.filter(item => {
    const merit = meritKeys.find(name => meritName(name) === meritName(item.name));
    if (!merit || c.merits[merit] || !requiemMerits(c.edition)[merit].includes(item.dots)) return true;
    c.merits[merit] = item.dots;
    return false;
  });
  c.traits = list(raw.traits, isChangeling(c) ? 30 : 0).map(item => {
    if (item?.kind !== 'quality' && item?.kind !== 'flaw') throw new Error('Tipo de traço inválido.');
    return { kind: item.kind, name: text(item.name), dots: integer(item.dots, 1, 7) };
  });
  if (usesExperienceLedger(c.edition) && raw.vigil && typeof raw.vigil === 'object') {
    const entries = (raw.vigil as Record<string, unknown>).experience;
    c.vigil.experience = list(entries ?? [], 1000).map(entry => {
      if (typeof entry?.practical !== 'boolean') throw new Error('Reserva de experiência inválida.');
      if (entry.type === 'award') return { type: 'award', practical: entry.practical, points: integer(entry.points, 1, 10000), note: text(entry.note), ...(entry.krewe === undefined ? {} : { krewe: entry.krewe === true }), ...(entry.beats === undefined ? {} : { beats: entry.beats === true }), ...(entry.players === undefined ? {} : { players: integer(entry.players, 1, 20) }), ...(entry.arcane === undefined ? {} : { arcane: entry.arcane === true }), ...(entry.special === undefined ? {} : { special: entry.special === true }) };
      if (entry.type !== 'purchase' || typeof entry.group !== 'string' || !Object.hasOwn(vigilPurchaseGroups, entry.group)) throw new Error('Compra de experiência inválida.');
      return { type: 'purchase', practical: entry.practical, group: entry.group as VigilPurchaseGroup,
        name: text(entry.name), target: integer(entry.target, 1, entry.group === 'kreweAttribute' ? 15 : 10), detail: text(entry.detail), ...(entry.kreweShare === undefined ? {} : { kreweShare: integer(entry.kreweShare, 0, 10) }), ...(entry.method === undefined ? {} : { method: text(entry.method) }), ...(entry.affinity === undefined ? {} : { affinity: text(entry.affinity) }), ...(entry.approvedCost === undefined ? {} : { approvedCost: integer(entry.approvedCost, 1, 100) }), ...(entry.arcane === undefined ? {} : { arcane: integer(entry.arcane, 0, 10) }), ...(entry.synergy === undefined ? {} : { synergy: integer(entry.synergy, 0, 5) }), ...(entry.special === undefined ? {} : { special: entry.special === true }) };
    });
    vigilAdvancement(c);
  }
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
