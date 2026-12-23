export const C20_BOOK_TITLE = 'Changeling: O Sonhar — Edição de 20º Aniversário';
export const C20_SOURCE_PATH = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Changeling20Ingles';

export function c20SourceUrl(line?: number): string {
  return line && line > 0 ? `${C20_SOURCE_PATH}#L${line}` : C20_SOURCE_PATH;
}

export interface C20SeemingDef {
  id: 'childling' | 'wilder' | 'grump';
  name: string;
  originalName: string;
  page: string;
  sourceLine: number;
  summary: string;
  description: string;
  temperNote: string;
  trigger: string;
  immunity: string;
  glamourBonus: number;
  willpowerBonus: number;
  playerChoice: boolean;
}

export interface C20LegacyDef {
  id: string;
  name: string;
  originalName: string;
  court: 'Seelie' | 'Unseelie';
  page: string;
  sourceLine: number;
  summary: string;
  description: string;
  quest: string;
  ban: string;
}

export interface C20BackgroundDef {
  id: string;
  name: string;
  originalName: string;
  page: string;
  sourceLine: number;
  poolable: boolean;
  description: string;
  levels: string[];
}

export interface C20RealmDef {
  id: string;
  name: string;
  originalName: string;
  modifier: boolean;
  page: string;
  sourceLine: number;
  description: string;
  levels: { name: string; description: string }[];
}

export const c20Attributes: Record<string, readonly string[]> = {
  Físicos: ['Força', 'Destreza', 'Vigor'],
  Sociais: ['Carisma', 'Manipulação', 'Aparência'],
  Mentais: ['Percepção', 'Inteligência', 'Raciocínio'],
};

export const c20Abilities: Record<string, readonly string[]> = {
  Talentos: [
    'Prontidão',
    'Esportes',
    'Briga',
    'Empatia',
    'Expressão',
    'Intimidação',
    'Tino',
    'Liderança',
    'Manha',
    'Lábia',
    'Talento de Passatempos',
  ],
  Perícias: [
    'Empatia com Animais',
    'Ofícios',
    'Condução',
    'Etiqueta',
    'Armas de Fogo',
    'Furto',
    'Armas Brancas',
    'Performance',
    'Furtividade',
    'Sobrevivência',
    'Ofício Profissional',
  ],
  Conhecimentos: [
    'Acadêmicos',
    'Computação',
    'Enigmas',
    'Grimório',
    'Investigação',
    'Direito',
    'Medicina',
    'Política',
    'Ciência',
    'Tecnologia',
    'Conhecimento Especializado',
  ],
};

export const c20AbilityNote = (name: string): string => {
  const map: Record<string, string> = {
    'Prontidão': 'Atenção natural ao ambiente e capacidade de perceber perigos, ruídos ou detalhes mesmo sem procurar ativamente.',
    'Esportes': 'Aptidão atlética geral: corrida, saltos, escalada, natação e esportes físicos.',
    'Briga': 'Combate desarmado, incluindo socos, chutes, agarrões e lutas de rua.',
    'Empatia': 'Capacidade de ler emoções, intenções e o estado de espírito de outras pessoas.',
    'Expressão': 'Clareza e impacto ao escrever, falar em público, debater ou transmitir ideias.',
    'Intimidação': 'Capacidade de impor respeito, medo ou obediência por presença, ameaças ou postura.',
    'Tino': 'No original Kenning: a percepção feérica que permite enxergar Glamour, truques, trilhas, quimeras e a natureza real dos Kithain.',
    'Liderança': 'Habilidade para inspirar, comandar e coordenar outras pessoas em situações comuns ou de crise.',
    'Manha': 'Conhecimento das ruas, códigos do submundo, contatos informais e como sobreviver em ambientes urbanos hostis.',
    'Lábia': 'Arte da dissimulação, persuasão velada, blefe e detecção de mentiras.',
    'Talento de Passatempos': 'Talento aberto para hobbies ou dons intuitivos específicos escolhidos pelo jogador (com aprovação do Narrador).',
    'Empatia com Animais': 'Entendimento, trato e comunicação intuitiva com animais.',
    'Ofícios': 'Trabalho manual, mecânico, artístico ou artesanal. Exige especialidade mesmo abaixo do nível 4.',
    'Condução': 'Habilidade para operar automóveis e outros veículos terrestres com segurança ou sob pressão.',
    'Etiqueta': 'Conhecimento dos protocolos sociais, boas maneiras e cerimônias tanto mortais quanto das cortes feéricas.',
    'Armas de Fogo': 'Uso, manutenção e disparo preciso de pistolas, rifles, espingardas e armas similares.',
    'Furto': 'No original Larceny: arrombamento, batedor de carteiras, desarmar fechaduras e furtos discretos.',
    'Armas Brancas': 'Combate com espadas, facas, lanças, clavas e demais armas corpo a corpo.',
    'Performance': 'Atuação, música, dança, canto e narrativa cênica. Exige especialidade mesmo abaixo do nível 4.',
    'Furtividade': 'Mover-se silenciosamente, esconder-se nas sombras e evitar detecção.',
    'Sobrevivência': 'Orientar-se na natureza, rastrear, conseguir alimento, abrigo e sobreviver em ambientes hostis.',
    'Ofício Profissional': 'Perícia aberta para profissões ou competências técnicas específicas não cobertas pela lista padrão.',
    'Acadêmicos': 'Formação em humanidades, história, literatura, filosofia e ciências sociais.',
    'Computação': 'Uso avançado de sistemas operacionais, redes, programação e invasão digital.',
    'Enigmas': 'Resolução de charadas, padrões ocultos, quebra-cabeças e mistérios lógicos.',
    'Grimório': 'No original Gremayre: conhecimento das tradições, histórias, leis, pactos, Cortes e mistérios do Sonhar e da sociedade Kithain.',
    'Investigação': 'Examinar pistas, entrevistar testemunhas, reconstruir cenas e solucionar crimes ou mistérios.',
    'Direito': 'Conhecimento das leis mortais, procedimentos judiciais e também de códigos legais tradicionais.',
    'Medicina': 'Primeiros socorros, anatomia, diagnóstico, tratamento de ferimentos e conhecimento farmacológico.',
    'Política': 'Compreensão das estruturas de poder, burocracias e intrigas mortais e feéricas.',
    'Ciência': 'Matemática e ciências naturais (química, biologia, física, astronomia). Exige especialidade.',
    'Tecnologia': 'Hardware, eletrônica, robótica, circuitos e reparos ou modificações em dispositivos modernos. Exige especialidade.',
    'Conhecimento Especializado': 'Conhecimento aberto para áreas intelectuais específicas aprovadas pelo Narrador (como Finanças, Teologia ou Demolições).',
  };
  return map[name] ?? 'Habilidade oficial de Changeling: O Sonhar (20º Aniversário).';
};

export const c20AttributeNote = (name: string): string => {
  const map: Record<string, string> = {
    'Força': 'Poder muscular bruto, capacidade de erguer peso, saltar e dano adicional em combate corpo a corpo.',
    'Destreza': 'Agilidade, velocidade de reação, coordenação motora, precisão e graça física.',
    'Vigor': 'Resistência física, tolerância à dor, saúde e capacidade de absorver dano.',
    'Carisma': 'Magnetismo pessoal, simpatia natural e habilidade de inspirar confiança.',
    'Manipulação': 'Capacidade de persuadir, negociar, influenciar ou induzir outros a agir segundo sua vontade.',
    'Aparência': 'Atratividade física, porte e impacto visual inicial. Sidhe Arcadianos recebem +2 de Aparência pela Herança Beleza Sobrenatural.',
    'Percepção': 'Agudeza dos sentidos e capacidade de notar detalhes, pistas e ameaças.',
    'Inteligência': 'Memória, raciocínio lógico, compreensão conceitual e capacidade de aprendizado.',
    'Raciocínio': 'Rapidez mental, improvisação e reação sob pressão ou perigo imediato.',
  };
  return map[name] ?? 'Atributo oficial de Changeling: O Sonhar (20º Aniversário).';
};

export const c20Seemings: C20SeemingDef[] = [
  {
    id: 'childling',
    name: 'Criança',
    originalName: 'Childling',
    page: 'pp. 84–85',
    sourceLine: 4315,
    summary: 'Enxerga o mundo com maravilhamento infantil e energia criativa inesgotável (+1 Glamour).',
    description:
      'A Criança é a alma rara e corajosa que ainda enxerga maravilha e encanto em tudo ao redor. Para ela, o mundo é um parque mágico cheio de aventura e mistério, o que a torna um verdadeiro ímã de Glamour e faz com que seja fortemente protegida pela comunidade feérica.\n\nNormalmente é o primeiro aspecto após a Crisálida, mas um changeling não está preso a uma progressão linear. Contudo, recusar-se a amadurecer traz riscos: Crianças são as mais propensas ao Delírio (Bedlam) e frequentemente enfrentam dificuldade para serem levadas a sério por outros Kithain, mesmo quando carregam memórias de vidas passadas.\n\nCrianças da Corte Seelie buscam beleza e positividade mesmo em ambientes áridos; as da Corte Unseelie podem agir sem medir consequências, colocando os próprios interesses e caprichos acima da segurança alheia.',
    temperNote: '+1 em Glamour na criação de personagem (Glamour inicial 5, Força de Vontade 4, Banalidade 3).',
    trigger: 'Arrisca ganhar Banalidade quando recusa uma ideia nova ou se torna descrente e avessa a riscos.',
    immunity: 'Falhar em superar a Banalidade de um alvo ao encantá-lo não aciona gatilho de Banalidade para Crianças.',
    glamourBonus: 1,
    willpowerBonus: 0,
    playerChoice: false,
  },
  {
    id: 'wilder',
    name: 'Jovem',
    originalName: 'Wilder',
    page: 'pp. 85–86',
    sourceLine: 4395,
    summary: 'Inquieto e destemido, vive entre o encanto e o mundo mortal em busca de aventuras (+1 Glamour ou +1 Força de Vontade).',
    description:
      'Os Jovens (Wilders) incorporam o espaço turbulento entre a inocência da Criança e a solidez do Ancião. Presos entre dois mundos, abraçam cada paixão, projeto ou jornada com intensidade máxima — mesmo quando a chama queima rápido demais.\n\nSão o grupo mais populoso da sociedade Kithain e veem a si mesmos como os protagonistas naturais da própria história, o que os leva a assumir riscos elevados em nome da glória, da arte, da descoberta ou da política feérica. Quando uma rotina começa a perder o mistério, muitos partem em busca da próxima aventura para manter a Banalidade à distância.\n\nJovens Seelie seguem grandes ideais e causas com entusiasmo impetuoso; Jovens Unseelie adoram desafiar convenções, empurrar limites e justificar cada travessura ou golpe de ousadia.',
    temperNote: '+1 em Glamour ou +1 em Força de Vontade na criação de personagem, à escolha do jogador.',
    trigger: 'Convida a Banalidade quando recusa uma oportunidade de aventura (exceto se já estiver em meio a uma aventura).',
    immunity: 'Não sofre gatilho de Banalidade por matar quimericamente changelings ou quimeras durante uma missão ou aventura.',
    glamourBonus: 0,
    willpowerBonus: 0,
    playerChoice: true,
  },
  {
    id: 'grump',
    name: 'Ancião',
    originalName: 'Grump',
    page: 'pp. 86–87',
    sourceLine: 4510,
    summary: 'Olha para o longo prazo, constrói alicerces duradouros e orienta os mais jovens (+1 Força de Vontade).',
    description:
      'Quando um changeling aceita que nenhum ser sensato pode manter a Banalidade afastada para sempre, costuma assumir o papel de Ancião (Grump). Prefere ser chamado de "barba-grisalha" e atua como líder, conselheiro e guardião das tradições para que os mais jovens mantenham o Sonhar vivo.\n\nMais pacientes e meticulosos que Crianças e Jovens, os Anciãos levam projetos até o fim e dominam as complexidades da etiqueta, da política das Casas e das estruturas mortais. Mesmo quando seu acesso ao Glamour diminui, ainda encontram beleza e propósito na preservação das Cortes, das artes e dos refúgios feéricos.\n\nAnciãos Seelie preservam sabedoria, galerias, bibliotecas e deveres corteses; Anciãos Unseelie tecem intrigas sutis nos bastidores e inflamam os Jovens para provocar mudanças sem expor a própria mão.',
    temperNote: '+1 em Força de Vontade na criação de personagem (Glamour inicial 4, Força de Vontade 5, Banalidade 3).',
    trigger: 'Arrisca ganhar Banalidade quando falha em prover uma necessidade essencial para alguém ou algo sob seus cuidados.',
    immunity: 'Pode permanecer indefinidamente perto de pessoas ou locais de alta Banalidade sem acumular Banalidade por exposição ambiental.',
    glamourBonus: 0,
    willpowerBonus: 1,
    playerChoice: false,
  },
];

export const c20Courts = [
  {
    id: 'Seelie',
    name: 'Corte Seelie',
    page: 'p. 156',
    sourceLine: 8680,
    description:
      'Associada ao vigor da primavera e ao calor do verão, a Corte Seelie tende a priorizar a comunidade, os juramentos, a harmonia e a preservação da ordem. Seus membros costumam seguir um Legado Seelie como primário, embora carreguem também um Legado Unseelie como contrapeso.\n\nPara os Unseelie, os Seelie parecem rígidos e inflexíveis; para si mesmos, servem ao bem maior e protegem o Sonhar e os mortais da ruína.',
  },
  {
    id: 'Unseelie',
    name: 'Corte Unseelie',
    page: 'p. 158',
    sourceLine: 8885,
    description:
      'Vibrante como a colheita de outono e indomável como a tempestade de inverno, a Corte Unseelie valoriza o individualismo apaixonado, a liberdade pessoal e a quebra de regras que sufocam o desejo. Seus membros seguem um Legado Unseelie como primário e mantêm um Legado Seelie como secundário.\n\nOs Seelie os veem como irresponsáveis ou traiçoeiros; os Unseelie acreditam que apenas seguem a verdade de seus corações e impedem que a sociedade estagne.',
  },
] as const;

export const c20Legacies: C20LegacyDef[] = [
  // 14 Seelie Legacies
  {
    id: 'bumpkin', name: 'Caipira', originalName: 'Bumpkin', court: 'Seelie', page: 'p. 156', sourceLine: 8688,
    summary: 'Bom senso e franqueza guiam seu caminho.',
    description: 'Sólido e prático, o Caipira se sente mais feliz resolvendo problemas concretos. Bom senso, pragmatismo e preparo são suas ferramentas; sua lógica direta redireciona qualquer conversa dispersa. O que mais o surpreende é perceber que quase ninguém pensa de forma tão objetiva.',
    quest: 'Recupere Força de Vontade quando superar uma adversidade com uma solução prática.',
    ban: 'Nunca deixe passar a oportunidade de usar lógica ou bom senso.',
  },
  {
    id: 'courtier', name: 'Cortesão', originalName: 'Courtier', court: 'Seelie', page: 'p. 156', sourceLine: 8698,
    summary: 'O turbilhão da política e da intriga o fascina.',
    description: 'Bailes, festas e reuniões da corte são o sangue do Cortesão. Fascinado por política e etiqueta como cola social entre pessoas distintas, usa sagacidade, charme e flerte oportuno para desarmar conflitos explosivos. Frequentemente atua como diplomata encarregado de preservar a ordem.',
    quest: 'Recupere Força de Vontade quando conseguir manter a paz e a harmonia social.',
    ban: 'Nunca cause desarmonia propositalmente.',
  },
  {
    id: 'crafter', name: 'Artesão', originalName: 'Crafter', court: 'Seelie', page: 'p. 156', sourceLine: 8707,
    summary: 'Criar algo do qual se orgulha incendeia seu coração.',
    description: 'Para o Artesão, o mundo está cheio de imperfeições clamando por mãos hábeis. Nada lhe traz maior alegria que transformar o inútil em indispensável. Está quase sempre envolvido em um projeto — mecânico, artístico ou até treinando alguém — e ama o resultado final acima do próprio processo.',
    quest: 'Recupere Força de Vontade quando construir algo feito para durar.',
    ban: 'Nunca perca a chance de melhorar algo com seu toque pessoal.',
  },
  {
    id: 'dandy', name: 'Dândi', originalName: 'Dandy', court: 'Seelie', page: 'p. 156', sourceLine: 8717,
    summary: 'Adora ditar tendências e atrair atenção.',
    description: 'O Dândi domina a etiqueta como meio para um fim. Plenamente consciente da hierarquia social e de seu lugar nela, busca sempre subir mais alto. Empunha fofoca e intriga como armas e ajuda inferiores quando isso faz sua própria estrela brilhar diante de quem realmente importa.',
    quest: 'Recupere Força de Vontade quando consolidar ou elevar sua posição social.',
    ban: 'Nunca deixe passar uma chance de se destacar ou impressionar um superior.',
  },
  {
    id: 'hermit', name: 'Eremita', originalName: 'Hermit', court: 'Seelie', page: 'p. 156', sourceLine: 8728,
    summary: 'Recluso por natureza, prefere ser deixado em paz.',
    description: 'Introspectivo e recluso, o Eremita se sente mais confortável com os próprios pensamentos. Não teme multidões, mas prefere ouvir e observar em silêncio, falando apenas quando solicitado ou quando possui uma percepção profunda e urgente. Por isso costuma ser tratado como um sábio de poucas palavras.',
    quest: 'Recupere Força de Vontade quando descobrir a solução de um problema por meio da introspecção.',
    ban: 'Nunca jogue conversa fora; imponha sua voz apenas quando tiver um discernimento único em situação grave.',
  },
  {
    id: 'orchid', name: 'Orquídea', originalName: 'Orchid', court: 'Seelie', page: 'pp. 156–157', sourceLine: 8738,
    summary: 'Pureza e delicadeza têm uma beleza própria.',
    description: 'Em casa, a Orquídea vive protegida e livre de sofrimento — mas as circunstâncias sempre a arrancam de sua zona de conforto. Desacostumada ao engano, tem dificuldade em distinguir mentiras de verdades, esconde seu verdadeiro eu e espera que um herói a proteja.',
    quest: 'Recupere Força de Vontade quando mantiver sua inocência e bem-estar intactos diante de uma situação assustadora.',
    ban: 'Nunca se revele nem confie em ninguém além de seus amigos mais próximos.',
  },
  {
    id: 'paladin', name: 'Paladino', originalName: 'Paladin', court: 'Seelie', page: 'p. 157', sourceLine: 8751,
    summary: 'Vive pelo desafio de provar sua habilidade.',
    description: 'Monstros para abater, adversários para enfrentar e causas para defender são a razão de viver do Paladino. Bravo e firme, busca constantemente desafios dignos e parte para o próximo assim que vence o anterior. Ficar ocioso, sem oposição que o defina, o deixa apático.',
    quest: 'Recupere Força de Vontade quando superar um obstáculo verdadeiramente desafiador.',
    ban: 'Nunca recuse um desafio justo.',
  },
  {
    id: 'panderer', name: 'Agradador', originalName: 'Panderer', court: 'Seelie', page: 'p. 157', sourceLine: 8763,
    summary: 'Fazer os outros felizes traz alegria genuína.',
    description: 'O Agradador deseja acima de tudo ver sorrisos nos rostos alheios. Trabalha incansavelmente nos bastidores para promover a alegria, preferindo agir com um toque sutil ou um empurrão discreto. Quem nota seus esforços pode confundi-lo com alguém submisso, mas seu prazer real é a felicidade silenciosa dos outros.',
    quest: 'Recupere Força de Vontade quando alguém alcançar felicidade graças aos seus esforços sem saber que você participou.',
    ban: 'Nunca faça algo propositalmente para deixar alguém infeliz.',
  },
  {
    id: 'regent', name: 'Regente', originalName: 'Regent', court: 'Seelie', page: 'pp. 157–158', sourceLine: 8777,
    summary: 'Alguns nascem para governar e sempre assumem o comando.',
    description: 'Encarnação da nobreza obrigada pelo dever, o Regente é metade juiz e metade legislador. Recompensa lealdade e mérito com a mesma justiça com que pune traição e desordem. Frequentemente se sente isolado sem iguais, mas jamais foge de suas responsabilidades.',
    quest: 'Recupere Força de Vontade quando uma situação for resolvida pela força de sua liderança.',
    ban: 'Nunca fuja do seu dever nem comprometa as leis pelas quais vive.',
  },
  {
    id: 'sage', name: 'Sábio', originalName: 'Sage', court: 'Seelie', page: 'p. 158', sourceLine: 8791,
    summary: 'Sabedoria é boa, mas é ainda melhor quando compartilhada.',
    description: 'O Sábio viajou muito, viveu bastante e acumulou valioso discernimento. Dedica-se à busca do conhecimento e à difusão da sabedoria. Não impõe conselhos a ninguém, mas para quem o procura oferece orientação, histórias e perguntas penetrantes.',
    quest: 'Recupere Força de Vontade quando alguém seguir seu conselho e tiver sucesso na tarefa.',
    ban: 'Nunca impeça o caminho escolhido por outra pessoa; cada um segue sua própria trilha rumo à sabedoria.',
  },
  {
    id: 'saint', name: 'Santo', originalName: 'Saint', court: 'Seelie', page: 'p. 158', sourceLine: 8801,
    summary: 'Busca aliviar o sofrimento alheio, mesmo a custo próprio.',
    description: 'O Santo sente a dor dos outros como se fosse sua e não hesita em doar tempo, dinheiro ou conforto para socorrer uma única alma necessitada. Aceita o papel de mártir se preciso e se expõe ao perigo, mas jamais arriscaria conscientemente o bem-estar de outra pessoa.',
    quest: 'Recupere Força de Vontade quando proteger alguém de um mal ou aliviar seu sofrimento.',
    ban: 'Nunca cause angústia ou dano a alguém conscientemente.',
  },
  {
    id: 'squire', name: 'Escudeiro', originalName: 'Squire', court: 'Seelie', page: 'p. 158', sourceLine: 8810,
    summary: 'Um braço direito exemplar que evita os holofotes.',
    description: 'Embora tão habilidoso quanto seu herói escolhido, o Escudeiro não busca glória nem reconhecimento, apenas a chance de ajudar a melhorar o mundo. É devotado ao herói que escolheu seguir e não considera nenhuma tarefa pequena demais se ela contribuir para a missão.',
    quest: 'Recupere Força de Vontade quando for vital para uma conquista sem levar o crédito por ela.',
    ban: 'Nunca contradiga nem sabote o seu herói.',
  },
  {
    id: 'troubadour', name: 'Trovador', originalName: 'Troubadour', court: 'Seelie', page: 'p. 158', sourceLine: 8819,
    summary: 'A vida é uma forma de arte e o amor é sua prática.',
    description: 'O Trovador persegue a beleza ideal em cada faceta da vida, pois acredita que somente na pureza da forma reside a verdade. Ama sem reservas, chora oceanos e arde em fúria quando ferido. Busca uma pessoa, lugar ou momento perfeito que revele o sentido da existência.',
    quest: 'Recupere Força de Vontade quando alcançar um objetivo em nome de um ideal elevado (amor, amizade, romance etc.).',
    ban: 'Nunca esconda seus sentimentos.',
  },
  {
    id: 'wayfarer', name: 'Andarilho', originalName: 'Wayfarer', court: 'Seelie', page: 'p. 158', sourceLine: 8829,
    summary: 'Por que ficar parado quando há tanto a ver lá fora?',
    description: 'Explorador incansável ou ladino encantador com um amor em cada porto, o Andarilho nunca permanece muito tempo no mesmo lugar. Impulsivo, age primeiro e pensa depois, metendo-se em situações impossíveis — mas sempre escapa por astúcia ou sorte rumo à próxima aventura.',
    quest: 'Recupere Força de Vontade quando sobreviver a uma situação realmente perigosa graças à própria esperteza.',
    ban: 'Nunca faça planos para o futuro.',
  },
  // 14 Unseelie Legacies
  {
    id: 'beast', name: 'Fera', originalName: 'Beast', court: 'Unseelie', page: 'p. 158', sourceLine: 8845,
    summary: 'Ninguém a desobedece duas vezes.',
    description: 'A Fera vive para conquistar seus inimigos. Para ela, todos se dividem entre os que se curvam e os que são destruídos por recusar. Não age apenas por fúria cega: sabe jogar o jogo longo e manipular adversários uns contra os outros até vê-los dançar conforme sua música.',
    quest: 'Recupere Força de Vontade quando eliminar uma oposição significativa aos seus objetivos.',
    ban: 'Nunca recue e nunca abra mão daquilo que lhe pertence.',
  },
  {
    id: 'fatalist', name: 'Fatalista', originalName: 'Fatalist', court: 'Unseelie', page: 'p. 158', sourceLine: 8854,
    summary: 'Nada importa; por que ninguém mais enxerga isso?',
    description: 'O Fatalista sabe que o mundo é profundamente falho e espera que tudo desmorone — mas não entra em pânico. Diferente de um pessimista comum, assiste à queda com calma mórbida e se diverte quando seus avisos de desastre se confirmam diante de quem não quis ouvir.',
    quest: 'Recupere Força de Vontade quando seus presságios ou alertas de fracasso se concretizarem.',
    ban: 'Nunca ria, exceto com amargura, sarcasmo ou prazer pelo infortúnio alheio.',
  },
  {
    id: 'fool', name: 'Bobo', originalName: 'Fool', court: 'Unseelie', page: 'pp. 158–159', sourceLine: 8865,
    summary: 'Não leve a vida a sério demais, aconteça o que acontecer.',
    description: 'O Bobo é o trapaceiro divino que ri por último e mais alto. Convencido de que não existe propósito maior governando o universo, não suporta arrogantes que acreditam ter um destino sagrado. Suas peças favoritas derrubam heróis de pedestais e os humilham em público.',
    quest: 'Recupere Força de Vontade quando esvaziar um ego inflado ou colocar um moralista arrogante em seu devido lugar.',
    ban: 'Nunca procure os "porquês" da vida; eles não existem.',
  },
  {
    id: 'grotesque', name: 'Grotesco', originalName: 'Grotesque', court: 'Unseelie', page: 'p. 159', sourceLine: 8877,
    summary: 'Ama a adrenalina de chocar e horrorizar os outros.',
    description: 'O Grotesco adora desafiar a sensibilidade da sociedade educada. Um rubor, um suspiro chocado ou uma repreensão severa são seus aplausos. Mestre do insulto e da provocação, nada lhe parece baixo demais quando o coloca no centro das atenções.',
    quest: 'Recupere Força de Vontade quando alguém perder a compostura ou hesitar por sua causa.',
    ban: 'Nunca se conforme voluntariamente às normas da sociedade educada.',
  },
  {
    id: 'knave', name: 'Velhaco', originalName: 'Knave', court: 'Unseelie', page: 'p. 159', sourceLine: 8886,
    summary: 'Empurra os outros ao limite para ver até onde eles vão.',
    description: 'Guia dos prazeres proibidos e desejos sombrios, o Velhaco encoraja, tenta ou engana seus alvos para que cedam a fantasias ocultas. Não corrompe apenas por diversão (embora se divirta muito), mas para revelar as criaturas selvagens escondidas no coração de todos.',
    quest: 'Recupere Força de Vontade quando convencer alguém a fazer algo a que se opunha e a pessoa gostar disso.',
    ban: 'Nunca proteja ninguém das duras verdades da vida.',
  },
  {
    id: 'outlaw', name: 'Fora da Lei', originalName: 'Outlaw', court: 'Unseelie', page: 'p. 159', sourceLine: 8895,
    summary: 'Regras servem apenas para atrapalhar o que você quer.',
    description: 'Pegue o que puder e não devolva nada. Para o Fora da Lei, o mundo é uma casa de bonecas cheia de autômatos iludidos pelas regras sociais. Toma o que deseja sem culpa, vendo na rebelião o ato supremo de liberdade contra uma opressão autoimposta.',
    quest: 'Recupere Força de Vontade quando cometer um ato egoísta que abale a ordem estabelecida.',
    ban: 'Nunca faça algo que ajude os outros mais do que ajuda a você mesmo.',
  },
  {
    id: 'pandora', name: 'Pandora', originalName: 'Pandora', court: 'Unseelie', page: 'p. 159', sourceLine: 8905,
    summary: 'Vive para desvendar segredos, mesmo os perigosos.',
    description: 'A Pandora simplesmente não consegue deixar nenhuma caixa fechada. Insaciavelmente curiosa, acredita que segredos sempre vêm à tona na pior hora e prefere revelá-los de imediato. Para ela, regras e proibições são apenas mais uma forma de segredo esperando para ser quebrado.',
    quest: 'Recupere Força de Vontade quando superar uma situação criada por fazer exatamente o que o alertaram para não fazer.',
    ban: 'Nunca guarde um segredo.',
  },
  {
    id: 'peacock', name: 'Pavão', originalName: 'Peacock', court: 'Unseelie', page: 'p. 159', sourceLine: 8916,
    summary: 'Contanto que todos saibam que você é o melhor, tudo bem.',
    description: 'O Pavão sabe que é o mais belo, inteligente e brilhante de todos — e exige que o mundo reconheça isso. Enquanto é coberto de elogios, mostra-se gentil; mas pobres dos rivais que ousem roubar seus holofotes. Pode até ser generoso, desde que isso lhe renda admiração pública.',
    quest: 'Recupere Força de Vontade quando provar de forma conclusiva que é o melhor em algo.',
    ban: 'Nunca admita falha ou erro.',
  },
  {
    id: 'rake', name: 'Libertino', originalName: 'Rake', court: 'Unseelie', page: 'p. 159', sourceLine: 8926,
    summary: 'Seus apetites nunca serão saciados, mas você adora tentar.',
    description: 'Hedonista avarento e acumulador decadente de tudo o que brilha, o Libertino se cerca de luxos, companhias belas e prazeres materiais. Nunca compartilha suas conquistas exceto para ostentar o próprio bom gosto, e desdenha de quem não possui seu talento para adquirir.',
    quest: 'Recupere Força de Vontade quando for bem-sucedido em uma busca por prazer.',
    ban: 'Nunca se desfaça de algo sem esperança de recompensa ou uma boa disputa.',
  },
  {
    id: 'riddler', name: 'Enigmista', originalName: 'Riddler', court: 'Unseelie', page: 'p. 159', sourceLine: 8938,
    summary: 'Sabedoria fácil não vale nada; por isso provoca e testa.',
    description: 'O Enigmista é um mistério ambulante. Todos buscam seus conselhos, mas ninguém entende exatamente o que ele quer dizer — porque tudo não passa de uma farsa elaborada. Duplos sentidos, linguagem arcana e mentiras diretas alimentam sua superioridade e escondem seu maior medo: ser desmascarado.',
    quest: 'Recupere Força de Vontade quando confundir ou despistar alguém.',
    ban: 'Nunca permita que alguém descubra a verdade sobre você ou suas origens.',
  },
  {
    id: 'ringleader', name: 'Cabecilha', originalName: 'Ringleader', court: 'Unseelie', page: 'p. 159', sourceLine: 8949,
    summary: 'Você é o chefe e faz questão de que todos saibam.',
    description: 'Entre seus subordinados, o domínio do Cabecilha é indiscutível. Com firmeza brutal, inspira submissão e lealdade, transformando quem sai da linha em exemplo do que não fazer. Seu grupo é uma arma afiada para promover sua própria agenda.',
    quest: 'Recupere Força de Vontade quando usar seus seguidores para alcançar seu objetivo.',
    ban: 'Nunca permita que alguém ameace sua organização ou seus planos.',
  },
  {
    id: 'rogue', name: 'Ladino', originalName: 'Rogue', court: 'Unseelie', page: 'pp. 159–160', sourceLine: 8960,
    summary: 'O caos é sua melodia favorita e adora tocá-la.',
    description: 'O Ladino não vê sentido em se esforçar quando há tantos trabalhadores dispostos a fazê-lo. Enquanto os outros suam, ele bate carteiras e segue o caminho de menor resistência. Quando o herói finalmente derrota a fera, o Ladino já reivindicou a recompensa.',
    quest: 'Recupere Força de Vontade quando conquistar algo que os outros acham que você não merece.',
    ban: 'Nunca escolha trabalho em vez de prazer.',
  },
  {
    id: 'savage', name: 'Selvagem', originalName: 'Savage', court: 'Unseelie', page: 'p. 160', sourceLine: 8972,
    summary: 'A ordem natural revela quem é realmente digno.',
    description: 'Predação, reprodução e as leis da selva movem o Selvagem. Seja numa floresta hostil ou na selva urbana, caça o que deseja e domina pelo combate. Etiqueta, arte e honra são apenas máscaras frágeis; o Selvagem arranca todo verniz civilizado para obedecer aos instintos primordiais.',
    quest: 'Recupere Força de Vontade quando, pela própria astúcia e força, vencer inimigos que se julgam culturalmente superiores.',
    ban: 'Nunca se entregue a tolices civilizadas.',
  },
  {
    id: 'wretch', name: 'Miserável', originalName: 'Wretch', court: 'Unseelie', page: 'p. 160', sourceLine: 8983,
    summary: 'Encontra conforto em ser o mais baixo dos baixos.',
    description: 'O Miserável é o pária que ninguém convida ou compreende. Ao contrário do que imaginam, não se odeia: despreza a presunção hipócrita dos falsos e sobretudo aqueles poucos que sentem pena dele. Seu prazer é punir aspirantes a salvadores que tentam usá-lo para se sentirem melhores.',
    quest: 'Recupere Força de Vontade quando outros o vilanizarem como inútil ou desistirem de tentar alcançá-lo.',
    ban: 'Nunca aceite elogios.',
  },
];

export const c20Backgrounds: C20BackgroundDef[] = [
  {
    id: 'chimera', name: 'Quimera', originalName: 'Chimera', page: 'p. 169', sourceLine: 9531, poolable: false,
    description: 'Abrange tanto itens quiméricos quanto companheiros quiméricos vivos (além da voile, que todo changeling já recebe na Crisálida). O jogador escolhe um ou ambos os aspectos — é possível possuir até 5 pontos em cada variação.\n\nItens quiméricos seguem os níveis de criação do Capítulo Sete (p. 317). Companheiros quiméricos são criados com pontos proporcionais à graduação (p. 320).',
    levels: [
      '• Item: lembrança quimérica básica (criação Básica). / Companheiro: bichinho quimérico simples (20 pontos).',
      '•• Item: concede benefício útil (criação Avançada). / Companheiro: semi-inteligente e capaz de se comunicar (25 pontos).',
      '••• Item: moderadamente poderoso (criação Complexa). / Companheiro: fala claramente e tem vontade própria (30 pontos).',
      '•••• Item: poderoso (criação Obra-Prima). / Companheiro: altamente inteligente e grande aliado (40 pontos).',
      '••••• Item: lendário (criação Lendária). / Companheiro: quimera ancestral ou poderosa, lenda por mérito próprio (60 pontos).',
    ],
  },
  {
    id: 'contacts', name: 'Contatos', originalName: 'Contacts', page: 'p. 169', sourceLine: 9583, poolable: true,
    description: 'Pessoas que fornecem informações e favores mediante troca ou promessa futura. Além dos contatos principais definidos pelo jogador, é possível acionar contatos menores testando Manipulação ou Raciocínio + Contatos (dificuldade 7); cada sucesso permite falar com um contato menor. Pode ser compartilhado pelo grupo (motley).',
    levels: [
      '• Um contato principal.',
      '•• Dois contatos principais.',
      '••• Três contatos principais.',
      '•••• Quatro contatos principais.',
      '••••• Cinco contatos principais.',
    ],
  },
  {
    id: 'dreamers', name: 'Sonhadores', originalName: 'Dreamers', page: 'p. 169', sourceLine: 9591, poolable: false,
    description: 'Mortais inspirados dos quais o changeling obtém Glamour por Devaneio (Reverie) ou Pilhagem (Ravaging). Cada ponto neste Antecedente concede um sucesso automático no teste inicial de Percepção + Tino ao iniciar um Devaneio com um desses Sonhadores.',
    levels: [
      '• Um Sonhador.',
      '•• Dois Sonhadores.',
      '••• Quatro Sonhadores.',
      '•••• Seis Sonhadores.',
      '••••• Oito Sonhadores.',
    ],
  },
  {
    id: 'holdings', name: 'Propriedades', originalName: 'Holdings', page: 'pp. 169–170', sourceLine: 9598, poolable: true,
    description: 'Representa o controle de um feudo (freehold) feérico e sua fogueira-guia (balefire). Fornece Glamour regular, mas exige manutenção anual e atrai rivais — nobres, plebeus ou invejosos. Pode ser compartilhado pelo motley (Backgrounds agrupados).',
    levels: [
      '• Centelha de feudo que produz 1 ponto de Glamour.',
      '•• Pequeno feudo que produz 2 pontos de Glamour.',
      '••• Feudo médio que produz 3 pontos de Glamour.',
      '•••• Grande feudo que produz 4 pontos de Glamour.',
      '••••• Feudo imenso que produz 5 pontos de Glamour.',
    ],
  },
  {
    id: 'mentor', name: 'Mentor', originalName: 'Mentor', page: 'p. 170', sourceLine: 9607, poolable: false,
    description: 'Um Kithain mais experiente que protegeu e instruiu o personagem após a Crisálida. Pode oferecer conselhos, proteção e contatos na sociedade feérica, mas às vezes exige tarefas ou serviços em troca.',
    levels: [
      '• Sincero, mas sabe pouco ou tem poucas conexões.',
      '•• Conhece informações ou pessoas dignas de nota.',
      '••• Guarda segredos relevantes e conhece changelings influentes.',
      '•••• Conhecimento extraordinário e acesso ao ouvido do Duque.',
      '••••• Conhece segredos do Sonhar e pode conseguir audiência com o Alto Rei.',
    ],
  },
  {
    id: 'remembrance', name: 'Recordação', originalName: 'Remembrance', page: 'p. 170', sourceLine: 9627, poolable: false,
    description: 'Conexão intuitiva com o Sonhar e com as vidas passadas do personagem através da Névoa. O jogador pode testar Inteligência + Recordação para lembrar detalhes (dificuldade 6 para fatos comuns, 8 para feudos perdidos desde o Despedaçar). Além disso, pode substituir uma Habilidade em qualquer teste mundano um número de vezes por história igual à graduação em Recordação.',
    levels: [
      '• Memórias nebulosas despertadas por gatilhos específicos.',
      '•• Informações precisas quando recebe um lembrete.',
      '••• Flashbacks relevantes mesmo sem lembrete.',
      '•••• Informações notáveis, incluindo grandes acontecimentos históricos.',
      '••••• Recorda claramente grandes trechos da própria história e vidas inteiras.',
    ],
  },
  {
    id: 'resources', name: 'Recursos', originalName: 'Resources', page: 'p. 170', sourceLine: 9604, poolable: true,
    description: 'Riqueza material, patrimônio e renda mensal no mundo mortal. Quanto mais alto, menos líquido tende a ser (ações, imóveis, negócios). Não possuir pontos não significa miséria absoluta — apenas que toda a renda cobre o básico. Pode ser compartilhado pelo motley.',
    levels: [
      '• Suficiente: moradia modesta de trabalhador se administrar bem o dinheiro.',
      '•• Moderado: classe média, com pequenas extravagâncias ocasionais.',
      '••• Confortável: membro proeminente da comunidade local com boa linha de crédito.',
      '•••• Rico: patrimônio superior ao da maioria dos pares, focado em ativos.',
      '••••• Extremamente Rico: o topo da pirâmide financeira, com bens globais.',
    ],
  },
  {
    id: 'retinue', name: 'Comitiva', originalName: 'Retinue', page: 'p. 170', sourceLine: 9642, poolable: true,
    description: 'Kinain, mortais encantados e servos fiéis (ou coagidos) que servem ao personagem. Cada integrante deve ser nomeado e descrito, pois não são carne de canhão descartável — maus tratos podem gerar traição. Pode ser compartilhado pelo motley.',
    levels: [
      '• Um membro na comitiva.',
      '•• Dois membros.',
      '••• Quatro membros.',
      '•••• Seis membros.',
      '••••• Dez membros.',
    ],
  },
  {
    id: 'title', name: 'Título', originalName: 'Title', page: 'p. 171', sourceLine: 9653, poolable: false,
    description: 'Posição na nobreza Kithain. Embora não garanta terras por si só, um título confere enorme peso social. Desde o Tratado da Concórdia, plebeus também podem receber títulos (especialmente escudeiros e cavaleiros) e, quando admitidos numa Casa Nobre, recebem a Dádiva e o Defeito dessa Casa.',
    levels: [
      '• Escudeiro ou escudeira.',
      '•• Cavaleiro ou dama.',
      '••• Barão ou baronesa.',
      '•••• Conde ou condessa.',
      '••••• Duque ou duquesa.',
    ],
  },
  {
    id: 'treasure', name: 'Tesouro', originalName: 'Treasures', page: 'p. 171', sourceLine: 9678, poolable: false,
    description: 'Um item mundano imbuído de Glamour que existe simultaneamente no mundo de Outono e no mundo quimérico, geralmente carregando o poder de uma Arte. Um changeling não pode se esquecer de si pela Banalidade enquanto segurar um Tesouro, e mortais ficam encantados ao tocá-lo.',
    levels: [
      '• Comum (nível 1 de uma Arte).',
      '•• Incomum (nível 2 de uma Arte).',
      '••• Raro (nível 3 de uma Arte).',
      '•••• Único (nível 4 de uma Arte).',
      '••••• Lendário (nível 5 de uma Arte).',
    ],
  },
];

export const c20Realms: C20RealmDef[] = [
  {
    id: 'actor', name: 'Ator', originalName: 'Actor', modifier: false, page: 'p. 233', sourceLine: 13186,
    description: 'Concede domínio sobre as pessoas do mundo de Outono: mortais comuns, encantados, Kinain, magos e Prodígios como vampiros e lobisomens (mas não os Kithain e demais feéricos).',
    levels: [
      { name: 'Amigo Verdadeiro', description: 'Alguém íntimo e confiável, com quem o changeling convive há bastante tempo (amigos, cônjuge, irmãos, filhos).' },
      { name: 'Contato Pessoal', description: 'Pessoas conhecidas pessoalmente com ao menos alguns minutos de interação e cujo nome o changeling conhece (chefe, colegas, vizinhos).' },
      { name: 'Rosto Familiar', description: 'Qualquer pessoa reconhecível em algum contexto prévio, mesmo sem saber o nome (âncora do jornal, policial da multa, motorista do ônibus).' },
      { name: 'Inimigo Declarado', description: 'Qualquer antagonista que tente conter, atacar, prejudicar ou humilhar o changeling, mesmo sem o ter conhecido antes.' },
      { name: 'Completo Estranho', description: 'Qualquer desconhecido total, desde que o changeling saiba a quem mira (não é possível mirar às cegas em "quem invadiu minha casa").' },
    ],
  },
  {
    id: 'fae', name: 'Fada', originalName: 'Fae', modifier: false, page: 'pp. 233–234', sourceLine: 13224,
    description: 'Concede poder sobre os filhos e criações do Sonhar: os Kithain, suas primas estranhas, quimeras e receptáculos de Glamour. É relativo ao povo feérico do conjurador (para Kithain, segue a ordem abaixo).',
    levels: [
      { name: 'Plebeu Vigoroso', description: 'A maioria dos Kithain não-Sidhe e Sidhe do Outono sem título.' },
      { name: 'Nobre Elevado', description: 'Nobreza Kithain, incluindo Sidhe Arcadianos e plebeus titulados (como cavaleiros troll).' },
      { name: 'Quimera Múltipla', description: 'Criaturas e objetos inteiramente quiméricos (exceto a voile de um changeling, considerada parte dele).' },
      { name: 'Gallain Elusivo', description: 'Feéricos estranhos fora dos Kithain (nunnehi, menehune, adhene, inanimae, thallain) e seres incorpóreos inexplicáveis como fantasmas e espíritos.' },
      { name: 'Dweomer de Glamour', description: 'Receptáculos de Glamour desperto: truques ativos, Tesouros, feudos, dross, trilhas fechadas e fogueiras-guia.' },
    ],
  },
  {
    id: 'nature', name: 'Natureza', originalName: 'Nature', modifier: false, page: 'pp. 234–235', sourceLine: 13266,
    description: 'Abrange os elementos brutos e forças da natureza em sentido clássico e holístico (não clínico).',
    levels: [
      { name: 'Elemento Básico', description: 'Manifestações inorgânicas e discretas dos quatro elementos clássicos (ar, terra, água, fogo). Para o ar, frequentemente exige o Reino Cena.' },
      { name: 'Matéria-Prima', description: 'Material orgânico sem vida, como madeira, papel, corda, cânhamo ou carne.' },
      { name: 'Floresta Verdejante', description: 'Plantas vivas, de flores em vasos e frutos frescos a grandes árvores.' },
      { name: 'Animal Feral', description: 'Animais vivos de qualquer porte. Pessoas transformadas em animais ainda respondem ao Reino da forma base (geralmente Ator ou Fada).' },
      { name: 'Fenômeno Natural', description: 'Padrões climáticos, erupções vulcânicas, terremotos, tempestades e bancos de névoa.' },
    ],
  },
  {
    id: 'prop', name: 'Objetos', originalName: 'Prop', modifier: false, page: 'p. 235', sourceLine: 13318,
    description: 'Governa itens trabalhados que não se enquadram na Natureza, incluindo metais refinados, plásticos e materiais compostos. Nunca, em nenhuma circunstância, afeta objetos feitos de ferro frio.',
    levels: [
      { name: 'Traje Ornamentado', description: 'Roupas, joias, tatuagens, maquiagem e adornos corporais.' },
      { name: 'Ferramenta Trabalhada', description: 'Objetos sem eletricidade e sem partes móveis (faca, espada, pé-de-cabra, caneca, moeda).' },
      { name: 'Dispositivo Mecânico', description: 'Objetos com partes móveis que não exigem combustível nem eletricidade (arma de fogo mecânica, bicicleta, porta, fechadura).' },
      { name: 'Máquina Complexa', description: 'Máquinas a combustível ou eletricidade de funcionamento fácil de compreender (carro, motosserra, torradeira, telefone).' },
      { name: 'Artefato Arcano', description: 'Dispositivos complexos ou eletrônicos delicados (TV, smartphone, computador, máquina de raio-X).' },
    ],
  },
  {
    id: 'scene', name: 'Cena', originalName: 'Scene', modifier: true, page: 'p. 235', sourceLine: 13358,
    description: 'Reino modificador: nunca pode ser usado sozinho, sempre em conjunto com Ator, Fada, Natureza ou Objetos. Amplia o efeito para abarcar todos os alvos relevantes numa área. Usar Cena sempre aumenta a dificuldade do truque em +1 e nunca altera a parada de dados.',
    levels: [
      { name: 'O Quarto', description: 'Uma área interna pequena, fechada e discreta (quarto, garagem, armário, galpão).' },
      { name: 'A Cabana', description: 'Uma pequena construção contígua (casa de um andar, cabana, trailer).' },
      { name: 'A Estrada Solitária', description: 'Uma rua, estrada, quarteirão ou trilha ao ar livre até onde a vista alcança (sem atingir o interior de edifícios).' },
      { name: 'O Vale', description: 'Um local aberto bem definido (parque, lago, floresta, colina). Pessoas dentro de construções ficam imunes.' },
      { name: 'O Castelo', description: 'Uma estrutura massiva ou conjunto intuitivo de prédios (castelo, prédio comercial, campus universitário, shopping, hotel).' },
    ],
  },
  {
    id: 'time', name: 'Tempo', originalName: 'Time', modifier: true, page: 'pp. 235–236', sourceLine: 13400,
    description: 'Reino modificador: nunca pode ser usado sozinho, sempre combinado a Ator, Fada, Natureza ou Objetos. Manipula duração, atraso e reativação de truques. Usar Tempo sempre aumenta a dificuldade do truque em +1 e nunca altera a parada de dados.',
    levels: [
      { name: 'Três Vezes', description: 'Triplica a duração do truque.' },
      { name: 'Areias Suspensas', description: 'Atrasa o efeito para ativar num momento escolhido no futuro (até um ano e um dia).' },
      { name: 'Gatilho do Destino', description: 'Suspende o truque até que ocorra um gatilho específico (exige os Reinos adequados ao alvo do gatilho).' },
      { name: 'Ecos Brilhantes', description: 'Quando o truque termina, reativa automaticamente uma segunda vez como se tivesse obtido apenas 1 sucesso (se o primeiro falhou, o eco também falha).' },
      { name: 'Renovação Gloriosa', description: 'Torna o truque sazonal, reativando-se em marcos significativos (equinócio, eclipse, aniversário) com intervalo bem maior que a duração.' },
    ],
  },
];

export const c20Thresholds = {
  musing: [
    'Inspirar Criatividade',
    'Criar Esperança',
    'Criar Amor',
    'Criar Calma',
    'Promover Confiança',
    'Ajudar os Necessitados',
    'Nutrir Sonhos',
  ],
  ravaging: [
    'Exaurir Criatividade',
    'Destruir Esperança',
    'Destruir Amor',
    'Criar Raiva',
    'Quebrar Confiança',
    'Explorar Dependência',
    'Destruir Ilusões',
  ],
} as const;

export const c20FreebieCosts = {
  attributes: 5,
  abilities: 2,
  arts: 5,
  realms: 2,
  backgrounds: 1,
  glamour: 3,
  willpower: 2,
} as const;

export const c20XpCosts = {
  attributes: { mult: 4, newCost: 0 },
  abilities: { mult: 2, newCost: 3 },
  arts: { mult: 4, newCost: 7 },
  realms: { mult: 3, newCost: 5 },
  willpower: { mult: 2, newCost: 0 },
  glamour: { mult: 3, newCost: 0 },
} as const;

export const c20HealthLevels = [
  { label: 'Escoriado', penalty: 0 },
  { label: 'Machucado', penalty: -1 },
  { label: 'Ferido', penalty: -1 },
  { label: 'Gravemente Ferido', penalty: -2 },
  { label: 'Espancado', penalty: -2 },
  { label: 'Aleijado', penalty: -5 },
  { label: 'Incapacitado', penalty: 0 },
] as const;

export const c20CoreRules: Record<string, { title: string; page: string; sourceLine: number; text: string }> = {
  'Criação de personagem': {
    title: 'Criação de personagem (C20)',
    page: 'pp. 144–149',
    sourceLine: 8194,
    text:
      'Etapa 1 — Conceito: escolha conceito, Kith, Corte (Seelie ou Unseelie), Legado Primário e Secundário, Aspecto (Criança, Jovem ou Ancião) e Casa Nobre (aplicável a Sidhe e a personagens com Título ou aprovação da mesa).\n\n' +
      'Etapa 2 — Atributos e Habilidades: priorize Físicos, Sociais e Mentais com 7/5/3 pontos (cada Atributo começa em 1). Priorize Talentos, Perícias e Conhecimentos com 13/9/5 pontos (máximo 3 antes dos pontos de bônus).\n\n' +
      'Etapa 3 — Vantagens: distribua 5 pontos em Antecedentes, 3 pontos em Artes e 5 pontos em Reinos.\n\n' +
      'Etapa 4 — Temperamentos: comece com Glamour 4, Força de Vontade 4 e Banalidade 3. Ajuste conforme o Aspecto: Criança (+1 Glamour), Jovem (+1 Glamour ou +1 Força de Vontade) e Ancião (+1 Força de Vontade).\n\n' +
      'Etapa 5 — Heranças e Fraquezas: registre bônus mecânicos de Kith e Casa (ex.: Beleza Sobrenatural do Sidhe Arcadiano +2 Aparência, Força e nível extra Escoriado do Troll). Heranças podem elevar Atributos acima de 5.\n\n' +
      'Etapa 6 — Pontos de bônus: gaste 15 pontos (mais até 7 oriundos de Defeitos) e escolha Qualidades e Defeitos opcionais.\n\n' +
      'Etapa 7 — Especialidades: defina especialidades para Atributos ou Habilidades de nível 4 ou maior (e sempre para Ofícios, Performance, Ciência e Tecnologia).\n\n' +
      'Etapa 8 — Limiar e Antítese: defina seu Limiar de Inspiração/Pilhagem e sua Antítese pessoal.',
  },
  'Pontos de bônus': {
    title: 'Pontos de bônus (Freebie Points)',
    page: 'pp. 144–145, 148, 153',
    sourceLine: 8270,
    text:
      'Todo changeling inicial recebe 15 pontos de bônus para personalizar a ficha após a distribuição básica.\n\n' +
      '• Atributo: 5 pontos por círculo\n' +
      '• Arte: 5 pontos por círculo\n' +
      '• Glamour: 3 pontos por círculo\n' +
      '• Habilidade: 2 pontos por círculo\n' +
      '• Reino: 2 pontos por círculo\n' +
      '• Força de Vontade: 2 pontos por círculo\n' +
      '• Antecedente: 1 ponto por círculo\n' +
      '• Qualidade: custo indicado no traço\n' +
      '• Defeito: concede o valor indicado em pontos extras (máximo de 7 pontos de Defeitos somados ao saldo).',
  },
  'Experiência': {
    title: 'Custos de Experiência (C20)',
    page: 'pp. 175–176',
    sourceLine: 9892,
    text:
      'Ao final de cada capítulo ou história, o Narrador concede XP (em geral 1 a 5 pontos por sessão). Nenhum traço pode subir mais de 1 ponto durante a mesma história, e aprender Habilidades, Artes ou Reinos novos exige estudo ou tutoria.\n\n' +
      '• Atributo: nível atual × 4\n' +
      '• Habilidade: nível atual × 2 (Nova Habilidade: 3)\n' +
      '• Arte: nível atual × 4 (Nova Arte: 7)\n' +
      '• Reino: nível atual × 3 (Novo Reino: 5)\n' +
      '• Força de Vontade: nível atual × 2\n' +
      '• Glamour: nível atual × 3\n' +
      '• Antecedentes não são comprados com XP (variam via interpretação).',
  },
  'Truques e Encenações': {
    title: 'Truques (Cantrips) e Encenações (Bunks)',
    page: 'pp. 193–196',
    sourceLine: 10940,
    text:
      'Na C20, cada truque combina uma Arte (o que a magia faz) e um ou mais Reinos (quem ou o que é afetado).\n\n' +
      'Parada de dados: Arte + o menor Reino primário usado (Ator, Fada, Natureza ou Objetos). Os Reinos modificadores (Cena e Tempo) não alteram a parada de dados, mas cada um aumenta a dificuldade em +1.\n\n' +
      'Custo de Glamour: truques Quiméricos custam 0 Glamour; truques Wyrd custam 1 Glamour. "Trapacear" um Reino que o personagem não possui (ou em nível insuficiente) custa +1 Glamour por Reino faltante.\n\n' +
      'Dificuldade base: 8. Modificadores principais:\n' +
      '• Banalidade do alvo ou do local maior que 7: +1\n' +
      '• Usar Reino Cena ou Reino Tempo: +1 cada\n' +
      '• Alvo com Título maior sem consentimento: +1\n' +
      '• Encenação (Bunk): −1 a −5\n' +
      '• Usar o Reino de Afinidade do Kith: −1\n' +
      '• Dentro de um feudo (freehold): −1\n' +
      '• Alvo mortal encantado ou Kinain: −1\n' +
      '• Substituir voluntariamente pelo menos 3 dados por Dados de Pesadelo: −1.',
  },
  'Desencadeamento': {
    title: 'Desencadeamento (Unleashing)',
    page: 'pp. 196–197',
    sourceLine: 11029,
    text:
      'Desencadear permite forçar um torrente bruto do Sonhar por meio de uma Arte conhecida, ignorando completamente os Reinos.\n\n' +
      'Custo: 2 pontos de Glamour e +1 ponto no índice de Pesadelo (Nightmare).\n' +
      'Rolagem: Glamour + Pesadelo, dificuldade 7.\n\n' +
      '• Falha crítica: o Sonhar transborda sem controle por 1 turno, você ganha um Desequilíbrio (Imbalance), sofre gatilho de Banalidade e não pode gastar Glamour nem usar Artes pelo resto da cena.\n' +
      '• Falha: não consegue desencadear, sofre gatilho de Banalidade e fica impedido de usar essa Arte pelo resto da cena.\n' +
      '• Sucessos iguais ou menores que o nível da Arte: sucesso controlado! O Wyrd é invocado automaticamente por turnos iguais ao Glamour (1 Força de Vontade estende pela cena inteira) e o jogador descreve o efeito.\n' +
      '• Mais sucessos que o nível da Arte: perda de controle! A intenção se realiza de modo distorcido ou perigoso, você ganha +1 Pesadelo, o Wyrd dura toda a cena e o Narrador descreve a complicação.',
  },
  'Força de Vontade': {
    title: 'Força de Vontade',
    page: 'p. 172',
    sourceLine: 9724,
    text:
      'Mede a determinação e o autocontrole do changeling. Começa em 4 (ajustada pelo Aspecto e por pontos de bônus; máximo 10). Os círculos representam o valor permanente; os quadrados acompanham a reserva temporária.\n\n' +
      'Usos principais: sucesso automático, resistir a compulsões, dissipar o Delírio (Bedlam) e ignorar penalidades de ferimento.\n' +
      'Recuperação: cumprir a Busca (Quest) do Legado primário (até 5 pontos, a critério do Narrador), dormir com sonhos tranquilos (+1) ou encerrar uma história. Se a reserva zerar, pode queimar 1 ponto permanente para restaurar pontos temporários iguais ao novo valor permanente.',
  },
  'Glamour': {
    title: 'Glamour',
    page: 'pp. 172–173',
    sourceLine: 9741,
    text:
      'Representa o elo vivo com o Sonhar e a energia mágica bruta. Começa em 4 (ajustado pelo Aspecto e pontos de bônus; máximo 10). Usado para truques Wyrd, Desencadeamentos, invocar o Wyrd, encantar mortais e selar juramentos.\n\n' +
      'Cinco caminhos de epifania para recuperar Glamour:\n' +
      '• Regozijo (Revelry): agir segundo a própria natureza do Kith.\n' +
      '• Devaneio (Reverie): inspirar mortais a grandes feitos criativos.\n' +
      '• Arrebatamento (Rapture): unir as metades humana e feérica em profunda inspiração.\n' +
      '• Pilhagem (Ravaging): assalto psíquico que força o Glamour de um mortal.\n' +
      '• Rapsódia (Rhapsody): prática proibida que consome toda a criatividade futura do mortal num último estouro.',
  },
  'Banalidade': {
    title: 'Banalidade',
    page: 'pp. 173–174',
    sourceLine: 9780,
    text:
      'Mede o peso da descrença e da apatia do mundo de Outono sobre a alma feérica. Todos começam com Banalidade 3. Ao sofrer um gatilho (incluindo sua Antítese, quebrar um juramento ou empunhar ferro frio), teste Glamour (dificuldade 8): em caso de falha ganha 1 ponto temporário de Banalidade (em falha crítica, 1 por dado "1"). Ao ultrapassar 10 pontos temporários, zera a reserva e ganha 1 círculo permanente.\n\n' +
      'Remoção: sempre que ganhar 1 ponto de Glamour, pode gastá-lo imediatamente para remover 1 ponto temporário de Banalidade. Para remover círculos permanentes, é necessário jurar e cumprir uma Missão de Feito, de Inspiração ou do Sonhar.',
  },
  'Vitalidade': {
    title: 'Vitalidade (Mundana e Quimérica)',
    page: 'pp. 174–175',
    sourceLine: 9852,
    text:
      'Changelings acompanham dano mundano e dano quimérico separadamente, sofrendo apenas a maior penalidade de ferimento ativa entre as duas trilhas:\n\n' +
      '• Escoriado (0)\n' +
      '• Machucado (−1)\n' +
      '• Ferido (−1)\n' +
      '• Gravemente Ferido (−2): anda, mas não corre\n' +
      '• Espancado (−2): mal consegue mancar\n' +
      '• Aleijado (−5): só consegue se arrastar\n' +
      '• Incapacitado: inconsciente.\n\n' +
      'Trolls (pela Herança Físico Titânico) e personagens com a Qualidade Corpo Grande recebem níveis adicionais de Escoriado.',
  },
  'Limiar e Antítese': {
    title: 'Limiar e Antítese',
    page: 'pp. 148, 174',
    sourceLine: 8250,
    text:
      'O Limiar (Threshold) descreve como o changeling extrai Glamour de mortais por Inspiração (Musing) ou Pilhagem (Ravaging).\n\n' +
      'A Antítese é um gatilho único e pessoal que contraria a essência do personagem. Sempre que ele entra em contato direto com sua Antítese, sofre um teste de Banalidade. Pode mudar se o Aspecto do personagem mudar.',
  },
};
