import type { MageEdition } from './ascensionClassic';
import type { ExaltedEdition } from '../lib/exalted';
import type { ExpansionEdition } from '../lib/expansionEditions';
import type { GarouEdition } from '../lib/garouEditions';
import type { OtherEdition } from '../lib/otherClassic';
import type { VampireEdition } from '../lib/v20';
import type { WraithEdition } from '../lib/wraithEditions';
import type { IdentitySetting } from '../lib/classicIdentity';

export type ClassicNpcEdition = VampireEdition | GarouEdition | OtherEdition | ExpansionEdition | WraithEdition
  | 'sf20' | MageEdition | 'orient' | 'darkMage' | ExaltedEdition;

export const npcInfluence = { fledgling: 'Em ascensão', neonate: 'Estabelecido', ancilla: 'Influente' } as const;
export type NpcInfluence = keyof typeof npcInfluence;
type Role = readonly [title: string, goal: string];
type Family = { setting: IdentitySetting; roles: readonly [Role, Role, Role] };

const vampire: Family = { setting:'masquerade', roles:[
  ['Executor do domínio','Quer recuperar um documento comprometedor antes de cumprir a próxima ordem do Príncipe.'],
  ['Intermediário da corte','Deve um favor em cada lado de uma disputa e tenta reunir ambos à mesma mesa.'],
  ['Investigador da Máscara','Encontrou a mesma assinatura em relatórios separados por décadas.'],
]};
const garou: Family = { setting:'garou', roles:[
  ['Defensor do caern','Prometeu acompanhar a matilha até a nascente mesmo depois de o espírito guardião desaparecer.'],
  ['Emissário da seita','Precisa fazer duas matilhas cooperarem antes que a próxima assembleia termine.'],
  ['Rastreador da Umbra','Segue as pegadas de um espírito que pediu ajuda usando a voz de um Parente.'],
]};
const wraith: Family = { setting:'wraith', roles:[
  ['Escolta da Necrópole','Conduz recém-chegados pela Tempestade em troca de notícias de um antigo Grilhão.'],
  ['Mediador das Terras das Sombras','Tem de impedir que uma disputa entre dois Círculos chegue às Terras da Pele.'],
  ['Guardião de memórias','Reconheceu os pertences de um morto desaparecido num inventário da Necrópole.'],
]};
const uratha: Family = { setting: 'forsaken', roles: [
  ['Guardião do território', 'Protege um locus ameaçado pela aproximação de um espírito faminto.'],
  ['Mediador da alcateia', 'Tem de negociar a volta de um espírito que conhece os juramentos da alcateia.'],
  ['Batedor da Sombra', 'Segue o rastro de uma entidade que atravessou um locus em direção à cidade.'],
]};
const sides = {
  vampire, garou, wraith,
  victorian:{ setting:'victorian', roles:[
    ['Vigia do cais','Investiga um carregamento cujas caixas nunca podem ser abertas de dia.'],
    ['Patrono de salão','Quer reunir três rivais num sarau antes que o escândalo chegue aos jornais.'],
    ['Cronista da noite','Encontrou a mesma caligrafia em diários de duas famílias inimigas.'],
  ]},
  ghoul:{setting:'ghoul',roles:[
    ['Motorista do dominador','Conhece a única rota para o refúgio e precisa encontrar um passageiro desaparecido.'],
    ['Procurador noturno','Administra as propriedades do dominador enquanto tenta recuperar um favor antigo.'],
    ['Arquivista de vitae','Encontrou nos livros de contas a razão pela qual seu dominador deixou de atender.'],
  ]},
  ebony:{setting:'ebony',roles:[
    ['Vigia do domínio Laibon','Protege a passagem entre dois bairros após a quebra de uma promessa antiga.'],
    ['Emissário de uma linhagem','Quer assegurar uma trégua antes que uma dívida se torne pública.'],
    ['Guardião de registros Laibon','Investiga o desaparecimento de um parente cujo nome nunca deveria constar nos registros da cidade.'],
  ]},
  orient:{setting:'orient',roles:[
    ['Protetor do wu','Procura um companheiro que partiu sem explicar o que viu num antigo santuário.'],
    ['Emissário da corte','Tenta firmar um acordo entre duas cortes sem quebrar uma promessa feita na antiga vida.'],
    ['Estudioso do Chi','Acompanha a mudança de Chi num lugar que aparece nos sonhos de todo o wu.'],
  ]},
  // Referência de papéis: Os Caçadores Caçados, capítulo 3 e apêndice de Caçadores Famosos.
  hunted:{setting:'hunted',roles:[
    ['Veterano da Sociedade de Leopoldo','Acompanha um grupo de sobreviventes e tenta descobrir quem vem seguindo a paróquia.'],
    ['Contato dos Assuntos Especiais','Conseguiu cruzar três casos arquivados e precisa convencer alguém a reabri-los.'],
    ['Investigador do oculto','Encontrou uma testemunha que se lembra de detalhes impossíveis de um caso encerrado.'],
  ]},
  hunter:{setting:'hunter',roles:[
    ['Protetor dos imbuídos','Recebeu um aviso da Voz sobre um lugar que o grupo prometeu defender.'],
    ['Articulador dos caçadores','Quer manter unidos dois imbuídos que discordam sobre o destino de uma testemunha.'],
    ['Intérprete das mensagens','Tenta entender por que pessoas distantes ouviram o mesmo aviso na mesma noite.'],
  ]},
  awakening:{setting:'awakening',roles:[
    ['Sentinela do oratório','Protege um Sacrário cujo Mana mudou depois que um visitante sumiu.'],
    ['Emissário do Consilium','Precisa negociar o acesso de duas cabalas ao mesmo Mistério.'],
    ['Pesquisador dos Arcanos','Um Clássico conhecido passou a revelar vestígios de um segundo feitiço.'],
  ]},
  m20:{setting:'m20',roles:[
    ['Guardião da Capela','Tem de manter o Nodo protegido enquanto uma antiga aliança se desfaz.'],
    ['Mediador das Tradições','Reuniu duas Tradições em torno de um projeto cujo Avatar patrocinador desapareceu.'],
    ['Estudioso das Esferas','Encontrou a mesma fórmula em práticas que deveriam produzir resultados incompatíveis.'],
  ]},
  darkMage:{setting:'darkMage',roles:[
    ['Guardião da chantria','Tem de acolher peregrinos sem revelar a Fonte que jurou proteger.'],
    ['Enviado da sociedade','Carrega um pedido de trégua de dois mestres que juraram nunca mais falar.'],
    ['Copista dos Pilares','Precisa descobrir quem riscou o conselho de seu mentor na margem de um manuscrito.'],
  ]},
  // Referência de papéis: Street Fighter 20 Anos, circuito e apêndice dos Guerreiros Mundiais.
  sf20:{setting:'sf20',roles:[
    ['Desafiante do circuito','Quer uma revanche após perder por desistência para proteger um companheiro.'],
    ['Treinador de equipe','Precisa encontrar patrocínio para levar dois estreantes ao próximo torneio.'],
    ['Analista de estilos','Busca um antigo adversário cujas fintas aparecem em lutas de três academias diferentes.'],
  ]},
  mortal:{setting:'mortal',roles:[
    ['Socorrista do plantão','Protege a única testemunha de um incidente que nunca apareceu nos relatórios.'],
    ['Representante do bairro','Tenta manter uma associação de moradores unida após o fechamento da estação.'],
    ['Perito de arquivos','Reabriu um caso cujo relatório final traz sua própria assinatura.'],
  ]},
  requiem:{setting:'requiem',roles:[
    ['Vigia da cidade','Precisa proteger um refúgio emprestado enquanto o ocupante permanece desaparecido.'],
    ['Negociador de coalizão','Prometeu resolver uma disputa antes que o xerife a transforme em questão pública.'],
    ['Arquivista do Réquiem','Encontrou um convite de apresentação à corte escrito em sua própria letra.'],
  ]},
  changeling:{setting:'changeling',roles:[
    ['Guardião do feudo','Defende um caminho para o Sonhar que só pode ser atravessado ao som de uma canção.'],
    ['Enviado das Cortes','Tenta conciliar duas exigências incompatíveis antes da próxima festa.'],
    ['Cartógrafo do Sonhar','Procura uma trilha que sumiu do mapa depois que o último caminhante voltou.'],
  ]},
  daFae:{setting:'daFae',roles:[
    ['Vigia do vau','Defende uma travessia que permanece aberta graças a um juramento ancestral.'],
    ['Mensageiro feérico','Aceitou levar a mesma carta a dois destinatários que se recusam a compartilhar seu conteúdo.'],
    ['Intérprete de juramentos','Encontrou uma palavra ambígua num pacto que mantém viva a Corte.'],
  ]},
  lost:{setting:'lost',roles:[
    ['Batedor da Sebe','Guia fugitivos por uma trilha que começou a repetir os passos de quem passa.'],
    ['Emissário da Corte','Tenta garantir abrigo a uma pessoa que ninguém lembra de ter aceitado no feudo.'],
    ['Investigador de duplicatas','Descobriu que uma sósia tenta avisar discretamente a pessoa que substituiu.'],
  ]},
  promethean:{setting:'promethean',roles:[
    ['Protetor do grupo de peregrinos','Assumiu o risco de ficar para trás enquanto os outros Criados procuravam um novo abrigo.'],
    ['Viajante em busca de vínculos','Tentou juntar duas pessoas em conflito e descobriu o preço da Discórdia.'],
    ['Artífice da peregrinação','Coleciona pistas de como outros Criados se aproximaram da mortalidade.'],
  ]},
  geist:{setting:'geist',roles:[
    ['Guardião da passagem','Prometeu conduzir uma alma pela travessia antes que seu geist reclame pagamento.'],
    ['Mediador de velórios','Negocia uma trégua entre duas famílias, uma viva e outra morta.'],
    ['Investigador dos mortos','Recebe pela terceira vez a mesma mensagem de um fantasma que diz não conhecê-lo.'],
  ]},
} satisfies Record<string, Family>;

const solar: Family = { setting: 'exalted', roles: [
  ['Campeão da fronteira', 'Protege uma fortaleza da fronteira enquanto reúne os seus defensores.'],
  ['Emissária das cidades livres', 'Busca um pacto que abra a travessia do rio às caravanas.'],
  ['Erudito da Primeira Era', 'Procura a chave de um santuário registrado em mapas antigos.'],
]};
const vigil: Family = { setting: 'mortal', roles: [
  ['Vigia da célula', 'Quer proteger a célula enquanto ela investiga os desaparecimentos.'],
  ['Porta-voz do pacto', 'Tenta conseguir apoio sem comprometer a autonomia da célula.'],
  ['Pesquisador da Vigília', 'Encontrou uma contradição nos relatos de duas testemunhas.'],
]};
const slasher: Family = { setting: 'mortal', roles: [
  ['Antagonista incansável', 'Sua presença obriga a célula a decidir o que está disposta a arriscar.'],
  ['Figura de confiança', 'O grupo precisa decidir se ela ainda pode mudar.'],
  ['Enigma da crônica', 'Uma antiga lembrança pode explicar sua ligação com os acontecimentos.'],
]};
const mummy: Family = { setting: 'mortal', roles: [
  ['Guardião do sepulcro', 'Protege o receptáculo que sua meret jurou conservar.'],
  ['Emissário do culto', 'Negocia com herdeiros que discordam sobre o destino de uma relíquia.'],
  ['Escriba ressurgido', 'Reconheceu a própria caligrafia num texto de origem desconhecida.'],
]};
const demon: Family = { setting: 'mortal', roles: [
  ['Guardião fugitivo', 'Precisa manter uma promessa que sobreviveu à Queda.'],
  ['Mensageira dissidente', 'Recebeu uma mensagem dirigida a uma identidade abandonada.'],
  ['Psicopompo renegado', 'Quer descobrir quem se lembra de sua missão anterior.'],
]};
export const classicNpcFamilies: Record<ClassicNpcEdition, Family> = {
  exalted2: solar, exalted3: solar,
  v1:vampire, v2:vampire, v3:vampire, v20:vampire, medieval:{setting:'darkMage',roles:[['Guardião do feudo','Jurou proteger uma ponte em disputa.'],['Emissário da corte','Precisa negociar passagem antes do amanhecer.'],['Erudito itinerante','Procura um manuscrito desaparecido de uma abadia.']]}, victorian:sides.victorian, ghoul:sides.ghoul,
  ebony:sides.ebony, orient:sides.orient, w2:garou, w3:garou, wr1:wraith, wr2:wraith, wr20:wraith,
  hunted1:sides.hunted, hunter1:sides.hunter, awakening1:sides.awakening, m20:sides.m20, mage2:sides.m20, mage3:sides.m20, darkMage:sides.darkMage,
  sf20:sides.sf20, mummy1:mummy, mummy2:mummy, demon, awakening2:sides.awakening, geist2:sides.geist, lost2:sides.lost, promethean2:sides.promethean, beast:sides.mortal, deviant:sides.mortal, vigil1:vigil, vigil2:vigil, slasher, darkness1:sides.mortal, darkness2:sides.mortal, forsaken1:uratha, forsaken2:uratha, requiem1:sides.requiem, requiem2:sides.requiem,
  changeling2:sides.changeling, daFae:sides.daFae, lost1:sides.lost, promethean1:sides.promethean, geist1:sides.geist,
};
