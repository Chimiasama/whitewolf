export interface WyrmtideGift {
  id: string;
  name: string;
  english: string;
  origin: 'native' | 'auspice';
  owner: string;
  totalRenown: number;
  renown: 'glory' | 'honor' | 'wisdom';
  cost: string;
  action: string;
  pool: string;
  duration: string;
  description: string;
  system: string;
  page: number;
  line: number;
}

export interface WyrmtideTalisman {
  id: string;
  name: string;
  english: string;
  dots: number;
  tainted: boolean;
  description: string;
  system: string;
  page: number;
  line: number;
}

export interface WyrmtideLoresheetLevel {
  level: number;
  name: string;
  description: string;
}

export interface WyrmtideLoresheet {
  id: string;
  name: string;
  english: string;
  description: string;
  adversaryNote?: string;
  levels: WyrmtideLoresheetLevel[];
  page: number;
  line: number;
}

export const W5_WYRMTIDE_GIFTS: WyrmtideGift[] = [
  {
    id: 'wyrmtide-shredding-skin',
    name: 'Rasgar a Pele',
    english: 'Shredding Skin',
    origin: 'native',
    owner: 'native',
    totalRenown: 1,
    renown: 'honor',
    cost: 'Gratuito (ver Sistema)',
    action: 'Livre',
    pool: '—',
    duration: '—',
    description:
      'Dilacerando a própria pele e rasgando a carne para revelar o monstro oculto sob ela, o Garou alimenta suas transformações por meio da dor e do sacrifício em vez de gastar preciosa Fúria. Este Dom é ensinado por um espírito da dor.',
    system:
      'Sempre que o Garou precisar fazer uma ou mais checagens de Fúria para alimentar uma transformação, ele pode optar por sacrificar níveis de Vitalidade Superficial na proporção de um para um (não é permitido combinar Vitalidade e Fúria). A dor causada por esses ferimentos não restaura Fúria.',
    page: 29,
    line: 1454,
  },
  {
    id: 'wyrmtide-bite-of-the-lycan',
    name: 'Mordida do Licantropo',
    english: 'Bite of the Lycan',
    origin: 'native',
    owner: 'native',
    totalRenown: 4,
    renown: 'glory',
    cost: '1 checagem de Fúria',
    action: 'Livre',
    pool: 'Manipulação + Glória vs. Autocontrole + Determinação',
    duration: 'Uma noite por ponto de margem',
    description:
      'Não faltam mitos sobre o poder da mordida de um lobisomem, muitos sugerindo que ela transforma um humano comum em uma fera espumante — este Dom provavelmente inspirou parte dessas histórias. Após a mordida do Garou, a vítima humana cede aos seus impulsos mais baixos e fica selvagem, embora nenhuma mudança física ocorra. Pode ser usado em qualquer forma e é ensinado por espíritos ligados a veneno ou escuridão, como espíritos-serpente, espíritos-morcego ou até mesmo Banes.',
    system:
      'Após uma mordida bem-sucedida, faça um teste do Dom contra Autocontrole + Determinação da vítima; os efeitos duram uma noite por ponto de margem de sucesso. Uma vez mordido, o humano é tomado por seus impulsos mais sombrios: na primeira noite fica constantemente irado, afastando quem está à sua volta; na segunda noite torna-se violento à menor provocação; e na terceira noite perde qualquer inibição, plenamente disposto a matar se surgir a oportunidade.',
    page: 29,
    line: 1471,
  },
  {
    id: 'wyrmtide-urban-hunter',
    name: 'Caçador Urbano',
    english: 'Urban Hunter',
    origin: 'native',
    owner: 'native',
    totalRenown: 4,
    renown: 'wisdom',
    cost: '1 Força de Vontade',
    action: 'Menor',
    pool: '—',
    duration: 'Uma cena',
    description:
      'Alguns Garou aprendem os caminhos da cidade, deleitando-se em caçar a presa mais perigosa. Este Dom é ensinado por espíritos Elementais e por Banes Ooralath ou Espreitadores (Scryers).',
    system:
      'O Garou nomeia sua presa ao ativar este Dom. Em seguida, soma metade de sua Sabedoria (arredondada para cima) a todas as paradas de dados para rastrear, notar, perseguir e emboscar a presa, enquanto ela estiver em um ambiente urbano.',
    page: 30,
    line: 1498,
  },
  {
    id: 'wyrmtide-corrupted-memories',
    name: 'Memórias Corrompidas',
    english: 'Corrupted Memories',
    origin: 'auspice',
    owner: 'ragabash',
    totalRenown: 2,
    renown: 'wisdom',
    cost: '1 Força de Vontade',
    action: 'Livre',
    pool: 'Inteligência + Sabedoria vs. Raciocínio + Determinação',
    duration: 'Uma cena',
    description:
      'Com este Dom, o Garou preserva o Véu apagando a si mesmo das memórias de um alvo. O poder tem má reputação, pois inúmeros ragabash imprudentes o usaram para escapar de apuros, alimentando a perigosa sensação de que vivem livres de consequências.',
    system:
      'Faça um teste resistido contra Raciocínio + Determinação da vítima. Em caso de sucesso, o alvo lembra de tudo o que aconteceu na cena anterior, mas toda lembrança do ragabash é substituída pela identidade de outra pessoa, escolhida no momento da ativação. Afeta apenas humanos sem experiência ou conhecimento sobre os Garou. O Narrador pode fazer o teste em segredo para que o personagem não saiba se o alvo se lembra dele.',
    page: 30,
    line: 1515,
  },
  {
    id: 'wyrmtide-cutting-words',
    name: 'Palavras Cortantes',
    english: 'Cutting Words',
    origin: 'auspice',
    owner: 'galliard',
    totalRenown: 2,
    renown: 'honor',
    cost: '1 checagem de Fúria',
    action: 'Livre',
    pool: 'Manipulação + Honra vs. Autocontrole + Inteligência',
    duration: 'Um turno por ponto de margem',
    description:
      'A eloquência do galliard assume um rumo sinistro enquanto sua conversa direciona espíritos de lembranças dolorosas e confusão para atacar a mente do alvo. A angústia mental resultante faz a vítima sangrar visivelmente pelo nariz, ouvidos e olhos enquanto luta para manter uma conversa coerente. Este Dom é ensinado por espíritos de doença e enfermidade.',
    system:
      'O Garou precisa estar em conversa direta com o alvo antes de testar contra Autocontrole + Inteligência. Em caso de sucesso, a vítima sofre Penalidade (Impairment) em paradas Sociais e Mentais por um número de turnos igual à margem. O sangramento parece dramático e atrai atenção indesejada no ambiente errado, mas só causa dano em um resultado Brutal — nesse caso, a vítima também sofre um nível de dano Superficial na Vitalidade. A conversa em si não soa abertamente maliciosa, mas observadores com percepção sobrenatural podem notar algo errado (os sucessos rolados definem a Dificuldade para detectar o uso do Dom).',
    page: 30,
    line: 1541,
  },
  {
    id: 'wyrmtide-hungry-teeth',
    name: 'Dentes Famintos',
    english: 'Hungry Teeth',
    origin: 'auspice',
    owner: 'theurge',
    totalRenown: 2,
    renown: 'wisdom',
    cost: 'Gratuito / 1 checagem de Fúria',
    action: 'Livre / Menor',
    pool: '—',
    duration: 'Uma cena',
    description:
      'Os dentes do Garou parecem inalterados no mundo mundano, mas surgem ainda mais afiados e cruéis na Umbra. Eles rasgam espíritos com maior facilidade, permitindo ao Garou absorver parte da essência espiritual. Um espírito da fome ou uma matilha necrófaga ensina este Dom.',
    system:
      'Este Dom é gratuito e instantâneo na forma crinos. O Garou soma metade de sua Sabedoria (arredondada para cima) ao dano de ataques de mordida contra espíritos na Umbra, ou ganha um dado extra contra espíritos e fomori no mundo mundano. Se matar um oponente sobrenatural enquanto o Dom estiver ativo na cena, recupera um ponto de Força de Vontade Superficial — o Narrador pode permitir recuperar Força de Vontade Agravada se a entidade for suficientemente poderosa.',
    page: 30,
    line: 1571,
  },
  {
    id: 'wyrmtide-wyrm-speech',
    name: 'Fala da Wyrm',
    english: 'Wyrm-Speech',
    origin: 'auspice',
    owner: 'philodox',
    totalRenown: 3,
    renown: 'glory',
    cost: '1 checagem de Fúria',
    action: 'Completa',
    pool: 'Carisma + Glória vs. Autocontrole + Determinação',
    duration: 'Conforme o dano infligido',
    description:
      'Nomes têm poder. Com este Dom, o philodox transforma a própria voz em arma, dilacerando um espírito como nos tempos primordiais em que falar era dar forma às entidades da Umbra. Hoje, porém, essa habilidade está degenerada, servindo apenas para ferir e rasgar o nome do espírito sem sequer compreendê-lo. Ensinado por espíritos Sem Nome, além de Drattosi e Massas Cinzentas.',
    system:
      'Soltando um rugido alto ou cântico nefasto, o Garou ataca o nome verdadeiro de um espírito ou criatura. A maioria resiste com Autocontrole + Determinação, mas em combate qualquer parada de Conflito pode ser usada para resistir. O alvo sofre dano Superficial em Vitalidade ou Força de Vontade igual à margem de sucesso (à escolha do usuário). Cada par de 10 (crítico) pode converter um desses níveis em dano Agravado, além de contar para a margem. O Dom também pode visar e destruir Talismãs (Dificuldade 2 + custo do Talismã ou Talen): em sucesso, fica inerte pelo resto da história; com crítico ou margem ≥ 2, destrói um Talen; com crítico ou margem ≥ 4, destrói um Talismã.',
    page: 31,
    line: 1597,
  },
  {
    id: 'wyrmtide-mouth-full-of-teeth',
    name: 'Boca Cheia de Dentes',
    english: 'Mouth Full of Teeth',
    origin: 'auspice',
    owner: 'ahroun',
    totalRenown: 2,
    renown: 'glory',
    cost: '1 checagem de Fúria',
    action: 'Livre',
    pool: '—',
    duration: 'Uma cena ou até o bônus chegar a 0',
    description:
      'Os dentes do Garou se multiplicam, enchendo a boca de presas afiadas como navalhas — letais, porém frágeis e propensas a se partir ao morder. Ensinado por espíritos de tubarão, roedor ou morcego.',
    system:
      'Quando ativado, a mordida do Garou causa dano adicional igual à metade de sua Glória (arredondada para cima). A cada mordida desferida, o bônus de dano diminui em 1 até chegar a 0. Nesse ponto, o personagem não pode mais realizar ataques de mordida até descansar em sua forma natal.',
    page: 31,
    line: 1632,
  },
];

export const W5_WYRMTIDE_TALISMANS: WyrmtideTalisman[] = [
  {
    id: 'wyrmtide-heralds-horn',
    name: 'Trompa do Arauto',
    english: "Herald's Horn",
    dots: 3,
    tainted: false,
    description:
      'Diz-se que nos dias gloriosos da Nação essas grandes trompas de madeira faziam parte da panóplia das maiores matilhas a pisar sobre Gaia, usadas em investidas ousadas contra crias da Wyrm. Hoje restam poucas. São entalhadas na madeira de um toco morto mediante pacto com espíritos-gnu, espíritos-pássaro ou espíritos da camaradagem.',
    system:
      'Soprar a Trompa do Arauto permite que todos os membros da matilha do usuário saibam sua localização e o caminho mais rápido e seguro para encontrá-lo. Se um teste for necessário para chegar a tempo ou inteiro, os membros da matilha recebem +2 dados no teste. Custo de Antecedente: Talismã de 3 pontos.',
    page: 31,
    line: 1650,
  },
  {
    id: 'wyrmtide-hammer-of-king-brennus',
    name: 'Martelo do Rei Brennus',
    english: 'The Hammer of King Brennus',
    dots: 4,
    tainted: false,
    description:
      'Segundo a lenda, Brennus foi o último dos lendários Uivadores Brancos, uma outrora orgulhosa tribo hoje caída nas tentações da Espiral Negra. Ele lutou até o último suspiro contra os guerreiros recém-corrompidos de sua tribo. Embora seja um mistério se este martelo colossal realmente pertenceu a ele, sua antiguidade e poder inspiram terror nos remanescentes da tribo até hoje.',
    system:
      'Este antigo martelo de guerra é pesadíssimo: personagens com Força menor que 4 sofrem penalidade de −2 dados nos ataques. A arma causa +4 de dano, mas Dançarinos da Espiral Negra sofrem esse dano como Agravado e recebem penalidade de −2 dados em ataques ao lutar contra ela. Caso o portador perca uma batalha contra qualquer Dançarino — ou perca o próprio martelo —, deve fazer um teste de Harano com Dificuldade 2. Custo de Antecedente: Talismã de 4 pontos.',
    page: 32,
    line: 1676,
  },
  {
    id: 'wyrmtide-warm-stone',
    name: 'A Pedra Quente',
    english: 'The Warm Stone',
    dots: 3,
    tainted: true,
    description:
      'Encontrada em um campo de testes nucleares no Cazaquistão, a Pedra Quente é uma rocha comum do tamanho de um punho, sem arestas afiadas e morna ao toque. É altamente radioativa; exposição prolongada causa doença da radiação, câncer e provavelmente morte.',
    system:
      'A presença da Pedra Quente inibe o funcionamento de toda e qualquer cura, sobrenatural ou não. A regeneração natural dos Garou, Dons ou qualquer outra forma de recuperar Vitalidade simplesmente não funcionam se a Pedra estiver no mesmo cômodo. O efeito é automático. Custo de Antecedente: Talismã de 3 pontos.',
    page: 32,
    line: 1713,
  },
  {
    id: 'wyrmtide-killers-crown',
    name: 'A Coroa do Assassino',
    english: "The Killer's Crown",
    dots: 3,
    tainted: true,
    description:
      'Criada para disputas entre Dançarinos da Espiral Negra e membros do Culto de Fenris para celebrar o maior matador de todos e tornar mais fácil matar de novo. Trata-se de uma coroa grosseira e negra, como se soldada com sucata de ferro por mãos inábeis.',
    system:
      'O portador não pode perder o lobo: sempre mantém no mínimo 1 de Fúria, não importa quanta gaste. Para fins de dados de Fúria, sua Fúria efetiva é sempre considerada 2 pontos maior (até o máximo de 5). Remover a coroa é sangrento, pois seus espinhos penetram o crânio: retirá-la causa 3 níveis de dano Agravado e exige um teste bem-sucedido de Força + Medicina (Dificuldade 3 se outra pessoa arrancar, ou 4 se o próprio portador tentar). Custo de Antecedente: Talismã de 3 pontos.',
    page: 32,
    line: 1728,
  },
  {
    id: 'wyrmtide-iron-hatchet',
    name: 'A Machadinha de Ferro',
    english: 'The Iron Hatchet',
    dots: 2,
    tainted: true,
    description:
      'Um verdadeiro servo da Wyrm está sempre disposto a ferir a si mesmo para ferir o inimigo. A Machadinha de Ferro não tem lenda nem história: é apenas uma ferramenta usada por Dançarinos da Espiral Negra para retalhar a carne dos inimigos rasgando a própria pele no processo.',
    system:
      'A machadinha causa +2 de dano. Em um acerto bem-sucedido, o usuário pode gastar seus próprios níveis de Vitalidade (Superficial ou Agravada) para causar dano extra do mesmo tipo na proporção de um para um, até o máximo de 3 níveis extras. Custo de Antecedente: Talismã de 2 pontos.',
    page: 33,
    line: 1778,
  },
  {
    id: 'wyrmtide-bone-scourge',
    name: 'O Flagelo de Ossos',
    english: 'The Bone Scourge',
    dots: 3,
    tainted: true,
    description:
      'Arma empunhada pela filha predileta da Wyrm, a própria Zhyzhak. Segundo a lenda mais comum, é feito da pele e dos ossos de um poderoso Senhor das Sombras que se rendeu para salvar seu filho dos Dançarinos da Espiral Negra. É um longo chicote de couro negro cravejado de espinhos de osso.',
    system:
      'O Flagelo causa +3 de dano. Cada acerto bem-sucedido também inflige 1 nível de dano em Força de Vontade — ou 2 níveis se a vítima estiver agindo em defesa de sua família ou entes queridos. Custo de Antecedente: Talismã de 3 pontos.',
    page: 33,
    line: 1747,
  },
];

export const W5_WYRMTIDE_LORESHEETS: WyrmtideLoresheet[] = [
  {
    id: 'wyrmtide-tender-of-banes',
    name: 'Zelador de Banes',
    english: 'Tender of Banes',
    description:
      'Muitos Garou seguem a Litania à risca e combatem a Wyrm onde quer que ela prospere — mas destruir sempre o mesmo Bane esperando resultado diferente parece menos combate e mais insanidade. Comum entre o Conselho Fantasma, o papel de Zelador de Banes consiste em manter e vigiar os selos do Rito de Aprisionamento que mantêm Banes indestrutíveis encarcerados. Após a ruptura da Nação Garou e a perda de muitos anciões, inúmeros selos ficaram sem supervisão.',
    page: 35,
    line: 1800,
    levels: [
      {
        level: 1,
        name: 'Canário',
        description:
          'Reconhecer os sinais de um Bane próximo a um selo leva anos, mas você desenvolveu uma espécie de sexto sentido. Recebe +2 dados em testes de Investigação relativos a Banes.',
      },
      {
        level: 2,
        name: 'Mapa de um Zelador de Banes',
        description:
          'Você possui uma pele de coelho pintada com um mapa contendo as localizações de Banes aprisionados na região — o dono anterior lhe deixou tanto o mapa quanto o dever.',
      },
      {
        level: 3,
        name: 'Construtor de Celas',
        description:
          'Com conhecimento e tutela, você sabe preparar uma prisão adequada para um Bane. Uma vez por história, pode declarar um local ou objeto adequado para conter um Bane específico e somar +1 dado comum ao Rito de Aprisionamento usado nele.',
      },
      {
        level: 4,
        name: 'Rotina do Carcereiro',
        description:
          'Após passar tanto tempo perto do seu Bane prisioneiro, seus murmúrios sombrios tornaram-se um consolo estranho. Uma vez por história, gaste uma cena mantendo uma conversa (possivelmente unilateral) com o Bane e recupere Força de Vontade Agravada como se ele fosse uma Âncora (Touchstone).',
      },
      {
        level: 5,
        name: 'Sabedoria do Vazio',
        description:
          'Você guarda um Bane poderoso cujo vasto conhecimento proibido o tornou valioso demais para simplesmente manter calado; por isso ele foi preso sob juramento de lhe responder. Funciona como um Pacto Espiritual de 5 pontos, mas o espírito está preso atrás do selo. Uma vez por sessão, pode consultá-lo somando seu Poder a uma parada ligada a conhecimento — porém cada consulta sem um pagamento menor ou amuleto oferecido faz o Bane tentar escapar das amarras.',
      },
    ],
  },
  {
    id: 'wyrmtide-the-skinner',
    name: 'O Esfolador',
    english: 'The Skinner',
    description:
      'Há mais de cinquenta anos, lendas pelo mundo falam de um homem que veste uma colcha de retalhos de peles de Garou e replica perfeitamente as habilidades daqueles que esfolou. Alguns Luas Roubadas afirmam que foi O Esfolador quem os empurrou para esse caminho sombrio. Você o conhece porque já o encontrou — talvez tenha visto um companheiro morto, ou sobrevivido à lâmina dele com cicatrizes profundas e um rancor ainda maior.',
    adversaryNote:
      'Ao selecionar o primeiro Mérito desta Ficha de Conhecimento, você recebe O Esfolador como um Adversário de 3 pontos.',
    page: 36,
    line: 1876,
    levels: [
      {
        level: 1,
        name: 'Alerta Precoce',
        description:
          'Você está sintonizado aos sinais sonoros e visuais da presença d’O Esfolador. Nunca esquecerá olhos desalinhados na escuridão ou o som de lâminas raspando umas nas outras. Você sempre recebe +2 dados em testes de Prontidão (Awareness) para detectar emboscadas.',
      },
      {
        level: 2,
        name: 'Estudioso Estranho',
        description:
          'As lendas dizem que não há apenas peles de lobisomem costuradas no manto hediondo d’O Esfolador, mas também carne de outras criaturas da noite. Uma vez por sessão, ao enfrentar uma criatura sobrenatural que não seja Garou nem espírito, você pode usar seu conhecimento para ganhar +2 dados em um teste contra ela.',
      },
      {
        level: 3,
        name: 'Rede de Apoio',
        description:
          'Você mantém contato com pessoas cujas vidas foram despedaçadas pel’O Esfolador para que não fiquem sozinhas. Recebe Aliados (4 pontos), representando humanos atingidos indiretamente por ele; embora não conheçam todos os detalhes sobre a criatura, estão dispostos a ajudá-lo na caçada.',
      },
      {
        level: 4,
        name: 'Rasgar a Pele',
        description:
          'Seu ódio pel’O Esfolador se estende a outros Luas Roubadas. Uma vez por sessão, ao causar dano Agravado na Vitalidade de um Lua Roubada em conflito (em qualquer forma), ele fica impedido de mudar de forma — exceto voltar à forma humana — pelo resto da sessão.',
      },
      {
        level: 5,
        name: 'Perdição do Esfolador',
        description:
          'Por pacto, luta mortal ou pura sorte, você obteve uma arma capaz de destruir O Esfolador e seus iguais de uma vez por todas. Escolha uma arma corpo a corpo que possua: ela passa a causar dano Agravado na Vitalidade contra Luas Roubadas.',
      },
    ],
  },
  {
    id: 'wyrmtide-zhyzhak',
    name: 'Zhyzhak',
    english: 'Zhyzhak',
    description:
      'Batizada em alusão ao som de suas mandíbulas estalando após a Primeira Mudança, Zhyzhak é uma das guerreiras mais antigas e temíveis dos Dançarinos da Espiral Negra. Sua força em forma humana rasga Garou em forma crinos como papel, e seu chicote de couro cravejado de ossos derramou oceanos de sangue. Seja como adotado da linhagem Albrecht, sobrevivente de um massacre ou desafiante em busca da lenda, você lançou o desafio — e ela responderá antes do que imagina.',
    adversaryNote:
      'Ao selecionar o primeiro Mérito desta Ficha de Conhecimento, você recebe Zhyzhak como um Adversário de 5 pontos.',
    page: 37,
    line: 1957,
    levels: [
      {
        level: 1,
        name: 'Pele Mais Grossa',
        description:
          'Sua tolerância à dor suporta até o Talismã de Zhyzhak. Na forma homídea e sem armadura, você sempre tem 1 de armadura contra lâminas e armas dilacerantes: ao sofrer 1 ou mais pontos de dano Agravado de garras rivais, um deles é reduzido a Superficial. Não se acumula com armadura adicional.',
      },
      {
        level: 2,
        name: 'Usos Mais Letais',
        description:
          'Ao infligir a si mesmo 1 ponto de dano Agravado em Força de Vontade antes de uma rodada de conflito, qualquer arma improvisada que você empunhar causa dano Agravado na Vitalidade durante essa rodada.',
      },
      {
        level: 3,
        name: 'Conto de Vitória',
        description:
          'Você acumulou muitas vitórias — derrotar Zhyzhak será apenas a coroa da lenda. Uma vez por sessão, ao narrar um triunfo anterior enquanto executa uma ação que exija teste de Carisma, você pode somar +4 dados à parada.',
      },
      {
        level: 4,
        name: 'Físico à Altura',
        description:
          'Seus músculos e reflexos foram tão lapidados que até o monstro mal acompanha. Quando estiver fora da forma crinos em conflito físico contra lobisomens em forma crinos, eles sofrem penalidade de −2 dados em testes Físicos contra você, e a Dificuldade para evitar os ataques deles é reduzida em 1.',
      },
      {
        level: 5,
        name: 'Intruso do Destino',
        description:
          'Muitos Dançarinos da Espiral Negra creem que Zhyzhak está destinada a inaugurar uma era regida pela Wyrm. Uma vez por história, quando intervier em profecias ou destinos lançados sobre uma pessoa, lugar ou coisa, você pode impedir que se cumpram ou distorcê-los a seu favor. Quem criou a profecia saberá o que você fez.',
      },
    ],
  },
];

export const wyrmtideSourceUrl = (line: number) =>
  `https://github.com/Chimiasama/whitewolf/blob/main/docs/Werewolf5edWyrmtide#L${line}`;
