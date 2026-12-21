export type VigilEdition = 'vigil1' | 'vigil2' | 'slasher';
export const isVigil = (edition: string): edition is VigilEdition => ['vigil1', 'vigil2', 'slasher'].includes(edition);
export const professions: Record<string, string[]> = {
  Acadêmico: ['Acadêmicos', 'Ciência'], Artista: ['Ofícios', 'Expressão'], Atleta: ['Esportes', 'Medicina'],
  Policial: ['Manha', 'Armas de Fogo'], Criminoso: ['Furto', 'Manha'], Detetive: ['Empatia', 'Investigação'],
  Médico: ['Empatia', 'Medicina'], Engenheiro: ['Ofícios', 'Ciência'], Hacker: ['Computador', 'Ciência'],
  'Assassino profissional': ['Armas de Fogo', 'Furtividade'], Jornalista: ['Expressão', 'Investigação'],
  Operário: ['Esportes', 'Ofícios'], Ocultista: ['Investigação', 'Ocultismo'], Profissional: ['Acadêmicos', 'Persuasão'],
  Religioso: ['Acadêmicos', 'Ocultismo'], Cientista: ['Investigação', 'Ciência'], Socialite: ['Política', 'Socialização'],
  Soldado: ['Armas de Fogo', 'Sobrevivência'], Técnico: ['Ofícios', 'Investigação'], Andarilho: ['Manha', 'Sobrevivência'],
};
const compactCommon = ['A Longa Noite', 'Lealistas de Thule', 'Rede Zero', 'Null Mysteriis', 'A União'];
const conspiracyCommon = ['Os Ascendentes', 'Grupo Cheiron', 'A Lucifuge', 'Malleus Maleficarum', 'Força-Tarefa VALKYRIE'];
export function vigilOrganizations(edition: VigilEdition, tier: number) {
  if (tier === 2) return [...compactCommon, ...(edition === 'vigil2' ? ['Nove Estrelas','SWORN'] : ['Abadia de Ashwood'])];
  if (tier === 3) return [...conspiracyCommon, ...(edition === 'vigil2' ? ['Conselho dos Ossos','VASCU'] : ['Aegis Kai Doru'])];
  return [];
}
type Undertaking = { attributes: string[]; skills: string[]; talent: string; frailty: string; prior?: string };
const avenger = ['Briga','Computador','Expressão','Armas de Fogo','Investigação','Intimidação','Furtividade','Armamento'];
const brute = ['Empatia com Animais','Esportes','Briga','Ofícios','Intimidação','Furtividade','Sobrevivência','Armamento'];
const charmer = ['Computador','Furto','Armamento','Empatia','Expressão','Persuasão','Socialização','Lábia'];
const freak = ['Empatia com Animais','Briga','Ofícios','Armas de Fogo','Intimidação','Furtividade','Sobrevivência','Armamento'];
const genius = ['Acadêmicos','Ofícios','Empatia','Investigação','Medicina','Ciência','Furtividade','Armamento'];
export const undertakings: Record<string, Undertaking> = {
  Vingador: { attributes: ['Força','Inteligência','Presença'], skills: avenger, talent: 'Dominar o Ambiente', frailty: 'Nada Além da Missão' },
  Lenda: { attributes: ['Força','Inteligência','Presença'], skills: [...avenger,'Ocultismo'], talent: 'Força das Histórias', frailty: 'Preso à História', prior: 'Vingador' },
  Bruto: { attributes: ['Força'], skills: brute, talent: 'Imparável', frailty: 'Cego pelo Sangue' },
  Máscara: { attributes: ['Força'], skills: [...brute,'Armas de Fogo','Manha'], talent: 'Máquina Imparável', frailty: 'Mente de Uma Nota Só', prior: 'Bruto' },
  Sedutor: { attributes: ['Presença'], skills: charmer, talent: 'Desarmar Suspeitas', frailty: 'Verniz Fino' },
  Psicopata: { attributes: ['Presença'], skills: [...charmer,'Intimidação','Furtividade'], talent: 'Distração Fatal', frailty: 'Obsessivo', prior: 'Sedutor' },
  Incomum: { attributes: ['Força','Destreza','Inteligência','Raciocínio'], skills: freak, talent: 'Conhecer o Terreno', frailty: 'Deformidade' },
  Mutante: { attributes: ['Força','Destreza','Inteligência','Raciocínio'], skills: [...freak,'Investigação','Ocultismo'], talent: 'Armamento Natural', frailty: 'Sensibilidade', prior: 'Incomum' },
  Gênio: { attributes: ['Inteligência'], skills: genius, talent: 'Leitura de Perfil', frailty: 'Intolerância ao Caos' },
  Maníaco: { attributes: ['Inteligência'], skills: [...genius,'Ocultismo','Persuasão'], talent: 'Loucura Compulsiva', frailty: 'Loucura Evidente', prior: 'Gênio' },
};
export function undertakingOf(name: string) {
  return Object.hasOwn(undertakings, name) ? undertakings[name] : undefined;
}
export function slasherTraits(name: string) {
  const entry = undertakingOf(name);
  if (!entry) return [];
  const prior = entry.prior ? undertakings[entry.prior] : undefined;
  return [prior, entry].flatMap(item => item ? [`Talento: ${item.talent}`, `Fragilidade: ${item.frailty}`] : []);
}
export const newVigilTraits = () => ({
  tier: 1, organization: '', status: 0, profession: '', specialtySkill: '', specialty: '',
  trainingSkills: ['', '', ''], trainingSpecialties: [{ skill: '', name: '' }, { skill: '', name: '' }], trainingDot: '',
  endowments: ['', ''], tactics: ['', '', ''], undertaking: '', attribute: '', skills: [] as string[],
  experience: [] as VigilExperienceEntry[],
  morality: 4, experienceProfile: 0, role: 'Personagem de jogador', pastProfession: '', tell: '',
});
export type VigilTraits = ReturnType<typeof newVigilTraits>;

export const vigilExperienceProfiles = [
  { name: 'Recruta', experience: 0, practical: 0 },
  { name: 'Sobreviveu ao primeiro contato', experience: 25, practical: 12 },
  { name: 'Experiente', experience: 60, practical: 30 },
  { name: 'Veterano', experience: 100, practical: 50 },
];

export const scalableVigilEndowments: Record<string, string> = {
  'Força-Tarefa VALKYRIE': 'Arsenal Avançado',
  'Malleus Maleficarum': 'Bênção',
  'Os Ascendentes': 'Elixir',
};

export const vigilPurchaseGroups = {
  attributes: 'Atributo', skills: 'Habilidade', merits: 'Vantagem', specialty: 'Especialidade',
  morality: 'Moralidade', endowment: 'Dom', power: 'Poder', potency: 'Potência', renown: 'Renome', praxis: 'Práxis', freePraxis: 'Práxis por círculo de Gnose', kreweAttribute: 'Atributo da Krewe', kreweMerit: 'Vantagem da Krewe', kreweRitual: 'Cerimônia da Krewe', esotery: 'Esoteria da Krewe', ritual: 'Ritual', freeRitual: 'Ritual por círculo de Disciplina', classicGift: 'Dom Uratha', classicFreeGift: 'Dom recebido pelo Renome', ritualTraining: 'Rituais', classicFreeRite: 'Rito recebido por Rituais', devotion: 'Devoção', scale: 'Escala do Dragão', facet: 'Faceta', renownFacet: 'Faceta pelo Renome', affinity: 'Afinidade', utterance: 'Elocução', pillar: 'Pilar', cover: 'Cobertura', memory: 'Memória', embed: 'Embutido ou Exploração', legacy: 'Iniciação em Legado', attainment: 'Dote de Legado', tactic: 'Tática da célula', endowmentRating: 'Graduação de Dom', willpowerLoss: 'Perda permanente de Força de Vontade', willpowerRestore: 'Recompra de Força de Vontade',
} as const;
export type VigilPurchaseGroup = keyof typeof vigilPurchaseGroups;
export type VigilExperienceEntry =
  | { type: 'award'; points: number; practical: boolean; note: string; krewe?: boolean; players?: number; beats?: boolean; arcane?: boolean; special?: boolean }
  | { type: 'purchase'; group: VigilPurchaseGroup; name: string; target: number; practical: boolean; detail: string; kreweShare?: number; arcane?: number; synergy?: number; special?: boolean; method?: string; affinity?: string; approvedCost?: number };

export const hasRevisedExperience = (edition: string) =>
  ['darkness2', 'requiem2', 'forsaken2', 'awakening2', 'geist2', 'demon', 'mummy2', 'vigil2'].includes(edition);
export const usesExperienceLedger = (edition: string) => isVigil(edition) || hasRevisedExperience(edition) || edition === 'mummy1' || edition === 'forsaken1';

export const vigilExperienceStart = (edition: VigilEdition, traits: VigilTraits) => edition === 'vigil2'
  ? { regular: 3, practical: 0 }
  : edition === 'vigil1' ? {
    regular: vigilExperienceProfiles[traits.experienceProfile].experience + (7 - traits.morality) * 5,
    practical: vigilExperienceProfiles[traits.experienceProfile].practical,
  } : { regular: 0, practical: 0 };

export function vigilPurchasePrice(edition: VigilEdition, group: VigilPurchaseGroup, current: number, target: number) {
  if (group === 'power' || group === 'potency' || group === 'renown' || group === 'praxis' || group === 'ritual' || group === 'facet' || group === 'renownFacet' || group === 'affinity' || group === 'utterance' || group === 'pillar' || group === 'cover' || group === 'memory' || group === 'embed' || group === 'legacy' || group === 'attainment' || group === 'tactic' || group === 'endowmentRating' || group === 'willpowerLoss' || group === 'willpowerRestore') throw new Error('Esta compra usa a tabela sobrenatural.');
  if (edition === 'vigil2') {
    const perDot = { attributes: 4, skills: 2, merits: 1, specialty: 1, morality: 2, endowment: 3 };
    return (target - current) * perDot[group];
  }
  if (group === 'specialty') return 3;
  const multiplier = { attributes: 5, skills: 3, merits: 2, morality: 3, endowment: 3 };
  let price = 0;
  for (let dot = current + 1; dot <= target; dot++) price += dot * multiplier[group];
  return price;
}
