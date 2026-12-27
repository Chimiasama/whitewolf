import { demonCatalog } from '../data/demonCatalog';
import { mummySoulAffinities, mummyUtterances } from '../data/mummyPowers';
import { solarSorceryInitiation } from '../data/exaltedSorcery';
import type { MageEdition } from '../data/ascensionClassic';
import { demonFormGroups, demonFormSlots, demonIncarnations, isImmortalTemplate, mummyDecree, mummyGuild, mummyUtteranceCount } from './immortalTemplates';
import awakening2Spells from '../data/awakening2Spells.json' with { type: 'json' };
import { isVigil, professions, undertakingOf } from './vigil';
import { solarCharms, solarMasterHorseman, solarHorsemanTechniques, solarOxBody } from '../data/exaltedCharms';
import { casteOptions, exaltedAttributes, exaltedBudget, exaltedSkills, isExalted, newExalted, solarIssues, solarPowerIssue, type ExaltedEdition, type SolarCharm } from './exalted';
import { medievalFirstRituals, medievalThaumaturgyPaths } from '../data/medievalVampire';
import { auspiceOf, forsakenPowers, isForsakenEdition, secondGiftOptions } from './forsaken';
import { classicNpcFamilies, npcInfluence, type ClassicNpcEdition, type NpcInfluence } from '../data/classicNpcRoles';
import { ebonyLegacies } from '../data/ebony';
import { awakeningPaths } from '../data/awakening1';
import { v1FirstRituals, v1Forms } from '../data/v1';
import { v2FirstRituals } from '../data/v2';
import { v3FirstRituals, v3PrimaryPaths } from '../data/v3';
import { firstRituals, primaryPaths } from '../data/v20';
import { suggestClassicIdentity } from './classicIdentity';
import { shuffled } from './randomChoice';
import * as vamp from './v20';
import * as expansion from './expansions';
import * as garou from './w2';
import * as other from './otherClassic';
import * as wraith from './wraith';
import * as orient from './orient';
import * as fighter from './sf20';
import * as mage from './m20';
import * as medieval from './darkMage';
import { isExpansionEdition } from './expansionEditions';
import { isWraithEdition } from './wraithEditions';

type Groups = Record<string, readonly string[]>;
type Ratings = Record<string, number>;
type Locale = 'pt' | 'en';
type Context = ReturnType<typeof npcContext>;

const preferences = [
  ['Força','Destreza','Vigor','Briga','Armas Brancas','Esquiva','Armas de Fogo','Esportes','Intimidação','Sobrevivência','Prontidão','Segurança'],
  ['Carisma','Presença','Manipulação','Aparência','Liderança','Empatia','Lábia','Etiqueta','Persuasão','Manha','Política','Finanças','Instrução'],
  ['Inteligência','Percepção','Raciocínio','Determinação','Investigação','Ocultismo','Ciência','Ciências','Acadêmicos','Enigmas','Computador','Linguística','Rituais','Conhecimento de Estilo'],
] as const;
const naturalSkills = [
  'Sobrevivência','Empatia com Animais','Impulso Primitivo','Instinto Primitivo','Prontidão','Furtividade',
  'Investigação','Ocultismo','Enigmas','Rituais','Ritos','Esportes','Briga','Esquiva',
];
const urbanSkills = ['Computador','Tecnologia','Ciência','Ciências','Condução','Armas de Fogo','Finanças','Reparos','Ofícios','Medicina'];
const universalSkills = ['Prontidão','Consciência','Empatia','Esportes','Furtividade','Sobrevivência','Investigação','Expressão'];
const disciplinePreferences = [
  ['Potência','Fortitude','Rapidez','Ímpeto','Celeridade','Resiliência','Metamorfose','Animalismo'],
  ['Presença','Majestade','Dominação','Auspícios','Ofuscação','Animalismo'],
  ['Auspícios','Taumaturgia','Necromancia','Ofuscação','Demência','Dominação'],
];
const attributesByRole = ['Físicos','Sociais','Mentais'];
const skillsByRole = ['Talentos','Perícias','Conhecimentos'];
const levels = ['fledgling','neonate','ancilla'] as const;
const classicBudgets = { attributes:[7,5,3], skills:[13,9,5] };

function choose<T>(items: readonly T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function npcContext(edition: ClassicNpcEdition, role: string, scale: NpcInfluence, locale: Locale) {
  const { setting, roles } = classicNpcFamilies[edition];
  const index = roles.findIndex(([title]) => title === role);
  const focus = index < 0 ? Math.floor(Math.random() * roles.length) : index;
  const [title, goal] = roles[focus];
  const rank = levels.indexOf(scale);
  const name = suggestClassicIdentity(setting,'name',locale,'');
  const concept = `${title} · ${npcInfluence[scale]}`;
  return { focus, rank, name, concept, goal, locale, idea: (field: Parameters<typeof suggestClassicIdentity>[1]) =>
    suggestClassicIdentity(setting,field,locale,''),
    notes: `Motivação · ${goal}\n\n${suggestClassicIdentity(setting,'notes',locale,'')}`,
  };
}

function priority(names: readonly string[], favored: string) {
  return [...new Set([...(names.includes(favored) ? [favored] : []), ...names])];
}

function prefer<T>(items: readonly T[], preferred: readonly string[], name: (item: T) => string = String) {
  const ranks = new Map(preferred.map((value,index) => [value,index]));
  return shuffled(items).sort((a,b) => (ranks.get(name(a)) ?? preferred.length) - (ranks.get(name(b)) ?? preferred.length));
}

function distribute(names: readonly string[], pool: number, limit: number, preferred: readonly string[] = []): Ratings {
  const available = new Set(names);
  const order = [...new Set([...preferred.filter(name => available.has(name)), ...shuffled(names)])];
  const result: Ratings = {};
  for (const name of order) {
    if (!pool) break;
    const dots = Math.min(pool,limit);
    result[name] = dots;
    pool -= dots;
  }
  if (pool) throw new Error('O catálogo não tem graduações suficientes para alocar os pontos do NPC.');
  return result;
}

function buildTraits(ctx: Context, attributes: Groups, skills: Groups, budgets = classicBudgets, skip: string[] = [],
  skillFocus: readonly string[] = preferences[ctx.focus], primarySkills?: string) {
  const attributeOrder = priority(Object.keys(attributes),attributesByRole[ctx.focus]);
  const chronicleSkills = ['Físicas','Sociais','Mentais'];
  const skillOrder = priority(Object.keys(skills),primarySkills ?? (skills[chronicleSkills[ctx.focus]] ? chronicleSkills[ctx.focus] :
    skillsByRole[ctx.focus === 0 ? 1 : ctx.focus === 1 ? 0 : 2]));
  const eligible = (names: readonly string[]) => names.filter(name => !skip.includes(name));
  const ratings: Ratings = {};
  for (const [index,group] of skillOrder.entries()) {
    const names = prefer(eligible(skills[group]),[...skillFocus,...universalSkills]);
    const preferred = new Set([...skillFocus,...universalSkills]);
    let remaining = budgets.skills[index];
    for (const [pass, ceiling] of [1,2,3].entries()) {
      for (const name of names) {
        if (!remaining) break;
        const limit = pass === 0 && skillFocus.includes(name) ? 3 : pass < 2 && !preferred.has(name) ? 1 : ceiling;
        const add = Math.min(remaining,Math.max(0,limit-(ratings[name] ?? 0)));
        if (add) ratings[name] = (ratings[name] ?? 0)+add;
        remaining -= add;
      }
    }
    if (remaining) throw new Error('O catálogo não tem Habilidades permitidas suficientes para alocar os pontos do NPC.');
  }
  return { attributeOrder, skillOrder, skills:ratings, attributes:Object.assign({},
    ...attributeOrder.map((group,index) => distribute(eligible(attributes[group]),budgets.attributes[index],3,preferences[ctx.focus]))) as Ratings };
}

function career(total: number, ctx: Context, main = 'Contatos', secondary = 'Recursos') {
  const dots = Math.max(total-4,Math.min(total,2+ctx.rank));
  return { [main]:dots, ...(total > dots ? {[secondary]:total-dots} : {}) };
}

function specialties(ctx: Context, ratings: Ratings) {
  const examples = [
    ['Vigilância','Em serviço','Passagens estreitas'],
    ['Reuniões tensas','Redes locais','Negociação por favores'],
    ['Pistas esquecidas','Papéis antigos','Padrões incomuns'],
  ][ctx.focus];
  return Object.entries(ratings).filter(([,dots]) => dots > 0).slice(0,3)
    .map(([skill],i) => ({skill,name:examples[i]}));
}

function finalized<T extends { complete: boolean }>(c: T, issues: string[], parse: (candidate: unknown) => T) {
  if (issues.length) throw new Error(issues.join(' '));
  return parse({...c,complete:true});
}

function vampireNpc(edition: vamp.VampireEdition, ctx: Context) {
  const c = vamp.newV20Character(edition);
  const rules = vamp.vampireRules(edition);
  const early = edition === 'v1' || edition === 'v2';
  const candidates = [['Brujah','Gangrel'],['Toreador','Ventrue'],['Tremere','Malkaviano']][ctx.focus];
  const ghoul = edition === 'ghoul';
  c.clan = ghoul ? 'Servo' : edition === 'ebony' ? choose(Object.keys(ebonyLegacies).filter(name => !ebonyLegacies[name].includes('Dur-An-Ki'))) :
    choose(candidates.filter(name => Object.hasOwn(rules.clans,name)));
  if (ghoul) {
    c.masterClan = ['Brujah','Toreador','Tremere'][ctx.focus];
    c.masterGeneration = 13;
  }
  const budgets = vamp.vampireBudgets(edition);
  const base = buildTraits(ctx,vamp.attributes,rules.abilities,{attributes:budgets.attributes,skills:budgets.abilities},
    vamp.attributeBase(c,'Aparência') ? [] : ['Aparência']);
  Object.assign(c,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,lastStep:5,
    nature:'Sobrevivente',demeanor:'Tradicionalista',sire:ctx.idea('sire'),haven:ctx.idea('haven'),
    attributes:base.attributes,abilities:base.skills,attributeOrder:base.attributeOrder,abilityOrder:base.skillOrder});
  if (c.clan === 'Ventrue') c.weakness = 'Só se alimenta de pessoas que trabalham à noite.';
  if (c.clan === 'Malkaviano') c.weakness = 'Paranoia';
  if (c.clan === 'Ravnos') c.weakness = 'Quebrar acordos quando se sente acuado.';
  if (c.clan === 'Tzimisce') c.weakness = 'Dorme cercado pela terra de sua residência mortal.';
  const disciplines = prefer(vamp.clanDisciplines(c).filter(Boolean),disciplinePreferences[ctx.focus]);
  const leading = disciplines[0];
  const budget = vamp.disciplineBudgetFor(c);
  const mainDots = ghoul ? 1 : 2;
  c.disciplines = {[leading]:mainDots,...distribute(disciplines.slice(1),budget-mainDots,1,disciplinePreferences[ctx.focus])};
  if (ghoul) c.backgrounds = {...career(4,ctx,'Contatos','Recursos'), Dominador:1};
  else {
    const generation = ctx.rank > 0 ? ctx.rank : 0;
    c.backgrounds = career(vamp.backgroundBudgetFor(c)-generation,ctx,ctx.rank === 2 ? 'Influência' : 'Contatos');
    if (generation) c.backgrounds.Geração = generation;
  }
  c.virtues = edition === 'ebony' ? {Orun:5,Aye:5} : {Consciência:2,Autocontrole:2,Coragem:3};
  const bonus = budgets.bonus;
  const discipline = disciplines.find(name => !vamp.magicArts.includes(name) && name !== 'Dur-An-Ki');
  const disciplineBonus = !ghoul && !!discipline && ctx.rank > 0;
  if (disciplineBonus) c.bonus.Disciplinas = {[discipline]:1};
  const remainder = bonus - (disciplineBonus ? rules.bonusCosts.Disciplinas : 0);
  const will = Math.min(ctx.rank+1, remainder);
  c.bonus['Força de Vontade'] = {'Força de Vontade':will};
  const extraSkillCount = Math.floor((remainder-will)/2);
  const trained = Object.keys(c.abilities).filter(name => c.abilities[name] <= 3);
  const skillNames = [...new Set([...preferences[ctx.focus].filter(name => trained.includes(name)),...trained])];
  c.bonus.Habilidades = distribute(skillNames,extraSkillCount,1,preferences[ctx.focus]);
  if ((remainder-will)%2) c.bonus.Antecedentes = {Aliados:1};
  for (const art of Object.keys(c.disciplines).filter(name => vamp.magicArts.includes(name))) {
    c.magic[art] = {
      path: edition === 'medieval' ? medievalThaumaturgyPaths[0] : early ? edition === 'v1' ? v1Forms.slice(0,c.disciplines[art]-1).join('|') : ''
        : (edition === 'v20' ? primaryPaths[art] : v3PrimaryPaths[art])?.[0] ?? '',
      ritual: edition === 'medieval' ? medievalFirstRituals[0] : edition === 'v1' ? v1FirstRituals[0] : edition === 'v2' ? v2FirstRituals[0]
        : (edition === 'v20' ? firstRituals[art] : v3FirstRituals[art])?.[0] ?? '',
    };
  }
  c.blood = 5;
  return finalized(c,vamp.creationIssues(c),vamp.parseV20Character);
}

function streetNpc(ctx: Context) {
  const c = fighter.newFighter();
  const schools: readonly (readonly [string, string, Ratings])[][] = [
    [['Boxe','Soco',{Soco:3,Bloqueio:3,Esportes:2}],
     ['Karatê Shotokan','Soco',{Soco:3,Chute:2,Bloqueio:1,Esportes:2}],
     ['Muay Thai','Chute',{Chute:3,Soco:2,Bloqueio:1,Esportes:2}]],
    [['Jiu Jitsu','Apresamento',{Apresamento:3,Bloqueio:2,Esportes:2,Soco:1}],
     ['Capoeira','Chute',{Chute:3,Esportes:3,Bloqueio:1,Apresamento:1}],
     ['Aikidô','Apresamento',{Apresamento:3,Bloqueio:3,Esportes:2}]],
    [['Wu Shu','Esportes',{Esportes:3,Chute:2,Foco:2,Bloqueio:1}],
     ['Kung Fu','Soco',{Soco:3,Chute:2,Bloqueio:2,Foco:1}],
     ['Tai Chi Chuan','Foco',{Foco:3,Bloqueio:3,Esportes:2}]],
  ];
  const [style,favoredTechnique,techniques] = choose(schools[ctx.focus]);
  const base = buildTraits(ctx,fighter.attributes,fighter.skills,{attributes:[7,5,3],skills:[9,7,4]},[],
    [...preferences[ctx.focus],'Arena','Conhecimento de Estilo','Instrução','Perspicácia']);
  Object.assign(c,base,{style,techniques,name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:6,school:ctx.idea('school'),team:ctx.idea('team')});
  c.honor = ctx.focus === 0 ? 1 : 2;
  c.glory = 3-c.honor;
  c.backgrounds = career(5,ctx,ctx.rank === 2 ? 'Fama' : 'Sensei','Apoio');
  const health = ctx.rank === 0 ? 2 : 3;
  const contacts = 15 - 5 - 3 * health;
  c.bonus = {techniques:{[favoredTechnique]:1},health:{health}};
  if (ctx.rank === 2) c.bonus.willpower = {willpower:contacts};
  else c.bonus.backgrounds = {Contatos:contacts};
  // Buy through the same dependency and cost checks used in the editor.
  let powerLeft = fighter.creation(c).powerLeft;
  const trainedMoves = fighter.maneuvers.filter(move => (c.techniques[move.category] ?? 0) > 0);
  const order = [favoredTechnique,...Object.keys(c.techniques).sort((a,b) => c.techniques[b]-c.techniques[a])];
  const normal = (name: string) => name.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
  const candidates = prefer(trainedMoves,order,move => move.category).sort((a,b) =>
    Number(Object.keys(b.costs).some(name => normal(name) === normal(style))) -
    Number(Object.keys(a.costs).some(name => normal(name) === normal(style))));
  const free = fighter.freeMoves(c);
  for (const move of candidates) {
    const cost = fighter.powerCost(c,move);
    if (cost === undefined || cost > powerLeft || free.includes(move.id) ||
        fighter.unmet(c,move,[...free,...c.maneuvers]).length) continue;
    c.maneuvers.push(move.id);
    powerLeft -= cost;
    if (!powerLeft) break;
  }
  return finalized(c,fighter.creation(c).issues,fighter.parseFighter);
}

function ascensionNpc(ctx: Context, edition: MageEdition = 'm20') {
  const c = mage.newMage(edition);
  const traditions = [
    ['Ordem de Hermes','Verbena'],
    ['Oradores dos Sonhos','Coro Celestial'],
    ['Adeptos da Virtualidade','Sociedade do Éter'],
  ];
  const studies: Record<string, { spheres:string[]; approach:string; practice:string; instrument:string }> = {
    'Ordem de Hermes': {spheres:['Forças','Primórdio','Correspondência','Matéria','Mente'],
      approach:'O cosmos responde a leis que símbolos exatos permitem invocar.',practice:'Cerimônias de correspondência, invocação e proteção.',instrument:'Varinha ritual'},
    Verbena: {spheres:['Vida','Espírito','Primórdio','Matéria','Entropia'],
      approach:'A magia nasce dos ciclos de crescimento, morte e renovação.',practice:'Ritos sazonais, preparo de ervas e trabalho com lugares vivos.',instrument:'Almanaque de ervas'},
    'Oradores dos Sonhos': {spheres:['Espírito','Vida','Mente','Primórdio','Correspondência'],
      approach:'Os mundos material e espiritual se transformam pela relação entre seus habitantes.',practice:'Oferendas, vigílias e negociação com espíritos.',instrument:'Tambor cerimonial'},
    'Coro Celestial': {spheres:['Primórdio','Espírito','Forças','Mente','Vida'],
      approach:'As diferentes vozes do mundo participam de uma harmonia comum.',practice:'Canto ritual, vigílias e oração em conjunto.',instrument:'Livro de cantos'},
    'Adeptos da Virtualidade': {spheres:['Correspondência','Forças','Mente','Tempo','Matéria'],
      approach:'A realidade pode ser descrita e reprogramada como informação.',practice:'Modelagem de redes, simulações e protocolos de acesso.',instrument:'Computador portátil'},
    'Sociedade do Éter': {spheres:['Matéria','Forças','Primórdio','Correspondência','Tempo'],
      approach:'Há propriedades da matéria que os modelos ortodoxos ainda não explicam.',practice:'Pesquisa experimental com instrumentos de medição e protótipos.',instrument:'Medidor de campo'},
  };
  c.faction = 'Tradições';
  c.group = choose(traditions[ctx.focus]);
  const study = studies[c.group];
  if (edition !== 'm20' && c.group === 'Sociedade do Éter') c.group = 'Filhos do Éter';
  c.affinity = study.spheres.find(name => mage.eligibleAffinity(c).includes(name))!;
  const training = c.group === 'Adeptos da Virtualidade' || c.group === 'Sociedade do Éter'
    ? ['Computador','Tecnologia','Ciência','Ciências','Investigação','Ofícios'] : ['Ocultismo','Acadêmicos','Investigação','Meditação','Consciência'];
  const base = buildTraits(ctx,mage.mageAttributeGroups(c),mage.mageSkillGroups(c),classicBudgets,['Do'],[...training,...preferences[ctx.focus]]);
  Object.assign(c,base,{name:ctx.name,concept:ctx.concept,notes:`Motivação · ${ctx.goal}\n\nFormação · ${c.group}. ${study.practice}`,step:6,
    essence:choose(mage.mageEssences(c)),nature:'Visionário',demeanor:'Sobrevivente',
    paradigm:study.approach,practice:study.practice});
  c.instruments = [study.instrument,'Caderno de diagramas','Fio com nós','Bússola','Relógio de bolso','Mapa anotado','Espelho de mão'];
  c.backgrounds = {...career(5,ctx,ctx.rank === 2 ? 'Influência' : 'Contatos'),Avatar:2};
  const secondary = study.spheres.filter(name => name !== c.affinity);
  c.spheres = {[c.affinity]:ctx.rank === 0 ? 1 : 2,
    ...Object.fromEntries(secondary.slice(0,ctx.rank === 0 ? 4 : 3).map(name => [name,1]))};
  c.bonus = {arete:{arete:2}, willpower:{willpower:ctx.rank+1}, backgrounds:{Aliados:6-ctx.rank}};
  if (ctx.rank === 0) { c.bonus.backgrounds.Aliados = 5; c.bonus.backgrounds.Mentor = 1; }
  if (edition !== 'm20') {
    c.focusBySphere = Object.fromEntries(mage.spheres.filter(name => mage.total(c, 'spheres', name) > 0).map(name => [name, study.instrument]));
    c.backgrounds = Object.fromEntries(Object.entries(c.backgrounds).filter(([name]) => mage.backgroundAllowed(c,name)));
    const missing = 7 - mage.backgroundSpent(c);
    if (missing > 0) c.backgrounds.Mentor = missing;
    if (edition === 'mage2') {
      c.bonus = { arete:{arete:2}, willpower:{willpower:5}, backgrounds:{Avatar:2} };
    }
    if (edition === 'mage3') c.resonance = { type: 'Estática', trait: 'Meticulosa' };
  }
  return finalized(c,mage.issues(c),mage.parseMage);
}

function darkAgesNpc(ctx: Context) {
  const c = medieval.newDarkMage();
  c.society = choose(Object.keys(medieval.societies));
  const base = buildTraits(ctx,medieval.darkMageAttributes,medieval.darkMageSkills);
  Object.assign(c,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:5,nature:'Visionário',demeanor:'Reservado',
    attributes:base.attributes,skills:base.skills,order:{attributes:base.attributeOrder,skills:base.skillOrder}});
  c.pillars = distribute(medieval.darkMageNames(c,'pillars'),3,2);
  c.backgrounds = career(5,ctx);
  c.bonus = {foundation:{[medieval.darkMageNames(c,'foundation')[0]]:2}, willpower:{'Força de Vontade':ctx.rank+1},
    backgrounds:{Mentor:4-ctx.rank}};
  return finalized(c,medieval.darkMageIssues(c),medieval.parseDarkMage);
}

async function expansionNpc(edition: Parameters<typeof expansion.newExpansion>[0], ctx: Context) {
  const {powers} = await expansion.loadExpansionBook(edition);
  const c = expansion.newExpansion(edition);
  const chronicle = expansion.chronicleEdition(edition);
  const base = buildTraits(ctx,expansion.expansionAttributes(edition),expansion.expansionSkills(edition),expansion.expansionBudgets(edition));
  c.attributes = base.attributes;
  c.skills = base.skills;
  c.order = {attributes:base.attributeOrder,skills:base.skillOrder};
  c.name = ctx.name;
  c.concept = ctx.concept;
  c.notes = ctx.notes;
  c.step = 5;
  const lineages = expansion.lineageOptions(edition);
  c.lineage = lineages.length ? lineages[ctx.focus] : '';
  const affiliations = expansion.affiliationOptions(edition);
  c.affiliation = affiliations.length ? affiliations[ctx.focus] : '';
  c.nature = choose(expansion.natureOptions(edition));
  c.demeanor = choose(expansion.natureOptions(edition,true));
  c.advantages = career(chronicle ? 7 : 5,ctx,ctx.rank === 2 ? 'Aliados' : 'Contatos','Recursos');
  if (chronicle) c.specialties = specialties(ctx,c.skills);
  if (edition === 'hunted1') {
    c.motivation = ctx.goal;
    c.method = ['Protege testemunhas e intervém quando estão em perigo.','Cruza depoimentos e negocia apoio de aliados.','Investiga registros e compara sinais do sobrenatural.'][ctx.focus];
    c.residence = ctx.idea('residence');
    c.powers = {Consciência:3,Autocontrole:2,Coragem:2};
    const numen: Ratings = ctx.focus === 0 ? {Fé:1} : ctx.focus === 2 && ctx.rank > 0 ? {Clarividência:1} : {'Força de Vontade':3};
    const numenCost = Object.entries(numen).reduce((cost,[name,dots]) =>
      cost + expansion.bonusCost(edition,'reserves',name) * dots,0);
    const skillPoints = (21 - 8 - numenCost) / 2;
    c.bonus = {skills:distribute(Object.keys(c.skills),skillPoints,2,preferences[ctx.focus]),reserves:numen,
      advantages:{Recursos:ctx.rank+2,Fama:Math.min(5,6-ctx.rank), ...(ctx.rank === 0 ? {Mentor:1} : {})}};
  } else if (edition === 'hunter1') {
    const path = expansion.primaryPath(c);
    c.powers = {[expansion.primaryVirtue(c)]:3};
    c.selected = powers.filter(item => item.group === path && !item.optional && !item.kiswah && item.level <= 2).map(item => item.id);
  } else if (edition === 'daFae') {
    const domain = ['Aurora','Dia','Crepúsculo'][ctx.focus];
    c.affiliation = ['Primavera','Verão','Outono'][ctx.focus];
    c.powers = {[domain]:expansion.initialPowerBudget(c)};
    const tricks = [['Refúgio de Terra','Língua Animal'],['Força do Juramento','Decreto'],['Localizar Espíritos','Sussurros Espectrais']][ctx.focus];
    c.selected = tricks.slice(0,expansion.expansionValue(c,'reserves','Tecitura'))
      .map(name => powers.find(power => power.group === domain && power.name === name && power.level === 1)!.id);
    c.echoes = ['Escuto sinos quando alguém quebra um juramento.',...(c.lineage === 'Inanimae' ? ['O orvalho se acumula na minha sombra.'] : [])];
    c.minorAspects = ['Olhos de cor mutável','Pegadas que lembram folhas','Voz que ecoa sob a chuva','Cabelos que mudam com o vento'].slice(0,expansion.expansionValue(c,'reserves','Brumas'));
    c.majorAspects = c.lineage === 'Inanimae' ? ['Corpo de madeira viva'] : [];
  } else if (edition === 'lost1') {
    const [lineage,kith,primary,support] = [
      ['Bestiais','Coração de Caçador','Bestas','Guarida'],
      ['Belíssimos','Musa','Vanglória','Separação'],
      ['Noturnos','Guardião dos Túmulos','Trevas','Sombra e Espírito'],
    ][ctx.focus];
    c.lineage = lineage;
    c.variant = kith;
    c.selected = powers.filter(power => (power.group === primary && power.level <= 3) ||
      (power.group === support && power.level <= 2)).map(power => power.id);
  } else if (edition === 'promethean1') {
    c.affiliation = ['Ferrum','Aurum','Cuprum'][ctx.focus];
    const affordable = powers.filter(power => power.level === 1 && expansion.isAffinity(c,power.group));
    const learned: typeof powers = [];
    for (const power of prefer(affordable,['Vitalidade','Mesmerizar','Sensorium'],item => item.group)) {
      if (!expansion.powerProblem(c,power,learned)) learned.push(power);
      if (learned.length === 3) break;
    }
    c.selected = learned.map(power => power.id);
  } else if (edition === 'geist1') {
    c.keys = expansion.geistKeys[c.lineage].slice();
    c.variant = ctx.idea('geistBond');
    c.powers = {[expansion.manifestations[ctx.focus]]:3};
    const ceremonies = [['Encontrar','Convite de Krewe','Visão Final'],['Convite de Krewe','Transmitir','Encontrar'],
      ['Visão Final','Encontrar','Transmitir']][ctx.focus];
    c.selected = ceremonies.map(name => powers.find(power => power.name === name && power.level === 1)!.id);
  } else if (edition === 'awakening1') {
    c.reserves = {Gnose:ctx.rank};
    c.advantages = career(7-3*ctx.rank,ctx,ctx.rank === 2 ? 'Aliados' : 'Contatos');
    const ruling = awakeningPaths[c.lineage].ruling;
    const common = [['Vida','Espaço','Forças'],['Sorte','Primórdio','Tempo'],['Espaço','Tempo','Primórdio']][ctx.focus]
      .filter(name => !ruling.includes(name) && name !== awakeningPaths[c.lineage].inferior);
    c.powers = {[ruling[0]]:2,[ruling[1]]:2,...Object.fromEntries(common.slice(0,2).map(name => [name,1]))};
    const relevant = [['Aegis Magica','Aliviar as Feridas de Batalha','Olho do Furacão','Sistema de Mira','Seguir o Passo de Sete Léguas'],
      ['Olho da Mente','Conhecer o Lobo pela Postura','Revelação do Fio Invisível','Topografia Espacial','Rede de Indra'],
      ['Clamor dos Finados','Rastro do Ceifeiro','Exame Diagnóstico','Mapear a Tumba','A Gravidade dos Instantes']][ctx.focus];
    const eligible = prefer(powers.filter(power => power.level <= (c.powers[power.group] ?? 0)),relevant,power => power.name);
    const advanced = ctx.rank > 0 ? eligible.find(power => power.level === 2) : undefined;
    const initial = eligible.filter(power => power.level === 1).slice(0,6-(advanced?.level ?? 0));
    c.selected = [...(advanced ? [advanced] : []), ...initial].map(power => power.id);
  }
  return finalized(c,expansion.expansionIssues(c),expansion.parseExpansion);
}

function otherNpc(edition: other.OtherEdition, ctx: Context) {
  const c = other.newOtherCharacter(edition);
  const base = buildTraits(ctx,other.attributeGroups(c),other.skillGroups(c),{attributes:other.attributeBudget(c),skills:other.skillBudget(c)});
  Object.assign(c,base,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:other.isMortal(c) ? 4 : 5});
  if (isImmortalTemplate(edition)) {
    c.nature = edition === 'mummy1' ? 'Justiça' : 'Protetor';
    c.demeanor = edition === 'mummy1' ? 'Orgulho' : 'Obstinado';
    c.aspirations = [ctx.goal, ctx.idea('aspiration'), 'Firmar um compromisso com um aliado.'];
    c.specialties = specialties(ctx, c.skills);
    if (edition === 'demon') {
      c.immortal.incarnation = ['Guardião','Mensageiro','Psicopompo'][ctx.focus];
      c.immortal.agenda = ['Sabotador','Inquisidor','Integrador'][ctx.focus];
      c.immortal.covers = [ctx.name];
      c.immortal.coverSpecialty = { skill: Object.keys(c.skills).find(name => c.skills[name] > 0) ?? '', name: 'Protocolos de outra época' };
      const category = demonIncarnations[c.immortal.incarnation];
      const primary = demonCatalog.find(entry => entry.group === category)!;
      const others = demonCatalog
        .filter(entry => ['Cacofônico','Instrumental','Vocal','Mundano'].includes(entry.group) && entry.name.toLowerCase() !== primary.name.toLowerCase())
        .slice(0, 3);
      c.immortal.powers = [primary, ...others].map(entry => ({ name: entry.name, kind: entry.group, prerequisite: '' }));
      c.immortal.firstKey = primary.name;
      const slots = demonFormSlots(c.immortal.primum);
      c.immortal.form = demonFormGroups.map((group, index) =>
        demonCatalog.filter(entry => entry.group === group).slice(0, slots[index]).map(entry => entry.name),
      );
      c.immortal.compromises = ctx.goal;
      c.merits = { Aliados: 4, Recursos: 3, Contatos: 3 };
    } else {
      const first = edition === 'mummy1';
      c.immortal.decree = ['Nesrem','Deshret','Usheb'][ctx.focus];
      c.immortal.guild = ['Tef-Aabhi','Maa-Kep','Sesha-Hebsu'][ctx.focus];
      c.immortal.judge = first ? '' : ['Am-Khaibit','Neheb-Ka','Nebha'][ctx.focus];
      const decree = mummyDecree(c.immortal.decree)!;
      c.immortal.favored = decree.attributes[0];
      c.immortal.pillars = { Ab: 1, Ba: 2, Ka: 1, Ren: 2, Sheut: 1, [decree.pillar]: 3 };
      if (Object.values(c.immortal.pillars).reduce((sum,value) => sum + value, 0) === 8) c.immortal.pillars.Ab += 1;
      const guildAff = mummyGuild(c.immortal.guild)!.affinities[0];
      const soulPool = (mummySoulAffinities[decree.pillar] ?? []).filter(name => name.toLowerCase() !== guildAff.toLowerCase());
      c.immortal.affinities = first ? ['', soulPool[0], soulPool[1]] : [guildAff, soulPool[0], soulPool[1]];
      const neededUtterances = mummyUtteranceCount(edition, c.immortal);
      const utterancePool = mummyUtterances[first ? 'mummy1' : 'mummy2']
        .filter(item => item.name !== 'Sonhos dos Deuses Mortos' || first)
        .map(item => item.name);
      c.immortal.utterances = [utterancePool[0], neededUtterances > 1 ? utterancePool[1] : ''];
      c.merits = first ? { Culto: 2, Tumba: 2, 'Status na Guilda': 1, Recursos: 2 } : { Culto: 2, Tumba: 2, 'Status na Guilda': 2, Recursos: 3, Aliados: 3 };
      c.touchstone = 'Uma pessoa do culto que ainda preserva seus relatos.';
    }
    c.complete = !other.creationIssues(c).length;
    return other.parseOtherCharacter(c);
  }
  if (edition === 'deviant') {
    const origins = ['Autúrgico', 'Exomorfo', 'Patológico'] as const;
    const clades = ['Cefalista', 'Quimérico', 'Invasivo'] as const;
    const forms = ['Amálgama', 'Feito por Si', 'Simbionte'] as const;
    const vars = [['Telepatia'], ['Transformação Animal'], ['Conjunto de Sensores']] as const;
    c.nature = 'Protetor';
    c.demeanor = 'Esperança';
    c.aspirations = [ctx.goal, ctx.idea('aspiration'), 'Escapar da Conspiração.'];
    c.specialties = specialties(ctx, c.skills);
    c.merits = { Aliados: 4, Recursos: 3, Contatos: 3 };
    c.touchstone = 'O antigo companheiro que ainda guarda sua identidade.';
    c.deviant.origin = origins[ctx.focus];
    c.deviant.clade = clades[ctx.focus];
    c.deviant.form = forms[ctx.focus];
    c.deviant.conviction = 2;
    c.deviant.loyalty = 1;
    c.deviant.variations = [...vars[ctx.focus]];
    c.deviant.scars = ['Recarga'];
    return finalized(c, other.creationIssues(c), other.parseOtherCharacter);
  }
  if (edition === 'beast') {
    const families = ['Anakim', 'Eshmaki', 'Makara'] as const;
    const hungers = ['Tiranos', 'Predadores', 'Coletores'] as const;
    const atavisms = [
      ['Força Ciclópica', 'Presença Imponente'],
      ['Fogo de Dragão', 'Das Sombras'],
      ['Sedução Alienígena', 'Coração do Oceano'],
    ] as const;
    c.nature = 'Protetor';
    c.demeanor = 'Esperança';
    c.aspirations = [ctx.goal, ctx.idea('aspiration'), 'Proteger o Covil e seus parentes.'];
    c.specialties = specialties(ctx, c.skills);
    c.merits = { Aliados: 4, Recursos: 3, Contatos: 3 };
    c.beast.family = families[ctx.focus];
    c.beast.hunger = hungers[ctx.focus];
    c.beast.legend = 'Implacável';
    c.beast.life = 'Leal';
    c.beast.horror = 'Uma sombra ancestral com olhos incandescentes.';
    c.beast.lair = 1;
    c.beast.satiety = 4;
    c.beast.atavisms = [...atavisms[ctx.focus]];
    c.beast.nightmares = ['Fuja', 'Você Não Está Sozinho'];
    return finalized(c, other.creationIssues(c), other.parseOtherCharacter);
  }
  if (edition === 'promethean2') {
    const lineages = ['Frankenstein', 'Galateia', 'Osíris'] as const;
    const bestowments = ['Força do Titã', 'Aspecto Sobrenatural', 'Revivificação'] as const;
    const refinements = ['Aurum', 'Cuprum', 'Ferrum'] as const;
    const trans = [
      ['Anonimato', 'Phobos'],
      ['Aptare', 'Humor Vítreo'],
      ['Cárites', 'Indomável'],
    ] as const;
    c.nature = 'Protetor';
    c.demeanor = 'Esperança';
    c.aspirations = [ctx.goal, ctx.idea('aspiration'), 'Compreender melhor os humanos.'];
    c.specialties = specialties(ctx, c.skills);
    c.merits = { Aliados: 4, Recursos: 3, Contatos: 3 };
    c.promethean2.lineage = lineages[ctx.focus];
    c.promethean2.bestowment = bestowments[ctx.focus];
    c.promethean2.refinement = refinements[ctx.focus];
    c.promethean2.role = 'Guardião';
    c.promethean2.elpis = 'Empatia';
    c.promethean2.torment = 'Alienado';
    c.promethean2.azoth = 1;
    c.promethean2.transmutations = [...trans[ctx.focus]];
    return finalized(c, other.creationIssues(c), other.parseOtherCharacter);
  }
  if (edition === 'lost2') {
    const seemings = ['Bestiais', 'Noturnos', 'Elementais'] as const;
    const bonusAttrs = ['Perseverança', 'Destreza', 'Autocontrole'] as const;
    const courts = ['Primavera', 'Verão', 'Inverno'] as const;
    const regalias = ['Coroa', 'Corcel', 'Espelho'] as const;
    c.nature = 'Protetor';
    c.demeanor = 'Esperança';
    c.aspirations = [ctx.goal, ctx.idea('aspiration'), 'Manter um aliado seguro das Fadas.'];
    c.specialties = specialties(ctx, c.skills);
    c.merits = { Aliados: 4, Recursos: 3, Contatos: 3 };
    c.touchstone = 'O velho amigo que ainda se lembra de seu nome verdadeiro.';
    c.lost2.seeming = seemings[ctx.focus];
    c.lost2.bonusAttribute = bonusAttrs[ctx.focus];
    c.lost2.court = courts[ctx.focus];
    c.lost2.secondRegalia = regalias[ctx.focus];
    c.lost2.needle = 'Protetor';
    c.lost2.thread = 'Memória';
    c.lost2.mien = 'Olhos brilhantes e feições tocadas pelo Sebe.';
    c.lost2.wyrd = 1;
    c.lost2.contracts = [
      ['Passos de Sonho', 'Passo Sem Rastro', 'Dádiva da Aranha Esgueirante', 'Olho de Goblin', 'Caminhada dos Espelhos', 'Bênção da Primavera'],
      ['Vislumbre de um Espelho Distante', 'Conhecer a Concorrência', 'Ler a Lucidez', 'Olho de Goblin', 'Desfazer a Tapeçaria', 'Chamas do Verão'],
      ['Arma Elemental', 'Força do Bruto Terrível', 'Pavor Avassalador', 'Olho de Goblin', 'Ladrão da Razão', 'Manto de Geada'],
    ][ctx.focus];
    return finalized(c, other.creationIssues(c), other.parseOtherCharacter);
  }
  if (edition === 'awakening2' || edition === 'geist2') {
    c.nature = edition === 'awakening2' ? 'Curioso' : 'Guardião';
    c.demeanor = edition === 'awakening2' ? 'Obstinado' : 'Protetor';
    c.aspirations = [ctx.goal, ctx.idea('aspiration'), 'Conquistar a confiança de um aliado.'];
    c.specialties = specialties(ctx, c.skills);
    c.merits = { Aliados: 4, Recursos: 3, Contatos: 3 };
    if (edition === 'awakening2') {
      c.revised.path = ['Obrimos','Acanthus','Moros'][ctx.focus];
      c.revised.order = ['Seta Adamantina','Escada de Prata','Mysterium'][ctx.focus];
      c.revised.resistance = ['Vigor','Autocontrole','Determinação'].find(name => (c.attributes[name] ?? 0) < 4) ?? '';
      c.revised.dots = [{ Forças: 3, Primórdio: 2, Espaço: 1 }, { Tempo: 3, Sorte: 2, Mente: 1 }, { Morte: 3, Matéria: 2, Primórdio: 1 }][ctx.focus] as Record<string, number>;
      c.revised.nimbus = 'Um reflexo vibrante que perdura mesmo depois de a luz apagar.';
      c.revised.tool = 'Um objeto recebido de seu primeiro mentor.';
      c.revised.obsessions[0] = ctx.goal;
      const selected = [
        ['Visão Noturna', 'Signos e Proteções', 'Controlar a Luz', 'Visão Superna'],
        ['Adivinhação', 'Interconexões', 'Escudo de Cronos', 'Momento Perfeito'],
        ['Olhar Forense', 'Detectar Substâncias', 'Falar com os Mortos', 'Discernir a Composição'],
      ][ctx.focus].map(name => {
        const entry = awakening2Spells.find(item => item.name === name)!;
        return { name, arcana: entry.arcana, dots: entry.dots };
      });
      c.revised.rotes = selected.slice(0,3);
      c.revised.praxes[0] = selected[3];
    } else {
      c.touchstone = 'Vizinha que ainda guarda suas cartas.';
      c.revised.burden = ['Vingativo','Benevolente','Enlutado'][ctx.focus];
      c.revised.burdenAspiration = ctx.goal;
      c.revised.key = 'Vento Frio';
      c.revised.geistKey = 'Quietude';
      c.revised.dots = [{ Fúria: 2, Maldição: 1 }, { Lamento: 2, Mortalha: 1 }, { Oráculo: 2, Mortalha: 1 }][ctx.focus] as Record<string, number>;
      c.revised.companion = 'A Voz do Sino';
      c.revised.remembrance = 'O eco de um sino quando chega o primeiro trem da manhã.';
      c.revised.remembranceTrait = 'Prontidão';
      c.revised.geistStats = { Poder: 4, Refinamento: 4, Resistência: 4 };
      c.revised.geistVirtue = 'Leal';
      c.revised.geistVice = 'Rancoroso';
      c.revised.geistTrigger = 'Testemunhar o abandono de um aliado.';
      c.revised.geistBan = 'Sinos de bronze';
      c.revised.geistBane = 'Vidraria de estação';
    }
    c.complete = !other.creationIssues(c).length;
    return other.parseOtherCharacter(c);
  }
  if (isVigil(edition)) {
    c.nature = edition === 'vigil2' ? 'Protetor' : 'Justiça';
    c.demeanor = edition === 'vigil2' ? 'Teimoso' : 'Orgulho';
    c.specialties = specialties(ctx, c.skills);
    c.merits = { Aliados: 3, Recursos: 2, Contatos: 2, ...(edition === 'vigil2' ? { 'Treinamento Profissional': 1 } : {}) };
    if (edition === 'slasher') {
      c.vigil.role = 'Antagonista';
      c.vigil.undertaking = ['Bruto','Sedutor','Gênio'][ctx.focus];
      const undertaking = undertakingOf(c.vigil.undertaking)!;
      c.vigil.attribute = undertaking.attributes[0];
      const attrVal = c.attributes[c.vigil.attribute] ?? 0;
      if (attrVal > 0) {
        let excess = other.purchasedCost(c, attrVal, true);
        c.attributes[c.vigil.attribute] = 0;
        const group = Object.values(other.attributeGroups(c)).find(names => names.includes(c.vigil.attribute)) ?? [];
        for (const sibling of group) {
          if (sibling === c.vigil.attribute || excess <= 0) continue;
          while ((c.attributes[sibling] ?? 0) < 3 && excess > 0) {
            const current = c.attributes[sibling] ?? 0;
            const stepCost = other.purchasedCost(c, current + 1, true) - other.purchasedCost(c, current, true);
            if (stepCost > excess) break;
            c.attributes[sibling] = current + 1;
            excess -= stepCost;
          }
        }
      }
      c.vigil.skills = undertaking.skills.filter(name => (c.skills[name] ?? 0) >= 2).slice(0,2);
      const skill = c.vigil.skills[0];
      if (skill) c.specialties[0] = { skill, name: 'Em seu ambiente habitual' };
      c.vigil.morality = Math.max(1, 4 - ctx.rank);
    } else if (edition === 'vigil2') {
      c.vigil.profession = ['Segurança','Mediação','Pesquisa'][ctx.focus];
      c.vigil.trainingSkills = [
        ['Briga','Esportes',''], ['Empatia','Persuasão',''], ['Acadêmicos','Ciência',''],
      ][ctx.focus];
      c.aspirations = [ctx.goal, 'Conquistar a confiança da célula.', 'Manter sua promessa a um antigo aliado.'];
      c.touchstone = 'Colega que o ajudou a sair de sua primeira crise.';
    } else {
      const profession = ['Policial','Jornalista','Detetive'][ctx.focus];
      c.vigil.experienceProfile = ctx.rank;
      c.vigil.profession = profession;
      c.vigil.specialtySkill = professions[profession].find(name => c.skills[name] > 0) ?? '';
      c.vigil.specialty = 'Trabalho de campo';
    }
    c.complete = !other.creationIssues(c).length;
    return other.parseOtherCharacter(c);
  }
  if (isForsakenEdition(edition)) {
    c.specialties = specialties(ctx, c.skills);
    c.lineage = 'Elodoth';
    c.faction = 'Aqueles que Caçam nas Trevas';
    c.forsaken.renown = edition === 'forsaken2' && ctx.focus === 1 ? 'Honra' : 'Sagacidade';
    const skills = auspiceOf(c)?.skills ?? [];
    if (edition === 'forsaken1') {
      c.nature = 'Justiça';
      c.demeanor = 'Orgulho';
      c.forsaken.bonusSkill = skills.find(name => c.skills[name] > 0) ?? '';
      c.forsaken.specialty = ({Empatia:'Mediação', Investigação:'Revistas', Política:'Acordos de território'} as Record<string,string>)[c.forsaken.bonusSkill] ?? '';
      c.forsaken.classicGifts = [
        { name: 'Odor Verdadeiro', group: 'Meia-Lua', level: 1 },
        { name: 'Rastros Nublados', group: 'Dissimulação', level: 1 },
        { name: '', group: '', level: 1 },
      ];
      c.forsaken.ritualTraining = true;
      c.forsaken.classicRites = ['Rastro Compartilhado'];
      c.merits = { Aliados: 2 + ctx.rank, Recursos: 4 - ctx.rank, Totem: 1 };
    } else {
      c.nature = 'Protetor';
      c.demeanor = 'Conciliador';
      c.touchstone = 'A zeladora que mantém aberta uma trilha de acesso ao território.';
      c.forsaken.boneTouchstone = 'O espírito que vigia o antigo marco do território.';
      c.forsaken.kuruth = 'Ver um companheiro de alcateia sem saída diante da presa.';
      c.aspirations = [ctx.idea('aspiration'), ctx.idea('aspiration'), 'Renegociar as fronteiras do território.'];
      c.forsaken.bonusSkill = skills.find(name => (c.skills[name] ?? 0) < 5) ?? '';
      for (const slot of [0, 1, 2]) c.forsaken.gifts[slot] = secondGiftOptions(c, slot)[0]?.id ?? '';
      c.forsaken.rites = [forsakenPowers.find(power => power.kind === 'rite' && power.original === 'Sacred Hunt')!.id];
      c.merits = { Aliados: 4, Recursos: 4 - ctx.rank, Mentor: 2 + ctx.rank };
    }
    return finalized(c, other.creationIssues(c), other.parseOtherCharacter);
  }
  if (other.isChangeling(c)) {
    c.lineage = ['Redcap','Boggan','Eshu'][ctx.focus];
    c.seeming = 'Wilder';
    c.faction = choose(['Seelie','Unseelie']);
    c.nature = choose(other.seelie);
    c.demeanor = choose(other.unseelie);
    const [arts,realms] = [
      [['Primal','Prestidigitação'],['Ator','Natureza','Objetos']],
      [['Soberania','Ardil'],['Fada','Ator','Cena']],
      [['Viagem','Adivinhação'],['Cena','Objetos','Tempo']],
    ][ctx.focus];
    c.powers = distribute(other.arts,3,2,arts);
    c.realms = distribute(other.realms,5,2,realms);
    c.backgrounds = career(5,ctx,'Contatos','Mentor');
    c.bonus = {powers:{[arts[0]]:1},
      realms:{[realms[1]]:2}, backgrounds:{Recordação:4}};
  } else {
    c.nature = choose(other.usesDarkness1(c) || other.isMortal(c) ? other.virtues : other.requiemArchetypes);
    c.demeanor = choose(other.usesDarkness1(c) || other.isMortal(c) ? other.vices : other.requiemArchetypes);
    c.specialties = specialties(ctx,c.skills);
    if (other.isRequiem(c)) {
      c.lineage = ['Gangrel','Daeva','Mekhet'][ctx.focus];
      c.faction = choose(other.covenants);
      c.favored = other.favoredAttributes(c)[0];
      c.powers = distribute(other.requiemClans[c.lineage].disciplines,3,ctx.rank ? 2 : 1,disciplinePreferences[ctx.focus]);
      c.vitae = 5;
      if (ctx.rank === 2) c.potency = 2;
    }
    if (edition === 'requiem2') {
      c.touchstone = 'A vizinha que ainda guarda uma chave de quando eu morava no prédio.';
      c.aspirations = [ctx.idea('aspiration'),ctx.idea('aspiration'),ctx.idea('mortalAspiration')];
    }
    if (edition === 'darkness2') {
      c.aspirations = [ctx.idea('aspiration'),ctx.idea('aspiration'),ctx.idea('mortalAspiration')];
      c.merits = {Aliados:2+ctx.rank, Recursos:5-ctx.rank};
      return finalized(c,other.creationIssues(c),other.parseOtherCharacter);
    }
    const pool = other.meritBudget(c);
    const available = pool - other.spentMerits(c);
    const contacts = Math.min(4,available-2-ctx.rank);
    c.merits = {Aliados:2+ctx.rank,...(contacts > 0 ? {Contatos:contacts} : {})};
    const spent = other.spentMerits(c);
    if (pool > spent) c.merits.Recursos = pool-spent;
  }
  return finalized(c,other.creationIssues(c),other.parseOtherCharacter);
}

function garouNpc(edition: 'w2' | 'w3', ctx: Context) {
  const c = garou.newW2Character(edition);
  const rules = garou.garouRules(edition);
  c.race = ctx.focus === 2 || (ctx.focus === 0 && Math.random() < 0.35) ? 'Lupino' : 'Hominídeo';
  const lupine = c.race === 'Lupino';
  c.auspice = ['Ahroun','Philodox','Theurge'][ctx.focus];
  c.tribe = choose(Object.keys(rules.tribes).filter(name => garou.tribeAllowed(c,name) &&
    (!lupine || name !== 'Andarilhos do Asfalto') && !rules.tribes[name].pureBreed && rules.gifts.some(gift => gift.group === name && gift.level === 1)));
  const forbidden = Object.values(rules.groups.skills).flat().filter(name => !garou.skillAllowed(c,name) ||
    (lupine && urbanSkills.includes(name)));
  const roleSkills = lupine ? naturalSkills : preferences[ctx.focus];
  const base = buildTraits(ctx,rules.groups.attributes,rules.groups.skills,classicBudgets,forbidden,roleSkills,lupine ? 'Talentos' : undefined);
  Object.assign(c,{name:lupine ? suggestClassicIdentity('garouLupus','name',ctx.locale,'') : ctx.name,
    concept:ctx.concept,notes:lupine ? `Motivação · ${ctx.goal}

Cresceu com uma alcateia. Reconhece trilhas, cheiros e sinais de espíritos por experiência no território.` : ctx.notes,
    step:5,pack:ctx.idea('pack'),appearance:lupine ? 'Pelagem marcada por cicatrizes antigas.' : ctx.idea('appearance'),
    attributes:base.attributes,skills:base.skills,order:{attributes:base.attributeOrder,skills:base.skillOrder}});
  const backgrounds = lupine ? ['Parentes','Totem','Mentor','Aliados','Rituais','Ritos'] : ['Contatos','Aliados','Recursos','Mentor','Parentes'];
  const legal = backgrounds.filter(name => rules.backgrounds.includes(name) && garou.backgroundAllowed(c,name));
  c.backgrounds = career(5,ctx,legal[0],legal[1]);
  const giftPools = garou.giftSources.map(source => {
    const gifts = rules.gifts.filter(gift => garou.giftAllowed(c, gift.id, source));
    const names = lupine ? ['Sentidos Aguçados','Sentir a Caça','Visão Olfativa','Senso do Sobrenatural','Salto da Lebre']
      : [['Garras Afiadas','Inspiração','Salto da Lebre'],['Persuasão','Verdade de Gaia','Voz da Razão'],['Sentir a Wyrm','Comunicação com Espíritos']][ctx.focus];
    return { source, gifts: prefer(gifts, names, item => item.name) };
  });
  const pickDistinct = (index: number, chosen: Set<string>): boolean => {
    if (index === giftPools.length) return true;
    const { source, gifts } = giftPools[index];
    for (const gift of gifts) {
      const key = garou.giftKey(gift.name);
      if (chosen.has(key)) continue;
      chosen.add(key);
      c.initialGifts[source] = gift.id;
      if (pickDistinct(index + 1, chosen)) return true;
      chosen.delete(key);
    }
    return false;
  };
  if (!pickDistinct(0, new Set())) {
    throw new Error(`Não há combinação de Dons distintos para ${c.race} / ${c.auspice} / ${c.tribe}.`);
  }
  c.bonus.attributes = {[rules.groups.attributes[base.attributeOrder[0]][0]]:1};
  c.bonus.skills = distribute(Object.keys(c.skills),3,1,roleSkills);
  c.bonus.Gnose = {Gnose:1};
  c.bonus.Fúria = {'Fúria':ctx.rank ? 1 : 0};
  c.bonus['Força de Vontade'] = {'Força de Vontade':ctx.rank ? 1 : 2};
  return finalized(c,garou.checkW2(c),garou.parseW2);
}

function wraithNpc(edition: Parameters<typeof wraith.newWraith>[0], ctx: Context) {
  const c = wraith.newWraith(edition);
  const book = wraith.wraithBooks[edition];
  const base = buildTraits(ctx,wraith.wraithAttributes,book.skills);
  Object.assign(c,{name:ctx.name,concept:ctx.concept,step:6,life:ctx.idea('life'),death:ctx.idea('death'),regret:ctx.goal,
    circle:ctx.idea('circle'),nature:choose(book.archetypes),demeanor:choose(book.archetypes),
    attributes:base.attributes,skills:base.skills,order:{attributes:base.attributeOrder,skills:base.skillOrder}});
  c.arcs = distribute(wraith.arcNames(edition),5,3,[['Argos','Castigar'],['Habitar','Fantasma'],['Mnemosine','Fatalismo']][ctx.focus]);
  c.backgrounds = {Status:2+ctx.rank, Memoriam:5-ctx.rank};
  c.passions = [ctx.goal,'Manter a lembrança da família viva.'].map(text => ({text,emotion:'Esperança',points:5,bonus:0}));
  c.bonus = { willpower:{'Força de Vontade':2+ctx.rank},
    skills:distribute(Object.values(book.skills).flat().filter(name => !c.skills[name]),3,2,preferences[ctx.focus]),
    backgrounds:distribute(wraith.wraithNames(edition,'backgrounds').filter(name => !c.backgrounds[name]),5-2*ctx.rank,3) };
  c.fetters = ['Um relógio de bolso que parou na hora da morte','A casa de quem ainda espera notícias'].map(text => ({text,emotion:'',points:5,bonus:0}));
  return finalized(c,wraith.wraithIssues(c),wraith.parseWraith);
}

function orientNpc(ctx: Context) {
  const c = orient.newOrient();
  const base = buildTraits(ctx,orient.orientAttributes,orient.orientSkills,classicBudgets,['Artes Marciais']);
  for (const key of Object.keys(orient.orientChoices) as (keyof typeof orient.orientChoices)[]) c[key] = choose(orient.orientChoices[key]);
  Object.assign(c,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:4,court:ctx.idea('court'),wu:ctx.idea('wu'),
    attributeOrder:base.attributeOrder,skillOrder:base.skillOrder});
  c.base.attributes = base.attributes;
  c.base.skills = base.skills;
  const styles = [
    ['Shintai dos Ossos','Shintai da Carne'],
    ['Obrigação','Cultivo'],
    ['Equilíbrio','Cultivo','Prana Yin'],
  ];
  c.base.powers = {'Vento Negro':1,[choose(styles[ctx.focus])]:2};
  c.base.backgrounds = career(5,ctx);
  c.base.chi = {Yin:2,Yang:2};
  const hun = 1+ctx.rank;
  c.bonus.soul = {'Força de Vontade':4,Hun:hun};
  c.bonus.backgrounds = distribute(['Aliados','Mentor','Fama'],15-4-3*hun,4);
  return finalized(c,orient.orientIssues(c,true),orient.parseOrient);
}

function exaltedNpc(edition: ExaltedEdition, ctx: Context) {
  const c = newExalted(edition);
  const second = edition === 'exalted2';
  c.name = ctx.name;
  c.concept = ctx.concept;
  c.caste = ['Aurora', 'Eclipse', 'Crepúsculo'][ctx.focus];
  c.motivation = second ? ctx.goal : '';
  c.notes = ctx.notes;
  c.order = priority(Object.keys(exaltedAttributes), attributesByRole[ctx.focus]);
  for (const [index, key] of c.order.entries()) {
    Object.assign(c.initial.attributes, distribute(exaltedAttributes[key as keyof typeof exaltedAttributes], exaltedBudget[index], 4));
  }
  const specialty = [
    ['Arquearia', 'Armas Brancas', 'Resistência', 'Esportes', 'Prontidão'],
    ['Presença', 'Socialização', 'Burocracia', 'Linguística', 'Cavalgar'],
    ['Ocultismo', 'Erudição', 'Investigação', 'Medicina', 'Ofícios'],
  ][ctx.focus];
  const choices = casteOptions(edition, c.caste);
  const chosen = [...new Set([...specialty.filter(name => choices.includes(name)), ...choices])].slice(0,5);
  if (!second) {
    c.casteSkills = chosen;
    c.supernal = chosen[0];
  }
  c.favored = [...new Set([...specialty, 'Esportes', 'Prontidão', 'Presença', 'Resistência', 'Cavalgar', 'Sobrevivência', ...exaltedSkills(edition)])]
    .filter(name => !chosen.includes(name) && (second || name !== 'Artes Marciais')).slice(0,5);
  c.initial.skills = Object.fromEntries([...new Set([...chosen, ...c.favored])].map((name, index) => [name, index < 8 ? 3 : 2]));
  if (second) {
    c.initial.virtues = { Valor: 2, Convicção: 2, Compaixão: 1 };
    c.initial.advantages = { Recursos: 2, Aliados: 2, Mentor: 2, Artefato: 1 };
    c.flawVirtue = 'Convicção';
    c.flaw = 'Obstinação diante do fracasso';
    if (ctx.rank > 0) c.bonus.secondary = { Essência: ctx.rank };
    c.intimacies = [{ text: ctx.goal, kind: 'Princípio', strength: '', mood: '' }];
  } else {
    c.initial.advantages = { Recursos: 3, Artefato: 3, Mentor: 2, Influência: 2 };
    c.specialties = specialty.filter(name => c.initial.skills[name]).slice(0,4).map((skill, i) => ({
      skill, name: [
        ['Arcos longos', 'Armas de haste', 'Marchas forçadas', 'Corrida', 'Emboscadas'],
        ['Negociar tréguas', 'Protocolo', 'Tratados', 'Correspondência diplomática', 'Caravanas'],
        ['Espíritos', 'Primeira Era', 'Ruínas', 'Ferimentos de viagem', 'Restauração'],
      ][ctx.focus][i], bonus: false,
    }));
    c.limit = 'Ver uma promessa importante ser rompida por quem deveria honrá-la.';
    c.intimacies = [
      { text: ctx.goal, kind: 'Princípio', strength: 'Definidora', mood: 'Positiva' },
      { text: 'Seu círculo de companheiros', kind: 'Vínculo', strength: 'Maior', mood: 'Positiva' },
      { text: 'Trair quem depende de mim', kind: 'Princípio', strength: 'Menor', mood: 'Negativa' },
      { text: 'A cidade onde recebeu a Exaltação', kind: 'Vínculo', strength: 'Menor', mood: 'Positiva' },
    ];
    c.bonus.secondary = { 'Força de Vontade': ctx.rank };
  }
  const charmLimit = second ? 10 : 15;
  for (const entry of solarCharms[edition]) {
    if (c.charms.length >= charmLimit) break;
    const power: SolarCharm = { name: entry.name, kind: 'Encanto', skill: entry.skill, bonus: false,
      health: second && entry.name === solarOxBody ? 'Dois níveis −1' : undefined,
      techniques: !second && entry.name === solarMasterHorseman ? solarHorsemanTechniques.slice(0, 3) : undefined };
    if (!solarPowerIssue(c, power)) {
      c.charms.push(power);
      if (!second && power.name === solarSorceryInitiation('Terrestre')) {
        c.sorcery.Terrestre = {
          spell: 'Mensageiro Infalível',
          ritual: 'Talismã dos Dez Mil Olhos · Moldar o feitiço através do talismã',
        };
      }
    }
  }
  c.step = 5;
  c.complete = !solarIssues(c).length;
  return c;
}

export async function generateClassicNpc(edition: ClassicNpcEdition, role: string, scale: NpcInfluence, locale: Locale) {
  const ctx = npcContext(edition,role,scale,locale);
  if (isExalted(edition)) return exaltedNpc(edition, ctx);
  if (vamp.isVampireEdition(edition)) return vampireNpc(edition,ctx);
  if (isExpansionEdition(edition)) return expansionNpc(edition,ctx);
  if (isWraithEdition(edition)) return wraithNpc(edition,ctx);
  if (other.isOtherEdition(edition)) return otherNpc(edition,ctx);
  switch (edition) {
    case 'w2':
    case 'w3': return garouNpc(edition,ctx);
    case 'orient': return orientNpc(ctx);
    case 'sf20': return streetNpc(ctx);
    case 'mage2':
    case 'mage3':
    case 'm20': return ascensionNpc(ctx, edition);
    case 'darkMage': return darkAgesNpc(ctx);
  }
}
