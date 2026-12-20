import { extraConcepts, identityDetails, settingNotes } from '../data/identityIdeas';
import { GameType } from '../types';
import { fnGenerateConcept, fnGenerateName } from './generators';
import { nextChoice } from './randomChoice';

export type IdentitySetting = 'masquerade' | 'requiem' | 'garou' | 'garouLupus' | 'ebony' | 'orient' | 'm20' | 'changeling' | 'mortal' | 'sf20' | keyof typeof extraConcepts;
type Locale = 'pt' | 'en';

export type IdentityField = 'name' | 'concept' | 'sire' | 'mentor' | keyof typeof identityDetails;
const concepts: Partial<Record<IdentitySetting, readonly (readonly [string, string])[]>> = {
  ...extraConcepts,
  requiem: [
    ['Arquivista que encontrou o próprio nome num registro de óbito', 'Archivist who found their own name in a death register'],
    ['Diplomata do Invictus que deve um favor ao Movimento Cartiano', 'Invictus diplomat who owes the Carthian Movement a favor'],
    ['Investigador de desaparecimentos no próprio domínio', 'Investigator of disappearances in their own domain'],
    ['Músico noturno que protege a família mortal à distância', 'Night musician who protects their mortal family from afar'],
    ['Erudito do Ordo Dracul que perdeu seu diário de pesquisa', 'Ordo Dracul scholar who lost their research diary'],
    ['Mediador entre dois refúgios à beira de uma guerra', 'Mediator between two havens on the brink of war'],
  ],
  garouLupus: [
    ['Batedor de uma alcateia que perdeu sua rota de inverno', 'Pack scout who lost the winter trail'],
    ['Sobrevivente de uma floresta queimada em busca da antiga alcateia', 'Wildfire survivor searching for their old pack'],
    ['Vigia que segue pegadas até um caern adormecido', 'Lookout following tracks to a dormant caern'],
    ['Lobo criado perto de uma cidade que escuta espíritos no rio', 'Wolf raised near a city who hears spirits in the river'],
    ['Caçador que leva mensagens entre matilhas rivais', 'Hunter who carries messages between rival packs'],
    ['Rastreador que procura um Parente desaparecido', 'Tracker searching for a missing Kinfolk'],
  ],
  ebony: [
    ['Laibon que protege o bairro onde passou a vida mortal', 'Laibon who protects the neighborhood where they lived as a mortal'],
    ['Enviado que negocia uma trégua entre dois domínios Laibon', 'Envoy negotiating a truce between two Laibon domains'],
    ['Radialista noturno que investiga o desaparecimento do próprio mentor', 'Late-night radio host investigating their mentor’s disappearance'],
    ['Laibon dividido entre uma dívida com o legado e uma promessa à família mortal', 'Laibon torn between a debt to their legacy and a promise to their mortal family'],
    ['Restaurador que reconheceu um rival em um retrato antigo', 'Restorer who recognized a rival in an old portrait'],
    ['Guardião de um refúgio ameaçado pela expansão da cidade', 'Keeper of a haven threatened by urban expansion'],
  ],
  orient: [
    ['Kuei-jin que retornou para proteger alguém da antiga vida', 'Kuei-jin who returned to protect someone from their former life'],
    ['Mediador de uma corte encarregado de reunir um wu disperso', 'Court mediator charged with reuniting a scattered wu'],
    ['Investigador de um santuário onde o Chi começou a se alterar', 'Investigator of a shrine where the Chi has begun to change'],
    ['Estudioso de um Dharma que reencontrou uma antiga testemunha', 'Dharma student who met a witness from their former life'],
    ['Kuei-jin que tenta reparar uma promessa quebrada antes do Segundo Suspiro', 'Kuei-jin trying to honor a promise broken before the Second Breath'],
    ['Mensageiro entre cortes em busca de uma trégua', 'Messenger between courts seeking a truce'],
  ],
  m20: [
    ['Engenheiro que descobriu um padrão impossível nas falhas da rede', 'Engineer who found an impossible pattern in network failures'],
    ['Músico que usa apresentações como prática de magia', 'Musician whose performances are a magical practice'],
    ['Desperto que investiga um Nodo ameaçado pela expansão urbana', 'Awakened investigator of a Node threatened by urban expansion'],
    ['Arquivista que reconheceu um ritual em anotações de família', 'Archivist who recognized a ritual in family notes'],
    ['Pesquisador da Tecnocracia que questiona o próprio projeto', 'Technocratic researcher who questions their own project'],
    ['Praticante de magia que tenta proteger um refúgio para Despertos', 'Mage trying to protect a refuge for the Awakened'],
  ],
  changeling: [
    ['Artista de rua que mantém vivo um feudo ameaçado', 'Street artist keeping an endangered freehold alive'],
    ['Changeling que equilibra a rotina no trabalho com um juramento feérico', 'Changeling juggling a day job and a fae oath'],
    ['Contador de histórias que percebe a Banalidade tomando o bairro', 'Storyteller who notices Banality creeping into the neighborhood'],
    ['Mensageiro entre cortes que perdeu o caminho de uma trilha feérica', 'Messenger between courts who lost the way along a fae trod'],
    ['Costureiro de teatro que guarda um segredo do Sonhar', 'Theater costumer guarding a secret of the Dreaming'],
    ['Guardião de uma biblioteca que serve de abrigo a sonhadores', 'Library keeper who shelters dreamers'],
  ],
  mortal: [
    ['Enfermeiro do plantão noturno que ouviu a mesma voz em alas vazias', 'Night nurse who heard the same voice in empty wards'],
    ['Arquivista municipal que encontrou sua casa numa planta impossível', 'City archivist who found their house on an impossible map'],
    ['Fotógrafo que tenta entender quem aparece em todas as suas fotos', 'Photographer trying to identify a figure in every picture'],
    ['Investigador de desaparecimentos que reconheceu a própria letra numa pista', 'Missing-person investigator who recognized their handwriting on a clue'],
    ['Zelador que vigia um prédio onde o elevador para num andar inexistente', 'Caretaker watching a building whose elevator stops at a nonexistent floor'],
    ['Morador que investiga amnésias recorrentes no bairro', 'Resident investigating recurring memory lapses in the neighborhood'],
  ],
  sf20: [
    ['Lutador de circuito regional que voltou após uma derrota pública', 'Regional circuit fighter returning after a public defeat'],
    ['Aluno que viaja para encontrar o antigo mestre de sua escola', 'Student traveling to find their school’s former master'],
    ['Competidor que luta para manter aberto o ginásio do bairro', 'Competitor fighting to keep the neighborhood gym open'],
    ['Estreante que quer provar o valor de seu estilo num torneio mundial', 'Rookie out to prove their style in a world tournament'],
    ['Veterano que investiga por que lutadores sumiram do circuito', 'Veteran investigating fighters who vanished from the circuit'],
    ['Atleta que prefere defender a equipe a subir no ranking sozinho', 'Athlete who would rather defend their team than climb the ranks alone'],
  ],
} as const;

const localizedConcepts = {
  pt: Object.fromEntries(Object.entries(concepts).map(([key, entries]) => [key, entries.map(pair => pair[0])])),
  en: Object.fromEntries(Object.entries(concepts).map(([key, entries]) => [key, entries.map(pair => pair[1])])),
};

const names: Partial<Record<IdentitySetting, readonly string[]>> = {
  exalted: ['Jade da Manhã', 'Lótus de Bronze', 'Lâmina de Âmbar', 'Andorinha do Poente', 'Peregrino das Nove Pontes', 'Seda do Trovão', 'Lua sobre o Rio', 'Pérola do Deserto'],
  victorian: ['Ada Whitmore', 'Edmund Vale', 'Florence Ashford', 'Agnes Bell', 'Arthur Blackwood',
    'Beatrice Hale', 'Clara Penrose', 'Eleanor Finch', 'Frederick Graves', 'George Pembroke',
    'Harriet Marsh', 'Henry Wren', 'Irene Beaumont', 'Joseph Rathbone', 'Louisa Reed', 'Silas Crane'],
  darkMage: ['Agnès de Rouen', 'Beatriz de Coimbra', 'Duarte de Évora', 'Elin de York', 'Guilherme de Braga',
    'Héloïse de Tours', 'Hugo de Toledo', 'Inês de León', 'Leonor de Silves', 'Martim de Lisboa',
    'Mireille de Arles', 'Odo de Bruges', 'Rui de Santarém', 'Sancha de Burgos', 'Ysabel de Navarra'],
  ebony: ['Ama Mensah', 'Kwame Boateng', 'Abena Owusu', 'Adebayo Adeyemi', 'Yetunde Afolayan', 'Chinedu Okafor',
    'Chioma Nwosu', 'Aminata Diop', 'Mamadou Ndiaye', 'Fatou Sarr', 'Samira El Mansouri', 'Youssef Benali',
    'Thandiwe Mkhize', 'Sibusiso Dlamini', 'Naledi Mokoena', 'Amina Hassan', 'Juma Mwakalinga', 'Neema Mushi'],
  orient: ['Lin Meiying', 'Chen Jianyu', 'Zhou Lian', 'Huang Zhen', 'Tanaka Haru', 'Satō Aiko', 'Mori Yūta',
    'Nakamura Emi', 'Kim Seo-yeon', 'Park Min-jun', 'Han Ji-ho', 'Lee Eun-seo', 'Nguyễn Minh Anh', 'Trần Quốc Huy',
    'Lê Thu Hà', 'Chan Ka-lam', 'Leung Wing-yan', 'Wong Ho-man'],
  sf20: ['Lia Andrade', 'Caio Farias', 'Ana Valença', 'Diego Montoya', 'Lucía Herrera', 'Amira Nasser',
    'Nadia Benali', 'Demba Fall', 'Ravi Menon', 'Kavita Rao', 'Claire Moreau', 'Milo Bennett', 'Mei Zhen',
    'Yuna Takeda', 'Ren Nakamura', 'Kim Ji-won', 'Amina Diop', 'Mateo Rojas'],
};
const deedNames = {
  pt: ['Rastro de Geada', 'Passo sem Sombra', 'Ouve o Rio', 'Uivo na Névoa', 'Cruza a Tormenta', 'Olhos do Breu', 'Vigia do Inverno', 'Corre com a Lua'],
  en: ['Frost Trail', 'Shadowless Step', 'Hears the River', 'Howl in the Mist', 'Crosses the Storm', 'Eyes of the Dark', 'Winter Watch', 'Runs with the Moon'],
};

const localizedDetails = Object.fromEntries(
  (['pt', 'en'] as const).map((locale, index) => [locale, Object.fromEntries(
    Object.entries(identityDetails).map(([field, entries]) => [field, entries.map(pair => pair[index])]),
  )]),
);
const localizedNotes = Object.fromEntries(
  (['pt', 'en'] as const).map((locale, index) => [locale, Object.fromEntries(
    Object.entries(settingNotes).map(([setting, entries]) => [setting, entries.map(pair => pair[index])]),
  )]),
);

export function suggestClassicIdentity(setting: IdentitySetting, field: IdentityField, locale: Locale, current: string) {
  const game = setting === 'garou' || setting === 'garouLupus' ? GameType.Werewolf : GameType.Vampire;
  const key = `classic:${setting}:${field}:${locale}`;
  if (field === 'name' || field === 'sire' || field === 'mentor') {
    const choices = setting === 'garouLupus' ? deedNames[locale] : names[setting];
    return choices ? nextChoice(key, choices, current) : fnGenerateName(locale, undefined, game, current, false);
  }
  if (field === 'concept') {
    const choices = localizedConcepts[locale][setting];
    return choices ? nextChoice(key, choices, current) : fnGenerateConcept(locale, undefined, game, current).concept;
  }
  const choices = field === 'notes' ? localizedNotes[locale][setting === 'garouLupus' ? 'garou' : setting] ?? localizedDetails[locale][field] : localizedDetails[locale][field];
  return nextChoice(key, choices, current);
}
