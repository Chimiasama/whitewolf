import { historicTraits } from '../data/historicalVampire';
import { arcana, awakeningPaths, awakeningOrders, awakeningMerits } from '../data/awakening1';
import { huntedSkills, huntedBackgrounds, huntedVirtues, huntedNumina, huntedPsychics, huntedSorcery, huntedTraits } from '../data/hunted1';
import { darkness1Merits } from '../data/darkness1Merits';
import { darkness1Label } from '../data/darkness1Labels';
import { vices, virtues, attributeGroups, skillGroups, newOtherCharacter, purchasedCost, derived, meritRequirement } from './otherClassic';
import { isExpansionEdition, type ExpansionEdition } from './expansionEditions';

export type ExpansionPower = { id: string; name: string; group: string; level: number; optional?: boolean; kiswah?: boolean };
type Book = { powers: ExpansionPower[]; refs: Record<string, {text: string; book: string; line: number}> };
const bookLoaders = {
  hunted1: () => import('../data/expansionBooks/hunted1'),
  awakening1: () => import('../data/expansionBooks/awakening1'),
  hunter1: () => import('../data/expansionBooks/hunter1'),
  daFae: () => import('../data/expansionBooks/daFae'),
  lost1: () => import('../data/expansionBooks/lost1'),
  promethean1: () => import('../data/expansionBooks/promethean1'),
  geist1: () => import('../data/expansionBooks/geist1'),
};
type EditionBooks = { [E in ExpansionEdition]: Awaited<ReturnType<typeof bookLoaders[E]>>['default'] };
const loadedBooks: Partial<EditionBooks> = {};
const pendingBooks: Partial<Record<ExpansionEdition,Promise<Book>>> = {};
export function expansionBook<E extends ExpansionEdition>(edition: E): EditionBooks[E] {
  const book = loadedBooks[edition];
  if (!book) throw new Error('O catálogo desta edição ainda não foi aberto.');
  return book as EditionBooks[E];
}
export function loadExpansionBook(edition: ExpansionEdition): Promise<Book> {
  return pendingBooks[edition] ??= bookLoaders[edition]().then(({default: book}) => {
    Object.assign(loadedBooks,{[edition]:book});
    return book;
  }).catch(error => {
    delete pendingBooks[edition];
    throw error;
  });
}

const split = (text: string) => text.split('|');
const hunterCreeds: Record<string, [string, string, number]> = {
  Defensor: ['Zelo', 'Defesa', 3], Inocente: ['Misericórdia', 'Inocência', 3], Juiz: ['Zelo', 'Julgamento', 3],
  Mártir: ['Misericórdia', 'Martírio', 4], Redentor: ['Misericórdia', 'Redenção', 3], Vingador: ['Zelo', 'Vingança', 4],
  Visionário: ['Visão', 'Visão', 3], Eremita: ['Visão', 'Solidão', 3], Desgarrado: ['Visão', 'Desviante', 3],
};
export const faeTraits = () => expansionBook('daFae').traits;
export const prometheanBestowments: Record<string, string> = { Frankenstein: "Força Profana", Galateia: "Aparência Mesmerizante", Osíris: "Revivificação", Tammuz: "Resistência Profana", Ulgan: "Carne Efêmera" };
export const faeOrigins: Record<string, [number, number, number]> = {
  Trocados: [2, 4, 2], Inanimae: [3, 3, 3], Primogênitos: [4, 2, 3],
};
export const faeDomains = ['Aurora', 'Dia', 'Crepúsculo', 'Noite'];
export const courts = ['Primavera', 'Verão', 'Outono', 'Inverno', 'Solstício'];
export const faeFavored: Record<string, string> = Object.fromEntries(courts.slice(0, 4).map((name,i) => [name, faeDomains[i]]));
const archetypes = split('Arquiteto|Autocrata|Bon Vivant|Celebrante|Comediante|Conformista|Criança|Cuidador|Diretor|Esperto|Fanático|Galante|Jogador|Malandro|Pedagogo|Penitente|Perfeccionista|Ranzinza|Rebelde|Sobrevivente|Sonhador|Tradicionalista|Valentão|Viciado');
export const lostSeemings: Record<string, string[]> = {
  Bestiais: split('Dorso Largo|Coração de Caçador|Corredor Veloz|Escalador Inquieto|Pele de Nadador|Olhos Claros|Amigo Leal'),
  Noturnos: split('Guardião dos Túmulos|Dedo de Sanguessuga|Rastejador de Túneis|Nascido da Lua|Mão de Navalha|Sussurrante'),
  Elementais: split('Tocado pelo Ar|Manequim|Pele de Neve|Nascido da Água|Sangue de Madeira|Marcado pela Poluição|Relâmpago Vivo'),
  Belíssimos: split('Iluminado|Dançarino|Dracônico|Musa|Tesouro'),
  Ogros: split('Ciclope|Caminhante Distante|Gigantesco|Devorador|Ossos de Pedra|Brutamontes'),
  Sábios: split('Cervejeiro|Mordomo|Cirurgião|Jogador|Oráculo|Ferreiro|Soldado|Andarilho da Mata|Autor|Serviçal'),
};
const lostAffinity: Record<string, string[]> = {
  Bestiais: ['Bestas', 'Guarida'], Noturnos: ['Trevas', 'Sombra e Espírito'],
  Elementais: ['Elementos', 'Comunhão'], Belíssimos: ['Vanglória', 'Separação'],
  Ogros: ['Pedra', 'Juramento e Punição'], Sábios: ['Artífice', 'Animação'],
};
export const refinements: Record<string, string[]> = {
  Aurum: ['Engano', 'Mesmerizar'], Cuprum: ['Metamorfose', 'Sensorium'], Ferrum: ['Corporeum', 'Vitalidade'],
  Mercurius: ['Alquimicus', 'Vulcanus'], Stannum: ['Inquietação', 'Eletrificação'],
};
export const geistKeys: Record<string, string[]> = {
  Destroçados: ['Paixão','Estigmata'], Silenciosos: ['Quietude','Último Suspiro'], Presas: ['Primitiva','Poeira Sepulcral'],
  Enfermos: ['Fantasmagórica','Lacrimosa'], Esquecidos: ['Industrial','Crematória'],
};
export const manifestations = ['Ossário','Membrana','Maldição','Marionete','Oráculo','Fúria','Mortalha'];
const geistArchetypes = ['Ceifeiro','Celebrante','Guardião do Portal','Enlutado','Colecionador de Ossos','Advogado','Necromante','Peregrino'];
const backgrounds = {
  hunter1: split('Aliados|Arsenal|Contatos|Destino|Espectadores|Exposição|Fama|Influência|Mentor|Patrono|Recursos'),
  daFae: split('Aliados|Contatos|Influência|Mentor|Recursos|Status|Posses|Biblioteca|Juramentos|Séquito|Sprites|Tesouros'),
};
const classicAttributes = { Físicos: ['Força','Destreza','Vigor'], Sociais: ['Carisma','Manipulação','Aparência'], Mentais: ['Percepção','Inteligência','Raciocínio'] };
const faeSkills = {
  Talentos: split('Prontidão|Esportes|Briga|Esquiva|Expressão|Intimidação|Tino|Empatia|Liderança|Prestidigitação|Lábia'),
  Perícias: split('Empatia com Animais|Arqueirismo|Comércio|Ofícios|Etiqueta|Armas Brancas|Performance|Cavalgar|Furtividade|Sobrevivência'),
  Conhecimentos: split('Enigmas|Grimório|Sabedoria Popular|Investigação|Direito|Linguística|Medicina|Ocultismo|Política|Senescalia|Teologia|Acadêmicos'),
};
const human = newOtherCharacter('darkness1');
type Ratings = Record<string, number>;
type Group = 'attributes' | 'skills' | 'advantages' | 'powers' | 'reserves';
export type ExpansionGroup = Group;
export const expansionGroupLabels: Record<Group, string> = {
  attributes:'Atributos', skills:'Habilidades', advantages:'Vantagens', powers:'Poderes', reserves:'Reservas',
};
export type ExpansionCharacter = ReturnType<typeof newExpansion>;
export function newExpansion(edition: ExpansionEdition) {
  return {
    edition, schemaVersion: 1, name:'', concept:'', lineage:'', affiliation:'', variant:'', nature:'', demeanor:'', notes:'',
    motivation:'', method:'', residence:'', player:'', chronicle:'',
    customRotes: [] as { name: string; requirements: Ratings }[],
    beastSpecialty: '', manifestations: [] as string[], keys: [] as string[], echoes: [] as string[], minorAspects: [] as string[], majorAspects: [] as string[],
    attributes:{} as Ratings, skills:{} as Ratings, advantages:{} as Ratings, powers:{} as Ratings, reserves:{} as Ratings,
    bonus:{} as Partial<Record<Group, Ratings>>, optional:false, kiswahExceptions:false, selected:[] as string[],
    order:{attributes:Object.keys(expansionAttributes(edition)),skills:Object.keys(expansionSkills(edition))},
    specialties:[] as {skill:string; name:string}[], traits:[] as {name:string; value:number}[],
    step:0, complete:false,
  };
}
export const chronicleEdition = (edition: ExpansionEdition) => edition !== 'hunted1' && edition !== 'hunter1' && edition !== 'daFae';
export const expansionAttributes = (edition: ExpansionEdition) => chronicleEdition(edition) ? attributeGroups(human) : classicAttributes;
export const expansionSkills = (edition: ExpansionEdition, optional = false): Record<string, readonly string[]> =>
  chronicleEdition(edition) ? skillGroups(human) : edition === 'hunted1' ? huntedSkills : edition === 'daFae' ? faeSkills
    : Object.fromEntries(Object.entries(expansionBook('hunter1').skills).map(([group,names]) => [
      group, optional ? [...names, ...(expansionBook('hunter1').companionSkills as Record<string,string[]>)[group]] : names,
    ]));
export const expansionLabel = (edition: ExpansionEdition, name: string) => chronicleEdition(edition) ? darkness1Label(name) : name;
export const sumRatings = (values: Ratings) => Object.values(values).reduce((total, value) => total + value, 0);
export const expansionBudgets = (edition: ExpansionEdition) => ({
  attributes: edition === 'daFae' ? [7,5,3] : edition === 'hunter1' || edition === 'hunted1' ? [6,4,3] : [5,4,3],
  skills: edition === 'daFae' ? [13,9,5] : [11,7,4],
});
export const lineageOptions = (edition: ExpansionEdition, optional = false) => ({
  hunted1: [], awakening1: Object.keys(awakeningPaths),
  hunter1: Object.keys(hunterCreeds).slice(0, optional ? undefined : 7),
  daFae: Object.keys(faeOrigins), lost1: Object.keys(lostSeemings), promethean1: ['Frankenstein','Galateia','Osíris','Tammuz','Ulgan'],
  geist1: Object.keys(geistKeys),
})[edition];
export const affiliationOptions = (edition: ExpansionEdition) => ({
  hunted1: [], awakening1: Object.keys(awakeningOrders),
  hunter1: [], daFae: courts, lost1: [...courts.slice(0,4),'Sem Corte'], promethean1: Object.keys(refinements), geist1: geistArchetypes,
})[edition];
export const natureOptions = (edition: ExpansionEdition, demeanor = false, optional = false) =>
  chronicleEdition(edition) ? demeanor ? vices : virtues
    : edition === 'hunter1' && optional ? [...archetypes, ...expansionBook('hunter1').companionArchetypes] : archetypes;
export const supernaturalTrait = (edition: ExpansionEdition) =>
  edition === 'awakening1' ? 'Gnose' : edition === 'lost1' ? 'Wyrd' : edition === 'promethean1' ? 'Azoth' : 'Psique';
const specialMerits: Partial<Record<ExpansionEdition, Record<string, number[]>>> = {
  awakening1: awakeningMerits,
  lost1: { Manto:[1,2,3,4,5], Colheita:[1,2,3,4,5], 'Identidade Nova':[1,2,4],
    ...Object.fromEntries(courts.slice(0,4).map(court => [`Benevolência da Corte · ${court}`,[1,2,3,4,5]])),
    'Vazio · Tamanho':[1,2,3,4,5], 'Vazio · Amenidades':[1,2,3,4,5], 'Vazio · Portas':[1,2,3,4,5], 'Vazio · Guarda':[1,2,3,4,5] },
  promethean1: { Elpis:[1,2,3,4,5], 'Cadáver Fresco':[2], 'Cérebro Bom':[3], 'Horroroso de Qualquer Maneira':[2], 'Memória Residual':[1,2,3,4,5], Reputação:[1,2,3], 'Ácido Estomacal':[1], 'Objeto Azótico':[1,2,3,4,5], Impermeável:[1], Pastor:[4], Peregrino:[5] },
  geist1: { Memento:[1,2,3,4,5], 'Assombração · Resíduos':[1,2,3,4,5],
    'Assombração · Utilidade':[1,2,3,4,5], 'Assombração · Segurança':[1,2,3,4,5] },
};
export function expansionMerits(c: ExpansionCharacter): Record<string, number[]> {
  if (c.edition === 'hunted1') return Object.fromEntries(huntedBackgrounds.map(name => [name,[1,2,3,4,5]]));
  if (c.edition === 'hunter1' || c.edition === 'daFae') return Object.fromEntries([...backgrounds[c.edition], ...(c.edition === 'hunter1' && c.optional ? expansionBook('hunter1').companionBackgrounds : [])].map(name => [name, [1,2,3,4,5]]));
  return {
    ...Object.fromEntries(Object.entries(darkness1Merits).filter(([,merit]) => !merit.mortal).map(([name,merit]) => [name,merit.dots])),
    ...Object.fromEntries(Object.entries(specialMerits[c.edition] ?? {}).filter(([name]) =>
      c.edition !== 'awakening1' || !awakeningOrders[c.affiliation]?.length || name !== 'Língua Sublime')),

  };
}
export const powerGroups = (edition: ExpansionEdition) => edition === 'hunter1' ? ['Zelo','Visão','Misericórdia']
  : edition === 'hunted1' ? huntedVirtues : edition === 'awakening1' ? arcana : edition === 'daFae' ? faeDomains : edition === 'geist1' ? manifestations : [];
export const expansionPowerName = (edition: ExpansionEdition) =>
  ({ hunted1:'Virtudes', awakening1:'Arcanos', hunter1:'Virtudes', daFae:'Domínios', geist1:'Manifestações', lost1:'Contratos', promethean1:'Transmutações' })[edition];
export const expansionReserveNames = (edition: ExpansionEdition) =>
  edition === 'hunted1' ? ['Humanidade','Força de Vontade',...huntedNumina] : chronicleEdition(edition) ? [supernaturalTrait(edition)] : edition === 'daFae' ? ['Brumas','Tecitura','Força de Vontade'] : ['Convicção','Força de Vontade'];
export const traitNames = (c: ExpansionCharacter, group: Group): string[] => {
  if (group === 'attributes') return Object.values(expansionAttributes(c.edition)).flat();
  if (group === 'skills') return Object.values(expansionSkills(c.edition,c.optional)).flat();
  if (group === 'powers') return powerGroups(c.edition);
  if (group === 'reserves') return expansionReserveNames(c.edition);
  return Object.keys(expansionMerits(c));
};
export function expansionValue(c: ExpansionCharacter, group: Group, name: string) {
  const value = (c[group][name] ?? 0) + (c.bonus[group]?.[name] ?? 0);
  if (group === 'attributes') return 1 + value + Number(c.edition === 'awakening1' && awakeningPaths[c.lineage]?.resistance === name);
  if (c.edition === 'hunted1' && group === 'powers') return 1 + value;
  if (c.edition === 'hunted1' && group === 'reserves') {
    if (name === 'Humanidade') return expansionValue(c,'powers','Consciência') + expansionValue(c,'powers','Autocontrole') + value;
    if (name === 'Força de Vontade') return expansionValue(c,'powers','Coragem') + value;
  }
  if (group !== 'reserves') return value;
  if (chronicleEdition(c.edition)) return 1 + value;
  if (name === 'Força de Vontade') return (c.edition === 'daFae' || c.variant === 'Kiswah' ? 4 : 3) + value;
  if (name === 'Convicção') return (hunterCreeds[c.lineage]?.[2] ?? 0) + value;
  return (faeOrigins[c.lineage]?.[name === 'Brumas' ? 0 : 1] ?? 0) + value;
}
export const bonusCost = (edition: ExpansionEdition, group: Group, name: string) =>
  group === 'attributes' ? 5 : group === 'skills' ? 2 : group === 'advantages' ? 1 : group === 'powers' ? (edition === 'hunted1' ? 1 : 7)
    : edition === 'hunted1' ? (huntedPsychics.includes(name) ? 7 : name === 'Fé' ? 5 : huntedSorcery.includes(name) ? 2 : 1)
    : edition === 'hunter1' ? 1 : name === 'Força de Vontade' ? 2 : 4;
export const expansionBonus = (c: ExpansionCharacter) => (c.edition === 'hunter1' || c.edition === 'hunted1' ? 21 : 15)
  - (Object.entries(c.bonus) as [Group, Ratings][]).reduce((total,[group, values]) => total +
    Object.entries(values).reduce((cost,[name,value]) => cost + bonusCost(c.edition, group, name) * value, 0),0)
  - (c.edition === 'daFae' ? c.specialties.filter(s => traitNames(c,'skills').includes(s.skill) && s.name.trim()).length : 0)
  - (c.edition === 'hunted1' ? Math.max(0,huntedPsychics.filter(name => c.bonus.reserves?.[name]).length - 1) * 7 : 0)
  - (c.edition === 'hunted1' ? chosenExpansionPowers(c).reduce((sum,power) => sum + 2 * power.level,0) : 0)
  - c.traits.reduce((total, item) => total + item.value, 0);
export const initialPowerBudget = (c: ExpansionCharacter) => c.edition === 'daFae' ? faeOrigins[c.lineage]?.[2] ?? 0 : c.edition === 'hunted1' ? 7 : c.edition === 'awakening1' ? 6 : 3;
export const advantageCost = (c: ExpansionCharacter) => chronicleEdition(c.edition)
  ? Object.values(c.advantages).reduce((total, value) => total + purchasedCost(human, value), 0) + 3 * sumRatings(c.reserves)
  : sumRatings(c.advantages);
export const powerBudget = (edition: ExpansionEdition) => edition === 'awakening1' ? 6 : edition === 'lost1' ? 5 : 3;
export const classicLimit = (c: ExpansionCharacter, group: Group, name: string, bonus: boolean) => {
  if (group === 'skills') {
    if (c.edition === 'hunter1' && c.variant === 'Kiswah' && name === 'Armas de Fogo') return 1;
    return chronicleEdition(c.edition) || bonus ? 5 : 3;
  }
  if (c.edition === 'hunted1' && group === 'reserves' && huntedNumina.includes(name)) return 5;
  if (c.edition === 'hunted1' && group === 'powers') return 5;
  if (c.edition === 'awakening1' && group === 'attributes' && awakeningPaths[c.lineage]?.resistance === name) return 6;
  if (c.edition === 'awakening1' && group === 'powers' && awakeningPaths[c.lineage]?.inferior === name) return 2;
  if (group === 'reserves') return name === 'Convicção' ? 8 : chronicleEdition(c.edition) ? 3 : 10;
  if (group === 'powers') return 3;
  return 5;
};
const pathVirtue = (group: string) => Object.values(hunterCreeds).find(([,path]) => path === group)?.[0];
export const primaryVirtue = (c: ExpansionCharacter) => hunterCreeds[c.lineage]?.[0] ?? '';
export const primaryPath = (c: ExpansionCharacter) => hunterCreeds[c.lineage]?.[1] ?? '';
export const isAffinity = (c: ExpansionCharacter, group: string) =>
  c.edition === 'promethean1' ? refinements[c.affiliation]?.includes(group)
    : c.edition === 'lost1' ? ['Fumaça','Espinhos e Rosas','Espelho', ...(lostAffinity[c.lineage] ?? [])].includes(group)
      || c.affiliation !== 'Sem Corte' && !!c.affiliation && (group.includes(c.affiliation) || c.affiliation === 'Inverno' && group === 'Tristeza do Coração Congelado') : false;
export const chosenExpansionPowers = (c: ExpansionCharacter) => (expansionBook(c.edition) as Book).powers.filter(power => c.selected.includes(power.id));
const statsByPath = (list: ExpansionPower[], group: string) => Math.max(0, ...list.filter(power => power.group === group).map(power => power.level));

export function powerProblem(c: ExpansionCharacter, power: ExpansionPower, other: ExpansionPower[]) {
  const list = [...other, power];
  if (c.edition === 'hunted1') {
    if (!c.bonus.reserves?.['Invocação de Feitiço']) return 'Exige Invocação de Feitiço.';
    if (c.traits.some(item => item.name === 'Vontade Fraca')) return 'Vontade Fraca impede Taumaturgia.';
    if (expansionValue(c,'attributes',power.group) < power.level) return `Exige ${power.group} ${power.level}.`;
    if (expansionBonus(c) < (c.selected.includes(power.id) ? 0 : 2 * power.level)) return 'Pontos de Bônus insuficientes.';
  } else if (c.edition === 'awakening1') {
    if ((c.powers[power.group] ?? 0) < power.level) return 'A graduação do Arcano é insuficiente.';
    if (awakeningRoteCost(c,list) > 6) return 'Os Clássicos excedem os seis pontos iniciais.';
  } else if (c.edition === 'hunter1') {
    const virtue = pathVirtue(power.group);
    if (power.kiswah && c.variant !== 'Kiswah') return 'Requer o modelo Kiswah.';
    if (power.optional && !c.optional) return 'Requer autorização para usar o Companheiro.';
    if (c.lineage === 'Desgarrado' && ['Discernir','Testemunhar','Iluminar'].includes(power.name)) return 'Incompatível com a Segunda Visão permanente.';
    if (power.group !== primaryPath(c) && power.level > statsByPath(other, primaryPath(c))) return 'Primeiro alcance esse nível no Caminho Primário.';
    if (list.filter(item => item.group === power.group && item.level === power.level).length > 1) return 'Já existe um Limiar nesse nível do Caminho.';
    if (power.level > 1 && !other.some(item => item.group === power.group && item.level === power.level - 1)) return 'Aprenda os níveis anteriores desse Caminho.';
    if (list.filter(item => pathVirtue(item.group) === virtue).reduce((total,item) => total + item.level,0) > (c.powers[virtue ?? ''] ?? 0)) return 'Pontos insuficientes na Virtude correspondente.';
  } else if (c.edition === 'daFae') {
    if (power.level > expansionValue(c,'powers',power.group)) return 'A graduação do Domínio é insuficiente.';
    if (list.filter(item => item.group === power.group).length > expansionValue(c,'reserves','Tecitura')) return 'Limite de truques deste Domínio atingido.';
  } else if (c.edition === 'lost1') {
    if (list.reduce((total,item) => total + (item.group === 'Goblin' ? item.level : 1),0) > 5) return 'Pontos de Contrato insuficientes.';
    if (power.group !== 'Goblin' && list.filter(item => item.group === power.group && item.level === power.level).length > 1) return 'Cláusula já escolhida.';
    if (power.group !== 'Goblin' && power.level > 1 && !other.some(item => item.group === power.group && item.level === power.level - 1)) return 'Aprenda a cláusula anterior.';
    if (power.group === 'Goblin' && power.level > 1) return 'Na criação, escolha Contratos Goblin de um ponto.';
    const court = courts.slice(0,4).find(name => power.group.includes(name)) ?? (power.group === 'Tristeza do Coração Congelado' ? 'Inverno' : undefined);
    if (court) {
      const reference = (expansionBook('lost1') as Book).refs[power.id]?.text ?? '';
      const prerequisites = /Pré[- ]requisitos?\s*:\s*([\s\S]*?)(?:Custo\s*:|$)/i.exec(reference)?.[1] ?? '';
      const mantleMatch = /Manto\s*\([^)]+\)\s*([•●]+)/i.exec(prerequisites);
      const goodwillMatch = /Benevolência\s+d[ae]\s+Corte\s*\([^)]+\)\s*([•●]+)/i.exec(prerequisites);
      const mantle = mantleMatch ? mantleMatch[1].length : 0;
      const goodwill = goodwillMatch ? goodwillMatch[1].length : 0;
      if (mantle && !(c.affiliation === court && expansionValue(c,'advantages','Manto') >= mantle) &&
        !(goodwill && expansionValue(c,'advantages',`Benevolência da Corte · ${court}`) >= goodwill)) {
        return `Exige Manto de ${court} ${mantle}${goodwill ? ` ou Benevolência ${goodwill}` : ''}.`;
      }
    }
  } else {
    if (list.reduce((total,item) => total + item.level,0) > powerBudget(c.edition)) return 'Pontos insuficientes.';
    if (c.edition === 'promethean1') {
      const source = expansionBook('promethean1').refs as Book['refs'];
      const reference = source[power.id]?.text ?? '';
      const prerequisite = /(?:Condiç(?:ões|ão) prévias?|Pré-requisito):\s*([^()]+)\s*\([•● ]+\)/i.exec(reference)?.[1]?.trim();
      const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
      if (prerequisite && !other.some(item => normalize(item.name) === normalize(prerequisite))) return `Exige ${prerequisite}.`;
    }
  }
  return '';
}

export const roteLevel = (rote: ExpansionCharacter['customRotes'][number]) => Math.max(0, ...Object.values(rote.requirements));
export const awakeningRoteCost = (c: ExpansionCharacter, known = chosenExpansionPowers(c)) =>
  known.reduce((total, power) => total + power.level, 0) + c.customRotes.reduce((total, rote) => total + roteLevel(rote), 0);
export const awakeningRoteValid = (c: ExpansionCharacter, rote: ExpansionCharacter['customRotes'][number]) =>
  !!rote.name.trim() && roteLevel(rote) > 0 && Object.entries(rote.requirements).every(([name,dots]) =>
    arcana.includes(name) && Number.isInteger(dots) && dots >= 1 && dots <= (c.powers[name] ?? 0));
const mortalGuideQualities = new Set(['Talento Matemático','Memória Eidética','Código de Honra','Temerário',
  'Aptidão para Informática','Linguista Nato','Amor Verdadeiro','Médium','Articulações Ultraflexíveis','Corpo Grande']);
const mortalGuideFlaws = new Set(['Compulsão','Cabeça Quente','Inimigo','Alérgico','Estatura Baixa','Desfigurado',
  'Criança','Monstruoso','Vingança','Ódio','Pesadelos','Amnésia','Fobia','Objetivo Condutor']);
export const huntedTraitOptions = () => [
  ...huntedTraits.map(([name,value]) => ({ name,values:[value] as number[] })),
  ...historicTraits('guide','quality').filter(([name]) => mortalGuideQualities.has(name)).map(([name,...values]) => ({name,values})),
  ...historicTraits('guide','flaw').filter(([name]) => mortalGuideFlaws.has(name)).map(([name,...values]) => ({name,values:values.map(value => -value)})),
];

export function expansionSpecialties(c: ExpansionCharacter) {
  if (c.edition !== 'lost1') return c.specialties;
  const granted = [];
  if (c.lineage === 'Bestiais') {
    granted.push({ skill: 'Empatia com Animais', name: c.beastSpecialty.trim() || 'Animal da Aparência (a definir)' });
  }
  if (c.lineage === 'Noturnos' && c.variant === 'Mão de Navalha') {
    granted.push({ skill: 'Armamento', name: 'Facas' });
  }
  if (c.lineage === 'Sábios' && c.variant === 'Soldado') {
    granted.push({ skill: 'Armamento', name: 'Armas com lâmina (não cumulativa)' });
  }
  return [...c.specialties, ...granted];
}

export function expansionDerived(c: ExpansionCharacter): Record<string, number> {
  const values = Object.fromEntries(expansionReserveNames(c.edition).map(name => [name, expansionValue(c,'reserves',name)]));
  if (!chronicleEdition(c.edition)) return { ...Object.fromEntries(Object.entries(values).filter(([name,value]) =>
    c.edition !== 'hunted1' || value > 0 || ['Humanidade','Força de Vontade'].includes(name))), Vitalidade: 7 + Number(c.edition === 'hunted1' && c.traits.some(item => item.name === 'Corpo Grande')) };
  if (c.edition === 'awakening1') {
    const favored = awakeningPaths[c.lineage]?.resistance;
    const { Moralidade, ...base } = derived({ ...human, merits:c.advantages,
      attributes:{ ...c.attributes, ...(favored ? { [favored]:(c.attributes[favored] ?? 0) + 1 } : {}) } });
    return { ...base, ...values, Sabedoria:Moralidade, 'Mana inicial':Moralidade,
      'Reserva de Mana':9 + values.Gnose, 'Mana por turno':values.Gnose,
      'Língua Sublime':Number(Boolean(awakeningOrders[c.affiliation]?.length || c.advantages['Língua Sublime'])) };
  }
  const { Moralidade: _, ...base } = derived({ ...human, attributes:c.attributes, merits:c.advantages });
  if (c.edition === 'geist1') return { ...base, ...values, Sinergia:7, 'Plasma inicial':Math.floor((values.Psique === 1 ? 10 : values.Psique === 2 ? 11 : 12) / 2) + (c.advantages['Assombração · Resíduos'] ?? 0) };
  if (c.edition === 'lost1') {
    const speedBonus = c.lineage === 'Bestiais' && c.variant === 'Corredor Veloz' ? 2 : 0;
    return { ...base, ...values, Deslocamento: base.Deslocamento + speedBonus, Claridade:7, 'Glamour inicial':Math.ceil(([0,10,11,12][values.Wyrd]) / 2) };
  }
  return { ...base, ...values, Humanidade:7, 'Pyros inicial':7 };
}

export function expansionIssues(c: ExpansionCharacter) {
  const issues:string[] = [];
  const chronicle = chronicleEdition(c.edition);
  if (!c.name.trim() || !c.concept.trim() || (c.edition === 'hunted1' ? !c.motivation.trim() || !c.method.trim()
    : !lineageOptions(c.edition,c.optional).includes(c.lineage) || !c.nature || !c.demeanor)) issues.push('Preencha a identidade e as escolhas iniciais do personagem.');
  if (affiliationOptions(c.edition).length && !affiliationOptions(c.edition).includes(c.affiliation)) issues.push('Escolha a segunda característica de identidade.');
  for (const group of ['attributes','skills'] as const) {
    const groups = group === 'attributes' ? expansionAttributes(c.edition) : expansionSkills(c.edition,c.optional);
    const budgets = expansionBudgets(c.edition)[group];
    c.order[group].forEach((name,index) => {
      if (groups[name].reduce((total,trait) => total + (chronicle ? purchasedCost(human, c[group][trait] ?? 0, group === 'attributes') : c[group][trait] ?? 0),0) !== budgets[index]) {
        issues.push(`Distribua ${budgets[index]} pontos em ${name.toLowerCase()}.`);
      }
    });
  }
  for (const group of ['attributes','skills','advantages','powers','reserves'] as const) {
    if (traitNames(c,group).some(name => expansionValue(c,group,name) > classicLimit(c,group,name,true))) issues.push(`Revise o limite de ${expansionGroupLabels[group].toLowerCase()}.`);
  }
  if (advantageCost(c) !== (chronicle ? 7 : 5)) issues.push(chronicle ? 'Distribua os 7 pontos de Méritos, incluindo a potência sobrenatural adquirida.' : 'Distribua os 5 pontos iniciais de Antecedentes.');
  if (chronicle) {
    const specialties = c.specialties.filter(s => c.skills[s.skill] > 0 && s.name.trim());
    if (new Set(specialties.map(s => `${s.skill}:${s.name.trim().toLowerCase()}`)).size !== 3) issues.push('Registre três especializações distintas em Habilidades que você possui.');
    for (const [name,value] of Object.entries(c.advantages)) {
      if (value && (!expansionMerits(c)[name]?.includes(value) || meritRequirement({...human,attributes:Object.fromEntries(traitNames(c,'attributes').map(attr => [attr,expansionValue(c,'attributes',attr)-1])),skills:c.skills,merits:c.advantages},name))) issues.push(`Revise os pré-requisitos de ${expansionLabel(c.edition,name)}.`);
    }
  } else if (expansionBonus(c) < 0 || c.traits.filter(item => item.value < 0).reduce((sum,item) => sum - item.value,0) > 7) issues.push('Revise o orçamento de Pontos de Bônus.');
  if (c.edition === 'hunted1') {
    if (c.traits.filter(item => item.value > 0).reduce((sum,item) => sum + item.value,0) > 7) issues.push('Qualidades podem custar até 7 pontos.');
    if (c.traits.some(item => item.name === 'Punho de Deus') && expansionValue(c,'reserves','Humanidade') < 7) issues.push('Punho de Deus exige Humanidade 7.');
    if (huntedSorcery.some(name => c.bonus.reserves?.[name]) && c.traits.some(item => item.name === 'Vontade Fraca')) issues.push('Vontade Fraca impede Taumaturgia.');
    if (huntedSorcery.slice(1).some(name => c.bonus.reserves?.[name]) && !c.bonus.reserves?.['Invocação de Feitiço']) issues.push('Compre Invocação de Feitiço antes das outras Habilidades taumatúrgicas.');
  }
  if (c.edition === 'awakening1') {
    const ruling = awakeningPaths[c.lineage]?.ruling ?? [];
    const assigned = Object.entries(c.powers).filter(([, dots]) => dots > 0);
    const valid = assigned.some(([extra,dots]) => {
      const base = assigned.map(([name,value]) => [name,value - Number(name === extra)] as const).filter(([,value]) => value > 0);
      return dots > 0 && base.map(([,value]) => value).sort().join(',') === '1,2,2' &&
        ruling.length === 2 && ruling.every(name => base.some(([arcano]) => arcano === name));
    });
    if (!valid) issues.push('Distribua 2/2/1 entre três Arcanos, incluindo os dois Regentes, e acrescente o sexto ponto.');
    const roteNames = [...chosenExpansionPowers(c).map(power => power.name),...c.customRotes.map(rote => rote.name)];
    if (awakeningRoteCost(c) !== 6 || c.customRotes.some(rote => !awakeningRoteValid(c,rote)) ||
      new Set(roteNames.map(name => name.trim().toLocaleLowerCase('pt-BR'))).size !== roteNames.length)
      issues.push('Distribua seis pontos em Clássicos distintos e cumpra seus requisitos de Arcanos.');
    if (c.affiliation === 'Apóstata' && c.advantages['Status na Ordem']) issues.push('Status na Ordem exige filiação.');
  }
  if (c.traits.length && (!['daFae','hunted1'].includes(c.edition) || new Set(c.traits.map(item => item.name)).size !== c.traits.length ||
    c.traits.some(item => !(c.edition === 'hunted1' ? huntedTraitOptions() : faeTraits()).find(trait => trait.name === item.name)?.values.includes(item.value)))) {
    issues.push('Revise as Qualidades e Defeitos disponíveis na edição.');
  }
  if (c.edition === 'hunter1') {
    if (Object.values(c.powers).some(value => value > (c.powers[primaryVirtue(c)] ?? 0))) issues.push('A Virtude primária deve ser pelo menos igual às demais.');
    if (c.variant === 'Kiswah' && (['Mártir','Eremita','Desgarrado'].includes(c.lineage) ||
      (!c.kiswahExceptions && (expansionValue(c,'attributes','Vigor') < 2 || expansionValue(c,'skills','Expressão') < 1 ||
        expansionValue(c,'advantages','Arsenal') > 0)) || expansionValue(c,'advantages','Contatos') < 1 ||
      expansionValue(c,'advantages','Influência') > Math.max(0,expansionValue(c,'attributes','Raciocínio')+expansionValue(c,'advantages','Recursos')-2))) issues.push('Revise os ajustes de criação dos Kiswah descritos no Companheiro.');
    if (c.lineage === 'Desgarrado' && !c.notes.trim()) issues.push('Registre a Perturbação inicial do Desgarrado nas anotações.');
  }
  if (powerGroups(c.edition).length && sumRatings(c.powers) !== initialPowerBudget(c)) issues.push(`Distribua ${initialPowerBudget(c)} pontos iniciais em ${expansionPowerName(c.edition)}.`);
  const chosen = chosenExpansionPowers(c);
  if (chosen.length !== c.selected.length) issues.push('Há opções de poder inválidas.');
  for (const power of chosen) {
    const problem = powerProblem(c,power,chosen.filter(other => other !== power));
    if (problem) issues.push(`${power.name} · ${problem}`);
  }
  if (!chronicle && c.specialties.some(s => s.name.trim() && !(
    traitNames(c,'attributes').includes(s.skill) && expansionValue(c,'attributes',s.skill) >= 4 ||
    traitNames(c,'skills').includes(s.skill) && expansionValue(c,'skills',s.skill) >= (c.edition === 'daFae' ? 1 : 4)
  ))) issues.push('Revise as características que receberam especializações.');
  if (c.edition === 'hunter1' && !chosen.some(power => power.group === primaryPath(c))) issues.push('Escolha pelo menos um Limiar do Caminho Primário.');
  if (c.edition === 'daFae') {
    const extraEchoes = c.echoes.filter(value => value.trim()).length - (c.lineage === 'Inanimae' ? 2 : 1);
    if (traitNames(c,'skills').some(name => c.specialties.filter(s => s.skill === name && s.name.trim()).length > 3)) issues.push('Cada Habilidade admite até três especializações.');
    const minors = c.minorAspects.filter(Boolean).length;
    const majors = c.majorAspects.filter(Boolean).length;
    const mist = expansionValue(c,'reserves','Brumas');
    if (extraEchoes < 0 || minors < mist || majors < Number(c.lineage === 'Inanimae') ||
      Math.ceil(Math.max(0,minors-mist)/2) + Math.max(0,majors-Number(c.lineage === 'Inanimae')) > extraEchoes) {
      issues.push('Registre o Eco inicial, os Aspectos da Origem e os Ecos exigidos por Aspectos extras.');
    }
  }
  if (c.edition === 'lost1' && (!lostSeemings[c.lineage]?.includes(c.variant) ||
    chosen.reduce((sum,p) => sum + (p.group === 'Goblin' ? p.level : 1),0) !== 5 || chosen.filter(power => isAffinity(c,power.group)).length < 2)) {
    issues.push('Escolha um Kith da sua Aparência e distribua 5 pontos em Contratos, com pelo menos 2 em afinidades.');
  }
  if (c.edition === 'lost1' && c.affiliation === 'Sem Corte' && c.advantages.Manto) issues.push('Manto exige filiação a uma Corte.');
  if (c.edition === 'lost1' && c.advantages[`Benevolência da Corte · ${c.affiliation}`]) issues.push('Benevolência é comprada para uma Corte diferente da sua.');
  if (c.edition === 'promethean1' && (chosen.reduce((sum,p) => sum+p.level,0) !== 3 || !chosen.some(power => isAffinity(c,power.group)))) {
    issues.push('Distribua 3 pontos em Transmutações, com pelo menos um ponto da afinidade do Refinamento.');
  }
  if (c.edition === 'geist1' && (new Set(c.keys).size !== 2 || !c.keys.some(name => geistKeys[c.lineage]?.includes(name)) ||
    chosen.reduce((sum,p) => sum+p.level,0) !== 3 || !c.variant.trim())) {
    issues.push('Escolha duas Chaves distintas, uma do seu Limiar, descreva a Chave da Vida e distribua 3 pontos em Cerimônias.');
  }
  return [...new Set(issues)];
}

export function parseExpansion(input: unknown): ExpansionCharacter {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Ficha inválida.');
  const value = input as Record<string, unknown>;
  if (!isExpansionEdition(value.edition) || value.schemaVersion !== 1 || typeof value.complete !== 'boolean') throw new Error('Edição ou estado da ficha inválido.');
  const c = newExpansion(value.edition);
  const readText = (item: unknown) => {
    if (typeof item !== 'string' || item.length > 4000) throw new Error('Campo de texto inválido.');
    return item;
  };
  const readNumber = (item: unknown, min: number, max: number) => {
    if (typeof item !== 'number' || !Number.isSafeInteger(item) || item < min || item > max) throw new Error('Pontuação inválida.');
    return item;
  };
  const readArray = (item: unknown, max: number) => {
    if (!Array.isArray(item) || item.length > max) throw new Error('Lista inválida.');
    return item as unknown[];
  };
  const readObject = (item: unknown) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error('Registro inválido.');
    return item as Record<string, unknown>;
  };
  const choice = (item: unknown, options: readonly string[]) => {
    const name = readText(item);
    if (name && !options.includes(name)) throw new Error('Opção indisponível na edição.');
    return name;
  };
  for (const field of ['name','concept','notes','variant'] as const) c[field] = readText(value[field]);
  if (c.edition === 'hunted1' || c.edition === 'awakening1') {
    for (const field of ['motivation','method','residence','player','chronicle'] as const) c[field] = readText(value[field] ?? '');
  }
  if (c.edition === 'awakening1') c.customRotes = readArray(value.customRotes ?? [],6).map(item => {
    const rote = readObject(item);
    return { name:readText(rote.name), requirements:Object.fromEntries(Object.entries(readObject(rote.requirements)).map(([name,dots]) =>
      [choice(name,arcana),readNumber(dots,1,3)])) };
  });
  if (c.edition === 'lost1') c.beastSpecialty = readText(value.beastSpecialty ?? '');
  c.optional = value.optional === true;
  c.kiswahExceptions = value.kiswahExceptions === true;
  c.lineage = choice(value.lineage,lineageOptions(c.edition,c.optional));
  c.affiliation = choice(value.affiliation,affiliationOptions(c.edition));
  c.nature = choice(value.nature,natureOptions(c.edition,false,c.optional));
  c.demeanor = choice(value.demeanor,natureOptions(c.edition,true,c.optional));
  c.step = readNumber(value.step,0,5);
  c.complete = value.complete;
  for (const field of ['keys','echoes','minorAspects','majorAspects'] as const) c[field] = readArray(value[field],25).map(readText);
  const permittedKeys = Object.values(geistKeys).flat();
  if (c.keys.some(name => !permittedKeys.includes(name)) || c.keys.length > 2) throw new Error('Chave inválida.');
  const order = readObject(value.order);
  for (const group of ['attributes','skills'] as const) {
    const groups = Object.keys(group === 'attributes' ? expansionAttributes(c.edition) : expansionSkills(c.edition,c.optional));
    c.order[group] = readArray(order[group],3).map(item => choice(item,groups));
    if (new Set(c.order[group]).size !== 3 || c.order[group].includes('')) throw new Error('Prioridades inválidas.');
  }
  const bonus = readObject(value.bonus);
  const groups = ['attributes','skills','advantages','powers','reserves'] as const;
  function ratings(group: Group, input: unknown, spendingBonus: boolean) {
    const names = traitNames(c,group);
    return Object.fromEntries(Object.entries(readObject(input)).flatMap(([name,amount]) => {
      if (!names.includes(name)) throw new Error('Característica inválida.');
      const max = (c.edition === 'awakening1' && group === 'powers' ? 3 : group === 'attributes' ? 5 : classicLimit(c,group,name,spendingBonus)) - (group === 'attributes' || c.edition === 'hunted1' && group === 'powers' ? 1 : chronicleEdition(c.edition) && group === 'reserves' ? 1 : 0);
      const score = readNumber(amount,0,max);
      return score ? [[name,score]] : [];
    }));
  }
  for (const group of groups) {
    c[group] = ratings(group,value[group],false);
    if (Object.hasOwn(bonus,group)) c.bonus[group] = ratings(group,bonus[group],true);
  }
  if (chronicleEdition(c.edition) && groups.some(group => sumRatings(c.bonus[group] ?? {}))) throw new Error('Esta edição usa pontos de Méritos.');
  if (c.edition === 'hunter1' && sumRatings(c.bonus.powers ?? {})) throw new Error('Virtudes não podem ser compradas com bônus.');
  c.selected = readArray(value.selected,100).map(item => choice(item,(expansionBook(c.edition) as Book).powers.map(power => power.id)));
  if (new Set(c.selected).size !== c.selected.length) throw new Error('Poder repetido.');
  c.specialties = readArray(value.specialties,30).map(item => {
    const record = readObject(item);
    return { skill: choice(record.skill, [...traitNames(c,'attributes'), ...traitNames(c,'skills')]), name: readText(record.name) };
  });
  c.traits = readArray(value.traits,15).map(item => {
    const record = readObject(item);
    return { name: readText(record.name), value: readNumber(record.value,-7,7) };
  });
  if (c.complete && expansionIssues(c).length) throw new Error('A ficha finalizada contém pendências.');
  return c;
}

export function creationPoints(c: ExpansionCharacter, group: 'attributes' | 'skills', names: readonly string[]) {
  return names.reduce((total, name) => {
    const assigned = c[group][name] ?? 0;
    return total + (chronicleEdition(c.edition) ? purchasedCost(human, assigned, group === 'attributes') : assigned);
  }, 0);
}
