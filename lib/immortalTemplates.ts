import { firstMummyJudge } from '../data/mummyJudges';
import { demonCatalogEntry, demonPowerSuggestions } from '../data/demonCatalog';
export type ImmortalEdition = 'mummy1' | 'mummy2' | 'demon';
export const isImmortalTemplate = (edition: string): edition is ImmortalEdition => edition === 'mummy1' || edition === 'mummy2' || edition === 'demon';
export const isMummy = (edition: string) => edition === 'mummy1' || edition === 'mummy2';
export const mummyDecrees = {
  Ashem: { pillar: 'Sheut', attributes: ['Autocontrole','Vigor'], affinity: 'Sombra do Chacal' },
  Deshret: { pillar: 'Ba', attributes: ['Determinação','Raciocínio'], affinity: 'Voo do Falcão' },
  Kheru: { pillar: 'Ab', attributes: ['Presença','Força'], affinity: 'Orgulho do Leão' },
  Nesrem: { pillar: 'Ka', attributes: ['Determinação','Vigor'], affinity: 'Touro Guardião' },
  Usheb: { pillar: 'Ren', attributes: ['Inteligência','Manipulação'], affinity: 'Língua da Serpente' },
};
export const mummyGuilds = {
  'Maa-Kep': { vessel: 'Amuletos', affinities: ['Ajuda Afável','Amuleto do Enviado','Nexo da Alma'] },
  'Mesen-Nebu': { vessel: 'Regia', affinities: ['Dízimo do Esmoler','Carne Divina','Lapidar a Alma'] },
  'Sesha-Hebsu': { vessel: 'Textos', affinities: ['Olhos da Justiça','Astúcia do Erudito','Mestre da Palavra Escrita'] },
  'Su-Menent': { vessel: 'Uter', affinities: ['Zelo Ardente','Alma Predestinada','Segredos da Carne'] },
  'Tef-Aabhi': { vessel: 'Efígies', affinities: ['Estátua Guardiã','Ninho de Bonecas','Modelar a Teia da Vida'] },
};
export const mummyGuildAffinity1: Record<string,string> = {
  'Maa-Kep': 'Ajuda Afável', 'Mesen-Nebu': 'Carne Divina', 'Sesha-Hebsu': 'Olhos da Justiça', 'Su-Menent': 'Alma Predestinada', 'Tef-Aabhi': 'Modelar a Teia da Vida',
};
export const mummyJudges = ['Am-Khaibit','Arem-Abfu','Kenemti','Nebha','Neheb-Ka','Unem-Besek','Usekh-Nemtet'];
export const pillars = ['Ab','Ba','Ka','Ren','Sheut'];
export const mummyDecree = (name: string) => Object.hasOwn(mummyDecrees, name) ? mummyDecrees[name as keyof typeof mummyDecrees] : undefined;
export const mummyGuild = (name: string) => Object.hasOwn(mummyGuilds, name) ? mummyGuilds[name as keyof typeof mummyGuilds] : undefined;
export const pillarCost = (edition: string, dots: number) => dots + Number(edition === 'mummy1' && dots === 5);

export const demonIncarnations: Record<string, string> = {
  Destruidor: 'Cacofônico', Guardião: 'Instrumental', Mensageiro: 'Vocal', Psicopompo: 'Mundano',
};
export const demonAgendas = ['Inquisidor','Integrador','Sabotador','Tentador'];
export const demonPowerKinds = ['Cacofônico','Instrumental','Vocal','Mundano','Exploração'];
export const demonFormGroups = ['Modificações','Tecnologias','Propulsões','Processos'];
export const demonFormSlots = (primum: number) => [3 + Number(primum >= 3),2,1,1];
export const demonExamples = demonPowerSuggestions;
export const mummyExperienceGroups = ['attributes','skills','merits','pillars'] as const;
export type MummyExperienceGroup = typeof mummyExperienceGroups[number];
export const mummyExperienceBudget = (edition: string) => edition === 'mummy1' ? 20 : 10;
export function mummyExperiencePrice(edition: string, group: MummyExperienceGroup, name: string, next: number, decree: string) {
  if (group === 'pillars') return (mummyDecree(decree)?.pillar === name ? 2 : 3) * (edition === 'mummy1' ? next : 1);
  return edition === 'mummy1' ? next * { attributes:4, skills:3, merits:2 }[group] : { attributes:4, skills:2, merits:1 }[group];
}

const demonPower = () => ({ name: '', kind: '', prerequisite: '' });
export const mummySecondaryProfiles: Record<string, { favored?: string; integrity: number; aspects: string[] }> = {
  Cultista: { integrity: 7, aspects: [] },
  Sadikh: { integrity: 7, aspects: ['Ascensão e repouso vinculados', 'Vontade do Mestre', 'Corpo Resiliente', 'Memorial Abençoado', 'Destinos Entrelaçados', 'Imunidade à Síbaris', 'Canalização de Poder'] },
  'Banhista de Sangue': { favored: 'Presença', integrity: 5, aspects: ['Banhado em Vida', 'Infusão da Alma', 'Segredos Sacrificiais', 'Sistema Imunológico Forte'] },
  'Ladrão de Corpos Místico': { favored: 'Manipulação', integrity: 7, aspects: ['Proeza Emprestada', 'Elo da Alma', 'Roubo de Sentido', 'Discreto'] },
  'Ladrão de Corpos Psíquico': { favored: 'Manipulação', integrity: 7, aspects: ['Proeza Emprestada', 'Elo da Alma', 'Roubo de Sentido', 'Discreto'] },
  Eterno: { favored: 'Vigor', integrity: 7, aspects: ['Avaliação', 'Livre de Consequências', 'Reparos da Alma', 'Casca Vital'] },
  Renascido: { favored: 'Inteligência', integrity: 7, aspects: ['Sonhos de Vidas Não Vividas', 'Âncora da Memória', 'Integridade Sólida', 'Facilidade sem Treino'] },
};
export const newImmortalTraits = () => ({
  secondaryProfile: '', curse: '', patron: '', patronSekhem: 0,
  decree: '', guild: '', judge: '', favored: '', pillars: {} as Record<string, number>, pillarExtra: 0,
  affinities: ['', '', ''], utterances: ['', ''], sekhem: 10,
  experience: { attributes: {}, skills: {}, merits: {}, pillars: {} } as Record<MummyExperienceGroup, Record<string, number>>,
  incarnation: '', agenda: '', secondAgenda: '', primum: 1, covers: [''], coverMerits: {} as Record<string, number>, activeCover: 0, coverSpecialty: { skill: '', name: '' },
  compromises: '', powers: Array.from({ length: 4 }, demonPower), firstKey: '', form: [['','','',''],['',''],[''],['']],
});
export type ImmortalTraits = ReturnType<typeof newImmortalTraits>;
export function immortalMeritCost(edition: ImmortalEdition, t: ImmortalTraits) {
  return edition === 'demon' ? (t.primum - 1) * 3 + t.covers.length - 1 : edition === 'mummy1' ? t.pillarExtra * 3 : 0;
}
export function firstMummyJudgeGrant(t: ImmortalTraits) {
  const judge = firstMummyJudge(t.judge);
  return judge?.pillar && judge.pillar === mummyDecree(t.decree)?.pillar ? judge.affinities[0] : '';
}

export function selectFirstMummyJudge(t: ImmortalTraits, name: string, die: number): Partial<ImmortalTraits> {
  const judge = firstMummyJudge(name);
  const pillar = name === 'Arem-Abfu' ? pillars[Math.ceil(die / 2) - 1] : judge?.pillar;
  const decree = Object.keys(mummyDecrees).find(option => mummyDecree(option)?.pillar === pillar) ?? t.decree;
  const grant = firstMummyJudgeGrant({ ...t, decree, judge: name });
  return {
    judge: name,
    decree,
    favored: decree === t.decree ? t.favored : '',
    affinities: [t.affinities[0], grant || (firstMummyJudgeGrant(t) ? '' : t.affinities[1]), t.affinities[2] === grant ? '' : t.affinities[2]],
  };
}

export const mummyUtteranceCount = (edition: string, t: ImmortalTraits) =>
  edition === 'mummy2' || pillars.every(name => (t.pillars[name] ?? 0) > 0) ? 2 : 1;
export function mummyIssues(edition: ImmortalEdition, t: ImmortalTraits) {
  const errors: string[] = [];
  const decree = mummyDecree(t.decree), guild = mummyGuild(t.guild);
  const first = edition === 'mummy1';
  if (!decree?.attributes.includes(t.favored) || !guild || (!first && !t.judge.trim())) errors.push('Escolha Decreto, Atributo favorecido, Guilda e, quando exigido, Juiz.');
  const values = pillars.map(name => t.pillars[name] ?? 0);
  if (values.reduce((sum, dots) => sum + pillarCost(edition, dots), 0) !== 9 + (first ? t.pillarExtra : 0) ||
    (decree && values.some(dots => dots > (t.pillars[decree.pillar] ?? 0))) ||
    (first && (values.filter(dots => !dots).length > 1 || (values.includes(5) && values.includes(0))))) errors.push('Distribua os Pilares conforme o Decreto e o orçamento inicial.');
  const affinities = first ? [firstMummyJudgeGrant(t) || t.affinities[1], t.affinities[2]] : t.affinities;
  if (affinities.some(value => !value.trim()) || new Set(affinities.map(value => value.trim().toLowerCase())).size !== affinities.length ||
    (!first && !guild?.affinities.includes(t.affinities[0]))) errors.push('Registre as Afinidades iniciais da Guilda e da Alma.');
  const utterances = t.utterances.slice(0, mummyUtteranceCount(edition,t));
  if (utterances.some(value => !value.trim()) || new Set(utterances.map(value => value.trim().toLowerCase())).size !== utterances.length) errors.push('Registre as Elocuções iniciais com seus pré-requisitos.');
  return errors;
}
export function demonIssues(t: ImmortalTraits, skills: Record<string, number>, multipleAgendas: boolean) {
  const issues: string[] = [];
  const category = Object.hasOwn(demonIncarnations, t.incarnation) ? demonIncarnations[t.incarnation] : '';
  if (!category || !demonAgendas.includes(t.agenda) || (t.secondAgenda && (!multipleAgendas || !demonAgendas.includes(t.secondAgenda) || t.secondAgenda === t.agenda))) issues.push('Escolha a Encarnação e a Agenda. Uma segunda Agenda exige a Vantagem correspondente.');
  if (!t.coverSpecialty.name.trim() || !skills[t.coverSpecialty.skill]) issues.push('Registre a Especialidade adicional que ameaça a Cobertura.');
  if (t.covers.length > t.primum || t.covers.some(name => !name.trim()) || !t.compromises.trim()) issues.push('Registre a Cobertura e as respostas sobre comprometimento.');
  const embeds = t.powers.filter(item => item.kind !== 'Exploração' && item.name.trim());
  if (t.powers.some(item => {
    const known = demonCatalogEntry(item.name)?.group;
    return !item.name.trim() || !demonPowerKinds.includes(item.kind) || (!!known && known !== item.kind);
  }) ||
    new Set(t.powers.map(item => item.name.trim().toLowerCase())).size !== 4 ||
    !embeds.some(item => item.kind === category) || !embeds.some(item => item.name === t.firstKey) ||
    t.powers.some(item => item.kind === 'Exploração' && !embeds.some(embed => embed.name === item.prerequisite))) issues.push('Escolha quatro poderes distintos, um Embutido da Encarnação, uma Primeira Chave e os pré-requisitos das Explorações.');
  if (demonFormSlots(t.primum).some((count,index) => t.form[index].slice(0,count).some(name => {
      const entry = demonCatalogEntry(name);
      return !name.trim() || !!entry && entry.group !== demonFormGroups[index];
    }) ||
      new Set(t.form[index].slice(0,count).map(name => name.trim().toLowerCase())).size !== count)) issues.push('Complete os quatro grupos da forma demoníaca.');
  return issues;
}

export function formatDemonCovers(t: ImmortalTraits) {
  return t.covers.map((name, index) => {
    const merits = Object.entries(t.coverMerits).filter(([, cover]) => cover === index + 1).map(([merit]) => merit);
    return [name || `Cobertura ${index + 1}`, merits.length ? merits.join(', ') : ''];
  });
}

export function immortalSummary(edition: ImmortalEdition, t: ImmortalTraits): [string,string][] {
  if (edition === 'mummy2' && t.secondaryProfile) {
    const profile = mummySecondaryProfiles[t.secondaryProfile];
    return [['Modelo', t.secondaryProfile], ['Rito ou Maldição', t.curse], ['Patrono', t.patron],
      ['Atributo favorecido', profile?.favored ?? ''], ['Aspectos', profile?.aspects.join(', ') ?? '']];
  }
  if (edition === 'demon') return [
    ['Encarnação',t.incarnation], ['Agenda',[t.agenda,t.secondAgenda].filter(Boolean).join(', ')], ['Coberturas',t.covers.filter(Boolean).join('; ')], ...formatDemonCovers(t).filter(([, merits]) => merits).map(([name, merits]): [string,string] => [`Vantagens · ${name}`, merits]),
    ['Especialidade de Cobertura',t.coverSpecialty.name ? `${t.coverSpecialty.skill} · ${t.coverSpecialty.name}` : ''],
    ['Comprometimentos',t.compromises], ['Primeira Chave',t.firstKey],
    ['Embutidos e Explorações',t.powers.filter(item => item.name).map(item => `${item.name} · ${item.kind}${item.prerequisite ? ' · exige ' + item.prerequisite : ''}`).join('; ')],
    ...demonFormGroups.map((title,index): [string,string] => [title,t.form[index].slice(0,demonFormSlots(t.primum)[index]).filter(Boolean).join(', ')]),
  ];
  const guild = mummyGuild(t.guild);
  return [
    ['Decreto',t.decree], ['Juiz',t.judge], ['Guilda',t.guild], ['Receptáculo',guild?.vessel ?? ''], ['Atributo favorecido',t.favored],
    ['Pilares',pillars.map(name => `${name} ${(t.pillars[name] ?? 0) + (t.experience.pillars[name] ?? 0)}`).join(' · ')],
    ['Afinidades',[edition === 'mummy2' ? mummyDecree(t.decree)?.affinity : mummyGuildAffinity1[t.guild], ...(edition === 'mummy2' ? t.affinities : [firstMummyJudgeGrant(t) || t.affinities[1], t.affinities[2]])].filter(Boolean).join('; ')],
    ['Elocuções',[...t.utterances.slice(0,mummyUtteranceCount(edition,t)), ...(edition === 'mummy2' ? ['Sonhos dos Deuses Mortos'] : [])].filter(Boolean).join('; ')],
  ];
}
