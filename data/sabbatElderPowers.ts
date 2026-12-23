// Guia do Jogador para o Sabá, capítulo 5, pp. 107–114.
const SABBAT_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/O%20Guia%20do%20Jogadr%20para%20o%20Sab%C3%A1%20Vampiro%20a%20M%C3%A1scara%201%20e%202%20ed%20ptbr%20ocr';
const powers: Record<string, Record<number, readonly [string, string, number][]>> = {
  Demência: {
    6: [
      ['Perturbar', 'Permite causar à vítima uma Perturbação permanente que jamais poderá ser removida. O vampiro deve olhar a vítima nos olhos e descrever a ela sua nova Perturbação, escolhendo qual será.\n\nSistema: O vampiro precisa obter pelo menos dois sucessos em Manipulação + Empatia (dificuldade igual à Força de Vontade da vítima).', 6570],
      ['Espíritos Irmãos', 'O vampiro é capaz de manipular a mente alheia, forçando a personalidade da vítima a se tornar exatamente igual à dele. A vítima também assume qualquer Perturbação ou outros problemas mentais que o vampiro possua. Isso não dá ao vampiro controle real sobre a vítima (não deve ser considerado igual a Dominação: Manipulador de Marionetes). Exige contato físico (pele com pele).\n\nSistema: Teste de Carisma + Subterfúgio (dificuldade igual à Inteligência + Autocontrole ou Instintos da vítima). Duração: 1 sucesso = uma noite; 2 = uma semana; 3 = um mês; 4 = seis meses; 5 = um ano; 6 ou mais = permanentemente.', 6577],
    ],
    7: [['Mente Infantil', 'Reduz o valor total dos Atributos Mentais da vítima em até sete pontos, contanto que ela conserve pelo menos um ponto em cada um dos três Atributos. A vítima também passa a agir de maneira infantil, tanto inocentemente quanto de forma brincalhona. Exige contato visual e afeta tanto vampiros quanto mortais (só pode ser evitado evitando o contato visual).\n\nSistema: Teste de Inteligência + Empatia (dificuldade igual ao Raciocínio + Autocontrole ou Instintos da vítima). Duração: 1 sucesso = um turno; 2 = uma noite; 3 = uma semana; 4 = um mês; 5 = um ano.', 6597]],
    9: [['Bênção do Caos', 'O vampiro torna-se imune à Demência, Dominação, Presença e Quimerismo de terceiros. Em contrapartida, recebe uma Perturbação adicional permanente (que jamais pode ser removida) e sofre episódios ocasionais de Truques Mentais (Demência 2), embora em maior sintonia com essas ilusões. Frequência e forma ficam a critério do Narrador.', 6640]],
  },
  Tenebrosidade: {
    6: [
      ['Invocar a Lampréia', 'As trevas emergem da boca do vampiro e envolvem um alvo, sugando 1 Ponto de Sangue por turno em forma de pequeninas mordidas. A sensação apavorante exige que vítimas vampíricas testem Coragem (dificuldade 8) ou entrem em Rotschreck. Metade dos Pontos de Sangue drenados retorna ao vampiro quando a Lampréia volta à boca. A Lampréia é imune a dano físico comum (pode ser destruída por ataques mágicos), mas se o vampiro for atacado enquanto a mantém ativa, ela retorna automaticamente ao corpo.', 6736],
      ['Visão da Noite', 'Permite enxergar qualquer coisa que aconteça dentro das áreas de força sombria criadas por Tenebrosidade (como observar outra sala dentro de uma Mortalha da Noite, à maneira de clarividência). Concede também automaticamente o poder Brilho dos Olhos Vermelhos (Metamorfose). Além disso, em áreas pouco iluminadas, permite perceber tudo em um raio de 15 metros ao redor do próprio corpo ao fechar os olhos e se concentrar.', 6765],
      ['Travessia pelas Sombras', 'Permite entrar em uma sombra e sair por outra a até 15 metros (atravessando paredes sólidas, subindo andares e ignorando obstáculos). Também permite puxar outras pessoas pelas sombras.\n\nSistema: Declare o destino ao Narrador e teste Furtividade (dificuldade 6; falha causa efeitos sombrios perigosos a critério do Narrador). Puxar alguém pelas sombras exige pelo menos 1 sucesso em Inteligência + Briga (dificuldade 7).', 6743],
    ],
    7: [
      ['Sombra Escrava', 'Anima a própria sombra como sentinela ou combatente (exige estar em local onde projete sombra). Ela é incapaz de se comunicar, possui metade dos Atributos, Habilidades e Tenebrosidade do criador (arredondado para baixo), exceto Furtividade (igual à do mestre), e pode se afastar até 30 metros, deslizando por frestas e escalando paredes.\n\nSistema: Gaste 1 Ponto de Sangue e teste Força de Vontade (dificuldade 8; falha crítica cria uma sombra hostil). Dura 1 hora por sucesso (dissipa-se ao nascer do sol). Se for destruída, o vampiro perde metade da Força de Vontade, testa Rotschreck (dificuldade 9) e não pode usar este poder por um mês.', 6771],
      ['Sombras Vivas', 'Convoca até três sombras-vivas de escuridão sólida que obedecem fielmente a comandos verbais e não sofrem penalidades de ferimento até ficarem Incapacitadas. Possuem Físicos (Força 3, Destreza 4, Vigor 3), Mentais (Percepção 4, Inteligência 1, Raciocínio 5), Briga 3, Esportes 1, Esquiva 1, Furtividade 8 e toque gélido que causa dano agravado (sem bônus de Força). Duram uma noite por invocação.\n\nSistema: Custa 5 Pontos de Sangue e 1 Força de Vontade na criação de cada sombra (derramado em poça) e 1 Ponto de Sangue para invocá-la posteriormente de uma área sombria. O uso prolongado pode despertar semi-independência inquietante.', 6794],
    ],
  },
  Vicissitude: {
    6: [
      ['Sangue Ácido', 'Transforma permanentemente o sangue do vampiro (e qualquer sangue ingerido) em ácido que corrói madeira (mas não metal ou vidro). Protege contra diablerie, mas impede criar novos vampiros ou carniçais (pois o sangue os mataria).\n\nSistema: Cada Ponto de Sangue que toca o alvo causa 5 dados de dano agravado. Em combate, espirra 1 Ponto de Sangue por Nível de Vitalidade sofrido; a vítima pode testar Destreza + Esquiva (dificuldade 8, ou 9 com Garras de Lobo) para evitar (1 sucesso anula 1 Ponto de Sangue).', 7017],
      ['Podridão da Carne', 'O toque provoca uma doença semelhante à lepra avançada em qualquer mortal ou vampiro, fazendo quem vê a vítima fugir aterrorizado.\n\nSistema: Teste de Vigor + Medicina (dificuldade 9). Progride 1 estágio por dia até o total de sucessos: 1 sucesso = -1 Vigor; 2 = mais -1 Vigor; 3 = mais -1 Vigor, -1 Força e -1 Nível de Vitalidade; 4 = mais -1 Força, -1 Destreza e -1 Nível de Vitalidade; 5 = mais -1 Nível de Vitalidade. Todas as perdas são permanentes.', 7041],
    ],
    8: [['Bugiganga', 'Permite transformar-se em um objeto inanimado (natural ou artificial) com tamanho entre uma pequena joia e o tamanho do próprio vampiro. Adquire as propriedades físicas do objeto, mantendo faculdades mentais e Disciplinas não-físicas. Pode ser transportado facilmente, mas continua vulnerável à luz do sol e sua aura permanece visível sobrenaturalmente.', 7087]],
    10: [['Restaurar o Corpo', 'O poder supremo da Vicissitude: permite que o espírito do vampiro tome suas cinzas e reconstrua o próprio corpo depois de destruído. O processo pode levar anos, e a aparência pode não ficar idêntica à original, mas torna o vampiro quase indestrutível.', 7085]],
  },
};

export function sabbatElderPowerNames(discipline: string, level: number) {
  return powers[discipline]?.[level]?.map(([name]) => name) ?? [];
}
export function sabbatElderReference(name: string) {
  for (const [discipline, levels] of Object.entries(powers)) {
    for (const [level, entries] of Object.entries(levels)) {
      const entry = entries.find(([title]) => title === name);
      if (entry) return {
        title: name,
        text: `${discipline} ${level}\n\n${entry[1]}`,
        language: 'pt-BR' as const,
        source: `Guia do Jogador para o Sabá · capítulo 5 · linha ${entry[2]}`,
        sourceUrl: `${SABBAT_DOC_URL}#L${entry[2]}`,
      };
    }
  }
}

export function medievalElderPowerNames(discipline: string, level: number) {
  if (level !== 6) return [];
  const names: Record<string, string[]> = {
    Demência: ['Beijo da Lua'], Tenebrosidade: ['Caminhar pelo Abismo'], Vicissitude: ['Predador Quiróptero'],
  };
  return names[discipline] ?? [];
}
