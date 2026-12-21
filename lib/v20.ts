import { camarillaCombinations } from '../data/camarillaCombinations';
import { dhampirXpCosts, revisedThinBloodXpCosts } from '../data/revisedThinBlood';
import { earlySabbatAbilities, earlySabbatBackgrounds, earlySabbatClans, earlySabbatPaths } from '../data/earlySabbat';
import { medievalAbilities, medievalClans, medievalFirstRituals, medievalPaths, medievalThaumaturgyPaths } from '../data/medievalVampire';
import { osiris } from '../data/hunted1';
import { osirisPowers } from '../data/osirisReferences';
import { camarillaAbilities, camarillaClans, camarillaRestrictedDisciplines, camarillaWeaknesses } from '../data/camarilla';
import { ghoulLineages, guideClans, guideSecondary } from '../data/historicalVampire';
import { v20MoralPaths } from '../data/v20';
import { ebonyAppendix, ebonyLegacies, ebonyPaths } from '../data/ebony';
import { v3FirstRituals, v3MoralPaths, v3PrimaryPaths } from '../data/v3';
import { v1Forms } from '../data/v1';
import { v2Abilities, v2Clans, v2Disciplines, v2Paths } from '../data/v2';

export type VampireEdition = 'v20' | 'v3' | 'medieval' | 'v2' | 'v1' | 'ebony' | 'victorian' | 'ghoul';
const savePrefixes = { medieval: 'whitewolf_medieval_character_v1:', victorian: 'whitewolf_victorian_character_v1:', ghoul: 'whitewolf_ghoul_character_v1:', v20: 'whitewolf_v20_character_v1:', ebony: 'whitewolf_ebony_character_v1:', v3: 'whitewolf_v3_character_v1:', v2: 'whitewolf_v2_character_v1:', v1: 'whitewolf_v1_character_v1:' };
export const isVampireEdition = (value: unknown): value is VampireEdition => typeof value === 'string' && Object.hasOwn(savePrefixes, value);
export const vampireSaveEdition = (key: string): VampireEdition => Object.keys(savePrefixes).filter(isVampireEdition).find(edition => key.startsWith(savePrefixes[edition])) ?? 'v20';
export const vampireEditionLabel = (edition: VampireEdition) => ({
  v1: '1ª edição', v2: '2ª edição', v3: '3ª edição', ebony: 'Reino de Ébano',
  medieval: 'Idade das Trevas', victorian: 'Era Vitoriana · 3ª edição', ghoul: 'Carniçais · 3ª edição', v20: 'V20',
})[edition];

export function newV20SaveKey(edition: VampireEdition = 'v20') {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const id = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return savePrefixes[edition] + id;
}

export function listV20Characters(storage: Storage, edition: VampireEdition = 'v20') {
  const characters: { key: string; name: string; complete: boolean }[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(savePrefixes[edition])) continue;
    try {
      const saved = JSON.parse(storage.getItem(key) || 'null');
      const character = parseV20Character(saved);
      if (character.edition !== edition) continue;
      characters.push({ key, name: character.name, complete: character.complete });
    } catch { /* A corrupted entry does not hide the other characters. */ }
  }
  return characters;
}

export const attributes = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
} as const;

export const abilities = {
  Talentos: ['Acuidade', 'Esportes', 'Prontidão', 'Briga', 'Empatia', 'Expressão', 'Intimidação', 'Liderança', 'Manha', 'Lábia'],
  Perícias: ['Empatia com Animais', 'Ofícios', 'Condução', 'Etiqueta', 'Armas de Fogo', 'Armas Brancas', 'Performance', 'Segurança', 'Furtividade', 'Sobrevivência'],
  Conhecimentos: ['Acadêmicos', 'Computador', 'Finanças', 'Investigação', 'Direito', 'Medicina', 'Ocultismo', 'Política', 'Ciência', 'Tecnologia'],
} as const;

export const clans: Record<string, string[]> = {
  Assamita: ['Rapidez', 'Ofuscação', 'Quietus'],
  Brujah: ['Rapidez', 'Potência', 'Presença'],
  Gangrel: ['Animalismo', 'Fortitude', 'Metamorfose'],
  Giovanni: ['Dominação', 'Necromancia', 'Potência'],
  Lasombra: ['Dominação', 'Tenebrosidade', 'Potência'],
  Malkaviano: ['Auspícios', 'Demência', 'Ofuscação'],
  Nosferatu: ['Animalismo', 'Ofuscação', 'Potência'],
  Ravnos: ['Animalismo', 'Fortitude', 'Quimerismo'],
  'Seguidores de Set': ['Ofuscação', 'Presença', 'Serpentis'],
  Toreador: ['Auspícios', 'Rapidez', 'Presença'],
  Tremere: ['Auspícios', 'Dominação', 'Taumaturgia'],
  Tzimisce: ['Animalismo', 'Auspícios', 'Vicissitude'],
  Ventrue: ['Dominação', 'Fortitude', 'Presença'],
  Caitiff: [],
};

export const coreClans = Object.keys(clans);
Object.assign(clans, {
  Anda: ['Animalismo', 'Fortitude', 'Metamorfose'],
  Capadócios: ['Auspícios', 'Fortitude', 'Necromancia'],
  'Precursores do Ódio': ['Auspícios', 'Fortitude', 'Necromancia'],
  Lamia: ['Fortitude', 'Necromancia', 'Potência'],
  Lhiannan: ['Animalismo', 'Ogham', 'Presença'],
  Ahrimanes: ['Animalismo', 'Presença', 'Spiritus'],
  'Baali': ['Daimonion', 'Ofuscação', 'Presença'],
  'Filhas da Cacofonia': ['Fortitude', 'Melpominee', 'Presença'],
  Gárgulas: ['Fortitude', 'Potência', 'Visceratika'],
  'Irmãos de Sangue': ['Fortitude', 'Potência', 'Sanguinus'],
  Kiasyd: ['Dominação', 'Mytherceria', 'Tenebrosidade'],
  Nagaraja: ['Auspícios', 'Dominação', 'Necromancia'],
  Salubri: ['Auspícios', 'Fortitude', 'Obeah'],
  'Salubri antitribu': ['Auspícios', 'Fortitude', 'Valeren'],
  Samedi: ['Fortitude', 'Ofuscação', 'Tanatose'],
  'Verdadeiros Brujah': ['Potência', 'Presença', 'Temporis'],
  'Gangrel urbano': ['Rapidez', 'Ofuscação', 'Metamorfose'],
  'Assamita feiticeiro': ['Auspícios', 'Quietus', 'Taumaturgia'],
  'Assamita vizir': ['Auspícios', 'Rapidez', 'Quietus'],
});

export const disciplines = [...new Set([...Object.values(clans).flat(), 'Bardo'])].sort((a, b) => a.localeCompare(b, 'pt-BR'));
export const backgrounds = ['Aliados', 'Contatos', 'Domínio', 'Fama', 'Geração', 'Influência', 'Lacaios', 'Mentor', 'Rebanho', 'Recursos', 'Status'];

export const bonusCosts = { Atributos: 5, Habilidades: 2, Disciplinas: 7, Antecedentes: 1, Virtudes: 2, Humanidade: 2, 'Força de Vontade': 1 };
export const xpCosts = [
  ['Nova Habilidade', '3'], ['Nova Disciplina', '10'], ['Nova trilha de Necromancia ou Taumaturgia', '7'],
  ['Atributo', 'Atual × 4'], ['Habilidade', 'Atual × 2'], ['Disciplina de clã', 'Atual × 5'],
  ['Disciplina de fora do clã', 'Atual × 7'], ['Disciplina de Caitiff', 'Atual × 6'],
  ['Trilha secundária de Necromancia ou Taumaturgia', 'Atual × 4'], ['Virtude', 'Atual × 2'],
  ['Humanidade ou Trilha da Sabedoria', 'Atual × 2'], ['Força de Vontade', 'Atual'],
];

const v20Rules = { abilities, clans, coreClans, disciplines, backgrounds, bonusCosts, xpCosts };
const v2Rules = {
  abilities: v2Abilities, clans: v2Clans, coreClans: Object.keys(v2Clans), disciplines: v2Disciplines,
  backgrounds: backgrounds.filter(name => name !== 'Domínio'),
  bonusCosts,
  xpCosts: xpCosts.map(([name, cost]) => [
    name.replace(' de Necromancia ou Taumaturgia', ' de Taumaturgia').replace('Trilha secundária', 'Trilha').replace(' ou Trilha da Sabedoria', ''),
    cost,
  ]),
};
const v1Rules = {
  ...v2Rules,
  bonusCosts: { ...bonusCosts, Humanidade: 1 },
  xpCosts: [
    ['Nova Habilidade', '3'], ['Nova Disciplina', '7'], ['Força de Vontade', 'Atual'],
    ['Virtude', 'Atual'], ['Habilidade', 'Atual × 2'], ['Disciplina de clã', 'Atual × 3'],
    ['Atributo', 'Atual × 4'], ['Disciplina de fora do clã', 'Atual × 5'],
    ['Disciplina de Caitiff', 'Atual × 4'],
  ],
};
const v3Clans = Object.fromEntries(coreClans.map(name => [name, clans[name]]));
const v3Rules = {
  ...v20Rules,
  clans: v3Clans,
  disciplines: [...new Set(Object.values(v3Clans).flat())].sort((a, b) => a.localeCompare(b, 'pt-BR')),
  backgrounds: v2Rules.backgrounds,
  abilities: {
    ...abilities,
    Talentos: abilities.Talentos.map(name => name === 'Acuidade' ? 'Esquiva' : name),
    Conhecimentos: abilities.Conhecimentos.map(name => name === 'Tecnologia' ? 'Linguística' : name),
  },
  bonusCosts: { ...bonusCosts, Humanidade: 1 },
};

const camarillaRules = {
  ...v3Rules,
  abilities: {
    Talentos: [...v3Rules.abilities.Talentos, ...camarillaAbilities.Talentos],
    Perícias: [...v3Rules.abilities.Perícias, ...camarillaAbilities.Perícias],
    Conhecimentos: [...v3Rules.abilities.Conhecimentos, ...camarillaAbilities.Conhecimentos,
      ...[...Object.keys(v3Clans), ...Object.keys(camarillaClans)].filter(name => name !== 'Caitiff')
        .map(name => `Conhecimento do Clã · ${name}`)],
  },
  clans: { ...v3Clans, ...camarillaClans },
  disciplines: [...new Set([...v3Rules.disciplines, ...Object.values(camarillaClans).flat()])].sort((a, b) => a.localeCompare(b, 'pt-BR')),
};

const ebonyRules = {
  ...v3Rules,
  clans: { ...ebonyLegacies, ...ebonyAppendix },
  coreClans: Object.keys(ebonyLegacies),
  disciplines: [...new Set([...v3Rules.disciplines, ...Object.values(ebonyLegacies).flat(), ...Object.values(ebonyAppendix).flat()])].sort((a, b) => a.localeCompare(b, 'pt-BR')),
  backgrounds: [...v3Rules.backgrounds, 'Espírito Ancestral', 'Artefato', 'Relicário'],
  abilities: { ...v3Rules.abilities, Conhecimentos: [...v3Rules.abilities.Conhecimentos, 'Divino'] },
  xpCosts: xpCosts.filter(([name]) => !name.startsWith('Humanidade')),
};

const victorianRules = {
  ...v3Rules,
  abilities: {
    ...v3Rules.abilities,
    Perícias: v3Rules.abilities.Perícias.map(name => name === 'Condução' ? 'Cavalgar' : name),
    Conhecimentos: v3Rules.abilities.Conhecimentos.map(name => name === 'Computador' ? 'Enigmas' : name),
  },
  bonusCosts,
};
const medievalRules = {
  ...v3Rules, abilities: medievalAbilities, clans: medievalClans, coreClans: Object.keys(medievalClans),
  disciplines: [...new Set([...Object.values(medievalClans).flat(), 'Serpentis'])],
  backgrounds: ['Aliados', 'Contatos', 'Geração', 'Influência', 'Lacaios', 'Mentor', 'Rebanho', 'Recursos', 'Status'],
  bonusCosts: { ...bonusCosts, Humanidade: 1 },
  xpCosts: [['Nova Habilidade', '3'], ['Nova Disciplina', '10'], ['Nova trilha de Taumaturgia', '7'],
    ['Atributo', 'Atual × 4'], ['Habilidade', 'Atual × 2'], ['Disciplina de clã', 'Atual × 5'],
    ['Outra Disciplina', 'Atual × 7'], ['Trilha taumatúrgica primária', 'Atual × 4'],
    ['Trilha taumatúrgica secundária', 'Atual × 5'], ['Caminho', 'Atual × 2'], ['Força de Vontade', 'Atual']],
};
const ghoulRules = {
  ...v3Rules, clans: ghoulLineages, coreClans: Object.keys(ghoulLineages),
  backgrounds: [...v3Rules.backgrounds.filter(name => !['Geração', 'Rebanho', 'Status'].includes(name)), 'Dominador'],
  bonusCosts: { ...bonusCosts, Disciplinas: 10, Humanidade: 1 },
  xpCosts: [['Nova Habilidade', '3'], ['Nova Disciplina', '20'], ['Disciplina familiar ou do clã do Dominador', 'Atual × 15'],
    ['Outra Disciplina', 'Atual × 25'], ['Nova trilha taumatúrgica', '20'], ['Trilha taumatúrgica', 'Atual × 15'],
    ['Atributo', 'Atual × 5'], ['Habilidade, Virtude e Humanidade', 'Atual × 2'], ['Força de Vontade', 'Atual']],
};
const guideRules = {
  backgrounds: [...v2Rules.backgrounds, ...earlySabbatBackgrounds],
  abilities: {
    Talentos: [...new Set([...v2Abilities.Talentos, ...guideSecondary.Talentos, ...earlySabbatAbilities.Talentos])],
    Perícias: [...new Set([...v2Abilities.Perícias, ...guideSecondary.Perícias, ...earlySabbatAbilities.Perícias])],
    Conhecimentos: [...new Set([...v2Abilities.Conhecimentos, ...guideSecondary.Conhecimentos, ...earlySabbatAbilities.Conhecimentos])],
  }, clans: { ...v2Clans, ...guideClans, ...earlySabbatClans, [osiris]: ['Bardo'] }, coreClans: Object.keys(v2Clans), disciplines: [...new Set([...v2Disciplines, ...Object.values(guideClans).flat(), ...Object.values(earlySabbatClans).flat(), 'Bardo'])],
};
const standardRules = { v1: v1Rules, v2: v2Rules, v3: { ...camarillaRules, backgrounds: [...camarillaRules.backgrounds, 'Visão Interior'] }, medieval: medievalRules, ebony: ebonyRules, v20: v20Rules, victorian: victorianRules, ghoul: ghoulRules };
export const vampireRules = (edition: VampireEdition) =>
  (edition === 'v1' || edition === 'v2') ? { ...standardRules[edition], ...guideRules } : standardRules[edition];
export const vampireBudgets = (edition: VampireEdition, thinGeneration?: number, dhampir = false) => edition === 'v3' && dhampir
  ? { attributes: [6, 4, 3], abilities: [11, 7, 4], bonus: 18 }
  : edition === 'v3' && thinGeneration
  ? { attributes: [6, 5, 3], abilities: [12, 8, 5], bonus: 18 }
  : edition === 'ghoul'
  ? { attributes: [6, 4, 3], abilities: [11, 7, 4], bonus: 21 }
  : { attributes: [7, 5, 3], abilities: [13, 9, 5], bonus: 15 };

type Ratings = Record<string, number>;
export type BonusCategory = keyof typeof bonusCosts;
export type V20XpEntry =
  | { type: 'award'; points: number; note: string }
  | { type: 'trait'; category: BonusCategory; name: string; power: string }
  | { type: 'path'; art: string; name: string }
  | { type: 'combination'; name: string }
  | { type: 'power'; discipline: string; level: number; name: string };

export type V20Character = ReturnType<typeof newV20Character>;

export function newV20Character(edition: VampireEdition = 'v20') {
  return {
    gameType: 'Vampire' as const, edition, schemaVersion: 2,
    dhampir: false, dhampirGhoul: false, thinGeneration: 0 as 0 | 14 | 15, useEarlySabbat: false, name: '', concept: '', notes: '', clan: '', nature: '', demeanor: '', weakness: '', player: '', chronicle: '', sire: '', sect: '', haven: '',
    attributeOrder: [] as string[], abilityOrder: [] as string[],
    attributes: {} as Ratings, abilities: {} as Ratings, disciplines: {} as Ratings,
    backgrounds: {} as Ratings, virtues: {} as Ratings,
    bonus: {} as Partial<Record<BonusCategory, Ratings>>,
    qualities: [] as { name: string; cost: number }[],
    flaws: [] as { name: string; cost: number }[],
    specialties: {} as Record<string, string>,
    magic: {} as Record<string, { path: string; ritual: string }>,
    blood: 0, complete: false, lastStep: 0,
    morality: '', conviction: false, instinct: false, disciplineFocus: false,
    xp: [] as V20XpEntry[],
    play: { blood: null as number | null, willpower: null as number | null, spentBlood: 0, generation: null as number | null, damage: [] as string[], condition: 'Ativo' as string },
    learnedRituals: [] as { art: string; name: string; level: number }[],
    osirisOrigin: '', extraDiscipline: '', guideDiscount: false, masterClan: '', masterDiscipline: '', masterGeneration: 13, ghoulAlternateScale: false,
    personalDiscipline: { name: '', notes: '' },
    customLineage: { name: '', disciplines: [] as string[] },

  };
}

export const sum = (ratings: Ratings) => Object.values(ratings).reduce((total, dots) => total + dots, 0);
export const qualityCost = (character: V20Character) => character.qualities.reduce((total, trait) => total + trait.cost, 0);
export const revisedThinBlood = (character: V20Character) => character.edition === 'v3' && character.thinGeneration !== 0;
export const revisedThinBloodGenerationFlaw = (character: V20Character) => revisedThinBlood(character)
  ? character.thinGeneration === 14 ? { name: 'Décima Quarta Geração', cost: 2 } : { name: 'Décima Quinta Geração', cost: 4 }
  : undefined;
export const flawCredit = (character: V20Character) =>
  character.flaws.reduce((total, trait) => total + trait.cost, revisedThinBloodGenerationFlaw(character)?.cost ?? 0);
export const personalDisciplineKey = 'Disciplina pessoal';
export const vampireDisciplineLabel = (character: V20Character, name: string) =>
  name === personalDisciplineKey ? character.personalDiscipline.name.trim() || name : name;
export const vampireXpCosts = (character: V20Character) =>
  character.dhampir ? dhampirXpCosts : revisedThinBlood(character) && (character.play.generation ?? character.thinGeneration) >= 14 ? revisedThinBloodXpCosts : vampireRules(character.edition).xpCosts;
const secondaryAbilities = new Set(Object.values(guideSecondary).flat());
const camarillaSecondary = new Set(Object.values(camarillaAbilities).flat());
export const guideSalubri = (c: V20Character) => ['v1', 'v2'].includes(c.edition) && !c.useEarlySabbat && c.clan === 'Salubri';
export const guideDiscountApplies = (c: V20Character, name: string) => c.guideDiscount &&
  (c.edition === 'v3' ? camarillaSecondary.has(name) || name.startsWith('Conhecimento do Clã · ')
    : ['v1', 'v2'].includes(c.edition) && secondaryAbilities.has(name));
export const initialAbilityPrice = (c: V20Character, name: string) => guideDiscountApplies(c, name) ? 0.5 : 1;
export const vampireBonusPrice = (c: V20Character, group: BonusCategory, name: string) =>
  group === 'Disciplinas' && (revisedThinBlood(c) || c.dhampir) ? 10 : group === 'Habilidades' && guideDiscountApplies(c, name) ? 1 : vampireRules(c.edition).bonusCosts[group];
export function bonusBalance(character: V20Character) {
  const spent = (Object.keys(bonusCosts) as BonusCategory[]).reduce(
    (total, category) => total + Object.entries(character.bonus[category] ?? {}).reduce((cost, [name, dots]) => cost + dots * vampireBonusPrice(character, category, name), 0), 0,
  );
  return vampireBudgets(character.edition, character.thinGeneration, character.dhampir).bonus + Math.min(flawCredit(character), 7) - qualityCost(character) - spent;
}

export const isEarlySabbat = (c: V20Character) => (c.edition === 'v1' || c.edition === 'v2') && c.useEarlySabbat;
export const virtueNames = (character: V20Character) => character.edition === 'ebony' ? ['Orun', 'Aye', 'Coragem'] : isEarlySabbat(character) && character.morality ? ['Frieza', 'Instinto', 'Moral'] : [
  character.conviction ? 'Convicção' : 'Consciência',
  character.instinct ? 'Instinto' : 'Autocontrole',
  'Coragem',
];
export function moralPathOptions(edition: VampireEdition): Record<string, { conviction: boolean; instinct: boolean }> {
  if (edition === 'medieval') return medievalPaths;
  if (edition === 'v1' || edition === 'v2') return earlySabbatPaths;
  return ['v3', 'victorian', 'ghoul'].includes(edition) ? v3MoralPaths : edition === 'v20' ? v20MoralPaths : {};
}

export function selectMoralPath(character: V20Character, morality: string): Partial<V20Character> {
  const paths = moralPathOptions(character.edition);
  const selected = Object.hasOwn(paths, morality) ? paths[morality] : { conviction: false, instinct: false };
  const next = { ...character, ...selected, morality };
  const names = virtueNames(next);
  const retainVirtues = (ratings: Ratings) => Object.fromEntries(Object.entries(ratings).filter(([name]) => names.includes(name)));
  return {
    morality, ...selected, virtues: retainVirtues(character.virtues),
    bonus: { ...character.bonus, Virtudes: retainVirtues(character.bonus.Virtudes ?? {}),
      ...(morality === character.morality ? {} : { Humanidade: {} }) },
  };
}

export const virtueBase = (name: string, character?: V20Character) =>
  character && revisedThinBlood(character) && character.morality ? Number(name === 'Coragem') : character?.edition === 'medieval' || (character && isEarlySabbat(character)) ? 1 : character?.edition === 'ebony' ? name === 'Coragem' ? 3 : 0 : ['Convicção', 'Instinto', 'Orun', 'Aye'].includes(name) ? 0 : 1;
export const virtueLimit = (name: string, character: V20Character) =>
  character.edition === 'ebony' && (name === 'Orun' || name === 'Aye') ? 10 : 5;
export const ghoulPathAllowed = (character: V20Character) => character.edition !== 'ghoul' ||
  ['Bratovitch', 'Grimaldi', 'Obertus', 'Zantosa'].includes(character.clan) || (character.clan === 'Servo' && character.sect === 'Sabá');
export const vampireVirtueBudget = (character: V20Character) => (revisedThinBlood(character) && character.morality) || isEarlySabbat(character) || character.edition === 'ghoul' &&
  (character.morality || character.sect === 'Sabá' || ghoulLineages[character.clan]?.length) ? 5 : 7;
export const disciplineBudgetFor = (character: V20Character) => character.dhampir ? 1 : revisedThinBlood(character) ? 2 : character.edition === 'ghoul' ? 1 : character.edition === 'ebony' || character.edition === 'medieval' || isEarlySabbat(character) || character.disciplineFocus ? 4 : 3;
export const backgroundBudgetFor = (character: V20Character) => character.edition === 'ebony' ? 3 : isEarlySabbat(character) || character.disciplineFocus ? 0 : 5;
export const hasFlaw = (character: V20Character, name: string) => character.flaws.some(item => item.name === name);
export const hasQuality = (character: V20Character, name: string) => character.qualities.some(item => item.name === name);
function lineageDisciplines(character: V20Character) {
  if (character.dhampir) return ['Rapidez', 'Fortitude', 'Auspícios', 'Dominação', 'Ofuscação', 'Presença', 'Animalismo', 'Metamorfose'];

  const { clans, disciplines } = vampireRules(character.edition);
  if (character.clan === 'Pander') return disciplines.filter(name => name !== 'Bardo');
  if (character.clan === osiris && (character.edition === 'v1' || character.edition === 'v2')) {
    const origin = character.osirisOrigin;
    return [...new Set(['Bardo', ...(origin === 'Caitiff' ? disciplines : clans[origin] ?? [])])];
  }
  if (character.edition === 'victorian' && character.clan === 'Malkaviano')
    return ['Auspícios', character.sect === 'Sabá' ? 'Demência' : 'Dominação', 'Ofuscação'];
  if (character.edition === 'ghoul') {
    const options = character.clan === 'Independente' ? disciplines : character.clan === 'Servo'
      ? [...(v3Clans[character.masterClan] ?? []), ...(disciplines.includes(character.masterDiscipline) ? [character.masterDiscipline] : [])] : ghoulLineages[character.clan] ?? [];
    return options.filter(name => name !== 'Potência' && (name !== 'Metamorfose' || character.masterClan === 'Gangrel' && character.clan === 'Servo') &&
      (name !== 'Taumaturgia' || character.masterClan === 'Tremere' && character.clan === 'Servo'));
  }
  return character.customLineage.name.trim()
    ? character.customLineage.disciplines : character.clan === 'Caitiff' ? disciplines.filter(name => name !== 'Voo' && (name !== 'Bardo' || !['v1','v2'].includes(character.edition))) : clans[character.clan] ?? [];
}
export const clanDisciplines = (character: V20Character) => [...new Set([
  ...lineageDisciplines(character),
  ...(hasQuality(character, 'Disciplina Adicional') && vampireRules(character.edition).disciplines.includes(character.extraDiscipline) && camarillaDisciplineAllowed(character, character.extraDiscipline) ? [character.extraDiscipline] : []),
])];
export const creationGeneration = (character: V20Character) => revisedThinBlood(character) ? character.thinGeneration : character.edition === 'ebony'
  ? 14 - (character.backgrounds.Geração ?? 0) - (character.bonus.Antecedentes?.Geração ?? 0)
  : character.edition === 'medieval' ? 12 - (character.backgrounds.Geração ?? 0) - (character.bonus.Antecedentes?.Geração ?? 0)
  : character.edition === 'victorian' ? hasFlaw(character, 'Precursor da Gehenna') ? 14
    : hasFlaw(character, '13ª Geração') ? 13 : 12 - (character.backgrounds.Geração ?? 0) - (character.bonus.Antecedentes?.Geração ?? 0)
  : hasFlaw(character, 'Décima Quinta Geração') ? 15
  : hasFlaw(character, 'Décima Quarta Geração') ? 14 : 13 - (character.backgrounds.Geração ?? 0) - (character.bonus.Antecedentes?.Geração ?? 0);

export const camarillaDisciplineAllowed = (character: V20Character, name: string) =>
  character.edition !== 'v3' ||
  (name === 'Voo' ? character.clan === 'Gárgulas' :
    character.sect.trim().toLocaleLowerCase('pt-BR') !== 'camarilla' || character.clan === 'Caitiff' ||
    !camarillaRestrictedDisciplines.has(name) || (vampireRules('v3').clans[character.clan] ?? []).includes(name));
export const vampireClanWeakness = (character: V20Character) => {
  const innate = character.edition === 'v3' ? camarillaWeaknesses[character.clan] : '';
  return [innate, character.weakness].filter(Boolean).join(' ');
};
export const vampireBackgroundAllowed = (character: V20Character, name: string) => {
  if (character.dhampir && ['Geração', 'Rebanho', 'Status', 'Lacaios'].includes(name)) return false;
  if (name === 'Visão Interior') return revisedThinBlood(character);
  if (revisedThinBlood(character) && ['Geração', 'Status'].includes(name)) return false;
  if (character.edition === 'v1' || character.edition === 'v2') {
    if (name === 'Membro da Mão Negra' || name === 'Reconhecimento do Bando') return isEarlySabbat(character);
    if (name === 'Identidade Alternativa') return character.clan !== 'Tremere antitribu';
  }
  return character.edition !== 'v3' || character.clan !== 'Gárgulas' || name !== 'Mentor';
};
export const vampireDisciplineBase = (character: V20Character, name: string) => Number(
  ((character.edition === 'ghoul' || character.dhampir) && name === 'Potência') ||
  (character.edition === 'v3' && character.clan === 'Gárgulas' && name === 'Voo'),
);
const appearanceZero = (character: V20Character) => ['Nosferatu', 'Nosferatu antitribu', 'Samedi', 'Gárgulas'].includes(character.clan === osiris ? character.osirisOrigin : character.clan);
export const attributeBase = (character: V20Character, name: string) =>
  name === 'Aparência' && (appearanceZero(character) || hasFlaw(character, 'Monstruoso')) ? 0 : 1;
export function attributeLimit(character: V20Character, name: string, max = 5) {
  if (name === 'Aparência' && !attributeBase(character, name)) return 0;
  if (name === 'Aparência' && hasFlaw(character, 'Desfigurado')) return 2;
  if (name === 'Aparência' && hasFlaw(character, 'Presas Permanentes')) return Math.min(max, 3);
  if ((name === 'Força' || name === 'Vigor') && hasFlaw(character, 'Criança')) return Math.min(max, 2);
  return max;
}
export const disciplineLimit = (generation: number, max = 5) => generation === 15 ? 3 : generation === 14 ? 4 : max;

export const disciplineLimitFor = (character: V20Character, generation = creationGeneration(character), max = 5) =>
  character.dhampir ? !character.dhampirGhoul ? 1 : character.ghoulAlternateScale
    ? ({ 4: 5, 5: 4, 6: 4, 7: 3, 8: 3, 9: 2, 10: 2 }[character.masterGeneration] ?? 1)
    : ({ 4: 5, 5: 4, 6: 3, 7: 2 }[character.masterGeneration] ?? 1)
  : character.edition === 'ghoul' ? (character.ghoulAlternateScale
    ? ({ 4: 5, 5: 4, 6: 4, 7: 3, 8: 3, 9: 2, 10: 2 }[character.masterGeneration] ?? 1)
    : ({ 4: 5, 5: 4, 6: 3, 7: 2 }[character.masterGeneration] ?? 1))
    : character.edition === 'ebony' ? max : disciplineLimit(generation, max);
export const ghoulTraitAllowed = (c: V20Character, category: BonusCategory, name: string) => c.edition !== 'ghoul' ||
  (category === 'Antecedentes' ? (c.clan === 'Servo' ? !['Mentor', 'Lacaios'].includes(name) : name !== 'Dominador')
    : category !== 'Disciplinas' || (name !== 'Metamorfose' && name !== 'Taumaturgia') || lineageDisciplines(c).includes(name));

export function bonusGroups(character: V20Character) {
  const { abilities, disciplines, backgrounds } = vampireRules(character.edition);
  const pathMax = isEarlySabbat(character) ? character.morality ? 9 : 5 : character.edition === 'medieval' ? 10 : character.morality ? 5 : 10;
  const courage = isEarlySabbat(character) && character.morality ? 'Moral' : 'Coragem';
  const groups = [
    { category: 'Atributos', names: Object.values(attributes).flat(), ratings: character.attributes, base: (name: string) => attributeBase(character, name), max: 5 },
    { category: 'Habilidades', names: Object.values(abilities).flat(), ratings: character.abilities, base: () => 0, max: 5 },
    { category: 'Disciplinas', names: revisedThinBlood(character) ? [...disciplines, personalDisciplineKey] : disciplines, ratings: character.disciplines, base: (name: string) => vampireDisciplineBase(character, name), max: 5 },
    { category: 'Antecedentes', names: backgrounds, ratings: character.backgrounds, base: () => 0, max: 5 },
    { category: 'Virtudes', names: virtueNames(character), ratings: character.virtues, base: (name: string) => virtueBase(name, character), max: character.edition === 'ebony' ? 10 : 5 },
    { category: 'Humanidade', names: ['Humanidade'], ratings: {}, base: () => Math.min(pathMax, virtueNames(character).slice(0, 2).reduce((total, name) => total + virtueBase(name, revisedThinBlood(character) ? character : undefined) + (character.virtues[name] ?? 0), 0)), max: pathMax },
    { category: 'Força de Vontade', names: ['Força de Vontade'], ratings: {}, base: () => virtueBase(courage, character) + (character.virtues[courage] ?? 0), max: 10 },
  ] satisfies { category: BonusCategory; names: readonly string[]; ratings: Ratings; base: (name: string) => number; max: number }[];
  return groups.filter(group => character.edition !== 'ebony' || group.category !== 'Humanidade');
}

export function ratingTotal(character: V20Character, group: ReturnType<typeof bonusGroups>[number], name: string) {
  return group.base(name) + ((group.ratings as Ratings)[name] ?? 0) + (character.bonus[group.category]?.[name] ?? 0);
}

const bonusBalanceIssue = 'Ajuste as compras até zerar o saldo de pontos de bônus.';

export function creationIssueDetails(character: V20Character) {
  const { abilities, clans } = vampireRules(character.edition);
  const issues: { message: string; step: number; target?: string }[] = [];
  function report(message: string, step = 4, target?: string) {
    issues.push({ message, step, target });
  }
  if (![character.name, character.concept, ...(character.edition === 'v1' ? [] : [character.nature, character.demeanor])].every(value => value.trim()) || !Object.prototype.hasOwnProperty.call(clans, character.clan)) report(character.edition === 'v1' ? 'Preencha nome, conceito e clã.' : 'Preencha nome, conceito, clã, Natureza e Comportamento.', 0, 'identity');
  if (character.clan === osiris && (!character.osirisOrigin || character.osirisOrigin === osiris ||
    !Object.hasOwn(clans,character.osirisOrigin))) report('Escolha o clã de origem dos Filhos de Osíris.',0);
  if (['Ventrue', 'Malkaviano', 'Ravnos', 'Tzimisce'].includes(character.clan === osiris ? character.osirisOrigin : character.clan) && !character.weakness.trim()) report('Registre a fraqueza específica do clã.', 0, 'weakness');
  for (const [groups, order, ratings, limits, label] of [
    [attributes, character.attributeOrder, character.attributes, vampireBudgets(character.edition, character.thinGeneration, character.dhampir).attributes, 'Atributos'],
    [abilities, character.abilityOrder, character.abilities, vampireBudgets(character.edition, character.thinGeneration, character.dhampir).abilities, 'Habilidades'],
  ] as const) {
    if (new Set(order).size !== 3 || order.length !== 3 || order.some((group, index) => {
      const names = (groups as Record<string, readonly string[]>)[group];
      return !names || names.reduce((total, name) => total + (ratings[name] ?? 0) * (label === 'Habilidades' ? initialAbilityPrice(character, name) : 1), 0) !== limits[index];
    })) report(`Complete a prioridade e a distribuição de ${label}.`, label === 'Atributos' ? 1 : 2, 'priorities');
  }
  const allowedDisciplines = clanDisciplines(character);
  if (character.dhampir) {
    if (character.clan !== 'Caitiff' || character.morality) report('Dhampir usa Humanidade e não recebe clã vampírico.', 0);
    if (character.flaws.some(trait => ['Décima Quarta Geração', 'Décima Quinta Geração', 'Sangue Fraco', 'Fraqueza de Clã'].includes(trait.name))) report('Revise os Defeitos exclusivos de vampiros.');
  }
  if (revisedThinBlood(character)) {
    if ((character.bonus.Disciplinas?.[personalDisciplineKey] ?? 0) > 1) report('Disciplina pessoal começa com no máximo um círculo.');
    if ((character.bonus.Disciplinas?.[personalDisciplineKey] ?? 0) && (!character.personalDiscipline.name.trim() || !character.personalDiscipline.notes.trim())) {
      report('Dê um nome à Disciplina pessoal e descreva o seu primeiro poder.');
    }
    if (character.thinGeneration === 15 && character.clan !== 'Caitiff') report('Vampiros da 15ª geração são Caitiff.', 0);
    if (character.flaws.some(trait => ['Décima Quarta Geração', 'Décima Quinta Geração'].includes(trait.name))) report('O Defeito de geração já é aplicado pelo perfil.');
    if (character.thinGeneration === 15 && hasFlaw(character, 'Sangue Fraco')) report('Sangue Fraco já faz parte da 15ª geração.');
    if (hasFlaw(character, 'Fraqueza de Clã') && (character.clan !== 'Caitiff' || !character.weakness.trim())) report('Fraqueza de Clã exige um Caitiff e a descrição da fraqueza.', 0, 'weakness');
  }
  if (character.customLineage.name.trim() && new Set(lineageDisciplines(character)).size !== 3) report('Escolha três Disciplinas distintas para a linhagem da crônica.', 0, 'lineage');
  if (character.edition === 'victorian' && (hasFlaw(character, '13ª Geração') || hasFlaw(character, 'Precursor da Gehenna')) &&
    ((character.backgrounds.Geração ?? 0) + (character.bonus.Antecedentes?.Geração ?? 0))) report('O Defeito de geração impede comprar o Antecedente Geração.');
  if (character.edition === 'v3' || character.edition === 'victorian') {
    if (character.clan === 'Caitiff' && ((character.backgrounds.Status ?? 0) || (character.bonus.Antecedentes?.Status ?? 0))) {
      report('Caitiff não pode comprar Status durante a criação.');
    }
    const path = Object.hasOwn(v3MoralPaths, character.morality) ? v3MoralPaths[character.morality] : undefined;
    if (character.morality && (!path || path.conviction !== character.conviction || path.instinct !== character.instinct)) {
      report('Escolha uma Trilha da Sabedoria da 3ª edição com as Virtudes correspondentes.', 0, 'morality');
    }
  }
  if ((character.edition === 'v1' || character.edition === 'v2') && Object.hasOwn(earlySabbatClans, character.clan) && !isEarlySabbat(character)) report('Selecione Sabá para esta variante de clã.', 0);
  if (character.edition === 'medieval' || isEarlySabbat(character)) {
    const paths = moralPathOptions(character.edition);
    const path = Object.hasOwn(paths, character.morality) ? paths[character.morality] : undefined;
    if (character.morality && (!path || path.conviction !== character.conviction || path.instinct !== character.instinct))
      report('Escolha um Caminho ou Trilha deste livro.', 0, 'morality');
  }
  if (character.morality) {
    const [conscience, control] = virtueNames(character);
    if ((character.virtues[conscience] ?? 0) + virtueBase(conscience, character) < 1 || (character.virtues[control] ?? 0) + virtueBase(control, character) < 1) report('Distribua pelo menos um ponto em cada Virtude da Trilha.', 3, 'virtues');
  }
  const disciplineBudget = disciplineBudgetFor(character);
  const backgroundBudget = backgroundBudgetFor(character);
  if (sum(character.disciplines) !== disciplineBudget || Object.keys(character.disciplines).some(name => character.disciplines[name] && !allowedDisciplines.includes(name))) report(`Distribua os ${disciplineBudget} pontos iniciais em Disciplinas permitidas.`, 3, 'disciplines');
  if (guideSalubri(character) && character.backgrounds.Geração !== 5) report('Salubri do Guia usam os cinco pontos iniciais em Geração.', 3, 'backgrounds');
  if ([...Object.entries(character.backgrounds), ...Object.entries(character.bonus.Antecedentes ?? {})]
    .some(([name, dots]) => dots && !vampireBackgroundAllowed(character, name))) {
    report(character.edition === 'v3' ? 'Revise os Antecedentes restritos pelo clã ou pela geração.'
      : 'Revise os Antecedentes restritos à seita ou à linhagem.', 3, 'backgrounds');
  }
  if (sum(character.backgrounds) !== backgroundBudget) report(`Distribua ${backgroundBudget} pontos iniciais de Antecedentes.`, 3, 'backgrounds');
  if (character.edition === 'ebony') {
    if ((character.virtues.Orun ?? 0) < 1 || (character.virtues.Aye ?? 0) < 1 || sum(character.virtues) !== 10 || character.virtues.Coragem) {
      report('Distribua 10 pontos entre Orun e Aye, com pelo menos 1 em cada.', 3, 'virtues');
    }
    if ((character.bonus.Virtudes?.Orun ?? 0) + (character.bonus.Virtudes?.Aye ?? 0) > 0) {
      report('Orun e Aye somados não podem exceder 10 na criação.');
    }
    if (hasFlaw(character, 'Abraço Corrompido') && creationGeneration(character) >= 14) report('Abraço Corrompido exige 13ª geração ou mais antiga.');
    if (hasFlaw(character, 'Geração Fixa') && creationGeneration(character) < 12) report('Geração Fixa exige 12ª geração ou mais recente.');
    if (hasFlaw(character, 'Abraço Infeliz') && (sum(character.disciplines) + sum(character.bonus.Disciplinas ?? {}) > 7 ||
      (character.backgrounds.Status ?? 0) || (character.bonus.Antecedentes?.Status ?? 0))) report('Abraço Infeliz permite até 7 pontos em Disciplinas e impede Status inicial.');
    if (character.flaws.some(trait => ['Décima Quarta Geração', 'Décima Quinta Geração'].includes(trait.name))) report('A geração inicial dos Laibon é definida pelo Antecedente Geração.');
    if (hasQuality(character, 'Dia Estranho') && creationGeneration(character) < 13) report('Dia Estranho exige 13ª ou 14ª geração.');
    const thinBlood = character.flaws.find(trait => trait.name === 'Sangue Fraco');
    if (thinBlood && thinBlood.cost !== (creationGeneration(character) === 14 ? 2 : 4)) report('Revise o custo de Sangue Fraco conforme a geração.');
  } else if (sum(character.virtues) !== vampireVirtueBudget(character)) report(`Distribua os ${vampireVirtueBudget(character)} pontos adicionais de Virtudes.`, 3, 'virtues');
  if (character.edition === 'ghoul') {
    if (character.clan === 'Servo' && !Object.hasOwn(v3Clans, character.masterClan)) report('Escolha o clã do Dominador.', 0);
    if (character.morality && (!ghoulPathAllowed(character) || !Object.hasOwn(v3MoralPaths, character.morality) ||
        v3MoralPaths[character.morality].conviction !== character.conviction || v3MoralPaths[character.morality].instinct !== character.instinct)) report('Trilhas são reservadas a Revenantes e servos do Sabá.', 0);
    const dominator = (character.backgrounds.Dominador ?? 0) + (character.bonus.Antecedentes?.Dominador ?? 0);
    if (dominator && ![[11, 12, 13], [9, 10], [8], [7], [6]][dominator - 1]?.includes(character.masterGeneration))
      report('A geração da fonte de vitae deve corresponder à graduação do Antecedente Dominador.', 0);
    if (character.clan === 'Obertus' && !character.weakness.trim()) report('Escolha a Perturbação da família Obertus.', 0, 'weakness');
    if (['Visão Circular', 'Carapaça', 'Patágios'].some(name => hasQuality(character, name)) && !hasFlaw(character, 'Monstruoso'))
      report('Visão Circular, Carapaça e Patágios exigem o Defeito Monstruoso.');
    if (hasQuality(character, 'Dominador Benévolo') && !dominator) report('Dominador Benévolo exige o Antecedente Dominador.');
    if (ghoulLineages[character.clan]?.length && (hasQuality(character, 'Cigano Verdadeiro') || hasQuality(character, 'Parente') || hasFlaw(character, 'Parente')))
      report('Revenantes não podem selecionar Parente ou Cigano Verdadeiro.');
    for (const category of ['Antecedentes', 'Disciplinas'] as const) {
      const base = category === 'Antecedentes' ? character.backgrounds : character.disciplines;
      if ([...Object.entries(base), ...Object.entries(character.bonus[category] ?? {})].some(([name, dots]) => dots && !ghoulTraitAllowed(character, category, name)))
        report(`Revise as opções de ${category} do carniçal.`);
    }
  }
  if (Object.entries(character.bonus.Disciplinas ?? {}).some(([name, dots]) => dots && !camarillaDisciplineAllowed(character, name)))
    report('Revise as compras de Disciplinas exclusivas de outra linhagem.');
  if (character.edition === 'v3' && character.clan === 'Nosferatu' && hasQuality(character, 'Conhecedor Subterrâneo'))
    report('Nosferatu não pode comprar Conhecedor Subterrâneo.');
  if (character.edition === 'medieval' && (character.qualities.length || character.flaws.length)) report('Qualidades e Defeitos não fazem parte da criação deste livro-base.');
  if (character.edition === 'v3' && !revisedThinBlood(character) && flawCredit(character) > 7) report('A criação pelo livro básico permite até sete pontos de Defeitos.');
  if (bonusBalance(character) !== 0) report(bonusBalanceIssue);
  if (hasFlaw(character, 'Criança') && !hasFlaw(character, 'Estatura Baixa')) report('Criança exige o Defeito Estatura Baixa.');
  if ([...character.qualities, ...character.flaws].some(trait => !trait.name.trim())) report('Preencha o nome de cada Qualidade e Defeito.');
  for (const group of bonusGroups(character)) {
    for (const name of group.names) {
      const max = group.category === 'Atributos' ? attributeLimit(character, name)
        : group.category === 'Disciplinas' ? character.dhampir || name === personalDisciplineKey ? 1 : disciplineLimitFor(character) : group.category === 'Virtudes' ? virtueLimit(name, character) : group.max;
      if (ratingTotal(character, group, name) > max) report(`Ajuste a graduação de ${name}.`);
    }
  }
  const groups = bonusGroups(character);
  const ratings = (category: BonusCategory, name: string) => ratingTotal(character, groups.find(group => group.category === category)!, name);
  if (character.clan === osiris) {
    if (ratings('Humanidade','Humanidade') < 8) report('Filhos de Osíris exigem Humanidade 8 na criação.');
    if (ratings('Disciplinas','Bardo') < 1) report('Filhos de Osíris precisam aprender Bardo.');
  } else if ((character.edition === 'v1' || character.edition === 'v2') && ratings('Disciplinas','Bardo') > 0) report('Bardo é exclusivo dos Filhos de Osíris.');
  if (hasQuality(character, 'Líder Nato') && ratings('Atributos', 'Carisma') < 3) report('Líder Nato exige Carisma 3.');
  if (hasQuality(character, 'Fé Verdadeira') && (character.edition === 'ebony' || character.morality || ratings('Humanidade', 'Humanidade') < 9)) report('Fé Verdadeira exige Humanidade 9.');
  if (hasQuality(character, 'Imunidade ao Laço de Sangue') && character.clan === 'Tremere') report('Tremere não pode comprar Imunidade ao Laço de Sangue.');
  if (hasQuality(character, 'Disciplina Adicional') && (character.clan === 'Caitiff' || !vampireRules(character.edition).disciplines.includes(character.extraDiscipline) || !camarillaDisciplineAllowed(character, character.extraDiscipline) || lineageDisciplines(character).includes(character.extraDiscipline))) report('Disciplina Adicional exige uma nova Disciplina e um clã.');
  if (hasFlaw(character, 'Cabeça Quente') && character.clan === 'Brujah') report('Brujah não pode comprar Cabeça Quente.');
  if (isEarlySabbat(character) && character.clan === 'Lasombra' && hasFlaw(character, 'Não Possui Reflexo')) report('A fraqueza dos Lasombra já inclui a ausência de reflexo.');
  if (hasFlaw(character, 'Imagem sem Reflexo') && ['Lasombra', 'Lasombra antitribu'].includes(character.clan)) report('Lasombra já possui a fraqueza Imagem sem Reflexo.');
  if (hasFlaw(character, 'Exclusão da Presa') && character.clan === 'Ventrue') report('Ventrue já possui uma restrição alimentar de clã.');
  if (hasFlaw(character, 'Monstruoso') && appearanceZero(character)) report('Monstruoso não pode ser combinado com Aparência 0 por fraqueza de clã.');
  if (hasFlaw(character, 'Criança') && (!hasFlaw(character, 'Estatura Baixa') || ratings('Atributos', 'Força') > 2 || ratings('Atributos', 'Vigor') > 2)) report('Criança exige Estatura Baixa e limita Força e Vigor a 2 na criação.');
  if (character.edition !== 'ebony' && creationGeneration(character) > 13) {
    if (hasFlaw(character, 'Décima Quarta Geração') && hasFlaw(character, 'Décima Quinta Geração')) report('Escolha apenas um Defeito de geração.');
    if (ratings('Antecedentes', 'Geração') || ratings('Antecedentes', 'Status')) report('Geração e Status ficam indisponíveis na criação de 14ª ou 15ª geração.');
  }
  if (character.morality && !isEarlySabbat(character) && character.edition !== 'medieval' && 1 + (character.virtues.Coragem ?? 0) + (character.bonus['Força de Vontade']?.['Força de Vontade'] ?? 0) < 5) report('Uma Trilha da Sabedoria exige Força de Vontade inicial 5 ou mais.');
  if (character.edition === 'ebony' && ratings('Disciplinas', 'Dur-An-Ki') > 0 &&
      !ebonyPaths.includes(character.magic['Dur-An-Ki']?.path ?? '')) report('Escolha a linha primária de Dur-An-Ki.', 5, 'magic');
  for (const name of magicArts) {
    if (ratings('Disciplinas', name) === 0 || (['v1', 'v2'].includes(character.edition) && name !== 'Taumaturgia')) continue;
    if (hasQuality(character, 'Resistência a Magia') && (character.edition !== 'v3' || name === 'Taumaturgia')) report(`Resistência a Magia impede ${name}.`);
    if (character.edition === 'medieval' && name === 'Taumaturgia') {
      if (!medievalThaumaturgyPaths.includes(character.magic[name]?.path ?? '')) report('Escolha a trilha primária medieval de Taumaturgia.', 5, 'magic');
      if (!medievalFirstRituals.includes(character.magic[name]?.ritual ?? '')) report('Escolha um ritual inicial medieval de Taumaturgia.', 5, 'magic');
    }
    if (character.edition === 'v20' && !character.magic[name]?.path.trim()) report(`Registre a trilha primária de ${name}.`, 5, 'magic');
    if (['v3', 'ebony', 'victorian', 'ghoul'].includes(character.edition)) {
      if (!v3PrimaryPaths[name]?.includes(character.magic[name]?.path ?? '')) report(`Escolha a linha primária de ${name}.`, 5, 'magic');
      if (!v3FirstRituals[name]?.includes(character.magic[name]?.ritual ?? '')) report(`Escolha um ritual inicial de ${name}.`, 5, 'magic');
    }
    if (character.edition === 'v1') {
      const forms = character.magic[name]?.path.split('|').filter(Boolean).slice(0, ratings('Disciplinas', name) - 1) ?? [];
      if (forms.length !== ratings('Disciplinas', name) - 1 || new Set(forms).size !== forms.length || forms.some(form => !v1Forms.includes(form))) {
        report('Escolha uma Forma de Taumaturgia distinta para cada graduação a partir da segunda.', 5, 'magic');
      }
    }
    if (!character.magic[name]?.ritual.trim()) report(`Registre o ritual inicial de nível 1 de ${name}.`, 5, 'magic');
  }
  return issues;
}

export function creationIssues(character: V20Character) {
  return creationIssueDetails(character).map(issue => issue.message);
}

export const magicArts = ['Taumaturgia', 'Necromancia'];
export const healthLevels = ['Escoriado', 'Machucado', 'Ferido', 'Ferido gravemente', 'Espancado', 'Aleijado', 'Incapacitado'];
export const woundPenalties = [0, 0, 1, 1, 2, 2, 5, 0];
const standardHealthTrack = healthLevels.map((label, index) => ({ label, penalty: woundPenalties[index + 1] }));
export function vampireHealthTrack(c: V20Character) {
  return hasQuality(c, 'Corpo Grande')
    ? [...standardHealthTrack.slice(0, 2), standardHealthTrack[1], ...standardHealthTrack.slice(2)]
    : standardHealthTrack;
}
export const vampireInitialFaith = (c: V20Character) => Number(hasQuality(c, 'Fé Verdadeira'));
export function vampireMovementEffect(c: V20Character, dexterity: number) {
  if (hasFlaw(c, 'Aleijado')) return 'Caminhada · 1,75 m/turno · Sem corrida';
  if (hasFlaw(c, 'Estatura Baixa')) return `Corrida · ${(20 + 3 * dexterity) / 2} m/turno`;
  return '';
}
const bloodLimits = [[50, 10], [40, 8], [30, 6], [20, 4], [15, 3], [14, 2], [13, 1], [12, 1], [11, 1], [10, 1]];

export function revisedBloodUse(character: V20Character) {
  if (!revisedThinBlood(character)) return undefined;
  const generation = character.play.generation ?? character.thinGeneration;
  if (generation !== 14 && generation !== 15) return undefined;
  return { usable: generation === 14 ? 8 : 6, multiplier: generation === 15 || hasFlaw(character, 'Sangue Fraco') ? 2 : 1 };
}

export function generationRules(character: V20Character) {
  if (character.edition === 'ghoul' || character.dhampir) return { generation: character.masterGeneration, bloodCapacity: 10, bloodPerTurn: 1, traitMax: 5 };
  const generation = character.play.generation ?? creationGeneration(character);
  const [bloodCapacity, bloodPerTurn] = bloodLimits[generation - 4] ?? bloodLimits[9];
  return { generation, bloodCapacity, bloodPerTurn: character.edition === 'v2' && generation === 7 ? 5 : bloodPerTurn, traitMax: Math.max(5, 13 - generation) };
}

export function evaluateXp(character: V20Character) {
  const secondEdition = character.edition === 'v1' || character.edition === 'v2';
  const groups = bonusGroups(character);
  const ratings = Object.fromEntries(groups.map(group => [
    group.category, Object.fromEntries(group.names.map(name => [name, ratingTotal(character, group, name)])),
  ])) as Record<BonusCategory, Ratings>;
  const paths: Record<string, Ratings> = {};
  const firstEdition = character.edition === 'v1';
  if (firstEdition && ratings.Disciplinas.Taumaturgia > 1) {
    const forms = character.magic.Taumaturgia?.path.split('|').filter(Boolean) ?? [];
    paths.Taumaturgia = Object.assign(Object.create(null), Object.fromEntries(
      forms.slice(0, ratings.Disciplinas.Taumaturgia - 1).map(form => [form, 1]),
    ));
  }
  const combinations: string[] = [];
  const powers: { discipline: string; level: number; name: string }[] = [];
  let balance = 0;
  const history: { label: string; points: number }[] = [];
  const { traitMax, generation } = generationRules(character);
  const clanPowers = clanDisciplines(character);
  const caitiff = character.clan === 'Caitiff' || character.clan === 'Pander';
  const thinBloodXp = revisedThinBlood(character) && generation >= 14;
  const disciplineMultiplier = (name: string) => character.dhampir ? 25 : thinBloodXp ? caitiff ? 12 : clanPowers.includes(name) ? 10 : 14 : character.edition === 'ghoul' ? (character.clan === 'Servo' ? v3Clans[character.masterClan] ?? [] : character.clan === 'Independente' ? ['Rapidez', 'Fortitude', 'Potência'] : ghoulLineages[character.clan] ?? []).includes(name) ? 15 : 25 : character.edition === 'v1'
    ? caitiff ? 4 : clanPowers.includes(name) ? 3 : 5
    : caitiff && !character.customLineage.name ? character.edition === 'medieval' ? 7 : 6 : clanPowers.includes(name) ? 5 : 7;

  for (const entry of character.xp) {
    if (entry.type === 'award') {
      if (!Number.isSafeInteger(entry.points) || entry.points < 1 || entry.points > 10000 || !entry.note.trim()) throw new Error('Crédito de XP inválido.');
      balance += entry.points;
      history.push({ label: entry.note, points: entry.points });
      continue;
    }
    let cost: number;
    let label: string;
    if (entry.type === 'combination') {
      const item = Object.hasOwn(camarillaCombinations, entry.name) ? camarillaCombinations[entry.name] : undefined;
      if (character.edition !== 'v3' || character.dhampir || !item || combinations.includes(entry.name) ||
        Object.entries(item.needs).some(([discipline, dots]) => dots > traitMax || (ratings.Disciplinas[discipline] ?? 0) < dots)) {
        throw new Error('O poder combinado exige as Disciplinas e graduações indicadas.');
      }
      cost = item.cost;
      label = entry.name;
      combinations.push(entry.name);
    } else if (entry.type === 'power') {
      if (secondEdition && !isEarlySabbat(character) || entry.discipline === 'Voo' || !disciplines.includes(entry.discipline) || magicArts.includes(entry.discipline) || !Number.isInteger(entry.level) ||
        entry.level < 6 || entry.level > ratings.Disciplinas[entry.discipline] || !entry.name.trim()) throw new Error('Escolha um nível avançado já alcançado.');
      if (powers.some(power => power.discipline === entry.discipline && power.name.toLowerCase() === entry.name.trim().toLowerCase())) throw new Error('Poder avançado já registrado.');
      cost = (entry.level - 1) * disciplineMultiplier(entry.discipline);
      powers.push({ discipline: entry.discipline, level: entry.level, name: entry.name.trim() });
      label = `${entry.discipline} ${entry.level} · ${entry.name.trim()}`;
    } else if (entry.type === 'path') {
      const art = ratings.Disciplinas[entry.art] ?? 0;
      const validPath = firstEdition ? entry.art === 'Taumaturgia' && Object.hasOwn(paths.Taumaturgia ?? {}, entry.name) : secondEdition ? entry.art === 'Taumaturgia' && v2Paths.includes(entry.name)
        : magicArts.includes(entry.art) && entry.name.trim() && character.magic[entry.art]?.path.trim() &&
          entry.name.toLowerCase() !== character.magic[entry.art].path.trim().toLowerCase();
      if (!validPath || (character.edition === 'medieval' && !medievalThaumaturgyPaths.includes(entry.name))) throw new Error(secondEdition ? 'Escolha uma trilha de Taumaturgia da segunda edição.'
        : 'Escolha uma trilha secundária distinta de uma arte conhecida.');
      const secondary = paths[entry.art] ??= Object.create(null) as Ratings;
      const key = Object.keys(secondary).find(name => name.toLowerCase() === entry.name.toLowerCase()) ?? entry.name;
      const current = Object.prototype.hasOwnProperty.call(secondary, key) ? secondary[key] : 0;
      const minimum = secondEdition ? 1 : entry.art === 'Necromancia' ? 3 : 2;
      if (art < minimum) throw new Error(secondEdition ? 'A compra de trilhas exige Taumaturgia.'
        : `A trilha primária precisa chegar ao nível ${minimum}.`);
      if (entry.art === 'Necromancia' && !current && Object.keys(secondary).length >= 1 && art < 5) throw new Error('A terceira trilha necromântica exige nível 5 na primária.');
      const max = !secondEdition && entry.art === 'Taumaturgia' && art < 5 ? art - 1 : 5;
      if (current >= max) throw new Error('A trilha atingiu o limite de graduação.');
      cost = thinBloodXp ? current ? current * 8 : 10 : firstEdition ? [2, 3, 3, 4][Object.keys(secondary).indexOf(key)] : (character.edition === 'ghoul' || character.dhampir) ? current ? current * 15 : 20 : current ? current * (character.edition === 'medieval' ? 5 : 4) : 7;
      secondary[key] = current + 1;
      label = `${entry.art} · ${key} ${current + 1}`;
    } else {
      const group = groups.find(item => item.category === entry.category && (item.names as readonly string[]).includes(entry.name));
      if (entry.category === 'Disciplinas' && entry.name === 'Bardo' && secondEdition &&
        (character.clan !== osiris || (ratings.Disciplinas.Bardo + 1 > ratings.Humanidade.Humanidade))) throw new Error('Bardo exige ingresso nos Filhos de Osíris e Humanidade suficiente.');
      if (entry.category === 'Disciplinas' && !camarillaDisciplineAllowed(character, entry.name)) throw new Error('Disciplina exclusiva de outra linhagem.');
      if (!ghoulTraitAllowed(character, entry.category, entry.name)) throw new Error('Opção indisponível para este carniçal.');
      if (entry.category === 'Disciplinas' && entry.name === personalDisciplineKey && !character.personalDiscipline.name.trim()) throw new Error('Defina o nome da Disciplina pessoal.');
      if (!group || entry.category === 'Antecedentes' || (character.edition === 'v1' && entry.category === 'Humanidade')) throw new Error('Característica indisponível para compra com XP.');
      const current = ratings[entry.category][entry.name];
      const max = entry.category === 'Atributos' ? attributeLimit(character, entry.name, traitMax)
        : entry.category === 'Disciplinas' ? disciplineLimitFor(character, generation, traitMax)
        : entry.category === 'Habilidades' ? traitMax : entry.category === 'Virtudes' ? virtueLimit(entry.name, character) : entry.category === 'Humanidade' ? 10 : group.max;
      if (entry.category === 'Disciplinas' && magicArts.includes(entry.name)) {
        if (hasQuality(character, 'Resistência a Magia') && (character.edition !== 'v3' || entry.name === 'Taumaturgia')) throw new Error('Resistência a Magia impede esta compra.');
        if (!character.magic[entry.name]?.ritual.trim()) throw new Error('Informe o ritual inicial da Disciplina.');
        if (!secondEdition && !character.magic[entry.name]?.path.trim()) throw new Error('Informe a trilha primária da Disciplina.');
      }
      const newForm = firstEdition && entry.category === 'Disciplinas' && entry.name === 'Taumaturgia' && current > 0 && current < 5;
      if (newForm) {
        const forms = paths.Taumaturgia ??= Object.create(null) as Ratings;
        if (!v1Forms.includes(entry.power) || Object.hasOwn(forms, entry.power)) throw new Error('Escolha uma Forma de Taumaturgia ainda desconhecida.');
        forms[entry.power] = 1;
      }
      if (character.edition === 'ebony' && entry.category === 'Virtudes' && entry.name !== 'Coragem') {
        const generationMaximum = ({ 4: 20, 5: 18, 6: 15, 7: 13, 8: 12, 9: 11 } as Record<number, number>)[generation] ?? 10;
        const maximum = generationMaximum + Math.max(0, ratings['Força de Vontade']['Força de Vontade'] - 7);
        if (ratings.Virtudes.Orun + ratings.Virtudes.Aye >= maximum) throw new Error('Orun e Aye atingiram o limite combinado.');
      }
      if (character.edition === 'ebony' && entry.category === 'Disciplinas' && hasFlaw(character, 'Abraço Infeliz') && sum(ratings.Disciplinas) >= 7) {
        throw new Error('Abraço Infeliz limita o total de pontos em Disciplinas a 7.');
      }
      if (current >= max) throw new Error('Limite de graduação atingido.');
      const advanced = entry.category === 'Disciplinas' && entry.name !== 'Voo' && !(secondEdition && entry.name === 'Bardo') && current >= 5;
      if (advanced && !entry.power.trim()) throw new Error(!secondEdition && entry.name === 'Taumaturgia' ? 'Informe a linha secundária que recebe o ponto.' : 'Informe o poder avançado aprovado pelo Narrador.');
      if (advanced && (secondEdition || entry.name !== 'Taumaturgia') && powers.some(power => power.discipline === entry.name && power.name.toLowerCase() === entry.power.trim().toLowerCase())) throw new Error('Poder avançado já registrado.');
      const multiplier = disciplineMultiplier(entry.name);
      const costs = {
        Atributos: current * (character.edition === 'ghoul' || character.dhampir ? 5 : 4), Habilidades: current ? current * (guideDiscountApplies(character, entry.name) ? 1 : 2) : 3, Disciplinas: current ? current * multiplier : thinBloodXp ? 15 : character.edition === 'ghoul' || character.dhampir ? 20 : character.edition === 'v1' ? 7 : 10,
        Virtudes: current * (character.edition === 'v1' ? 1 : 2), Humanidade: current * 2, 'Força de Vontade': current,
      };
      cost = costs[entry.category];
      ratings[entry.category][entry.name] = current + 1;
      if (advanced && !secondEdition && entry.name === 'Taumaturgia') {
        const secondary = paths.Taumaturgia ??= Object.create(null) as Ratings;
        const path = Object.keys(secondary).find(name => name.toLowerCase() === entry.power.trim().toLowerCase()) ?? entry.power.trim();
        if (path.toLowerCase() === character.magic.Taumaturgia.path.trim().toLowerCase()) throw new Error('A linha primária já atingiu o nível 5.');
        if ((secondary[path] ?? 0) >= 5) throw new Error('A linha secundária já atingiu o nível 5.');
        secondary[path] = (secondary[path] ?? 0) + 1;
      } else if (secondEdition && entry.name === 'Bardo' && current >= 5) {
        powers.push({ discipline:entry.name, level:current + 1, name:osirisPowers[current] });
      } else if (advanced) powers.push({ discipline: entry.name, level: current + 1, name: entry.power.trim() });
      label = `${entry.category === 'Humanidade' && character.morality ? character.morality : entry.category === 'Disciplinas' ? vampireDisciplineLabel(character, entry.name) : entry.name} ${current + 1}${advanced || newForm ? ` · ${entry.power.trim()}` : ''}`;
    }
    if (balance < cost) throw new Error(`Saldo insuficiente para ${label}. Custo de ${cost} XP.`);
    balance -= cost;
    history.push({ label, points: -cost });
  }
  return { balance, ratings, paths, powers, combinations, history };
}

export function rollStoryteller(dice: number[], difficulty: number, specialty: boolean) {
  const raw = dice.filter(value => value >= difficulty).length;
  const ones = dice.filter(value => value === 1).length;
  const extra = specialty ? dice.filter(value => value === 10).length : 0;
  return { successes: Math.max(0, raw + extra - ones), botch: raw === 0 && ones > 0 };
}

function rerollTens(dice: number[], rollDie: () => number) {
  for (let index = 0; index < dice.length; index++) {
    if (dice[index] === 10) dice.push(rollDie());
  }
}

export function rollRevisedEdition(dice: number[], difficulty: number, specialty: boolean, rollDie: () => number) {
  if (specialty) rerollTens(dice, rollDie);
  return rollStoryteller(dice, difficulty, false);
}

export function rollSecondEdition(dice: number[], difficulty: number, specialty: boolean, rollDie: () => number) {
  if (specialty) rerollTens(dice, rollDie);
  const successes = dice.filter(value => value >= difficulty).length - dice.filter(value => value === 1).length;
  return { successes: Math.max(0, successes), botch: successes < 0 };
}

function record(input: unknown): Record<string, unknown> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Dados de ficha V20 inválidos.');
  return input as Record<string, unknown>;
}
function integer(input: unknown, min: number, max: number): number {
  if (typeof input !== 'number' || !Number.isSafeInteger(input) || input < min || input > max) throw new Error('Valor numérico fora dos limites da ficha V20.');
  return input;
}
function string(input: unknown): string {
  if (typeof input !== 'string' || input.length > 4000) throw new Error('Campo de texto inválido na ficha V20.');
  return input;
}
function flag(input: unknown): boolean {
  if (typeof input !== 'boolean') throw new Error('Opção inválida na ficha V20.');
  return input;
}
function list<T>(input: unknown, max: number, parse: (item: unknown) => T): T[] {
  if (!Array.isArray(input) || input.length > max) throw new Error('Lista inválida na ficha V20.');
  return input.map(parse);
}
function keyed<T>(input: unknown, allowed: readonly string[], parse: (value: unknown, key: string) => T): Record<string, T> {
  return Object.fromEntries(Object.entries(record(input)).map(([key, value]) => {
    if (!allowed.includes(key)) throw new Error(`Característica V20 desconhecida: ${key}.`);
    return [key, parse(value, key)];
  }));
}

export function parseV20Character(input: unknown): V20Character {
  const raw = record(input);
  if (!isVampireEdition(raw.edition) || raw.gameType !== 'Vampire' || ![1, 2].includes(raw.schemaVersion as number)) throw new Error('Formato de ficha de Vampiro incompatível.');
  const defaults = newV20Character(raw.edition);
  const character = { ...defaults };
  const thinGeneration = raw.thinGeneration ?? 0;
  if ((thinGeneration !== 0 && thinGeneration !== 14 && thinGeneration !== 15) ||
    (thinGeneration !== 0 && raw.edition !== 'v3')) throw new Error('Perfil de geração incompatível.');
  character.thinGeneration = thinGeneration;
  character.dhampir = flag(raw.dhampir ?? false);
  character.dhampirGhoul = flag(raw.dhampirGhoul ?? false);
  if ((character.dhampir && (raw.edition !== 'v3' || thinGeneration !== 0)) || (!character.dhampir && character.dhampirGhoul)) {
    throw new Error('Perfil dhampir incompatível.');
  }
  const personal = record(raw.personalDiscipline ?? defaults.personalDiscipline);
  character.personalDiscipline = { name: string(personal.name), notes: string(personal.notes) };
  // Virtue bases depend on the creation profile and path, both decoded before ratings.
  for (const key of ['name', 'concept', 'notes', 'clan', 'nature', 'demeanor', 'weakness', 'morality', 'extraDiscipline', 'player', 'chronicle', 'sire', 'sect', 'haven', 'masterClan', 'masterDiscipline'] as const) character[key] = string(raw[key] ?? defaults[key]);
  for (const key of ['conviction', 'instinct', 'disciplineFocus', 'complete', 'guideDiscount', 'ghoulAlternateScale', 'useEarlySabbat'] as const) character[key] = flag(raw[key] ?? defaults[key]);
  const { abilities, clans, disciplines, backgrounds } = vampireRules(raw.edition);
  character.osirisOrigin = string(raw.osirisOrigin ?? '');
  if (character.osirisOrigin && (character.clan !== osiris || character.osirisOrigin === osiris || !Object.hasOwn(clans,character.osirisOrigin)))
    throw new Error('Clã de origem inválido para os Filhos de Osíris.');
  character.masterGeneration = integer(raw.masterGeneration ?? 13, 4, 13);
  if (!character.morality && (character.conviction || character.instinct)) throw new Error('Virtudes alternativas exigem uma Trilha.');
  if (character.clan && !Object.prototype.hasOwnProperty.call(clans, character.clan)) throw new Error('Clã desconhecido para a edição.');
  const attributeNames = Object.values(attributes).flat();
  const abilityNames = Object.values(abilities).flat();
  character.attributeOrder = list(raw.attributeOrder, 3, string);
  character.abilityOrder = list(raw.abilityOrder, 3, string);
  if (character.attributeOrder.some(name => !(name in attributes)) || character.abilityOrder.some(name => !(name in abilities))) throw new Error('Prioridade V20 inválida.');
  character.attributes = keyed(raw.attributes, attributeNames, (value, name) => integer(value, 0, 4));
  character.abilities = keyed(raw.abilities, abilityNames, value => integer(value, 0, 3));
  character.disciplines = keyed(raw.disciplines, disciplines, value => integer(value, 0, 4));
  character.backgrounds = keyed(raw.backgrounds, backgrounds, value => integer(value, 0, 5));
  character.virtues = keyed(raw.virtues, virtueNames(character), (value, name) => integer(value, 0, virtueLimit(name, character) - virtueBase(name, character)));
  character.bonus = keyed(raw.bonus, Object.keys(bonusCosts), (value, name) => {
    const group = bonusGroups(character).find(item => item.category === name);
    if (!group) throw new Error('Categoria de bônus indisponível nesta edição.');
    return keyed(value, group.names, dots => integer(dots, 0, group.max));
  });
  for (const key of ['qualities', 'flaws'] as const) character[key] = list(raw[key], 100, value => {
    const trait = record(value);
    return { name: string(trait.name), cost: integer(trait.cost, 1, 7) };
  });
  if (character.edition !== 'v3' && flawCredit(character) > 7) throw new Error('Os Defeitos ultrapassam o limite de 7 pontos de bônus.');
  character.specialties = keyed(raw.specialties ?? {}, [...attributeNames, ...abilityNames], string);
  character.magic = keyed(raw.magic, raw.edition === 'v1' || raw.edition === 'v2' ? ['Taumaturgia'] : raw.edition === 'ebony' ? [...magicArts, 'Dur-An-Ki'] : magicArts, value => {
    const art = record(value);
    return { path: string(art.path), ritual: string(art.ritual) };
  });
  character.blood = integer(raw.blood, 0, 10);
  character.lastStep = integer(raw.lastStep ?? (character.name ? 5 : 0), 0, 5);
  const lineage = record(raw.customLineage ?? defaults.customLineage);
  character.customLineage = { name: string(lineage.name), disciplines: list(lineage.disciplines, 3, value => {
    const name = string(value);
    if (!disciplines.includes(name)) throw new Error('Disciplina de linhagem desconhecida.');
    return name;
  }) };
  if ((raw.edition === 'v1' || raw.edition === 'v2') && ((!isEarlySabbat(character) && (character.morality || character.conviction || character.instinct)) ||
    character.disciplineFocus || character.extraDiscipline || character.customLineage.name ||
    character.customLineage.disciplines.length ||
    (raw.edition === 'v2' && character.magic.Taumaturgia?.path))) throw new Error('Opção incompatível com a segunda edição.');
  if (raw.edition === 'ebony' && character.morality) throw new Error('Laibon usam Orun e Aye como Virtudes.');
  if (['v3', 'ebony', 'victorian', 'ghoul', 'medieval'].includes(raw.edition) && (character.disciplineFocus || (raw.edition !== 'v3' && character.extraDiscipline) || character.customLineage.name || character.customLineage.disciplines.length)) {
    throw new Error('Opção incompatível com a terceira edição.');
  }
  character.xp = list(raw.xp ?? [], 2000, value => {
    const entry = record(value);
    if (entry.type === 'award') return { type: 'award', points: integer(entry.points, 1, 10000), note: string(entry.note) };
    if (entry.type === 'combination') return { type: 'combination', name: string(entry.name) };
    if (entry.type === 'power') return { type: 'power', discipline: string(entry.discipline), level: integer(entry.level, 6, 9), name: string(entry.name) };
    if (entry.type === 'path') return { type: 'path', art: string(entry.art), name: string(entry.name) };
    if (entry.type === 'trait' && typeof entry.category === 'string' && Object.keys(bonusCosts).includes(entry.category)) {
      return { type: 'trait', category: entry.category as BonusCategory, name: string(entry.name), power: string(entry.power) };
    }
    throw new Error('Lançamento de XP não reconhecido.');
  });
  const play = record(raw.play ?? defaults.play);
  const condition = string(play.condition ?? defaults.play.condition);
  if (!['Ativo', 'Torpor', 'Morte Final'].includes(condition)) throw new Error('Condição de vitalidade desconhecida.');
  character.play = {
    condition,
    blood: play.blood === null ? null : integer(play.blood, 0, 50),
    willpower: play.willpower === null ? null : integer(play.willpower, 0, 10),
    spentBlood: integer(play.spentBlood, 0, 10),
    generation: play.generation === null ? null : integer(play.generation, 4, revisedThinBlood(character) ? character.thinGeneration : 13),
    damage: list(play.damage, vampireHealthTrack(character).length, value => {
      const item = string(value);
      if (!(raw.edition === 'v1' || raw.edition === 'v2' ? ['Normal', 'Agravado'] : ['Contusão', 'Letal', 'Agravado']).includes(item)) throw new Error('Tipo de ferimento desconhecido.');
      return item;
    }),
  };
  character.learnedRituals = list(raw.learnedRituals ?? [], 100, value => {
    const ritual = record(value);
    const art = string(ritual.art);
    if (!magicArts.includes(art) || ((raw.edition === 'v1' || raw.edition === 'v2') && art !== 'Taumaturgia')) throw new Error('Arte ritual desconhecida.');
    return { art, name: string(ritual.name), level: integer(ritual.level, 1, 5) };
  });
  if (character.complete) {
    let issues = creationIssues(character);
    if (character.edition === 'v2') {
      // Preserve completed sheets that balanced under the previously published prices.
      const oldBalance = bonusBalance(character) + (character.bonus.Humanidade?.Humanidade ?? 0)
        - (character.bonus['Força de Vontade']?.['Força de Vontade'] ?? 0);
      if (oldBalance === 0) issues = issues.filter(issue => issue !== bonusBalanceIssue);
    }
    if (issues.length && raw.schemaVersion === 1 && !character.xp.length) character.complete = false;
    else if (issues.length) throw new Error('A ficha finalizada contém pendências de criação.');
  }
  if (!character.complete && !character.xp.length && Object.hasOwn(moralPathOptions(character.edition), character.morality)) {
    Object.assign(character, selectMoralPath(character, character.morality));
  }
  if (character.complete || character.xp.length) evaluateXp(character);
  return character;
}
