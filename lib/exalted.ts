import { solarCharms, solarOxBody } from '../data/exaltedCharms';
export const exaltedTitles = { exalted2: 'Exalted — 2ª edição', exalted3: 'Exalted — 3ª edição' };
export type ExaltedEdition = keyof typeof exaltedTitles;
export const isExalted = (value: unknown): value is ExaltedEdition => typeof value === 'string' && Object.hasOwn(exaltedTitles, value);
export const exaltedAttributes = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
};
export const exaltedVirtues = ['Compaixão', 'Convicção', 'Temperança', 'Valor'];
const castes2 = {
  Aurora: ['Arquearia', 'Artes Marciais', 'Armas Brancas', 'Arremesso', 'Guerra'],
  Zênite: ['Integridade', 'Performance', 'Presença', 'Resistência', 'Sobrevivência'],
  Crepúsculo: ['Ofícios', 'Investigação', 'Erudição', 'Medicina', 'Ocultismo'],
  Noite: ['Esportes', 'Prontidão', 'Esquiva', 'Furto', 'Furtividade'],
  Eclipse: ['Burocracia', 'Linguística', 'Cavalgar', 'Navegação', 'Socialização'],
};
const castes3 = {
  Aurora: ['Arquearia', 'Prontidão', 'Briga', 'Esquiva', 'Armas Brancas', 'Resistência', 'Arremesso', 'Guerra'],
  Zênite: ['Esportes', 'Integridade', 'Performance', 'Erudição', 'Presença', 'Resistência', 'Sobrevivência', 'Guerra'],
  Crepúsculo: ['Burocracia', 'Ofícios', 'Integridade', 'Investigação', 'Linguística', 'Erudição', 'Medicina', 'Ocultismo'],
  Noite: ['Esportes', 'Prontidão', 'Esquiva', 'Investigação', 'Furto', 'Cavalgar', 'Furtividade', 'Socialização'],
  Eclipse: ['Burocracia', 'Furto', 'Linguística', 'Ocultismo', 'Presença', 'Cavalgar', 'Navegação', 'Socialização'],
};
export const solarCastes = Object.keys(castes2);
export const casteOptions = (edition: ExaltedEdition, caste: string) =>
  ((edition === 'exalted2' ? castes2 : castes3) as Record<string, string[]>)[caste] ?? [];
export const exaltedSkills = (edition: ExaltedEdition) =>
  [...new Set([...Object.values(edition === 'exalted2' ? castes2 : castes3).flat(), 'Artes Marciais'])].sort((a, b) => a.localeCompare(b, 'pt-BR'));
export const exaltedBackgrounds = ['Aliados', 'Artefato', 'Apoio', 'Contatos', 'Culto', 'Familiar', 'Seguidores', 'Influência', 'Santuário', 'Mentor', 'Recursos'];
export const exaltedBudget = [8, 6, 4];
export const exaltedLevels = ['0', '−1', '−1', '−2', '−2', '−4', 'Incapacitado'];
type Ratings = Record<string, number>;
export type ExaltedGroup = 'attributes' | 'skills' | 'virtues' | 'advantages' | 'secondary';
export type SolarCharm = { name: string; skill: string; kind: 'Encanto' | 'Feitiço' | 'Evocação'; bonus: boolean; health?: string };
export type SolarIntimacy = { text: string; kind: string; strength: string; mood: string };
export const solarCharmKinds: SolarCharm['kind'][] = ['Encanto', 'Feitiço', 'Evocação'];
export const solarIntimacyKinds = ['Vínculo', 'Princípio'];
export const solarIntimacyStrengths = ['Menor', 'Maior', 'Definidora'];
export const solarIntimacyMoods = ['Positiva', 'Negativa'];
const groups: ExaltedGroup[] = ['attributes', 'skills', 'virtues', 'advantages', 'secondary'];
export function newExalted(edition: ExaltedEdition) {
  return {
    edition, name: '', player: '', concept: '', caste: '', motivation: '', flaw: '', flawVirtue: '', limit: '', notes: '',
    order: Object.keys(exaltedAttributes), casteSkills: [] as string[], favored: [] as string[], supernal: '',
    initial: Object.fromEntries(groups.map(key => [key, {}])) as Record<ExaltedGroup, Ratings>,
    bonus: Object.fromEntries(groups.map(key => [key, {}])) as Record<ExaltedGroup, Ratings>,
    charms: [] as SolarCharm[], specialties: [] as { skill: string; name: string; bonus: boolean }[],
    intimacies: [] as SolarIntimacy[], step: 0, complete: false,
  };
}
export type ExaltedCharacter = ReturnType<typeof newExalted>;
export const isSolar2 = (c: ExaltedCharacter) => c.edition === 'exalted2';
export const sumRatings = (ratings: Ratings) => Object.values(ratings).reduce((sum, value) => sum + value, 0);
export const solarRating = (c: ExaltedCharacter, group: ExaltedGroup, name: string) =>
  (group === 'attributes' || group === 'virtues' ? 1 : 0) + (c.initial[group][name] ?? 0) + (c.bonus[group][name] ?? 0);
export const solarSecondary = (c: ExaltedCharacter) => {
  const virtues = exaltedVirtues.map(name => solarRating(c, 'virtues', name)).sort((a, b) => b - a);
  const willpower = (isSolar2(c) ? virtues[0] + virtues[1] : 5) + (c.bonus.secondary['Força de Vontade'] ?? 0);
  const essence = isSolar2(c) ? 2 + (c.bonus.secondary.Essência ?? 0) : 1;
  return {
    essence, willpower, willpowerMax: isSolar2(c) && virtues[1] < 4 ? 8 : 10,
    personal: essence * 3 + (isSolar2(c) ? willpower : 10),
    peripheral: essence * 7 + (isSolar2(c) ? willpower + virtues.reduce((a, b) => a + b, 0) : 26),
  };
};
export const solarCasteSkills = (c: ExaltedCharacter) => isSolar2(c) ? casteOptions(c.edition, c.caste) : c.casteSkills;
export function solarDiscount(c: ExaltedCharacter, skill: string) {
  const name = !isSolar2(c) && skill === 'Artes Marciais' ? 'Briga' : skill;
  return solarCasteSkills(c).includes(name) || c.favored.includes(name);
}
export function solarCost(c: ExaltedCharacter, group: ExaltedGroup, name: string, index = 0) {
  if (group === 'attributes') return !isSolar2(c) && exaltedAttributes[c.order[2] as keyof typeof exaltedAttributes]?.includes(name) ? 3 : 4;
  if (group === 'skills') return solarDiscount(c, name) ? 1 : 2;
  if (group === 'virtues') return 3;
  if (group === 'advantages') return isSolar2(c) && (c.initial.advantages[name] ?? 0) + index >= 3 ? 2 : 1;
  return name === 'Essência' ? 7 : name === 'Intimidades adicionais' ? 3 : 2;
}
export const solarCharmCost = (c: ExaltedCharacter, charm: SolarCharm) =>
  charm.kind === 'Evocação' || solarDiscount(c, charm.kind === 'Feitiço' ? 'Ocultismo' : charm.skill) ? 4 : 5;
export function solarBonus(c: ExaltedCharacter) {
  const points = groups.reduce((sum, group) => sum + Object.entries(c.bonus[group]).reduce((subtotal, [name, count]) =>
    subtotal + Array.from({ length: count }, (_, index) => solarCost(c, group, name, index)).reduce((a,b) => a+b, 0), 0), 0);
  const specialties = c.specialties.filter(x => x.bonus);
  const specialtyCost = !isSolar2(c) ? specialties.length :
    specialties.filter(x => !solarDiscount(c, x.skill)).length + Math.ceil(specialties.filter(x => solarDiscount(c, x.skill)).length / 2);
  return points + specialtyCost + c.charms.filter(x => x.bonus).reduce((sum, charm) => sum + solarCharmCost(c, charm), 0);
}
export const solarExcellencies = (c: ExaltedCharacter) => isSolar2(c) ? [] :
  exaltedSkills(c.edition).filter(name => solarRating(c, 'skills', name) > 0 &&
    (solarDiscount(c, name) || c.charms.some(charm => charm.kind === 'Encanto' && charm.skill === name)));
export const solarWoundChoices = { 'Um nível 0': ['0'], 'Dois níveis −1': ['−1', '−1'], 'Um −1 e dois −2': ['−1', '−2', '−2'] };
export function solarWounds(c: ExaltedCharacter) {
  const stamina = solarRating(c, 'attributes', 'Vigor');
  const second = isSolar2(c);
  const levels = [...exaltedLevels, ...c.charms.filter(x => x.name === solarOxBody).flatMap(x =>
    second ? solarWoundChoices[x.health as keyof typeof solarWoundChoices] ?? [] :
      stamina >= 5 ? ['0', '−1', '−2'] : stamina >= 3 ? ['−1', '−2', '−2'] : ['−1', '−2'])];
  if (!second && solarRating(c, 'advantages', 'Gigante') === 4 && stamina >= 3) levels.push('0');
  return levels.sort((a, b) => exaltedLevels.indexOf(a) - exaltedLevels.indexOf(b));
}
export function solarPowerIssue(c: ExaltedCharacter, charm: SolarCharm) {
  const entry = solarCharms[c.edition].find(item => item.name === charm.name);
  if (charm.kind === 'Evocação' && !solarRating(c, 'advantages', 'Artefato')) return 'Evocações exigem Artefato.';
  if (charm.kind === 'Encanto' && !solarRating(c, 'skills', charm.skill)) return 'A Habilidade do Encanto precisa ter pelo menos um ponto.';
  if (!entry) return '';
  const essence = !isSolar2(c) && c.supernal === entry.skill ? 5 : solarSecondary(c).essence;
  if (charm.kind !== 'Encanto' || charm.skill !== entry.skill || solarRating(c, 'skills', entry.skill) < entry.minimum || essence < entry.essence)
    return `Exige ${entry.skill} ${entry.minimum} e Essência ${entry.essence}.`;
  if (entry.prerequisite && !c.charms.some(x => x.name === entry.prerequisite && x.kind === 'Encanto')) return `Exige ${entry.prerequisite}.`;
  const copies = c.charms.filter(x => x.name === charm.name).length;
  if (charm.name === solarOxBody) {
    if (copies > solarRating(c, 'skills', 'Resistência')) return 'O máximo de compras é igual à Resistência.';
    if (isSolar2(c) && !Object.hasOwn(solarWoundChoices, charm.health ?? '')) return 'Escolha os níveis de Vitalidade do Encanto.';
  } else if (copies > 1) return 'O Encanto já está na ficha.';
  return '';
}
export function solarIssues(c: ExaltedCharacter) {
  const second = isSolar2(c), issues: string[] = [];
  const caste = solarCasteSkills(c);
  const skill = (name: string) => solarRating(c, 'skills', name);
  const charms = c.charms.filter(x => !x.bonus);
  if (!c.name.trim() || !c.concept.trim() || !solarCastes.includes(c.caste)) issues.push('Preencha nome, conceito e casta.');
  if (second && !c.motivation.trim()) issues.push('Defina a Motivação.');
  if (c.order.some((name, index) => exaltedAttributes[name as keyof typeof exaltedAttributes].reduce((sum, attr) => sum + (c.initial.attributes[attr] ?? 0), 0) !== exaltedBudget[index])) issues.push('Distribua os Atributos em 8/6/4.');
  if (caste.length !== 5 || c.favored.length !== 5 || c.favored.some(name => caste.includes(name) || !skill(name))) issues.push('Escolha cinco Habilidades de Casta e cinco Favorecidas distintas, com pelo menos um ponto em cada Favorecida.');
  if (!second && !caste.includes(c.supernal === 'Artes Marciais' ? 'Briga' : c.supernal)) issues.push('Escolha a Habilidade Superna.');
  if (sumRatings(c.initial.skills) !== 28 || (second && Object.entries(c.initial.skills).reduce((sum, [name, dots]) => sum + (solarDiscount(c, name) ? dots : 0), 0) < 10)) issues.push(second ? 'Distribua 28 pontos de Habilidades, pelo menos dez de Casta ou Favorecidas.' : 'Distribua 28 pontos de Habilidades.');
  if (exaltedSkills(c.edition).some(name => skill(name) > 5)) issues.push('Respeite o máximo de cinco pontos por Habilidade.');
  if (!second && solarRating(c, 'advantages', 'Gigante') > 0 && solarRating(c, 'attributes', 'Vigor') < 3) issues.push('Gigante exige Vigor 3.');
  if (!second && skill('Artes Marciais') && solarRating(c, 'advantages', 'Artista Marcial') !== 4) issues.push('Artes Marciais requer o Mérito Artista Marcial de quatro pontos.');
  if (Object.values(exaltedAttributes).flat().some(name => solarRating(c, 'attributes', name) > 5)) issues.push('Respeite o máximo de cinco pontos por Atributo.');
  if (second && (sumRatings(c.initial.advantages) !== 7 || sumRatings(c.initial.virtues) !== 5 || !c.flaw.trim() || !exaltedVirtues.includes(c.flawVirtue) || solarRating(c, 'virtues', c.flawVirtue) < 3)) issues.push('Distribua sete pontos de Antecedentes e cinco de Virtudes. Escolha um Defeito de Virtude associado a uma Virtude de nível ≥ 3.');
  if (charms.length !== (second ? 10 : 15) || (second && charms.filter(x => solarDiscount(c, x.kind === 'Feitiço' ? 'Ocultismo' : x.skill)).length < 5)) issues.push(second ? 'Selecione dez Encantos iniciais, pelo menos cinco de Casta ou Favorecidos.' : 'Selecione quinze poderes iniciais.');
  if (!second && c.specialties.filter(x => !x.bonus).length !== 4) issues.push('Escolha quatro Especializações iniciais.');
  if (second && exaltedSkills(c.edition).some(name => c.specialties.filter(x => x.skill === name).length > 3)) issues.push('Cada Habilidade pode ter até três Especializações na 2ª edição.');
  if (c.specialties.some(x => !skill(x.skill))) issues.push('Especializações exigem pelo menos um ponto na Habilidade correspondente.');
  if (!second && (c.intimacies.length < 4 || !['Maior', 'Definidora'].every(value => c.intimacies.some(x => x.strength === value)) || !solarIntimacyMoods.every(value => c.intimacies.some(x => x.mood === value)) || !c.limit.trim())) issues.push('Defina o Gatilho de Limite e pelo menos quatro Intimidades, incluindo uma Maior, uma Definidora, uma Positiva e uma Negativa.');
  const stats = solarSecondary(c);
  if (second && c.intimacies.length > solarRating(c, 'virtues', 'Compaixão') + (c.bonus.secondary['Intimidades adicionais'] ? stats.willpower : 0)) issues.push('Reduza as Intimidades ou compre Intimidades adicionais.');
  if (Object.values(c.initial.skills).some(value => value > 3) || (!second && sumRatings(c.initial.advantages) > 10) ||
      (second && (Object.values(c.initial.advantages).some(value => value > 3) || Object.values(c.initial.virtues).some(value => value > 3)))) issues.push('Revise os limites da distribuição inicial.');
  if (Object.keys(c.bonus.advantages).some(name => solarRating(c, 'advantages', name) > 5) ||
      exaltedVirtues.some(name => solarRating(c, 'virtues', name) > 5) || stats.essence > 5) issues.push('Revise os limites máximos de Essência, Virtudes e Vantagens.');
  if (solarBonus(c) > 15 || stats.willpower > stats.willpowerMax) issues.push('Revise os custos de bônus e o limite da Força de Vontade.');
  for (const charm of c.charms) {
    const issue = solarPowerIssue(c, charm);
    if (issue) issues.push(`${charm.name}: ${issue}`);
  }
  return issues;
}
export const exaltedSaveKey = (edition: ExaltedEdition) => `ww:${edition}:${crypto.randomUUID()}`;
export function exaltedLibrary(storage: Storage, edition: ExaltedEdition) {
  return Object.keys(storage).filter(key => key.startsWith(`ww:${edition}:`)).flatMap(key => {
    try {
      const c = parseExalted(JSON.parse(storage.getItem(key) || 'null'), edition);
      return [{ key, name: c.name, complete: c.complete }];
    } catch { return []; }
  });
}
export function parseExalted(raw: unknown, edition: ExaltedEdition): ExaltedCharacter {
  if (!raw || typeof raw !== 'object' || !('edition' in raw) || raw.edition !== edition) throw new Error('Ficha Exalted inválida.');
  const input = raw as Partial<ExaltedCharacter>;
  const c = newExalted(edition);
  const str = (value: unknown) => typeof value === 'string' ? value.slice(0, 4000) : '';
  for (const key of ['name', 'player', 'concept', 'caste', 'motivation', 'flaw', 'flawVirtue', 'limit', 'notes', 'supernal'] as const) c[key] = str(input[key]);
  const unique = (value: unknown, options: string[]) => Array.isArray(value) ? [...new Set(value.filter(x => options.includes(x)))] as string[] : [];
  const order = unique(input.order, c.order);
  if (order.length === 3) c.order = order;
  const skills = exaltedSkills(edition);
  c.casteSkills = unique(input.casteSkills, casteOptions(edition, c.caste)).slice(0,5);
  c.favored = unique(input.favored, isSolar2(c) ? skills : skills.filter(name => name !== 'Artes Marciais')).filter(x => !solarCasteSkills(c).includes(x)).slice(0,5);
  for (const pool of ['initial', 'bonus'] as const) for (const group of groups) {
    const ratings = input[pool]?.[group];
    if (ratings && typeof ratings === 'object') c[pool][group] = Object.fromEntries(Object.entries(ratings).slice(0,150).filter(([key, value]) =>
      !Object.hasOwn(Object.prototype, key) && Number.isInteger(value) && value > 0 && value <= 10));
  }
  if (Array.isArray(input.charms)) c.charms = input.charms.slice(0,60).filter(x => x && str(x.name) && solarCharmKinds.includes(x.kind) && (x.kind !== 'Encanto' || skills.includes(x.skill))).map(x => ({name: str(x.name), kind: x.kind, skill: str(x.skill), bonus: x.bonus === true, health: str(x.health)}));
  if (Array.isArray(input.specialties)) c.specialties = input.specialties.slice(0,40).filter(x => x && str(x.name) && skills.includes(x.skill)).map(x => ({name: str(x.name), skill: x.skill, bonus: x.bonus === true}));
  if (Array.isArray(input.intimacies)) c.intimacies = input.intimacies.slice(0,100).filter(x => x && str(x.text)).map(x => ({text: str(x.text), strength: str(x.strength), kind: str(x.kind), mood: str(x.mood)}));
  c.step = typeof input.step === 'number' && Number.isInteger(input.step) && input.step >= 0 && input.step <= 5 ? input.step : 0;
  c.complete = input.complete === true && !solarIssues(c).length;
  return c;
}
