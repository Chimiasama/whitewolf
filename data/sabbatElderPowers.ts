// Guia do Jogador para o Sabá, capítulo 5, pp. 107–114.
const powers: Record<string, Record<number, readonly [string, string][]>> = {
  Demência: {
    6: [
      ['Perturbar', 'O vampiro olha nos olhos da vítima e descreve uma Perturbação permanente. O sistema pede ao menos dois sucessos de Manipulação + Empatia.'],
      ['Espíritos Irmãos', 'Com contato de pele, o vampiro transmite traços de sua personalidade e suas Perturbações. A duração depende dos sucessos obtidos.'],
    ],
    7: [['Mente Infantil', 'Reduz os Atributos Mentais da vítima em até sete pontos no total, conservando pelo menos um em cada Atributo.']],
    9: [['Bênção do Caos', 'Protege a mente contra poderes de outras Disciplinas, à custa de uma Perturbação adicional e de episódios de Truques Mentais.']],
  },
  Tenebrosidade: {
    6: [
      ['Invocar a Lampréia', 'Convoca uma sombra que suga sangue de uma vítima.'],
      ['Visão da Noite', 'Permite perceber o que ocorre nas trevas sobrenaturais do vampiro e perscrutar a escuridão em torno de si.'],
      ['Travessia pelas Sombras', 'Permite atravessar sombras e sair em outra a até 15 metros, e tentar puxar outra pessoa através delas.'],
    ],
    7: [
      ['Sombra Escrava', 'Anima a sombra do vampiro, que pode agir separada de seu criador em alcance limitado.'],
      ['Sombras Vivas', 'O vampiro convoca sombras animadas que obedecem a comandos verbais e ferem ao tocar suas vítimas.'],
    ],
  },
  Vicissitude: {
    6: [
      ['Sangue Ácido', 'O sangue do vampiro se torna ácido. Cada ponto que toca o alvo causa cinco dados de dano agravado. O sangue deixa de servir para criar vampiros ou carniçais.'],
      ['Podridão da Carne', 'O toque causa uma doença que deforma e debilita a vítima. A gravidade depende dos sucessos de Vigor + Medicina, dificuldade 9.'],
    ],
    8: [['Bugiganga', 'Permite assumir a forma de um objeto. A aura continua perceptível sobrenaturalmente.']],
    10: [['Restaurar o Corpo', 'O vampiro pode reconstituir o próprio corpo depois de ser destruído.']],
  },
};

export function sabbatElderPowerNames(discipline: string, level: number) {
  return powers[discipline]?.[level]?.map(([name]) => name) ?? [];
}
export function sabbatElderReference(name: string) {
  for (const [discipline, levels] of Object.entries(powers)) {
    for (const [level, entries] of Object.entries(levels)) {
      const entry = entries.find(([title]) => title === name);
      if (entry) return { title: name, text: `${discipline} ${level}\n\n${entry[1]}`, language: 'pt-BR' as const,
        source: 'Guia do Jogador para o Sabá · capítulo 5 · referência de regra' };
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
