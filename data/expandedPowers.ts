import type { DisciplineDetail, DisciplinePower } from '../types';
export const NECROMANTIC_POWERS: DisciplinePower[] = [
  {
    "level": 1,
    "id": "ashesToAshes",
    "name": "Cinzas às Cinzas",
    "description": "Ashes to Ashes. Destruir evidências da alimentação é necessidade comum para vampiros que deixam recipientes mortos. Este poder permite desintegrar um cadáver — recente ou antigo — ao introduzir sua vitae no corpo. Não funciona em vampiros, mas funciona em cadáveres animados.",
    "system": "Custo: Uma Checagem de Sangue. Parada: Vigor + Oblívio vs. Vigor + Medicina ou Fortitude. Sistema: Introduza sua vitae no cadáver. Se não for animado, o corpo se desintegra em três turnos sem teste. Se for animado, dispute Vigor + Oblívio vs. Vigor + Medicina (ou Vigor + Fortitude): em vitória, dissolve em (5 - margem) turnos (mínimo 1; cadáveres em desintegração sofrem Debilitação física); em vitória crítica, desintegra imediatamente; em falha total, o cadáver apodrece sem se desintegrar e fica imune a este poder. Duração: Variável. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17135)."
  },
  {
    "level": 1,
    "id": "theBindingFetter",
    "name": "O Grilhão Vinculante",
    "description": "The Binding Fetter. O vampiro fecha os olhos e, ao abri-los, suas íris exibem um reflexo fosco do ambiente, permitindo identificar objetos ou locais importantes para fantasmas (grilhões). Eles emanam auras variadas: brilho dourado vital, decadência ou odores marcantes para a aparição (pão fresco, gasolina, fumaça de cigarro).",
    "system": "Custo: Gratuito. Parada: Raciocínio + Oblívio. Sistema: Os sentidos sintonizam-se sobrenaturalmente às energias dos grilhões, identificando essas auras por visão, olfato e outros sentidos. Enquanto ativo, o necromante fica distraído do restante ao redor, sofrendo penalidade de -2 em rolagens de Destreza e Raciocínio. Duração: Variável. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17170)."
  },
  {
    "level": 2,
    "id": "fatalPrecognition",
    "name": "Premonição Fatal",
    "description": "Fatal Precognition. Amálgama: Auspícios 2. Permite perscrutar qualquer não-vampiro e vivenciar uma visão de sua morte iminente (seja em um minuto ou décadas). Os olhos do vampiro ficam negros e ele permanece imóvel enquanto o destino se desenrola em sua mente.",
    "system": "Custo: Uma Checagem de Sangue. Parada: Determinação + Oblívio (Dificuldade 3 ou mais, a critério do Narrador). Sistema: Precisa ver ou ouvir o alvo. O vampiro fica paralisado (sem interação física ou social) durante aquele turno. Uma vitória mostra o cadáver; cada ponto de margem fornece uma pista adicional (forma, hora/local ou nome/rosto da primeira pessoa viva a encontrá-lo). Vitória crítica dá visão cristalina e o motivo (se assassinato). Falha total cega o vampiro até o fim da cena e impede usar este poder no mesmo alvo novamente. Quem tentar subverter o destino visto sofre +1 em todas as Dificuldades relacionadas até a profecia se cumprir, ser evitada ou a história acabar. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17201)."
  },
  {
    "level": 2,
    "id": "whereTheShroudThins",
    "name": "Onde o Sudário Afina",
    "description": "Where the Shroud Thins. Permite sentir locais onde o Sudário entre o mundo dos vivos e as Terras Sombrias está fino (devido a assassinatos, invocações frequentes ou ressonância profana). Sem este poder, usuários de Oblívio não se beneficiam do afinamento do Sudário.",
    "system": "Custo: Uma Checagem de Sangue. Parada: Raciocínio + Oblívio (Dificuldade 3). Sistema: Revela a densidade do Sudário na área próxima (até um prédio inteiro ou marco). Vitória crítica revela se a densidade mudou recentemente. Falha total dá leitura falsa. Densidades: Impenetrável (sem travessia); Espesso (sem efeito); Fino (-1 Dificuldade em Oblívio); Puído (-2 Dificuldade em Oblívio); Ausente (-2 Dificuldade em Oblívio, aparições atravessam livremente e mortais sofrem 2 danos Superficiais incuráveis enquanto lá permanecerem). Duração: Um turno. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17253)."
  },
  {
    "level": 3,
    "id": "auraOfDecay",
    "name": "Aura de Decomposição",
    "description": "Aura of Decay. Canaliza uma aura de podridão que murcha plantas, apodrece alimentos em embalagens, esfarela tijolos e adoece seres vivos próximos. Não acelera a decomposição de cadáveres.",
    "system": "Custo: Uma Checagem de Sangue. Parada: Vigor + Oblívio (Dificuldade 3) vs. Vigor + Medicina ou Fortitude. Sistema: Material orgânico/inorgânico não inteligente a até 5 metros deteriora-se (alimentos e água afetados tornam-se tóxicos, causando 2 danos Superficiais por cena até tratamento com Inteligência + Medicina Dif. 3). Seres vivos na aura disputam Vigor + Medicina (ou Fortitude) contra a ativação: para cada ponto de margem do vampiro, sofrem 1 dano Superficial não reduzido à metade (aplicado ao longo da cena; repetir na mesma cena não afeta mortais já atingidos). Odor fétido impõe -2 em rolagens Sociais positivas/diplomáticas presenciais. Duração: Uma cena. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17321)."
  },
  {
    "level": 3,
    "id": "passionFeast",
    "name": "Banquete de Paixões",
    "description": "Passion Feast. Amálgama: Fortitude 2. Permite subsistir das paixões brutas de aparições (amor, ódio, vingança, ganância) por meio de um vórtice entre a aparição e a mandíbula do vampiro, sem precisar morder.",
    "system": "Custo: Gratuito. Parada: Determinação + Oblívio vs. Determinação + Autocontrole. Sistema: A até 3 metros de uma aparição, dispute Determinação + Oblívio vs. Determinação + Autocontrole. Em vitória, inflige 1 dano Agravado de Força de Vontade à aparição e reduz a Fome do vampiro em 1 pelo restante da noite (a Fome retorna na noite seguinte). Pode gerar Mácula a critério do Narrador; consumir todas as paixões de uma aparição pode transformá-la em um espectro assassino. Duração: Passivo. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17361)."
  },
  {
    "level": 4,
    "id": "necroticPlague",
    "name": "Praga Necrótica",
    "description": "Necrotic Plague. Pelo simples toque, envenena o sangue de uma vítima mortal com uma doença necromântica devastadora (que pode emular moléstias antigas ou extintas) e potencialmente contagiosa. Não afeta vampiros.",
    "system": "Custo: Uma Checagem de Sangue e 2 Máculas. Parada: Inteligência + Oblívio vs. Vigor + Medicina ou Fortitude. Sistema: Alvos fracos (bebês, idosos, doentes ou com 3 ou menos caixas de Vitalidade vazias) são infectados automaticamente; saudáveis resistem com Vigor + Medicina (ou Fortitude). A vítima sofre 1 dano Agravado no início de cada cena por um número de cenas igual ao Oblívio do usuário (incurável por medicina comum, curável bebendo vitae). Vitória crítica permite tornar a doença transmissível pelo toque (vítimas subsequentes sofrem por 1 turno a menos). Falha total faz a vitae do vampiro convulsionar: sofre 3 danos Agravados e faz uma Checagem de Sangue. Duração: 1 turno para ativar; duração variável. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17400)."
  },
  {
    "level": 5,
    "id": "skuldFulfilled",
    "name": "Skuld Cumprida",
    "description": "Skuld Fulfilled. Permite reintroduzir doenças curadas, quebrar ossos há muito calcificados e remover a imunidade ao envelhecimento de carniçais — sem precisar tocar o alvo. Não funciona em vampiros.",
    "system": "Custo: Duas Checagens de Sangue. Parada: Vigor + Oblívio vs. Vigor + Medicina ou Fortitude. Sistema: Cubra as palmas e o rosto com vitae recordando o alvo. Em vitória, o alvo é atingido por uma condição grave da qual havia se recuperado (câncer tratado, fratura, doença — inclusive Praga Necrótica), com efeitos imediatos (ver Lesões Incapacitantes, V5 p. 303). Em carniçais, remove a imunidade ao envelhecimento e elimina toda a vitae do corpo (carniçais antigos podem morrer ou se desintegrar). Vitória crítica pode parar o coração do alvo se desejado. Falha total impede usar o poder no mesmo indivíduo novamente. Duração: Variável. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17466)."
  },
  {
    "level": 5,
    "id": "witheringSpirit",
    "name": "Espírito Definhante",
    "description": "Withering Spirit. Canaliza entropia bruta via decadência espiritual rápida, atingindo tanto vampiros quanto mortais e podendo obliterar o espírito da vítima, impedindo que retorne como aparição.",
    "system": "Custo: Duas Checagens de Sangue e Máculas (variável). Parada: Determinação + Oblívio vs. Determinação + Ocultismo ou Fortitude. Sistema: Cubra as mãos de vitae e toque o alvo. Após a disputa (alvos com Fortitude podem usá-la no lugar de Ocultismo), a vítima sofre 2 danos Agravados de Força de Vontade por ponto de margem do vampiro. Se ficar Debilitada por este poder, não retornará como aparição após a morte. Convicções apropriadas podem mitigar eventuais Máculas. Duração: Um turno. Fonte: Cults of the Blood Gods (docs/Vampire5edCultsoftheBloddGods#L17543)."
  }
];
export const ADDITIONAL_FORMULAE: DisciplinePower[] = [
  {
    "level": 1,
    "id": "mercurianTongue",
    "name": "Língua Mercuriana",
    "description": "Mercurian Tongue. O alquimista fala o idioma nativo do mortal cujo sangue foi usado na fórmula e os idiomas nativos de quem se alimentar até o próximo sono.",
    "system": "Ingredientes: Sangue do alquimista, sangue de mortal com outro idioma nativo, língua de peixe ou ave, molho picante de outro país e limalha de cobre. Custo: Uma Checagem de Sangue. Sistema: Fala o idioma nativo do doador. Gastando 1 Força de Vontade e alimentando-se de outro mortal, pode trocar para o idioma nativo dele. Duração: Uma noite ou até alimentar-se de alguém com o mesmo idioma nativo do alquimista. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5647)."
  },
  {
    "level": 1,
    "id": "plugIn",
    "name": "Conectar",
    "description": "Plug-In. O alquimista gera uma corrente elétrica de baixa intensidade pelo corpo, alimentando lâmpadas, carregadores ou pequenos aparelhos.",
    "system": "Ingredientes: Sangue do alquimista, sangue sanguíneo, nitrogênio líquido, aparas de tungstênio e bateria quebrada. Custo: Uma Checagem de Sangue. Parada: Determinação + Alquimia (Dificuldade 2). Sistema: Em sucesso, alimenta pequenos dispositivos (smartphone, PC, lâmpada) por toque; perde energia ao interromper o contato. Duração: Para iluminar um cômodo: uma cena; para carregar um aparelho: até meia carga. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5665)."
  },
  {
    "level": 2,
    "id": "friendsList",
    "name": "Lista de Amigos",
    "description": "Friends List. Permite enxergar fios prateados finos ligando mortais aos vampiros com quem mantêm vínculos.",
    "system": "Ingredientes: Sangue do alquimista, sangue fleumático, olhos de coruja/ave noturna e um fio de prata. Custo: Uma Checagem de Sangue. Parada: Inteligência + Alquimia. Sistema: Mostra um fio de prata entre o mortal e vampiros ligados a ele (pode seguir o fio se o vampiro estiver distante). Vínculos mais fortes exigem menos sucessos (1 para carniçal até 5 para contato/aliado distante). Com múltiplos vínculos, mostra o mais forte primeiro. Duração: Uma cena. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5685)."
  },
  {
    "level": 3,
    "id": "mandagloire",
    "name": "Mandagloire",
    "description": "Mandagloire (“The Funk”). Faz o sangue do alquimista emitir um gás nocivo que causa paralisia rígida em mortais e criaturas sobrenaturais.",
    "system": "Ingredientes: Sangue do alquimista, sangue fleumático, gordura humana, cera de vela, éter, óleo de gergelim, sulfato de ferro/azinhavre e bórax. Custo: Uma Checagem de Sangue. Parada: Vigor + Alquimia vs. Vigor + Determinação. Sistema: O fedor preenche um cômodo (ou uma casa em vitória crítica). Mortais que falham ficam totalmente paralisados (coma acordado) pelo resto da cena; seres sobrenaturais sofrem rigor mortis (-2 em todas as rolagens Físicas). Fixatio: pode ser misturado em bebida/comida ou queimado como fragrância. Duração: Três turnos. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5711)."
  },
  {
    "level": 3,
    "id": "rumor",
    "name": "Rumor",
    "description": "Rumor. Permite fazer uma afirmação durante negociações e convencer uma pessoa a concordar com ela acreditando que foi por vontade própria.",
    "system": "Ingredientes: Sangue do alquimista, sangue fleumático, pimenta, óleo e grafite ou mercúrio. Custo: Uma Checagem de Sangue. Parada: Manipulação + Alquimia vs. Raciocínio + Prontidão. Sistema: Em vitória, o alvo concorda com a afirmação. Para levá-lo a agir com base nisso (ex.: assinar papéis), geralmente exige nova disputa (Manipulação + Lábia), mas o alquimista soma a margem obtida em Alquimia. Duração: Uma cena e depois até algo/alguém contradizer persuasivamente o acordo. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5735)."
  },
  {
    "level": 3,
    "id": "tank",
    "name": "Tanque",
    "description": "Tank. Fortalece temporariamente a resistência física do alquimista contra impacto e dano.",
    "system": "Ingredientes: Sangue do alquimista, sangue colérico, vinho/bourbon envelhecido em carvalho e fibras de Kevlar, cimento ou casco de tartaruga moído. Custo: Uma Checagem de Sangue. Sistema: Na primeira vez que o alquimista sofrer dano na cena, reduz o dano em 5; a fórmula se encerra em seguida. Duração: Até sofrer dano ou a cena terminar. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5762)."
  },
  {
    "level": 4,
    "id": "shortCircuit",
    "name": "Curto-Circuito",
    "description": "Short Circuit. Sobrecarrega baterias e circuitos de qualquer equipamento elétrico ou eletrônico — incluindo baterias de carros ou fusíveis de um prédio.",
    "system": "Ingredientes: Sangue do alquimista, ácido de bateria, sangue melancólico e água salgada. Custo: Uma Checagem de Sangue. Sistema: Ao tocar o equipamento (ou metal conectado a ele), causa curto-circuito automático e silencioso (pode apagar um prédio inteiro tocando uma tomada ou inutilizar um carro tocando a lataria). Duração: Instantânea. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5776)."
  },
  {
    "level": 4,
    "id": "toxicPersonality",
    "name": "Personalidade Tóxica",
    "description": "Toxic Personality. O alquimista secreta bile cáustica pelos poros e orifícios, corroendo metal, madeira e tecido vivo, sem ser afetado por ela.",
    "system": "Ingredientes: Sangue do alquimista, sangue colérico, potassa/soda cáustica, baço animal, gaze e iodo. Custo: Uma ou duas Checagens de Sangue. Parada: Força ou Destreza + Alquimia vs. Destreza + Esportes. Sistema: Corrói qualquer material em segundos e concede +2 de dano em ataques de Briga (roupas costumam ficar intactas). Com uma segunda Checagem de Sangue, pode vomitar a bile como ataque (Força + Alquimia corpo a corpo ou Destreza + Alquimia à distância), causando margem + 3 de dano Superficial (Agravado em mortais). Athanor/Calcinatio: aparência doentia após 1 semana; corrói o recipiente após 1 mês. Fixatio: corrói o frasco em (Alquimia + 4) semanas. Duração: Uma cena. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5790)."
  },
  {
    "level": 5,
    "id": "floweringAmaranth",
    "name": "Amaranto Florescente",
    "description": "Flowering Amaranth. Forma de diablerie compartilhada que extrai virtude da vitae de um vampiro de sangue pleno para o alquimista e até dois assistentes sangue-fracos.",
    "system": "Ingredientes: Sangue do alquimista e dos sangue-fracos participantes (até 3 no total), suco de flores de amaranto vermelho adubadas com sangue, sanguessugas pulverizadas, sulfeto de hidrogênio e néon. Custo: Uma Checagem de Sangue por participante. Parada: Determinação + Alquimia vs. Força de Vontade + Potência do Sangue. Sistema: Atados por cordão de seda ao redor do alvo, cada assistente pode somar +1 dado gastando 2 Força de Vontade. Em vitória, os sangue-fracos ganham 1 círculo em uma Disciplina central aleatória do clã do alvo (o alquimista escolhe em vitória crítica), limitada ao 1º círculo. Não reduz Geração, mas reduz Humanidade em 1 e gera a aura de veias negras de diablerie. Fonte: Players Guide (docs/Vampire5edPlayersGuide01#L5829)."
  }
];
/** Counterfeits are formulae, not permanent access to the source Discipline. */
export function expandPowers(base: Record<string,DisciplineDetail>):Record<string,DisciplineDetail> {
 const result={...base,oblivion:{...base.oblivion,powers:[...base.oblivion.powers,...NECROMANTIC_POWERS]},thinbloodalchemy:{...base.thinbloodalchemy,powers:[...base.thinbloodalchemy.powers,...ADDITIONAL_FORMULAE]}};
 const counterfeits=Object.entries(result).filter(([key])=>key!=='thinbloodalchemy').flatMap(([key,d])=>d.powers.filter(p=>p.level<=4).map(p=>({
 id:'imitate-'+key+'-'+p.id,community:p.community,level:p.level+1,name:'Imitação: '+p.name,
 description:'Fórmula de Alquimia que imita '+d.name+' '+p.level+'. '+p.description,
 system:'V5, pp. 285–287. Use Alquimia na parada. Nos níveis 4–5, exige vitae apropriada; confira ingredientes, pesquisa, Amálgamas e condições do poder com o Narrador. '+p.system
 })));
 result.thinbloodalchemy.powers.push(...counterfeits);
 return result;
}
