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
  },
  {
    "level": 1,
    "id": "portableShade",
    "name": "Sombra Portátil",
    "description": "Portable Shade. Fórmula desenvolvida na Trilha do Sol que estende o tempo em que um sangue-fraco consegue suportar a luz solar enquanto mascara queimaduras imediatas.",
    "system": "Ingredientes: Sangue do alquimista, sangue mortal sanguíneo e folhas frescas. Custo: Uma Checagem de Sangue. Parada: Vigor + Alquimia. Sistema: Ao ingerir, suporta luz solar sem dano por um número de horas igual aos sucessos obtidos. Ao pôr do sol, repita o teste com Dificuldade igual às horas passadas sob o sol: falha causa 1 dano Agravado e falha total causa 2 danos Agravados. Duração: Horas iguais ao teste ou até o próximo pôr do sol. Fonte: Sabbat: The Black Hand, p. 53 (docs/Vampire5edSabat#L2949)."
  },
  {
    "level": 2,
    "id": "mirrorOfTrust",
    "name": "Espelho da Confiança",
    "description": "Mirror of Trust. Ao ser ingerida pelo alquimista, torna-o envolvente e persuasivo, quebrando o autocontrole de outros vampiros e incentivando respostas francas e honestas.",
    "system": "Ingredientes: Sangue do alquimista, sangue humano sanguíneo, soro da verdade e um crisântemo branco retirado de um túmulo. Custo: Uma Checagem de Sangue. Sistema: Concede 3 dados extras em rolagens de Persuasão ou Intimidação para fazer outra pessoa ou vampiro dizer a verdade. Duração: Uma hora. Fonte: The Second Inquisition, p. 46 (docs/Vampire5edSecondInquisition#L2783)."
  },
  {
    "level": 3,
    "id": "fangStinger",
    "name": "Ferrão de Presas",
    "description": "Fang-Stinger. Veneno injetável na corrente sanguínea de um mortal sem feri-lo, mas que inflige dor devastadora a qualquer vampiro que se alimentar dele.",
    "system": "Ingredientes: Sangue do alquimista, sangue humano colérico, dedaleira, absinto e detergente ou fosgênio. Custo: Uma Checagem de Sangue. Parada: Vigor + Determinação (vítima) vs. Determinação + Alquimia (7 dados). Sistema: Se a vítima vencer, não há efeito. Para cada sucesso de vitória do alquimista, a vítima sofre 2 níveis de dano Agravado. Duração: Um dia. Fonte: The Second Inquisition, p. 47 (docs/Vampire5edSecondInquisition#L2800)."
  },
  {
    "level": 3,
    "id": "freezerFluid",
    "name": "Fluido Congelante",
    "description": "Freezer Fluid. Soro que enrijece os membros de um vampiro ao ser ingerido ou injetado (comum em estacas encharcadas), deixando-o desajeitado ou indefeso.",
    "system": "Ingredientes: Sangue do alquimista, sangue humano melancólico e fleumático, equinácea, glândulas de gambá e anestésico local ou ricina. Custo: Uma Checagem de Sangue. Parada: Vigor + Determinação (vítima) vs. Determinação + Alquimia (7 dados). Sistema: Em bebida, o alvo testa Raciocínio + Prontidão (Dif. 2 sem espuma; Dif. 3 em cerveja) para evitar beber. Se o alquimista vencer a disputa, a vítima perde 2 dados de todas as paradas físicas por sucesso líquido. Duração: Uma cena. Fonte: The Second Inquisition, p. 47 (docs/Vampire5edSecondInquisition#L2818)."
  },
  {
    "level": 3,
    "id": "onDemandSunburn",
    "name": "Queimadura Solar sob Demanda",
    "description": "On-Demand Sunburn. Aprisiona luz solar no próprio corpo do sangue-fraco para liberá-la por contato direto, queimando a si mesmo e ao vampiro alvo.",
    "system": "Ingredientes: Sangue do alquimista, sangue mortal colérico, lascas de ouro, mercúrio e halogênios (cloro ou bromo); deve ser exposta ao sol por várias horas antes do uso. Custo: Uma Checagem de Sangue. Parada: Nenhuma. Sistema: O alquimista guarda uma carga solar e pode liberá-la por contato pele a pele contra outro vampiro: o usuário sofre 2 níveis de dano Agravado e o alvo sofre dano Agravado igual à sua Severidade da Perdição (redutível por Fortitude etc.). Se não for liberada, ativa-se automaticamente no primeiro pôr do sol, causando 2 danos Agravados ao usuário. Duração: Até ser liberada ou até o próximo pôr do sol. Fonte: Sabbat: The Black Hand, p. 53 (docs/Vampire5edSabat#L2979)."
  }
];

export const SUPPLEMENT_DISCIPLINE_POWERS: Record<string, DisciplinePower[]> = {
  presence: [
    {
      level: 1,
      id: 'eyesOfTheSerpent',
      name: 'Olhos da Serpente',
      amalgam: [{ discipline: 'protean', level: 1 }],
      description: 'Eyes of the Serpent. Amálgama: Proteanismo 1. Os olhos do vampiro tornam-se fendas ofídicas capazes de paralisar um mortal (ou vampiro) que sustente seu olhar.',
      system: 'Custo: Gratuito. Parada: Carisma + Presença vs. Raciocínio + Autocontrole. Sistema: Ao capturar o olhar de um mortal, imobiliza-o enquanto mantiver contato visual (um alvo por vez; termina se sofrer dano ou for arrastado; pode falar, mas não gritar). Contra outro vampiro, vença Carisma + Presença vs. Raciocínio + Autocontrole; o alvo pode escapar após o primeiro turno gastando 1 ponto de Força de Vontade. Duração: Até quebrar o contato visual ou a cena terminar. Fonte: Anarch, p. 185 (docs/Vampire5edAnarch#L11292).',
    },
  ],
  auspex: [
    {
      level: 2,
      id: 'unerringPursuit',
      name: 'Perseguição Infalível',
      amalgam: [{ discipline: 'dominate', level: 1 }],
      description: 'Unerring Pursuit. Amálgama: Dominação 1. Cria um vínculo sobrenatural ao cruzar o olhar com o alvo, permitindo ver vislumbres do ambiente sempre que ele se olhar em superfícies reflexivas.',
      system: 'Custo: Uma Checagem de Sangue. Parada: Determinação + Auspícios (Dif. 3 contra vampiros). Sistema: Dura uma noite mais uma noite por sucesso de margem. Concentre-se por um turno para ver a última impressão mental refletida (espelhos, vitrines, óculos escuros); Ofuscação não protege contra este poder. Reconhecer o local exige Inteligência + Manha (urbano) ou Sobrevivência (rural), Dif. 2–4. O alvo pode notar o perseguidor atrás de si com Raciocínio + Prontidão (Dif. 4). Duração: Uma noite + margem. Fonte: Sabbat: The Black Hand, p. 46 (docs/Vampire5edSabat#L2434).',
    },
  ],
  animalism: [
    {
      level: 3,
      id: 'scentOfPrey',
      name: 'Faro da Presa',
      description: 'Scent of Prey. Permite reconhecer o cheiro distintivo de pavor de mortais que acabaram de testemunhar uma violação da Máscara.',
      system: 'Custo: Uma Checagem de Sangue. Parada: Determinação + Animalismo. Sistema: Cada sucesso permite sentir e rastrear a posição de um mortal que testemunhou o sobrenatural (começando pelo mais próximo). Não funciona em mortais já familiarizados com vampiros (carniçais, lacaios ou caçadores). Duração: Uma cena (ou uma noite em vitória crítica). Fonte: Sabbat: The Black Hand, p. 47 (docs/Vampire5edSabat#L2491).',
    },
  ],
  dominate: [
    {
      level: 4,
      id: 'tabulaRasa',
      name: 'Tabula Rasa',
      description: 'Tabula Rasa. Erradica completamente as memórias de uma vítima, mantendo suas Habilidades mas apagando identidade, história, vínculos e motivações.',
      system: 'Custo: Duas Checagens de Sangue. Parada: Determinação + Dominação vs. Autocontrole + Determinação (disputa prolongada, meta de 10 sucessos durante uma cena). Sistema: A vítima deve estar contida ou submissa; interrupções ou vitória crítica da vítima exigem recomeçar. Apaga nome, passado, Convicções, Pilares, Ambição e acesso à maioria dos Antecedentes (Atributos, Habilidades e Disciplinas permanecem). Recuperar fragmentos diante de um trauma envolvendo antigo Pilar exige Determinação + Autocontrole (Dif. 5). Geralmente gera Máculas. Duração: Permanente. Fonte: Sabbat: The Black Hand, p. 47 (docs/Vampire5edSabat#L2517).',
    },
  ],
  obfuscate: [
    {
      level: 3,
      id: 'maskOfIsolation',
      name: 'Máscara do Isolamento',
      amalgam: [{ discipline: 'dominate', level: 1 }],
      description: 'Mask of Isolation. Amálgama: Dominação 1 (pré-requisito: Máscara das Mil Faces). Impõe o efeito de Máscara das Mil Faces sobre uma vítima desavisada, impedindo que qualquer pessoa a reconheça.',
      system: 'Custo: Uma Checagem de Sangue. Parada: Manipulação + Ofuscação vs. Carisma + Perspicácia. Sistema: Dura uma noite mais uma por sucesso de margem. A vítima não é reconhecida nem por familiares e amigos (tentar convencê-los exige Autocontrole + Persuasão difícil). Termina imediatamente se a vítima descobrir que o poder está ativo. Duração: Uma noite + margem. Fonte: Sabbat: The Black Hand, p. 48 (docs/Vampire5edSabat#L2570).',
    },
  ],
  protean: [
    {
      level: 3,
      id: 'visceralAbsorption',
      name: 'Absorção Visceral',
      amalgam: [{ discipline: 'bloodsorcery', level: 2 }],
      description: 'Visceral Absorption. Amálgama: Feitiçaria de Sangue 2. Torna o corpo semipermeável para sugar sangue e vísceras inertes ao redor, saciando a Fome e apagando vestígios de cadáveres.',
      system: 'Custo: Uma Checagem de Sangue. Parada: Força + Proteanismo. Sistema: Requer ao menos um cadáver fresco em até 5 metros. Cada sucesso absorve e erradica os restos de um corpo (1 turno por corpo), saciando 1 Fome por corpo (máximo igual ao nível de Feitiçaria de Sangue, nunca reduzindo abaixo de 1). Extremamente chamativo durante o uso; não afeta restos de vampiros. Duração: Um turno por corpo. Fonte: Sabbat: The Black Hand, p. 49 (docs/Vampire5edSabat#L2612).',
    },
  ],
  oblivion: [
    {
      level: 3,
      id: 'shadowPerspective',
      name: 'Perspectiva Sombria',
      description: 'Shadow Perspective. Projeta os sentidos do vampiro para dentro de qualquer sombra em seu campo de visão, vendo e ouvindo como se estivesse escondido nela.',
      system: 'Custo: Uma Checagem de Sangue. Sistema: Inclui a própria sombra manipulada por Projeção Sombria. A presença na sombra é indetectável por meios mundanos (apenas recursos sobrenaturais como Sentir o Invisível). O vampiro percebe simultaneamente seus arredores físicos e a perspectiva da sombra. Duração: Até uma cena. Fonte: Chicago by Night, p. 294 (docs/Vampire5edChicagobyNight#L24534).',
    },
    {
      level: 4,
      id: 'umbrousClutch',
      name: 'Garra Umbrosa',
      description: 'Umbrous Clutch. Transforma a própria sombra da vítima em um portal temporário, puxando-a através do Oblívio para emergir da sombra do conjurador.',
      system: 'Custo: Uma Checagem de Sangue e 1 Mácula. Parada: Raciocínio + Oblívio vs. Destreza + Raciocínio. Sistema: Exige visão clara da vítima e de sua sombra (e que o conjurador tenha sombra). Mortais despreparados ficam aterrorizados ou catatônicos; vampiros testam frenesi de fúria ou medo (Dif. 4). Alvos imóveis e distraídos podem ser capturados automaticamente a critério do Narrador. Duração: Instantânea. Fonte: Sabbat: The Black Hand, p. 49 (docs/Vampire5edSabat#L2648).',
    },
    {
      level: 5,
      id: 'shadowStep',
      name: 'Passo Sombrio',
      description: 'Shadow Step. Permite entrar em uma sombra suficientemente grande e ressurgir de outra sombra dentro do campo de visão (ou percebida por Perspectiva Sombria).',
      system: 'Custo: Uma Checagem de Sangue. Sistema: A travessia leva um turno completo. É possível levar outra pessoa (exige agarrão bem-sucedido se não for voluntária); se o uso causar Mácula, o passageiro também sofre uma Mácula. Duração: Um turno. Fonte: Chicago by Night, p. 294 (docs/Vampire5edChicagobyNight#L24604).',
    },
  ],
  bloodsorcery: [
    {
      level: 3,
      id: 'transitiveBond',
      name: 'Laço Transitivo',
      description: 'Transitive Bond. Estende as propriedades do Laço de Sangue da vitae do usuário mesmo quando armazenada ou dentro do corpo de um carniçal.',
      system: 'Custo: Uma Checagem de Sangue. Parada: Nenhuma. Sistema: Ativado ao extrair sangue para armazenamento ou alimentar um carniçal; cada uso energiza o equivalente a três Checagens de Sangue. Quem beber fica sujeito ao Laço normalmente (sem perceber até ver o Regente). Duração: N/A. Fonte: Sabbat: The Black Hand, p. 50 (docs/Vampire5edSabat#L2678).',
    },
    {
      level: 5,
      id: 'reclamationOfVitae',
      name: 'Reclamação de Vitae',
      description: 'Reclamation of Vitae. Reclama misticamente à distância o sangue cedido aos próprios carniçais, saciando a Fome ao custo de ferimentos devastadores nos servos.',
      system: 'Custo: Uma ou mais Máculas ao reclamar (especialmente fora do Sabá). Parada: Nenhuma. Sistema: Concentre-se por um turno e escolha quais carniçais pagarão a dívida, a qualquer distância. O vampiro sacia 2 Fomes por carniçal escolhido, enquanto cada carniçal sofre 5 níveis de dano Agravado ao envelhecer abruptamente. Duração: N/A. Fonte: Sabbat: The Black Hand, p. 50 (docs/Vampire5edSabat#L2707).',
    },
  ],
};

/** Counterfeits are formulae, not permanent access to the source Discipline. */
export function expandPowers(base: Record<string,DisciplineDetail>):Record<string,DisciplineDetail> {
 const result: Record<string, DisciplineDetail> = {
   ...base,
   oblivion: { ...base.oblivion, powers: [...base.oblivion.powers, ...NECROMANTIC_POWERS] },
   thinbloodalchemy: { ...base.thinbloodalchemy, powers: [...base.thinbloodalchemy.powers, ...ADDITIONAL_FORMULAE] },
 };
 for (const [disc, extra] of Object.entries(SUPPLEMENT_DISCIPLINE_POWERS)) {
   if (result[disc]) {
     result[disc] = { ...result[disc], powers: [...result[disc].powers, ...extra] };
   }
 }
 const counterfeits=Object.entries(result).filter(([key])=>key!=='thinbloodalchemy').flatMap(([key,d])=>d.powers.filter(p=>p.level<=4).map(p=>({
 id:'imitate-'+key+'-'+p.id,community:p.community,level:p.level+1,name:'Imitação: '+p.name,
 description:'Fórmula de Alquimia que imita '+d.name+' '+p.level+'. '+p.description,
 system:'V5, pp. 285–287. Use Alquimia na parada. Nos níveis 4–5, exige vitae apropriada; confira ingredientes, pesquisa, Amálgamas e condições do poder com o Narrador. '+p.system
 })));
 result.thinbloodalchemy.powers.push(...counterfeits);
 return result;
}
