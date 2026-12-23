import {GUIDE_CEREMONIES} from "./unofficialGuide";
/** Acquisition prerequisites; casting effects remain with the Storyteller. */
export const OBLIVION_CEREMONIES = [
  {
    "level": 1,
    "id": "v5-ceremony-gift-of-false-life",
    "name": "Dádiva da Falsa Vida",
    "english": "The Gift of False Life",
    "prerequisite": "ashesToAshes",
    "summary": "Anima cadáveres para tarefas simples.",
    "description": "Anima cadáveres para tarefas simples. The Gift of False Life; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17593."
  },
  {
    "level": 1,
    "id": "v5-ceremony-summon-spirit",
    "name": "Invocar Espírito",
    "english": "Summon Spirit",
    "prerequisite": "theBindingFetter",
    "summary": "Atrai uma aparição por seu grilhão.",
    "description": "Atrai uma aparição por seu grilhão. Summon Spirit; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17653."
  },
  {
    "level": 2,
    "id": "v5-ceremony-homuncular-servant",
    "name": "Despertar o Servo Homuncular",
    "english": "Awaken the Homuncular Servant",
    "prerequisite": "whereTheShroudThins",
    "summary": "Anima um pequeno servo.",
    "description": "Anima um pequeno servo. Awaken the Homuncular Servant; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17691."
  },
  {
    "level": 2,
    "id": "v5-ceremony-compel-spirit",
    "name": "Compelir Espírito",
    "english": "Compel Spirit",
    "prerequisite": "whereTheShroudThins",
    "summary": "Impõe ordens a uma aparição.",
    "description": "Impõe ordens a uma aparição. Compel Spirit; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17739."
  },
  {
    "level": 3,
    "id": "v5-ceremony-host-spirit",
    "name": "Hospedar Espírito",
    "english": "Host Spirit",
    "prerequisite": "auraOfDecay",
    "summary": "Permite hospedar uma aparição.",
    "description": "Permite hospedar uma aparição. Host Spirit; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17789."
  },
  {
    "level": 3,
    "id": "v5-ceremony-shambling-hordes",
    "name": "Hordas Cambaleantes",
    "english": "Shambling Hordes",
    "prerequisite": "auraOfDecay",
    "summary": "Ergue mortos agressivos.",
    "description": "Ergue mortos agressivos. Shambling Hordes; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17860."
  },
  {
    "level": 4,
    "id": "v5-ceremony-bind-the-spirit",
    "name": "Vincular o Espírito",
    "english": "Bind the Spirit",
    "prerequisite": "necroticPlague",
    "summary": "Vincula uma aparição a pessoa ou lugar.",
    "description": "Vincula uma aparição a pessoa ou lugar. Bind the Spirit; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L17941."
  },
  {
    "level": 4,
    "id": "v5-ceremony-split-the-shroud",
    "name": "Rasgar o Sudário",
    "english": "Split the Shroud",
    "prerequisite": "necroticPlague",
    "summary": "Abre uma passagem no Sudário.",
    "description": "Abre uma passagem no Sudário. Split the Shroud; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L18012."
  },
  {
    "level": 5,
    "id": "v5-ceremony-ex-nihilo",
    "name": "Ex Nihilo",
    "english": "Ex Nihilo",
    "prerequisite": "witheringSpirit",
    "summary": "Permite atravessar para as Terras das Sombras.",
    "description": "Permite atravessar para as Terras das Sombras. Ex Nihilo; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L18068."
  },
  {
    "level": 5,
    "id": "v5-ceremony-lazarene-blessing",
    "name": "Bênção Lazarena",
    "english": "Lazarene Blessing",
    "prerequisite": "skuldFulfilled",
    "summary": "Devolve movimento a um corpo como receptáculo de aparição.",
    "description": "Devolve movimento a um corpo como receptáculo de aparição. Lazarene Blessing; Cults of the Blood Gods, seção Oblivion Ceremonies; docs/Vampire5edCultsoftheBloddGods:L18168."
  },
  {
    "level": 2,
    "id": "v5-ceremony-blinding-alloy-eye",
    "name": "Cegar o Olho de Liga",
    "english": "Blinding the Alloy Eye",
    "prerequisite": "shadowCast",
    "summary": "Embaralha câmeras ao redor do vampiro com uma malha de alumínio.",
    "description": "Embaralha câmeras ao redor do vampiro com uma malha de alumínio. Blinding the Alloy Eye; Sabbat: The Black Hand, p. 52; docs/Vampire5edSabat:L2859."
  },
  {
    "level": 3,
    "id": "v5-ceremony-harrowhaunt",
    "name": "Assombração Atroz",
    "english": "Harrowhaunt",
    "prerequisite": "auraOfDecay",
    "summary": "Infesta um prédio com pavor que afugenta mortais e testa frenesi de medo.",
    "description": "Infesta um prédio com pavor que afugenta mortais e testa frenesi de medo. Harrowhaunt; Sabbat: The Black Hand, p. 52; docs/Vampire5edSabat:L2881."
  },
  {
    "level": 4,
    "id": "v5-ceremony-befoul-vessel",
    "name": "Profanar Receptáculo",
    "english": "Befoul Vessel",
    "prerequisite": "touchOfOblivion",
    "summary": "Transforma o sangue de um mortal em veneno que aumenta a Fome de quem beber.",
    "description": "Transforma o sangue de um mortal em veneno que aumenta a Fome de quem beber. Befoul Vessel; Sabbat: The Black Hand, p. 53; docs/Vampire5edSabat:L2914."
  }
];

OBLIVION_CEREMONIES.push(...GUIDE_CEREMONIES);
