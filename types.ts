
export enum GameType {
  Vampire = "Vampire",
  Werewolf = "Werewolf"
}

export enum Tribe {
  BlackFuries = "blackfuries",
  BoneGnawers = "bonegnawers",
  ChildrenOfGaia = "childrenofgaia",
  GhostCouncil = "ghostcouncil",
  AndarilhosDoAsfalto = "andarilhosdoasfalto",
  HartWardens = "hartwardens",
  RedTalons = "redtalons",
  ShadowLords = "shadowlords",
  SilentStriders = "silentstriders",
  SilverFangs = "silverfangs",
  Galestalkers = "galestalkers"
}

export enum Auspice {
  Ragabash = "ragabash",
  Theurge = "theurge",
  Philodox = "philodox",
  Galliard = "galliard",
  Ahroun = "ahroun"
}

export enum Clan {
  Hecata = "hecata",
  Brujah = "brujah",
  Gangrel = "gangrel",
  Malkavian = "malkavian",
  Nosferatu = "nosferatu",
  Toreador = "toreador",
  Tremere = "tremere",
  Ventrue = "ventrue",
  BanuHaqim = "banuhaqim",
  TheMinistry = "theministry",
  Lasombra = "lasombra",
  Ravnos = "ravnos",
  Salubri = "salubri",
  Tzimisce = "tzimisce",
  Caitiff = "caitiff",
  ThinBlood = "thinblood"
}

export enum Attribute {
  Strength = "Strength",
  Dexterity = "Dexterity",
  Stamina = "Stamina",
  Charisma = "Charisma",
  Manipulation = "Manipulation",
  Composure = "Composure",
  Intelligence = "Intelligence",
  Wits = "Wits",
  Resolve = "Resolve"
}

export enum Skill {
  Athletics = "Athletics",
  Brawl = "Brawl",
  Craft = "Craft",
  Drive = "Drive",
  Firearms = "Firearms",
  Larceny = "Larceny",
  Melee = "Melee",
  Stealth = "Stealth",
  Survival = "Survival",
  AnimalKen = "Animal Ken",
  Etiquette = "Etiquette",
  Insight = "Insight",
  Intimidation = "Intimidation",
  Leadership = "Leadership",
  Performance = "Performance",
  Persuasion = "Persuasion",
  Streetwise = "Streetwise",
  Subterfuge = "Subterfuge",
  Academics = "Academics",
  Awareness = "Awareness",
  Finance = "Finance",
  Investigation = "Investigation",
  Medicine = "Medicine",
  Occult = "Occult",
  Politics = "Politics",
  Science = "Science",
  Technology = "Technology"
}

export type Attributes = Record<Attribute, number>;
export type Skills = Record<Skill, number>;
export type Disciplines = Record<string, number>;

export interface DisciplinePower {
    id: string; 
    level: number;
    name: string;
    description: string;
    system: string;
    cost?: string;
    amalgam?: { discipline: string, level: number }[];
    prerequisite?: string;
    prerequisiteAny?: string[];
    community?: boolean;
}

export interface DisciplineDetail {
    name: string;
    description: string;
    powers: DisciplinePower[];
}

export interface AdvantageFlaw {
    id: string;
    name: string;
    description: string;
    cost: number;
    type: 'advantage' | 'flaw';
    levels?: number[]; 
}

export interface Specialty {
    skill: Skill;
    name: string;
}

export interface PredatorTypeDetail {
    source?: string;
    englishName?: string;
    disciplineOptions?: string[];
    bloodPotencyModifier?: number;
    choices?: {id:string;label:string;type:'advantage'|'flaw';options:AdvantageFlaw[]}[];
    allocations?: {id:string;label:string;type?:'advantage'|'flaw';total:number;options:AdvantageFlaw[]}[];
    fixedAdvantages?: AdvantageFlaw[];
    fixedFlaws?: AdvantageFlaw[];
    legacyBonusIds?: string[];

    id: string;
    name: string;
    description: string;
    disciplineAdd?: { discipline: string, dots: number };
    humanityModifier: number;
    advantages: AdvantageFlaw[];
    flaws: AdvantageFlaw[];
    specialties: Specialty[];         
    specialtyOptions?: Specialty[];   
}


export interface LoresheetLevel {
    level: number;
    name: string;
    description: string;
    system: string;
}

export interface Loresheet {
    allowedClans?: Clan[];
    id: string;
    name: string;
    description: string;
    levels: LoresheetLevel[];
}

export interface ExperienceEntry {
  id:string; date:string; kind:'earned'|'spent'; amount:number; note:string;
  purchase?: {kind:string; key:string; choice?:string; from:number; to:number; formula:string; reference:string};
}
export interface DamageTrack { superficial:number; aggravated:number; }
export interface NpcTemplate {kind:'human'|'ghoul'|'spirit'|'fomor';power:number;physical:number;social:number;mental:number;health:number;willpower:number;exceptional:string;abilities:string;}
export interface CharacterRelation {
 id:string;name:string;kind:string;clan:string;tribe:string;faction:string;role:string;feeling:string;theirFeeling:string;notes:string;
}
export interface CaernRecord {name?:string;location?:string;description?:string;guardian?:string;spirits?:string;caretakers?:string;rites?:string;threats?:string;agreements?:string;notes?:string;value?:number;xpSpent?:number;traits?:Record<string,number>;}
export interface Character {
 relationships?:CharacterRelation[];
 caernRecord?:CaernRecord;

  creationAge?:'childer'|'neonate'|'ancilla';
  initialExperienceGranted?:boolean;
  baneVariant?:'standard'|'alternative';
  resourceChoices?:Record<string,string>;
  damage?:{health:DamageTrack;willpower:DamageTrack};
  npcTemplate?:NpcTemplate;

  creationCompletedAt?: string;
  loreChoices?: Record<string,string>;
  disciplineCompetence?: string;
  convictions?: {belief:string;touchstone:string}[];
  touchstoneLinks?: {name:string;relationship:string}[];
  chronicle?: {faction?:string;group?:string;territory?:string;haven?:string;caern?:string;patron?:string;publicMask?:string;sireRelationship?:string;debts?:string;resonance?:string;spiritRelations?:string;personalTaboo?:string;haranoTriggers?:string;haugloskTriggers?:string};
  sessionZero?: {tone?:string;lines?:string;veils?:string;tools?:string};
  experience?: ExperienceEntry[];

  skillPath?: 'jackOfAllTrades'|'balanced'|'specialist';
  predatorDiscipline?: string;
  predatorChoices?: Record<string,string>;
  predatorAllocations?: Record<string,number>;

  thinMerits?: string[];
  thinFlaws?: string[];
  thinCurse?: string;
  schemaVersion?: number;
  profile?: "player" | "npc";
  narrative?: { role: string; motivation: string; secret: string; relationship: string; hook: string };
  gifts?: { id: string; origin: "native" | "auspice" | "tribe" }[];
  gameType: GameType | null;
  name: string;
  concept: string;
  backstory?: string;
  ambition: string;
  desire: string;
  // Vampire specific
  clan?: Clan | null;
  sire?: string;
  generation: number;
  bloodPotency: number;
  hunger: number;
  humanity: number;
  highHumanityGranted?: 0 | 1;
  // Werewolf specific
  tribe?: Tribe | null;
  auspice?: Auspice | null;
  mentor?: string;
  rage: number;
  harano: number;
  hauglosk: number;
  renown: {
    glory: number, 
    honor: number, 
    wisdom: number,
    shame?: { glory?: boolean, honor?: boolean, wisdom?: boolean } 
  };
  
  attributes: Attributes;
  skills: Skills;
  disciplines: Disciplines; // Used for Gifts in Werewolf
  disciplinePowers: Record<string, string[]>; 
  rituals: { id: string, name: string, description: string }[];
  talismans: { id: string, name: string, description: string }[];
  predatorType: string | null;
  health: number | null;
  willpower: number | null;
  touchstones: string;
  advantages: AdvantageFlaw[];
  flaws: AdvantageFlaw[];
  loresheets: { id: string, level: number }[];
  specialties: Specialty[];
  portraitUrl?: string;
}
