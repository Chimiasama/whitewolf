// PT-BR translations of the core-book passages indexed in w5RiteExcerpts.json.
export const socialRiteNames = [
  { id: 'w5-rite-satire', pt: 'Rito de Sátira', en: 'Satire Rite' },
  { id: 'w5-rite-gathering-for-the-departed', pt: 'Reunião pelos Mortos', en: 'Gathering for the Departed' },
] as const;

const translations: Record<string, readonly [description: string, pool?: string, system?: string]> = {
  abjuration: [
    'Este rito purifica uma pessoa, um lugar ou um objeto, expulsando qualquer presença espiritual que o possua. Os espíritos presentes são enxotados e quaisquer características místicas de um objeto, como um Talismã, são removidas. Há muitas variantes do rito. Algumas queimam a influência indesejada com fogo, outras fazem os participantes uivarem para afugentar a presença, e outras envolvem inscrições e proteções complexas. Todas deixam alguma marca física no objeto. Um ser vivo só pode ser submetido ao rito se estiver disposto ou incapacitado.',
    'Honra + Ocultismo',
    'A Dificuldade para purificar um objeto depende de fatores como tamanho, tempo de impregnação e Poder da entidade que o impregnou. Uma árvore recém-habitada por um Maldito hostil pode ter Dificuldade 3, enquanto uma montanha que serve de repouso a um espírito antigo há milênios pode ter Dificuldade 6 ou mais. Uma falha Brutal enfurece o espírito possessor, que anima o objeto e ataca ou possui algo mais perigoso nas proximidades para se vingar.',
  ],
  rage: [
    'Conhecido por muitos nomes entre septos e matilhas, o Rito de Fúria tem um propósito: atiçar a Fúria da matilha antes que ela se exponha ao perigo e à violência. Dançar ao redor do fogo, bater tambores, duelar de forma ritualizada ou até arranjar briga num jogo de futebol são formas de apresentar o rito.',
    'Glória + Intimidação',
    'A Dificuldade base é igual ao número de participantes, com mínimo de 3. Em caso de vitória, cada participante recebe 1 de Fúria. O mestre do rito pode optar por conceder 2 a cada membro, aumentando a Dificuldade em 2. Um resultado Brutal não faz o rito falhar, mas cada resultado Brutal inflige 1 nível de dano Superficial a todos os participantes. A agressividade escapa do controle: o fogo da dança se alastra, o duelo ritualizado termina em sangue de verdade ou o jogo vira uma briga generalizada com os participantes no centro.',
  ],
  tranquility: [
    'O Rito de Tranquilidade é o oposto do Rito de Fúria. Ele permite aos Garou dissipar Fúria sem causar dano e se preparar para eventos sociais, para circular entre humanos ou para realizar outros ritos. A execução pode ser soturna ou reconfortante, séria ou brincalhona, desde uivos quase corais até jogos de palavras que ajudam a aliviar ressentimentos.',
    'Sabedoria + Performance',
    'A Dificuldade base é igual ao número de participantes, com mínimo de 3. Em caso de vitória, a Fúria de cada participante cai para 1. Com um resultado Brutal, o rito falha e todos sofrem 1 nível de dano Superficial à Força de Vontade, pois suas frustrações tomam conta.',
  ],
  contrition: [
    'Este rito integra, e muitas vezes encerra, um ato de penitência dos Garou. Serve para compensar um espírito insultado ou violado, ou para se livrar do Vexame (p. 142). O Garou deve oferecer um pequeno presente às partes ofendidas. No caso de um espírito, pode homenageá-lo com algo que o represente, como um falcão de argila ao apelar ao Espírito Patrono Falcão. Isso se soma à penitência exigida.',
    'Honra + Etiqueta',
    'A Dificuldade é 2 + a penalidade de Renome causada pelo Vexame. No caso de um espírito, a Dificuldade é metade do Poder dele, arredondada para cima. Quem falhar pode tentar novamente no dia seguinte. Buscar perdão pode exigir que se repita o rito em diversas ocasiões. Um resultado Brutal provoca uma falha e causa nova ofensa. Os participantes só podem tentar de novo depois de cumprir outra penitência, definida pelo Narrador de acordo com a ofensa e as partes envolvidas.',
  ],
  'the-forgetful-record': [
    'Os Garou acabam se envolvendo em questões de lei e de transgressão com frequência. Câmeras registram seus rostos, impressões digitais vão parar em bancos de dados perigosos e amostras de DNA são identificadas e catalogadas. O rito envia uma multidão de espíritos menores da Wyld para perturbar os registros sobre os Garou participantes. Ele preserva a memória dos seres vivos, mas multiplica os dados corrompidos, as amostras perdidas e os relatórios arquivados no lugar errado sobre a matilha.',
    'Sabedoria + Investigação',
    'A Dificuldade é igual ao número de participantes. Em caso de sucesso, aumenta em 3 a Dificuldade para localizar ou identificar os participantes por registros ou bancos de dados existentes. As lembranças individuais ficam intactas. O efeito dura enquanto os participantes ficarem longe de problemas. Um crime posterior ou qualquer outro novo registro exige refazer o rito ou o efeito se perde. Um resultado Brutal faz os espíritos se aproximarem demais da mente de alguém que já encontrou os personagens, como um investigador do FBI. Incapaz de tirar seus rostos da cabeça, essa pessoa retoma ou reinicia a investigação.',
  ],
  'the-living-caern': [
    'O rito revitaliza um caern, renovando o vínculo dos participantes com ele e fortalecendo sua conexão com a Umbra. Sem a realização regular, os caerns definham e desaparecem ou perdem o equilíbrio, atraindo espíritos hostis e energias nocivas. O rito precisa ocorrer na mesma época a cada mês para interromper a degradação. Alguns septos fazem dele uma grande ocasião e o realizam junto de uma assembleia ou outro encontro importante.',
    'Sabedoria + Ofícios',
    'A Dificuldade é 2 + o Valor do Caern. Uma vitória mantém o valor até pelo menos a próxima realização mensal. Uma falha exige nova tentativa na noite seguinte. Se o rito falhar ou for negligenciado durante toda a lua cheia, o Valor do Caern diminui em 1 (p. 191). Cada resultado Brutal traz uma complicação, como um espírito malévolo menor atravessando a Película ou a visita de um agente da lei que recebeu queixas de barulho, sem provocar falha automática.',
  ],
  'shadow-passage': [
    'Os Garou são criaturas de carne e espírito. Este rito abre por pouco tempo uma passagem entre o mundo físico e a Umbra, permitindo à matilha atravessar em qualquer direção. Alcançar o estado mental adequado é tão importante quanto a forma do rito. Cada matilha tem seu método, que pode envolver desenhos geométricos, arranjos de espelhos ou o consumo de alucinógenos.',
    'Renome (qualquer) + Ocultismo',
    'A Dificuldade é o valor da Película local. Um caern ativo pode ter valor 2, um beco urbano 3 ou 4 e um laboratório estéril até 6. Voltar da Umbra ao mundo físico reduz a Dificuldade em 2. Uma vitória permite a todos os participantes atravessar com suas roupas Dedicadas. Outros objetos só acompanham a travessia com a ajuda de Dons ou outros efeitos sobrenaturais. Cada resultado Brutal inflige 1 nível de dano Agravado aos participantes na travessia, sem fazer o rito falhar automaticamente.',
  ],
  dedication: [
    'O rito vincula espiritualmente um conjunto de roupas a um lobisomem, permitindo que ele mude de forma sem rasgar as peças. As roupas passam a um estado espiritual invisível e retornam quando o Garou assume uma forma que consegue vesti-las. Os detalhes variam entre matilhas, mas é comum que o beneficiário tire toda a roupa e vista o conjunto escolhido peça por peça. Só pode haver um conjunto Dedicado por Garou de cada vez. Isso leva alguns a manter o mesmo visual por semanas ou meses.',
    '—',
    'O mestre do rito pode realizá-lo em si mesmo ou em outro Garou. Depois de Dedicadas, as roupas continuam vinculadas ao Garou durante mudanças de forma e na Umbra. Elas parecem sumir e reaparecer de acordo com a forma atual. Roupas e adornos como joias podem ser Dedicados. Bolsas e outros recipientes ficam de fora, mas pequenos objetos guardados em bolsos ou de modo semelhante recebem o mesmo benefício e só ficam acessíveis enquanto as roupas estiverem fisicamente presentes. A Dedicação termina quando o portador Dedica outro conjunto ou quando as roupas são lavadas à mão em algo diferente de água corrente de rio ou riacho. Alguns Theurges atribuem isso à sensibilidade das energias da Wyld à mácula da Weaver. Outros culpam impurezas químicas da água da torneira.',
  ],
  kinseeking: [
    'Encontrar um Garou que começa a despertar antes que ele machuque a si mesmo ou a outros é difícil. Muitos recorrem a métodos comuns de investigação, como seguir notícias de ataques de animais selvagens ou homicídios. O rito dá a chance de encontrar o Parente antes que ocorram acidentes, permitindo rastreá-lo pelo cheiro. A execução costuma misturar a fumaça de ervas e incensos de odores contrastantes. Animais de olfato aguçado, inclusive cães, tendem a se assustar a cerca de um quilômetro do local.',
    'Sabedoria + Investigação',
    'O alcance equivale aproximadamente a uma cidade pequena ou a um distrito urbano grande. A Dificuldade depende da distância física ao Parente mais próximo: 2 se estiver na casa ao lado ou 4 do outro lado da cidade. A presença de qualquer Garou que não pertença à matilha dos participantes aumenta a Dificuldade em 1. Uma vitória concede dois dados aos testes de Habilidade pertinentes para encontrar aquele Parente específico durante um mês após o rito.',
  ],
  'spirit-summoning': [
    'Um Garou pode convocar um espírito ausente, desatento ou mesmo indisposto a comparecer. O espírito não tem obrigação de obedecer ao mestre do rito. Se o Garou não espera uma conversa amistosa, normalmente recorre a Dons apropriados ou a outro rito, como o de Vinculação. Para chamar a atenção do espírito, o realizador precisa estar no domínio dele, perto da pessoa ou do objeto possuído, ou conhecer seu nome se for buscá-lo nas profundezas da Umbra.',
    'Honra + Persuasão contra Poder',
    'Realize o rito onde o espírito consiga chegar. Se estiver vinculado a um objeto ou lugar, fique nele ou por perto. Se não estiver ligado a nenhum elemento físico específico, o realizador precisa saber seu nome. A parada de resistência é o Poder do espírito, modificado pela Película local: −2 dados num caern ou +2 se a Película for excepcionalmente alta. A relação do mestre do rito com o espírito também pode alterar as paradas. Se for convocado com sucesso, o espírito precisa ficar por uma cena e depois pode partir. Em um resultado Brutal, ele se ofende gravemente e usa os meios hostis a seu alcance contra os participantes.',
  ],
  binding: [
    'O rito vincula um espírito a algo físico. Quanto mais poderoso o espírito, mais difícil a tarefa. Espíritos geralmente se opõem à vinculação, salvo quando têm boas relações com o mestre do rito e seu Espírito Patrono. Podem ser vinculados a objetos, lugares e até pessoas, embora só Garou insensíveis costumem fazer isso com pessoas. Prender um espírito por tempo excessivo costuma ser visto como abuso de um aliado em potencial. Alguns Theurges do Conselho Fantasma discordam.',
    'Glória + Ocultismo',
    'Se o espírito tiver uma relação excepcionalmente boa com o mestre do rito, o sucesso é automático. Nos demais casos, o espírito resiste com Poder. Uma vitória o vincula por uma semana, mais uma semana por sucesso na margem. Um resultado Brutal enfurece o espírito e permite que ele possua um participante por uma cena, caso queira. Muitos preferem fugir. A natureza da possessão depende do espírito e da decisão do Narrador. Já houve matilhas perdidas ao tentar subjugar um espírito mais poderoso.',
  ],
  shame: [
    'A sociedade Garou é dura com quem sai da linha. Este rito é uma de suas punições mais severas e é raro. Ele agrava o Vexame do alvo diante dos pares, dos espíritos e de si próprio. Os alvos costumam se submeter em silêncio, pois resistir pode levar ao ostracismo ou coisa pior. É uma cerimônia solene, semelhante a um julgamento, na qual o indivíduo ou a matilha confessa suas falhas e jura repará-las. No fim, cada alvo faz uma marca visível em si, como uma trança de pelos na juba, e a mantém até expiar seus crimes ou falhas. Até lá, a marca anuncia sua vergonha.',
    '—',
    'A penalidade de Vexame do Garou ou da matilha aumenta para 2 (p. 142). As condições para encerrar o rito são decididas durante a cerimônia e ligadas à remoção do Vexame. Quem tira a marca antes da hora fica com um odor detestável até recolocá-la. O fedor impõe uma penalidade de três dados a todos os testes Sociais.',
  ],
  patronage: [
    'Muitas matilhas recebem o auxílio de um Espírito Patrono que as une em suas lutas e concede um benefício. Com o rito, escolhem como patrono da matilha um dos Espíritos Patronos das tribos de seus membros. É preciso conquistar o favor do novo patrono e agradecer ao anterior pelo auxílio para preservar a relação futura. Algumas matilhas alternam o patrono junto com a liderança. Outras procuram o espírito mais útil para a tarefa da vez. Espíritos sem ligação tribal também podem oferecer seu favor, mas em geral são mais difíceis de encontrar e convencer. Uma escolha assim quase sempre exige uma jornada e talvez uma prova de competência.',
    'Renome associado ao novo Espírito Patrono da matilha + Etiqueta',
    'Todos os membros da matilha participam. O mestre do rito pode pertencer a outra tribo. A Dificuldade base é 4, menos o número de sessões desde a última escolha de Espírito Patrono, com mínimo de 1. Em caso de sucesso, cada membro recebe o favor desse patrono enquanto durar o vínculo, além do favor da própria tribo. Quem já pertence à tribo do novo patrono dobra o bônus do favor. O capítulo das tribos descreve esses espíritos e seus favores. Um resultado Brutal enfurece o patrono anterior sem fazer o rito falhar. Para recorrer a ele novamente, será preciso realizar uma missão ou trabalho de penitência e um Rito de Contrição.',
  ],
  celebration: [
    'Mesmo quando a guerra maior parece perdida, os Garou da era do Apocalipse procuram reconhecer pequenas vitórias. O mestre do rito organiza a celebração, evita que ela termine em desordem ou violência e dedica tempo a reconhecer cada membro da matilha e os espíritos que a ajudaram. Bem conduzida, a festa fortalece a determinação dos membros para os desafios que virão.',
    'Honra + Performance',
    'Só pode ser realizado após uma vitória da matilha, uma vez por história. O mestre do rito escolhe quantos níveis de dano à Força de Vontade os companheiros desejam recuperar. Esse número é a Dificuldade. Em caso de sucesso, cada membro recupera a quantidade escolhida de dano Superficial à Força de Vontade. Também pode trocar dois níveis de recuperação Superficial por um de Agravada. Em caso de falha, inclusive Brutal, ninguém recupera Força de Vontade e não há outros efeitos, salvo decisão do Narrador.',
  ],
  'caern-building': [
    'Este rito é um dos mais difíceis e vitais para os lobisomens. Pode despertar um caern adormecido ou tomar um caern hostil. Normalmente mobiliza um septo inteiro e muitos caerns resistem à reivindicação por forças espirituais rivais. A realização leva dias e noites, boa parte construindo ou reparando a manifestação física do caern e preparando moradas para apaziguar os espíritos locais. Fazem-se rituais preparatórios em cada fase da Lua. Ao completar o ciclo lunar, o mestre conduz uma cerimônia coletiva com a matilha ou o septo. Um êxito abre um novo caern. Uma falha pode causar grandes danos espirituais e até mortes.',
    'Sabedoria + Ofícios',
    'Criar um caern novo tem Dificuldade 5. Aumentar o Valor de um caern existente tem Dificuldade 4 + o valor atual. O teste ocorre no fim do ciclo lunar, concluídos todos os preparativos. Um sucesso cria um caern de Valor 1 ou eleva em 1 o Valor existente. Uma falha obriga o mestre, ou outra pessoa, a reiniciar o mês de preparação. Cada resultado Brutal, formado por um par de resultados Brutais nos dados, atrai um espírito hostil ou ofende um espírito presente. Lide com todos eles para concluir o rito. Quando os personagens realizam o rito no próprio caern, precisam gastar XP para consolidar o novo caern ou seu Valor, conforme a seção de Caerns.',
  ],
  'the-wolf-reborn': [
    'Perder o Lobo no meio de uma tarefa perigosa pode ser catastrófico, sobretudo sem a possibilidade de recuperá-lo pela Lua. O rito permite à matilha canalizar Fúria para quem Perdeu o Lobo (p. 133), despertando-o como sob a luz de Luna. Entre Garou jovens, o rito às vezes recebe um apelido irreverente, como “dar um tranco”.',
    'Maior Renome do alvo + Liderança',
    'O alvo precisa ser um membro da matilha que tenha Perdido o Lobo. Só os membros da matilha dele podem participar. A Dificuldade é 3 e os participantes sacrificam um total de 3 de Fúria entre si. Em caso de sucesso, o alvo recebe 1 de Fúria e recupera o Lobo. Numa falha comum, a Fúria retorna aos participantes. Uma falha Brutal consome a Fúria mesmo que o rito falhe.',
  ],
  'the-whispering-field': [
    'Realizado num caern, o rito sintoniza os participantes com as redondezas para perceberem imagens, odores, sons ou ausências que denunciem intrusos. A grama do campo e os pássaros nas árvores se tornam uma rede de vigilância viva. Os guardiões do caern costumam realizá-lo em conjunto com o Rito do Caern Vivo.',
    'Sabedoria + Sobrevivência',
    'A Dificuldade é 2, mais 1 por participante além do mestre do rito. Em caso de sucesso, os participantes fixam dois dados comuns como sucessos em testes de Percepção para detectar intrusos na área que circunda o caern, cerca de um quilômetro em todas as direções se os limites forem desconhecidos. Testes para rastrear ou investigar os intrusos recebem benefício equivalente. O efeito dura um mês lunar. Numa falha Brutal, os espíritos e animais da área se assustam e ninguém pode tentar o rito novamente até passar um mês lunar.',
  ],
  'the-shrouded-glen': [
    'Os septos usam este rito para esconder discretamente um caern de pessoas comuns, inimigas ou de passagem. Ele desvia a atenção dos visitantes, de modo que apenas quem está decidido a achar o caern consegue fazê-lo. Uma forma de executá-lo é tecer uma rede ampla e complexa de cipós, cordas, cabos ou arames entre as copas das árvores ou rochas salientes. Cada septo tem suas variantes.',
    'Sabedoria + Ofícios',
    'A Dificuldade é 2 + o Valor do Caern. Em caso de sucesso, o rito acrescenta dois dados às tentativas de ocultar ou disfarçar o caern e impõe uma penalidade de dois dados a quem testaria para encontrá-lo por acaso. O efeito dura um mês lunar. Uma falha Brutal obriga a desmontar e refazer a rede ou a estrutura equivalente. Ninguém pode repetir o rito até passar um mês lunar.',
  ],
  passage: [
    'Antes de poderem ser chamados de Garou, os Parentes frequentemente realizam uma tarefa perigosa para provar a coragem, a honra e a sabedoria esperadas de um lobisomem. Poucos passam pelo rito sozinhos. A futura matilha costuma acompanhá-los e seus integrantes também podem ser novos na sociedade Garou. O mestre do rito envia o aspirante, ou a matilha inteira, atrás de um objetivo. O retorno é proibido até que o objetivo seja cumprido. Para o Narrador, isso pode servir de ponto de partida para a primeira sessão da crônica.',
  ],
  satire: [
    'O Rito de Sátira é uma canção, dança ou peça especial criada para ridicularizar um transgressor. Costuma ser encenado numa assembleia, com o alvo sentado à vista do septo. Como os Garou preservam vastas histórias orais, muitas vezes cheias de cor, a sátira será lembrada e transmitida durante anos. O lobisomem satirizado normalmente conserva seu Renome, mas o rito costuma servir de aviso a um Garou ou matilha prestes a receber a punição muito mais severa do Rito de Vergonha. Garou jovens às vezes lhe dão apelidos irreverentes.',
  ],
  'gathering-for-the-departed': [
    'Este rito homenageia quem morreu recentemente. Um Galliard ou um companheiro de matilha do falecido costuma conduzi-lo. Os detalhes variam muito conforme a região ou mesmo a matilha. Por exemplo, um mestre do rito dos Guardiões do Cervo reúne o septo para contar histórias, tanto ruidosas quanto heroicas, sobre o Garou caído. Já o Garou de maior Renome de um septo na Floresta de Hoia conduz uma cerimônia solene. Os participantes e os companheiros do falecido ficam nas encostas, com as caudas ao vento, e uivam seu orgulho e sua dor para encaminhá-lo, idealmente, a uma existência como espírito lendário.',
  ],
  accomplishment: [
    'O rito honra um lobisomem e reconhece as provações que o levaram à sua posição atual. Um ancião pode conduzir a homenagem, ou o próprio Garou pode contar seus feitos passados. Quem fala relata tudo o que o Garou fez para ganhar reconhecimento. Embora isso possa soar presunçoso para humanos, os Garou consideram apropriado que alguém se apresente assim numa reunião, desde que em observância ao rito. Quem discorda de uma alegação também tem oportunidade de falar durante o rito, sem temor de retaliação imediata.',
  ],
  'the-winter-wolf': [
    'Alguns lobisomens realizam esta cerimônia solene quando estão velhos ou feridos demais para lutar com seus companheiros. O Garou senta-se no centro da reunião da matilha e do septo. Os Galliards cantam seus feitos e sua vida e pedem aos espíritos que o acolham no próximo mundo. O homenageado então atravessa lentamente as fileiras dos Garou reunidos enquanto eles uivam um lamento semelhante ao da Reunião pelos Mortos. Em seguida, ele parte para um lugar isolado, onde põe fim à própria vida, geralmente com uma klaive. Raramente dois companheiros realizam o rito juntos e se matam simultaneamente em combate ritual. Logo após a morte do homenageado, a assembleia costuma realizar a Reunião pelos Mortos.',
  ],
};
export default translations;
