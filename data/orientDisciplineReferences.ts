// Portuguese reading notes keyed to the core book's printed pages, not supplement powers.
type DisciplineReference = {
  pages: string;
  lines: number;
  levels: readonly string[];
};

export const orientDisciplines: Readonly<Partial<Record<string, DisciplineReference>>> = {
  'Shintai do Sangue': { pages: '109–112', lines: 8438, levels: [
    'Permeação — redistribui o próprio sangue para inchar ou comprimir o corpo, alterar traços e passar por aberturas estreitas.',
    'Atemi do Sangue — um toque interfere na circulação e no fluxo de Chi do alvo.',
    'Fluir como Sangue — dispersa Chi pelo corpo para ficar sobrenaturalmente difícil de atingir.',
    'Chicote de Sangue — cria um chicote de sangue que o vampiro pode usar como arma.',
    'Despertar do Sangue — projeta sangue carregado de Chi para imobilizar espíritos, que se solidificam no mundo material.',
  ] },
  'Shintai dos Ossos': { pages: '112–113', lines: 8597, levels: [
    'Pele de Cadáver — usa Yin para ganhar níveis temporários de Vitalidade Escoriado.',
    'Cadáver do Tigre Branco — deixa o corpo transparente. Roupas e objetos precisam de Yin adicional para se ocultar da mesma forma.',
    'Obediência dos Ossos — molda o próprio esqueleto em garras, lâminas, armadura, chaves e outras formas.',
    'Nuvem dos Cinco Venenos — expele uma nuvem de energia Yin nociva.',
    'Ch’ing Shih — assume uma forma cadavérica que amplia as capacidades do corpo morto-vivo.',
  ] },
  'Shintai do Jade': { pages: '113–115', lines: 8723, levels: [
    'Subir sobre as Costas do Dragão — ancora o vampiro ao chão para resistir a empurrões e quedas.',
    'Caminhar sobre a Cauda do Dragão — permite caminhar sobre superfícies que normalmente não sustentariam o vampiro.',
    'Apaziguar o Dragão da Terra — usa o Chi para atravessar obstáculos sólidos ou alterar a relação do corpo com a terra.',
    'Dominando o Sopro do Dragão — permite voar seguindo as correntes locais de Chi.',
    'Servo de Jade do Personagem Venerável — reveste o corpo de jade e canaliza as propriedades de um dos cinco elementos.',
  ] },
  'Shintai da Carne': { pages: '115–118', lines: 8877, levels: [
    'Pescoço Longo — estende o pescoço e os membros a distâncias sobrenaturais.',
    'Separar Membro — destaca e controla uma parte do corpo à distância.',
    'Nuvem de Lótus — exala uma nuvem que afeta as pessoas expostas a ela.',
    'Pelesit — transforma uma parte separada do próprio corpo em um servo.',
    'Dez Mil Formas — remodela o corpo para assumir outra aparência e, com Chi adicional, acrescentar membros ou asas.',
  ] },
  'Shintai da Chama-Fantasma': { pages: '118–119', lines: 9041, levels: [
    'Rosto Goblin — reveste o rosto de chama-fantasma e cria uma aparência aterrorizante.',
    'Chama-Fantasma — conjura uma pequena luz de Yin ou Yang.',
    'Formas Fantasmas — dá à chama-fantasma formas que podem se mover e ser manipuladas.',
    'Queimadura Fantasma — expele uma rajada de chama. A de Yang queima o corpo. A de Yin afeta espíritos e corrói a Força de Vontade de alvos materiais.',
    'Lanterna Fantasma — envolve o corpo em chamas de Yin ou Yang.',
  ] },
  Equilíbrio: { pages: '101–102', lines: 7698, levels: [
    'Dominando o Fluxo — após três turnos de concentração e um ponto de Força de Vontade, testa Inteligência + Meditação (dificuldade 8). Cada sucesso converte um ponto de Chi temporário em seu oposto.',
    'Ajustar o Equilíbrio — altera o Chi temporário de outro Kuei-jin pelo toque. Pode agravar ou aliviar um desequilíbrio.',
    'Mudar o Equilíbrio — sintoniza o próprio corpo com Yin ou Yang para modificar o fluxo de Chi.',
    'Interromper o Chi — interrompe pelo toque o fluxo de Chi do alvo, provocando espasmos ou até paralisia.',
    'Domínio do Chi — permite dispersar Chi do alvo ou corrompê-lo. O alvo com Equilíbrio pode resistir.',
  ] },
  'Prana Yang': { pages: '105–106', lines: 8003, levels: [
    'Princípio do Movimento — anima o corpo morto com Yang para simular funções de um corpo vivo.',
    'Manto Yang — manifesta a essência Yang e permite interagir com espíritos ou canalizar energia por objetos de madeira.',
    'Dança do Dragão — ignora penalidades por ferimentos e permite somar sucessos de certos ataques corpo a corpo à parada de dano.',
    'Manto Yang Óctuplo — molda a aura Yang para concentrar sua força ou difundi-la como uma ilusão.',
    'Semblante da Rainha Escarlate — assume uma forma espiritual e atravessa para o Mundo Yang.',
  ] },
  'Prana Yin': { pages: '106–107', lines: 8160, levels: [
    'Lua Oculta — sintoniza o vampiro com as sombras para ocultar sua imagem e seus sons.',
    'Manto Yin — manifesta a essência Yin e permite interagir com espíritos ou canalizar energia por objetos de metal.',
    'Dança dos Ossos — uma dança sobrenatural projeta a influência do Yin sobre quem a observa.',
    'Manto Yin Óctuplo — solidifica a aura Yin em ferramentas, armas ou até uma criatura feita da própria sombra.',
    'Semblante do Dragão de Ébano — assume uma forma espiritual e atravessa para o Mundo Yin.',
  ] },
  Trama: { pages: '102–105', lines: 7826, levels: [
    'Chamado dos Espíritos — chama espíritos por meio das correntes locais de Chi.',
    'Proteção de Chi — reforça ou enfraquece a Muralha local manipulando as linhas de dragão.',
    'Moldar o Chi — tece as correntes locais para criar proteções, influenciar a sorte ou enredar espíritos.',
    'Cavalgar o Dragão — percorre uma linha de dragão instantaneamente. A distância depende dos sucessos.',
    'Fenda de Chi — abre uma passagem entre o Reino Médio e o Mundo Yin ou Yang, com efeitos intensos sobre o ambiente.',
  ] },
  Cultivo: { pages: '119–121', lines: 9251, levels: [
    'Perscrutar — percebe os impulsos do próprio P’o ou de outra criatura. Contra quem possui P’o, pode revelar sua força e sugerir seu arquétipo.',
    'Apartar o Demônio — separa Hun e P’o. Uma alma continua animando o corpo enquanto a outra pode agir nas Terras dos Espelhos.',
    'Instigar o Demônio — perturba o Hun e o P’o de outra criatura, com efeitos que dependem de qual alma prevalece.',
    'Subjugar o Demônio — traz à superfície a presença do Demônio, permitindo perceber criaturas próximas e intimidar mortais.',
    'Dois Tornam-se Um — une temporariamente Hun e P’o. Durante a cena, protege contra as três naturezas e permite usar dons do P’o sem as reações habituais.',
  ] },
  'Chi’iu Muh': { pages: '121–123', lines: 9463, levels: [
    'Rasa — o terceiro olho produz visões do Grande Ciclo, do mundo espiritual e do futuro. Com o P’o dominante, as visões podem favorecer o Demônio.',
    'Visão do Chi — amplia os sentidos sobrenaturais e permite observar o Chi, espíritos e perturbações nas Terras dos Espelhos.',
    'Proteção do Dragão — ergue uma barreira psíquica. Quem quer se aproximar precisa vencer uma disputa prolongada de Força de Vontade.',
    'Purificação — o Hun pode purificar Chi corrompido. O P’o pode transmitir corrupção ou impor sua influência pela mordida.',
    'Devorar a Alma — retira a alma do corpo. O Hun pode restaurá-la, enquanto o P’o pode atormentá-la ou devorá-la.',
  ] },
  Interiorizar: { pages: '124–125', lines: 9660, levels: [
    'Sem Mente — esvazia o Hun de pensamentos superficiais, dificultando a leitura e o controle da mente.',
    'Ioga de Sangue — medita e gasta Chi para recuperar Força de Vontade.',
    'Kata da Morte Distante — concentra a vontade num adversário em seu campo de visão para golpeá-lo à distância.',
    'Alma de Ferro — canaliza a força interior para obter sucessos adicionais numa façanha.',
    'Harmonia com o Todo — alinha a consciência ao Grande Ciclo para executar ações espontaneamente, mesmo sem treinamento.',
  ] },
  Obrigação: { pages: '125–127', lines: 9774, levels: [
    'Avaliar — examina o Hun de outra pessoa para deduzir sua personalidade, emoções e motivações.',
    'Ponte da Alma — estabelece uma ligação para ganhar vantagem social, perceber pensamentos superficiais ou projetar uma emoção.',
    'Autoridade — projeta a força do próprio Hun para fazer os presentes reconhecerem a autoridade do vampiro.',
    'Olhar dos Mil Infernos — projeta culpa, frustração e fome sobre outra alma como uma arma psíquica.',
    'Grilhões da Alma — impõe uma obrigação duradoura à alma do alvo.',
  ] },
  'Vento Negro': { pages: '107–108', lines: 8333, levels: [
    'Por ponto, escolha uma ação adicional, um incremento de velocidade de corrida ou um sucesso automático no dano de Briga ou Armas Brancas. Redistribua os pontos a cada turno. A Arte custa 1 Chi Demoníaco por turno e exige teste de P’o (dificuldade 8) para evitar a natureza de fogo.',
  ] },
  'Shintai Demoníaco': { pages: '108–109', lines: 8373, levels: [
    'Força, Destreza e Vigor +1. Escolha a primeira característica permanente da forma.',
    'Força +1 adicional. Escolha outra característica.',
    'Vigor +1 adicional. Escolha outra característica.',
    'Força +1 adicional. Escolha outra característica.',
    'Destreza +1 adicional. Escolha outra característica.',
  ] },
};
