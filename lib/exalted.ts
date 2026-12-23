import { solarSorceryCircles, solarSorceryInitiation, solarSorcerySpells, solarSorcerySpells2e, type SolarSorceryCircle } from '../data/exaltedSorcery';
import { solarMeritPrerequisites } from '../data/exaltedMeritRules';
import { solarCharms, solarMasterHorseman, solarHorsemanTechniques, solarOxBody } from '../data/exaltedCharms';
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
export type SolarCharm = { name: string; skill: string; kind: 'Encanto' | 'Feitiço' | 'Evocação'; bonus: boolean; health?: string; techniques?: string[] };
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
    sorcery: {} as Partial<Record<SolarSorceryCircle, { spell: string; ritual: string }>>,
    skillTracks: [] as string[], charms: [] as SolarCharm[], specialties: [] as { skill: string; name: string; bonus: boolean }[],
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
export const solarTrackFamily = (name: string) => name.startsWith('Ofícios · ') ? 'Ofícios'
  : name.startsWith('Artes Marciais · ') ? 'Artes Marciais' : name;
export const solarSkillNames = (c: ExaltedCharacter) => isSolar2(c) ? exaltedSkills(c.edition) :
  [...exaltedSkills(c.edition).filter(name => !['Ofícios', 'Artes Marciais'].includes(name) || solarRating(c, 'skills', name) > 0), ...c.skillTracks];
const solarFamilyRating = (c: ExaltedCharacter, name: string) => Math.max(0, ...solarSkillNames(c)
  .filter(skill => solarTrackFamily(skill) === name).map(skill => solarRating(c, 'skills', skill)));
export const solarCasteSkills = (c: ExaltedCharacter) => isSolar2(c) ? casteOptions(c.edition, c.caste) : c.casteSkills;
export function solarDiscount(c: ExaltedCharacter, skill: string) {
  const family = solarTrackFamily(skill);
  const name = !isSolar2(c) && family === 'Artes Marciais' ? 'Briga' : family;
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
  const techniquesCost = isSolar2(c) ? 0 : c.charms.filter(charm => charm.name === solarMasterHorseman)
    .reduce((total, charm) => total + Math.max(0, (charm.techniques?.length ?? 0) - 3), 0);
  return points + specialtyCost + techniquesCost + c.charms.filter(x => x.bonus).reduce((sum, charm) => sum + solarCharmCost(c, charm), 0);
}
export const solarExcellencies = (c: ExaltedCharacter) => isSolar2(c) ? [] :
  solarSkillNames(c).filter(name => solarRating(c, 'skills', name) > 0 &&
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
export const solarInitiatedCircles = (c: ExaltedCharacter) =>
  solarSorceryCircles.filter(circle => c.charms.some(charm => charm.kind === 'Encanto' && charm.name === solarSorceryInitiation(circle)));

export function solarPowerIssue(c: ExaltedCharacter, charm: SolarCharm) {
  const entry = solarCharms[c.edition].find(item => item.name === charm.name);
  if (charm.kind === 'Evocação' && !solarRating(c, 'advantages', 'Artefato')) return 'Evocações exigem Artefato.';
  if (charm.kind === 'Encanto' && !solarRating(c, 'skills', charm.skill)) return 'A Habilidade do Encanto precisa ter pelo menos um ponto.';
  if (charm.kind === 'Feitiço') {
    const spellList = isSolar2(c) ? solarSorcerySpells2e : solarSorcerySpells;
    const spell = spellList.find(item => item.name === charm.name);
    const circles = solarInitiatedCircles(c);
    if (!circles.length) return 'Feitiços exigem iniciação em Feitiçaria.';
    if (spell && !circles.includes(spell.circle)) return `Exige iniciação no Círculo ${spell.circle}.`;
    if (!isSolar2(c) && circles.some(circle => c.sorcery[circle]?.spell === charm.name)) return 'O feitiço já é seu feitiço de controle gratuito.';
  }
  if (isSolar2(c) && charm.kind === 'Encanto' && !entry) {
    if (/^(Primeira|Segunda|Terceira) Excelência\b/.test(charm.name)) {
      if (solarRating(c, 'skills', charm.skill) < 1 || solarSecondary(c).essence < 1) {
        return `Exige ${charm.skill} 1 e Essência 1.`;
      }
    } else if (/^Maestria Infinita\b/.test(charm.name)) {
      if (solarRating(c, 'skills', charm.skill) < 4 || solarSecondary(c).essence < 3) {
        return `Exige ${charm.skill} 4 e Essência 3.`;
      }
    } else if (/^Fluxo de Essência\b/.test(charm.name)) {
      if (solarRating(c, 'skills', charm.skill) < 5 || solarSecondary(c).essence < 4) {
        return `Exige ${charm.skill} 5 e Essência 4.`;
      }
    }
  }
  if (!entry) return '';
  const essence = !isSolar2(c) && c.supernal === solarTrackFamily(charm.skill) &&
    !solarSorceryCircles.slice(1).some(circle => charm.name === solarSorceryInitiation(circle)) ? 5 : solarSecondary(c).essence;
  if (charm.kind !== 'Encanto' || solarTrackFamily(charm.skill) !== entry.skill || solarRating(c, 'skills', charm.skill) < entry.minimum || essence < entry.essence)
    return `Exige ${entry.skill} ${entry.minimum} e Essência ${entry.essence}.`;
  if (entry.secondarySkill && solarRating(c, 'skills', entry.secondarySkill.name) < entry.secondarySkill.minimum) {
    return `Exige ${entry.secondarySkill.name} ${entry.secondarySkill.minimum}.`;
  }
  if (!isSolar2(c) && entry.style) {
    if (charm.skill.toLocaleLowerCase('pt-BR') !== `Artes Marciais · ${entry.style}`.toLocaleLowerCase('pt-BR')) {
      return `Exige o estilo ${entry.style}.`;
    }
    if (solarRating(c, 'advantages', 'Artista Marcial') !== 4 || solarRating(c, 'skills', 'Briga') < 1) {
      return 'Exige Artista Marcial e Briga 1.';
    }
  }
  const prerequisites = typeof entry.prerequisite === 'string' ? [entry.prerequisite] : entry.prerequisite ?? [];
  const missing = prerequisites.flatMap(name => {
    const requiredCopies = entry.prerequisiteCopies?.[name] ?? 1;
    const knownCopies = c.charms.filter(known => known.name === name && known.kind === 'Encanto' &&
      (!entry.style || known.skill === charm.skill)).length;
    if (knownCopies >= requiredCopies) return [];
    return [requiredCopies === 1 ? name : `${requiredCopies} compras de ${name}`];
  });
  if (missing.length) return `Exige ${missing.join(', ')}.`;
  if (entry.additionalCharms) {
    const otherCharms = new Set(c.charms.filter(known => known.kind === 'Encanto' &&
      solarTrackFamily(known.skill) === entry.skill && known.name !== charm.name && !prerequisites.includes(known.name))
      .map(known => known.name));
    if (otherCharms.size < entry.additionalCharms) {
      return `Exige mais ${entry.additionalCharms} Encantos distintos de ${entry.skill}.`;
    }
  }
  if (entry.choice) {
    const available = new Set(c.charms.filter(known => known.kind === 'Encanto' && known.skill === charm.skill &&
      entry.choice!.names.includes(known.name)).map(known => known.name));
    if (available.size < entry.choice.count) return `Exige ${entry.choice.count} Encantos entre: ${entry.choice.names.join(', ')}.`;
  }
  if (!isSolar2(c) && charm.name === solarMasterHorseman) {
    const techniques = charm.techniques ?? [];
    if (techniques.length < 3 || new Set(techniques).size !== techniques.length ||
      techniques.some(name => !solarHorsemanTechniques.some(option => option === name))) return 'Escolha três técnicas distintas de montaria. Técnicas adicionais custam um ponto de bônus cada.';
  }
  const copies = c.charms.filter(x => x.name === charm.name).length;
  if (charm.name === solarOxBody) {
    if (copies > solarRating(c, 'skills', 'Resistência')) return 'O máximo de compras é igual à Resistência.';
    if (isSolar2(c) && !Object.hasOwn(solarWoundChoices, charm.health ?? '')) return 'Escolha os níveis de Vitalidade do Encanto.';
  } else if (entry.copiesByEssence) {
    if (copies > solarSecondary(c).essence) return 'O máximo de compras é igual à Essência real.';
  } else if (copies > 1) {
    const upgrades = entry.repurchases?.slice(0, copies - 1) ?? [];
    if (upgrades.length !== copies - 1) return 'O Encanto atingiu o máximo de compras.';
    for (const upgrade of upgrades) {
      const minimum = upgrade.minimum ?? entry.minimum;
      if (essence < upgrade.essence || solarRating(c, 'skills', charm.skill) < minimum) {
        return `A recompra exige ${entry.skill} ${minimum} e Essência ${upgrade.essence}.`;
      }
      if (upgrade.prerequisite && !c.charms.some(known => known.name === upgrade.prerequisite && known.kind === 'Encanto')) {
        return `A recompra exige ${upgrade.prerequisite}.`;
      }
    }
  }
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
  if (caste.length !== 5 || c.favored.length !== 5 || c.favored.some(name => caste.includes(name) || !solarFamilyRating(c, name))) issues.push('Escolha cinco Habilidades de Casta e cinco Favorecidas distintas, com pelo menos um ponto em cada Favorecida.');
  if (!second && !caste.includes(c.supernal === 'Artes Marciais' ? 'Briga' : c.supernal)) issues.push('Escolha a Habilidade Superna.');
  if (sumRatings(c.initial.skills) !== 28 || (second && Object.entries(c.initial.skills).reduce((sum, [name, dots]) => sum + (solarDiscount(c, name) ? dots : 0), 0) < 10)) issues.push(second ? 'Distribua 28 pontos de Habilidades, pelo menos dez de Casta ou Favorecidas.' : 'Distribua 28 pontos de Habilidades.');
  if (solarSkillNames(c).some(name => skill(name) > 5)) issues.push('Respeite o máximo de cinco pontos por Habilidade.');
  if (!second) for (const [name, requirement] of Object.entries(solarMeritPrerequisites)) {
    if (!solarRating(c, 'advantages', name)) continue;
    const { group, names, minimum } = requirement;
    const alternateStamina = (name === 'Resistência Ilimitada' || name === 'Resistência a Toxinas') && solarRating(c, 'attributes', 'Vigor') >= minimum;
    if (!alternateStamina && !names.some(trait => (group === 'skills' ? solarFamilyRating(c, trait) : solarRating(c, group, trait)) >= minimum)) {
      issues.push(`${name} exige ${[...names, ...(name === 'Resistência Ilimitada' || name === 'Resistência a Toxinas' ? ['Vigor'] : [])].join(' ou ')} ${minimum}.`);
    }
  }
  if (!second && solarFamilyRating(c, 'Artes Marciais') && solarRating(c, 'advantages', 'Artista Marcial') !== 4) issues.push('Artes Marciais requer o Mérito Artista Marcial de quatro pontos.');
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
  if (!second) for (const circle of solarInitiatedCircles(c)) {
    const initiation = c.sorcery[circle];
    const spell = solarSorcerySpells.find(item => item.name === initiation?.spell);
    if (!initiation?.ritual.trim() || !initiation.spell.trim() || spell && spell.circle !== circle) {
      issues.push(`Registre o ritual e o feitiço de controle do Círculo ${circle}.`);
    }
  }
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
  if (!isSolar2(c) && Array.isArray(input.skillTracks)) {
    c.skillTracks = [...new Set(input.skillTracks.map(str).map(name => name.trim()).filter(name => {
      const family = solarTrackFamily(name);
      return family !== name && !!name.slice(family.length + 3).trim();
    }))].slice(0, 30);
  }
  const traitSkills = [...skills, ...c.skillTracks];
  c.casteSkills = unique(input.casteSkills, casteOptions(edition, c.caste)).slice(0,5);
  c.favored = unique(input.favored, isSolar2(c) ? skills : skills.filter(name => name !== 'Artes Marciais')).filter(x => !solarCasteSkills(c).includes(x)).slice(0,5);
  for (const pool of ['initial', 'bonus'] as const) for (const group of groups) {
    const ratings = input[pool]?.[group];
    if (ratings && typeof ratings === 'object') c[pool][group] = Object.fromEntries(Object.entries(ratings).slice(0,150).filter(([key, value]) =>
      !Object.hasOwn(Object.prototype, key) && (group !== 'skills' || traitSkills.includes(key)) && Number.isInteger(value) && value > 0 && value <= 10));
  }
  if (Array.isArray(input.charms)) c.charms = input.charms.slice(0,60).filter(x => x && str(x.name) && solarCharmKinds.includes(x.kind) && (x.kind !== 'Encanto' || traitSkills.includes(x.skill))).map(x => ({name: str(x.name), kind: x.kind, skill: str(x.skill), bonus: x.bonus === true, health: str(x.health), ...(Array.isArray(x.techniques) ? { techniques: unique(x.techniques, [...solarHorsemanTechniques]) } : {})}));
  if (!isSolar2(c)) for (const circle of solarSorceryCircles) {
    const initiation = input.sorcery?.[circle];
    if (initiation && typeof initiation === 'object') c.sorcery[circle] = { spell: str(initiation.spell), ritual: str(initiation.ritual) };
  }
  if (Array.isArray(input.specialties)) c.specialties = input.specialties.slice(0,40).filter(x => x && str(x.name) && traitSkills.includes(x.skill)).map(x => ({name: str(x.name), skill: x.skill, bonus: x.bonus === true}));
  if (Array.isArray(input.intimacies)) c.intimacies = input.intimacies.slice(0,100).filter(x => x && str(x.text)).map(x => ({text: str(x.text), strength: str(x.strength), kind: str(x.kind), mood: str(x.mood)}));
  c.step = typeof input.step === 'number' && Number.isInteger(input.step) && input.step >= 0 && input.step <= 5 ? input.step : 0;
  c.complete = input.complete === true && !solarIssues(c).length;
  return c;
}
