import { darkness1Label } from '../data/darkness1Labels';
import { darkness1Merits } from '../data/darkness1Merits';
import { changeling2Traits } from '../data/changeling2Traits';
import { attributes as storytellerAttributes } from './v20';

export type OtherEdition = 'darkness1' | 'requiem1' | 'requiem2' | 'changeling2';
export const otherTitles: Record<OtherEdition, string> = {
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
  if (edition === 'darkness1' || edition === 'requiem1') {
    const base = Object.fromEntries(Object.entries(darkness1Merits)
      .filter(([name, merit]) => name !== 'Idioma' && (edition === 'darkness1' || !merit.mortal)).map(([name, merit]) => [name, merit.dots]));
    return edition === 'darkness1' ? base : { ...base, ...vampireMerits };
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
    specialties: ['', '', ''].map(() => ({ skill: '', name: '' })),
    meritLanguages: [] as string[], merits: {} as Ratings, customMerits: [] as { name: string; dots: number }[],
    traits: [] as { kind: 'quality' | 'flaw'; name: string; dots: number }[],
    bonus: {} as Partial<Record<Bonus, Ratings>>, potency: 1, vitae: null as number | null, ritual: '',
    step: 0, complete: false,
  };
}
export type OtherCharacter = ReturnType<typeof newOtherCharacter>;
export const isMortal = (c: OtherCharacter) => c.edition === 'darkness1';
export const usesDarkness1 = (c: OtherCharacter) => isMortal(c) || c.edition === 'requiem1';
export const isChangeling = (c: OtherCharacter) => c.edition === 'changeling2';
export const dotSum = (values: Ratings) => Object.values(values).reduce((total, value) => total + value, 0);
export const attributeGroups = (c: OtherCharacter): Record<string, readonly string[]> => isChangeling(c) ? storytellerAttributes : requiemAttributes;
export const skillGroups = (c: OtherCharacter): Record<string, readonly string[]> => isChangeling(c) ? changelingSkills : requiemSkills;
export const attributeBudget = (c: OtherCharacter) => isChangeling(c) ? [7, 5, 3] : [5, 4, 3];
export const skillBudget = (c: OtherCharacter) => isChangeling(c) ? [13, 9, 5] : [11, 7, 4];
export const purchasedCost = (c: OtherCharacter, value: number, attribute = false) =>
  value + (usesDarkness1(c) && value >= (attribute ? 4 : 5) ? 1 : 0);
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
    return 1 + heritage;
  }
  if (key === 'glamour' || key === 'willpower') return seemings[c.seeming]?.[key === 'glamour' ? 0 : 1] ?? 0;
  return 0;
}
export const hasChangelingTrait = (c: OtherCharacter, kind: 'quality' | 'flaw', name: string) =>
  isChangeling(c) && c.traits.some(trait => trait.kind === kind && trait.name === name);

export function rating(c: OtherCharacter, key: Bonus, name: string) {
  if (key === 'attributes' && name === 'Aparência' && hasChangelingTrait(c, 'flaw', 'Desfigurado')) return 0;
  const allocation = key === 'glamour' || key === 'willpower' ? 0 : c[key][name] ?? 0;
  return baseDots(c, key, name) + allocation + (c.bonus[key]?.[name] ?? 0);
}
export function allowedPowers(c: OtherCharacter) {
  if (isMortal(c)) return [];
  if (isChangeling(c)) return arts;
  const restricted = c.merits['Status na facção'] > 0
    ? c.faction === 'Ordo Dracul' && c.edition === 'requiem2' ? requiem2Coils : covenantArts[c.faction] ?? [] : [];
  return [...requiemDisciplines, ...restricted];
}
export function spentMerits(c: OtherCharacter) {
  return Object.values(c.merits).concat(c.customMerits.map(item => item.dots))
    .reduce((sum, dots) => sum + purchasedCost(c, dots), 0) + c.meritLanguages.length + (c.potency - 1) * (c.edition === 'requiem1' ? 3 : 5);
}
export const meritBudget = (c: OtherCharacter) => usesDarkness1(c) ? 7 : 10;
export function spentBonus(c: OtherCharacter) {
  return (Object.keys(changelingCosts) as Bonus[]).reduce((sum, key) => sum + dotSum(c.bonus[key] ?? {}) * changelingCosts[key], 0)
    + c.traits.filter(t => t.kind === 'quality').reduce((sum, t) => sum + t.dots, 0)
    - c.traits.filter(t => t.kind === 'flaw').reduce((sum, t) => sum + t.dots, 0);
}
export function derived(c: OtherCharacter) {
  const attr = (name: string) => rating(c, 'attributes', name);
  const bonusResilience = c.edition === 'requiem2' ? c.powers.Resiliência ?? 0 : 0;
  const size = usesDarkness1(c) && c.merits.Gigante ? 6 : 5;
  const initiativeBonus = usesDarkness1(c) ? c.merits['Reflexos Rápidos'] ?? 0 : 0;
  const speedBonus = usesDarkness1(c) || c.edition === 'requiem2' ? c.merits['Pés Ligeiros'] ?? 0 : 0;
  if (isMortal(c)) {
    return {
      Moralidade: 7, 'Força de Vontade': attr('Determinação') + attr('Autocontrole'),
      Vitalidade: size + attr('Vigor'), Tamanho: size, Defesa: Math.min(attr('Destreza'), attr('Raciocínio')),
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
export function meritRequirement(c: OtherCharacter, name: string) {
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
    if (usesDarkness1(c) ? !virtues.includes(c.nature) || !vices.includes(c.demeanor) : !c.nature.trim() || !c.demeanor.trim()) errors.push(usesDarkness1(c) ? 'Escolha Virtude e Vício.' : 'Escolha Máscara e Réquiem.');
    if (c.edition === 'requiem2' && (!c.touchstone.trim() || c.aspirations.some(value => !value.trim()))) errors.push('Registre a Pedra de Toque e as três Aspirações.');
    if (c.edition === 'requiem2' && Array.from({ length: c.merits['Pedras de Toque adicionais'] ?? 0 },
      (_, index) => c.extraTouchstones[index]).some(value => !value?.trim())) errors.push('Registre as Pedras de Toque adicionais compradas com Méritos.');
    if (c.specialties.some(item => !item.name.trim() || !c.skills[item.skill]) ||
        new Set(c.specialties.map(item => `${item.skill}:${item.name.trim().toLowerCase()}`)).size !== 3) errors.push('Registre três Especialidades distintas em Habilidades que você possui.');
  }
  for (const [key, order, groups, budget] of [
    ['attributes', c.attributeOrder, attributeGroups(c), attributeBudget(c)],
    ['skills', c.skillOrder, skillGroups(c), skillBudget(c)],
  ] as const) {
    const valid = order.length === 3 && new Set(order).size === 3 && order.every((group, index) =>
      groups[group]?.reduce((sum, name) => sum + purchasedCost(c, c[key][name] ?? 0, key === 'attributes'), 0) === budget[index]);
    const capped = Object.values(groups).flat().every(name =>
      rating(c, key, name) <= (isChangeling(c) && key === 'attributes' && !(c.bonus.attributes?.[name] ?? 0) ? 4 + baseDots(c, key, name) : 5));
    if (!valid || !capped) errors.push(`Complete as prioridades e a distribuição de ${allocationLabels[key]}.`);
  }
  if (dotSum(c.powers) !== (isMortal(c) ? 0 : 3) || Object.entries(c.powers).some(([name, value]) => value && !allowedPowers(c).includes(name))) errors.push(isChangeling(c) ? 'Distribua os três pontos de Artes.' : 'Distribua os três pontos em Disciplinas permitidas.');
  if (isChangeling(c)) {
    if (dotSum(c.realms) !== 5 || dotSum(c.backgrounds) !== 5) errors.push('Distribua cinco pontos em Reinos e cinco em Antecedentes.');
    if (c.traits.filter(t => t.kind === 'flaw').reduce((sum, item) => sum + item.dots, 0) > 7) errors.push('O crédito de Defeitos está acima do limite de 7.');
    if (c.traits.some(item => Object.hasOwn(changeling2Traits, item.name) &&
      (changeling2Traits[item.name].kind !== item.kind || !changeling2Traits[item.name].dots.includes(item.dots)))) errors.push('Revise o custo de Qualidades e Defeitos.');
    if (spentBonus(c) !== 15) errors.push('Distribua os 15 pontos de bônus, considerando Qualidades e Defeitos.');
  } else {
    if (!isMortal(c) && Object.entries(c.powers).filter(([name]) => requiemClans[c.lineage]?.disciplines.includes(name)).reduce((sum, [, value]) => sum + value, 0) < 2) errors.push('Gaste pelo menos dois pontos nas Disciplinas do clã.');
    if (spentMerits(c) !== meritBudget(c)) errors.push(isMortal(c) ? 'Distribua os 7 pontos em Méritos.' : `Distribua os ${meritBudget(c)} pontos entre Méritos e Potência do Sangue.`);
    if (Object.entries(c.merits).some(([name, dots]) => dots > 0 && !requiemMerits(c.edition)[name]?.includes(dots)) ||
        c.customMerits.some(item => !customMeritAllowed(c, item.name))) errors.push('Revise os Méritos.');
    if (usesDarkness1(c)) {
      const languages = c.meritLanguages.map(meritName).filter(Boolean);
      if ((!c.complete && languages.length !== c.meritLanguages.length) || new Set(languages).size !== languages.length) {
        errors.push('Informe um idioma diferente para cada aquisição da Vantagem Idiomas.');
      }
    }
    for (const [name, dots] of Object.entries(c.merits)) {
      const requirement = dots > 0 && meritRequirement(c, name);
      if (requirement) errors.push(`${name} exige ${requirement}.`);
    }
    if (c.merits.Altar && (c.faction !== 'Círculo da Anciã' || !c.merits['Status na facção'])) errors.push('Altar exige Status no Círculo da Anciã.');
    if (c.merits['Status na facção'] && !c.faction) errors.push('Status na facção exige escolher uma facção.');
    if ((c.powers.Crúac || c.powers['Feitiçaria Tebana']) && !c.ritual.trim()) errors.push('Registre o ritual de nível inicial.');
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
  c.extraTouchstones = list(raw.extraTouchstones ?? [], 5).map(text);
  c.aspirations = list(raw.aspirations, 3).map(text);
  c.specialties = list(raw.specialties, 3).map(item => ({ skill: text(item?.skill), name: text(item?.name) }));
  if (c.aspirations.length !== 3 || c.specialties.length !== 3) throw new Error('Quantidade de Aspirações ou Especialidades inválida.');
  const names = {
    attributes: attr, skills, powers: isMortal(c) ? [] : isChangeling(c) ? arts : [...requiemDisciplines, ...Object.values(covenantArts).flat(), ...requiem2Coils],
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
