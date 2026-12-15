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
  return { focus, rank, name, concept, goal, idea: (field: Parameters<typeof suggestClassicIdentity>[1]) =>
    suggestClassicIdentity(setting,field,locale,''),
    notes: `Motivação · ${goal}\n\n${suggestClassicIdentity(setting,'notes',locale,'')}`,
  };
}

function priority(names: readonly string[], favored: string) {
  return [...new Set([...(names.includes(favored) ? [favored] : []), ...names])];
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

function buildTraits(ctx: Context, attributes: Groups, skills: Groups, budgets = classicBudgets, skip: string[] = []) {
  const attributeOrder = priority(Object.keys(attributes),attributesByRole[ctx.focus]);
  const chronicleSkills = ['Físicas','Sociais','Mentais'];
  const skillOrder = priority(Object.keys(skills),skills[chronicleSkills[ctx.focus]] ? chronicleSkills[ctx.focus] :
    skillsByRole[ctx.focus === 0 ? 1 : ctx.focus === 1 ? 0 : 2]);
  const traits = (groups: Groups, order: string[], points: number[]) => Object.assign({},
    ...order.map((group,i) => distribute(groups[group].filter(name => !skip.includes(name)),points[i],3,preferences[ctx.focus]))) as Ratings;
  return { attributeOrder, skillOrder, attributes:traits(attributes,attributeOrder,budgets.attributes), skills:traits(skills,skillOrder,budgets.skills) };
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
  const disciplines = vamp.clanDisciplines(c).filter(Boolean);
  c.disciplines = distribute(disciplines,vamp.disciplineBudgetFor(c),ghoul ? 1 : edition === 'ebony' ? 2 : 1);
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
  const skillNames = Object.values(rules.abilities).flat().filter(name => !c.abilities[name]);
  c.bonus.Habilidades = distribute(skillNames,extraSkillCount,2,preferences[ctx.focus]);
  if ((remainder-will)%2) c.bonus.Antecedentes = {Aliados:1};
  for (const art of Object.keys(c.disciplines).filter(name => vamp.magicArts.includes(name))) {
    c.magic[art] = {
      path: early ? edition === 'v1' ? v1Forms.slice(0,c.disciplines[art]-1).join('|') : ''
        : (edition === 'v20' ? primaryPaths[art] : v3PrimaryPaths[art])?.[0] ?? '',
      ritual: edition === 'v1' ? v1FirstRituals[0] : edition === 'v2' ? v2FirstRituals[0]
        : (edition === 'v20' ? firstRituals[art] : v3FirstRituals[art])?.[0] ?? '',
    };
  }
  c.blood = 5;
  return finalized(c,vamp.creationIssues(c),vamp.parseV20Character);
}

function streetNpc(ctx: Context) {
  const c = fighter.newFighter();
  c.style = choose([['Boxe','Karatê Shotokan','Muay Thai'],['Jiu Jitsu','Capoeira','Aikidô'],['Wu Shu','Kung Fu','Tai Chi Chuan']][ctx.focus]);
  const base = buildTraits(ctx,fighter.attributes,fighter.skills,{attributes:[7,5,3],skills:[9,7,4]});
  Object.assign(c,base,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:6,school:ctx.idea('school'),team:ctx.idea('team')});
  c.techniques = [
    {Soco:3,Chute:2,Bloqueio:1,Esportes:2},
    {Apresamento:3,Bloqueio:2,Esportes:2,Soco:1},
    {Foco:3,Bloqueio:2,Esportes:2,Chute:1},
  ][ctx.focus] as Ratings;
  c.honor = ctx.focus === 0 ? 1 : 2;
  c.glory = 3-c.honor;
  c.backgrounds = career(5,ctx,ctx.rank === 2 ? 'Fama' : 'Sensei','Apoio');
  const health = ctx.rank === 0 ? 2 : 3;
  const contacts = 15 - 5 - 3 * health;
  const favoredTechnique = ['Soco','Apresamento','Foco'][ctx.focus];
  c.bonus = {techniques:{[favoredTechnique]:1},health:{health}};
  if (ctx.rank === 2) c.bonus.willpower = {willpower:contacts};
  else c.bonus.backgrounds = {Contatos:contacts};
  // Buy through the same dependency and cost checks used in the editor.
  let powerLeft = fighter.creation(c).powerLeft;
  const candidates = shuffled(fighter.maneuvers).sort((a,b) =>
    Number(b.category === favoredTechnique) - Number(a.category === favoredTechnique));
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

function ascensionNpc(ctx: Context) {
  const c = mage.newMage();
  const groups = Object.entries(mage.affiliations.Tradições);
  const preferred = ['Forças','Mente','Correspondência'][ctx.focus];
  const matching = groups.filter(([,spheres]) => spheres.includes(preferred));
  const [group, affinities] = choose(matching.length ? matching : groups);
  c.faction = 'Tradições';
  c.group = group;
  c.affinity = affinities.includes(preferred) ? preferred : choose(affinities);
  const base = buildTraits(ctx,mage.attributes,mage.skills,classicBudgets,['Do']);
  Object.assign(c,base,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:6,
    essence:choose(mage.essences),nature:'Visionário',demeanor:'Sobrevivente',
    paradigm:ctx.idea('paradigm'),practice:ctx.idea('practice')});
  c.instruments = ['Caderno de diagramas','Fio com nós','Bússola','Relógio de bolso','Mapa anotado','Espelho de mão','Gravador de campo'];
  c.backgrounds = {...career(5,ctx,ctx.rank === 2 ? 'Influência' : 'Contatos'),Avatar:2};
  c.spheres = {...distribute(mage.spheres.filter(name => name !== c.affinity),4,ctx.rank === 0 ? 1 : 2),[c.affinity]:1};
  c.bonus = {arete:{arete:2}, willpower:{willpower:ctx.rank+1}, backgrounds:{Aliados:6-ctx.rank}};
  if (ctx.rank === 0) { c.bonus.backgrounds.Aliados = 5; c.bonus.backgrounds.Mentor = 1; }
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
    c.powers = {[expansion.faeDomains[ctx.focus]]:expansion.initialPowerBudget(c)};
    c.echoes = ['Escuto sinos quando alguém quebra um juramento.',...(c.lineage === 'Inanimae' ? ['O orvalho se acumula na minha sombra.'] : [])];
    c.minorAspects = ['Olhos de cor mutável','Pegadas que lembram folhas','Voz que ecoa sob a chuva','Cabelos que mudam com o vento'].slice(0,expansion.expansionValue(c,'reserves','Brumas'));
    c.majorAspects = c.lineage === 'Inanimae' ? ['Corpo de madeira viva'] : [];
  } else if (edition === 'lost1') {
    if (ctx.focus === 0) c.lineage = 'Bestiais';
    c.variant = expansion.lostSeemings[c.lineage][0];
    c.selected = powers.filter(power => power.group === 'Fumaça').map(item => item.id);
  } else if (edition === 'promethean1') {
    c.affiliation = 'Ferrum';
    c.selected = powers.filter(power => power.level === 1 && ['Corporeum','Alquimicus'].includes(power.group)).slice(1).map(item => item.id);
  } else if (edition === 'geist1') {
    c.keys = expansion.geistKeys[c.lineage].slice();
    c.variant = ctx.idea('geistBond');
    c.powers = {[expansion.manifestations[ctx.focus]]:3};
    c.selected = powers.filter(power => power.level === 1).slice(0,3).map(item => item.id);
  } else if (edition === 'awakening1') {
    c.reserves = {Gnose:ctx.rank};
    c.advantages = career(7-3*ctx.rank,ctx,ctx.rank === 2 ? 'Aliados' : 'Contatos');
    const ruling = awakeningPaths[c.lineage].ruling;
    const common = Object.keys(awakeningPaths).flatMap(path => awakeningPaths[path].ruling).filter(name => !ruling.includes(name));
    c.powers = {[ruling[0]]:2,[ruling[1]]:2,...distribute(common,2,1)};
    const eligible = shuffled(powers.filter(power => power.level <= (c.powers[power.group] ?? 0)));
    const advanced = ctx.rank > 0 ? eligible.find(power => power.level === 2) : undefined;
    const initial = eligible.filter(power => power.level === 1).slice(0,6-(advanced?.level ?? 0));
    c.selected = [...(advanced ? [advanced] : []), ...initial].map(power => power.id);
  }
  return finalized(c,expansion.expansionIssues(c),expansion.parseExpansion);
}

function otherNpc(edition: other.OtherEdition, ctx: Context) {
  const c = other.newOtherCharacter(edition);
  const base = buildTraits(ctx,other.attributeGroups(c),other.skillGroups(c),{attributes:other.attributeBudget(c),skills:other.skillBudget(c)});
  Object.assign(c,base,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:edition === 'darkness1' ? 4 : 5});
  if (other.isChangeling(c)) {
    c.lineage = ['Redcap','Boggan','Eshu'][ctx.focus];
    c.seeming = 'Wilder';
    c.faction = choose(['Seelie','Unseelie']);
    c.nature = choose(other.seelie);
    c.demeanor = choose(other.unseelie);
    c.powers = distribute(other.arts,3,2);
    c.realms = distribute(other.realms,5,2);
    c.backgrounds = career(5,ctx,'Contatos','Mentor');
    c.bonus = {powers:{[other.arts.find(name => !c.powers[name])!]:1},
      realms:{[other.realms.find(name => !c.realms[name])!]:2}, backgrounds:{Recordação:4}};
  } else {
    c.nature = choose(other.usesDarkness1(c) ? other.virtues : other.requiemArchetypes);
    c.demeanor = choose(other.usesDarkness1(c) ? other.vices : other.requiemArchetypes);
    c.specialties = specialties(ctx,c.skills);
    if (other.isRequiem(c)) {
      c.lineage = ['Gangrel','Daeva','Mekhet'][ctx.focus];
      c.faction = choose(other.covenants);
      c.favored = other.favoredAttributes(c)[0];
      c.powers = distribute(other.requiemClans[c.lineage].disciplines,3,ctx.rank ? 2 : 1);
      c.vitae = 5;
      if (ctx.rank === 2) c.potency = 2;
    }
    if (edition === 'requiem2') {
      c.touchstone = 'A vizinha que ainda guarda uma chave de quando eu morava no prédio.';
      c.aspirations = [ctx.idea('aspiration'),ctx.idea('aspiration'),ctx.idea('mortalAspiration')];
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
  c.race = 'Hominídeo';
  c.auspice = ['Ahroun','Philodox','Theurge'][ctx.focus];
  c.tribe = choose(Object.keys(rules.tribes).filter(name => garou.tribeAllowed(c,name) &&
    !rules.tribes[name].pureBreed && rules.gifts.some(gift => gift.group === name && gift.level === 1)));
  const base = buildTraits(ctx,rules.groups.attributes,rules.groups.skills);
  Object.assign(c,{name:ctx.name,concept:ctx.concept,notes:ctx.notes,step:5,pack:ctx.idea('pack'),appearance:ctx.idea('appearance'),
    attributes:base.attributes,skills:base.skills,order:{attributes:base.attributeOrder,skills:base.skillOrder}});
  const legal = ['Contatos','Aliados','Recursos','Mentor'].filter(name => rules.backgrounds.includes(name) && garou.backgroundAllowed(c,name));
  c.backgrounds = career(5,ctx,legal[0],legal[1]);
  const chosen = new Set<string>();
  for (const source of garou.giftSources) {
    const gifts = rules.gifts.filter(gift => garou.giftAllowed(c,gift.id,source) && !chosen.has(garou.giftKey(gift.name)));
    const gift = choose(gifts);
    c.initialGifts[source] = gift.id;
    chosen.add(garou.giftKey(gift.name));
  }
  c.bonus.attributes = {[rules.groups.attributes[base.attributeOrder[0]][0]]:1};
  c.bonus.skills = distribute(Object.keys(c.skills),3,1,preferences[ctx.focus]);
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
  c.base.powers = { 'Vento Negro':1, [choose(orient.orientCatalog.powers.filter(name => ![...orient.demonArts,'Interiorizar'].includes(name)))]:2 };
  c.base.backgrounds = career(5,ctx);
  c.base.chi = {Yin:2,Yang:2};
  const hun = 1+ctx.rank;
  c.bonus.soul = {'Força de Vontade':4,Hun:hun};
  c.bonus.backgrounds = distribute(['Aliados','Mentor','Fama'],15-4-3*hun,4);
  return finalized(c,orient.orientIssues(c,true),orient.parseOrient);
}

export async function generateClassicNpc(edition: ClassicNpcEdition, role: string, scale: NpcInfluence, locale: Locale) {
  const ctx = npcContext(edition,role,scale,locale);
  if (vamp.isVampireEdition(edition)) return vampireNpc(edition,ctx);
  if (isExpansionEdition(edition)) return expansionNpc(edition,ctx);
  if (isWraithEdition(edition)) return wraithNpc(edition,ctx);
  if (other.isOtherEdition(edition)) return otherNpc(edition,ctx);
  switch (edition) {
    case 'w2':
    case 'w3': return garouNpc(edition,ctx);
    case 'orient': return orientNpc(ctx);
    case 'sf20': return streetNpc(ctx);
    case 'm20': return ascensionNpc(ctx);
    case 'darkMage': return darkAgesNpc(ctx);
  }
}
