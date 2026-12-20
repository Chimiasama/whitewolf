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
  morality: 4, experienceProfile: 0, role: 'Personagem de jogador', pastProfession: '', tell: '',
});
export type VigilTraits = ReturnType<typeof newVigilTraits>;

export const vigilExperienceProfiles = [
  { name: 'Recruta', experience: 0, practical: 0 },
  { name: 'Sobreviveu ao primeiro contato', experience: 25, practical: 12 },
  { name: 'Experiente', experience: 60, practical: 30 },
  { name: 'Veterano', experience: 100, practical: 50 },
];
