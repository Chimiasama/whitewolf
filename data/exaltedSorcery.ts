export const solarSorceryCircles = ['Terrestre', 'Celestial', 'Solar'] as const;
export type SolarSorceryCircle = typeof solarSorceryCircles[number];
export const solarSorceryInitiation = (circle: SolarSorceryCircle) => `Feitiçaria do Círculo ${circle}`;

const spellGroups: Record<SolarSorceryCircle, Record<string, string>> = {
  Terrestre: {
    'Esquife de Cirros': '15 partículas de feitiçaria e 1 Força de Vontade.',
    'Palavras Corrompidas': '15 partículas de feitiçaria e 1 Força de Vontade.',
    'Morte das Borboletas de Obsidiana': '15 partículas de feitiçaria e 1 Força de Vontade.',
    'Demônio do Primeiro Círculo': 'Ritual e 2 Força de Vontade.',
    'Voo da Ave de Rapina Brilhante': '15 partículas de feitiçaria e 1 Força de Vontade.',
    'Mensageiro Infalível': '5 partículas de feitiçaria e 2 Força de Vontade.',
    'Pele Invulnerável de Bronze': '20 partículas de feitiçaria e 1 Força de Vontade.',
    'Brumas do Anoitecer': '7 partículas de feitiçaria e 2 Força de Vontade.',
    'Palavras Silenciosas de Sonhos e Pesadelos': 'Ritual e 1 Força de Vontade.',
    'Cavaleiro do Vento da Tempestade': '15 partículas de feitiçaria e 1 Força de Vontade.',
    'Invocar Elemental': 'Ritual e 2 Força de Vontade.',
    'Garras do Dragão de Madeira': '5 partículas de feitiçaria e 1 Força de Vontade.',
  },
  Celestial: {
    'Cantata das Vozes Vazias': '15 partículas de feitiçaria e 2 Força de Vontade.',
    'Demônio do Segundo Círculo': 'Ritual e 3 Força de Vontade.',
    'Véu Impenetrável da Noite': '30 partículas de feitiçaria e 1 Força de Vontade.',
    'Arsenal do Corpo Incomparável': '30 partículas de feitiçaria e 2 Força de Vontade.',
    'Pavilhão da Orquídea de Marfim': 'Ritual e 1 Força de Vontade.',
    'Kraken de Magma': '30 partículas de feitiçaria e 1 Força de Vontade.',
    'Sombras do Passado Remoto': '10 partículas de feitiçaria e 2 Força de Vontade.',
    'Viagem sem Distância': '25 partículas de feitiçaria e 2 Força de Vontade.',
  },
  Solar: {
    'Bênção da Arquigênese': 'Ritual e 3 Força de Vontade.',
    'Raio da Morte': '25 partículas de feitiçaria e 2 Força de Vontade.',
    'Demônio do Terceiro Círculo': 'Ritual e 4 Força de Vontade.',
    'Chuva da Ruína': '40 partículas de feitiçaria e 3 Força de Vontade.',
  },
};

export const solarSorcerySpells = solarSorceryCircles.flatMap(circle =>
  Object.entries(spellGroups[circle]).map(([name, cost]) => ({ circle, name, cost })));

export interface SolarSorcery2eSpell {
  circle: SolarSorceryCircle;
  name: string;
  cost: string;
  sourceLine: number;
  text: string;
}

export const solarSorcerySpells2e: SolarSorcery2eSpell[] = [
  { circle: 'Terrestre', name: 'Morte das Borboletas de Obsidiana', cost: '15m + 1 FV', sourceLine: 18004,
    text: 'Invoca uma cascata de borboletas de obsidiana cortantes em área de 30 × 100 × 10 jardas. Role Percepção + Ocultismo (+Essência em sucessos automáticos); causa 8L + sucessos excedentes de dano bruto.' },
  { circle: 'Terrestre', name: 'Demônio do Primeiro Círculo', cost: '20+m + 1 FV', sourceLine: 18055,
    text: 'Ação dramática do pôr do sol à meia-noite. Convoca um demônio de 1º Círculo de Malfeas e inicia disputa estendida de (Essência + FV) para submetê-lo a um ano e um dia ou a uma tarefa.' },
  { circle: 'Terrestre', name: 'Contramagia de Esmeralda', cost: '10m ou 20m + 1 FV', sourceLine: 18063,
    text: 'Ação reflexiva de 0 tiques. Com 10m protege o próprio feiticeiro contra magia hostil; com 20m estilhaça um feitiço do Círculo Terrestre num raio de (Essência × 50) pés.' },
  { circle: 'Terrestre', name: 'Barreira Impenetrável de Gelo', cost: '20m + 1 FV', sourceLine: 18141,
    text: 'Cria névoa gelada de 10–15 pés ao redor do feiticeiro por 20 minutos. Ataques à distância contra quem estiver dentro sofrem penalidade externa igual ao dobro da Essência (ignora projéteis > 30 libras).' },
  { circle: 'Terrestre', name: 'Mensageiro Infalível', cost: '10m + 1 FV', sourceLine: 18170,
    text: 'Conjura um querubim que entrega perfeitamente uma mensagem de até 5 minutos ao alvo em qualquer ponto da Criação ou Yu-Shan em menos de um dia (salvo ocultação mística).' },
  { circle: 'Terrestre', name: 'Invocar Elemental', cost: '10+m + 1 FV', sourceLine: 18191,
    text: 'Semelhante a Demônio do Primeiro Círculo, mas leva 4 horas em qualquer horário, dificuldade 1 para banir e servidão limitada a um mês lunar (ou tarefa até um ano e um dia).' },
  { circle: 'Terrestre', name: 'Pele Invulnerável de Bronze', cost: '20m + 1 FV', sourceLine: 18202,
    text: 'Até o próximo nascer do sol, concede +6L/+12B de absorção, 6L/12B de Dureza, +2 dados de dano desarmado em Artes Marciais e +100 libras de peso.' },
  { circle: 'Terrestre', name: 'Cavaleiro do Vento da Tempestade', cost: '15m + 1 FV', sourceLine: 18226,
    text: 'Envolve o feiticeiro em um vórtice capaz de carregar (Essência × 200) libras a cerca de 100 milhas/h (45 jardas/tique), saltando obstáculos de até 50 pés de largura ou 30 de altura.' },
  { circle: 'Terrestre', name: 'Garra do Dragão de Madeira', cost: '10m + 1 FV', sourceLine: 18238,
    text: 'Transforma as mãos em garras de carvalho letais (Velocidade 5), concedendo 15 pontos realocáveis a cada ação entre Precisão, Defesa, Dano e Cadência (máx. Essência + Ocultismo).' },
  { circle: 'Celestial', name: 'Sangue de Óleo Fervente', cost: '30m + 2 FV', sourceLine: 18266,
    text: 'Efeito de Moldagem e Veneno. Após um ataque desarmado bem-sucedido que role dano, role Carisma + Ocultismo (−Essência do alvo se mágico): causa 1 nível de dano letal inabsorvível por tique durante (Essência × sucessos) tiques.' },
  { circle: 'Celestial', name: 'Reflexão Dolorosa', cost: '20m + 2 FV', sourceLine: 18268,
    text: 'Envolve o feiticeiro em faixas de Essência que capturam ataques físicos à distância e os devolvem ao atirador com rolagem reflexiva de Raciocínio + Ocultismo (sem penalidade de alcance).' },
  { circle: 'Celestial', name: 'Arsenal do Corpo Incomparável', cost: '30m + 2 FV', sourceLine: 18311,
    text: 'Por (Essência) horas, transforma o corpo em autômato de ferro negro: 10L/10B de Dureza, +10L/+10B de absorção, +2 em Força e Vigor, imunidade a venenos e armas metálicas retráteis no corpo.' },
  { circle: 'Celestial', name: 'Demônio do Segundo Círculo', cost: '30+m + 2 FV', sourceLine: 18334,
    text: 'Convoca um demônio de 2º Círculo apenas na Lua Nova ou Calibração; reduzir a parada do demônio custa 10m por dado em vez de 5m.' },
  { circle: 'Celestial', name: 'Contramagia de Safira', cost: '15m ou 20m + 2 FV', sourceLine: 18362,
    text: 'Como Contramagia de Esmeralda (duas ações reflexivas de 0 tiques): extingue sem danos colaterais feitiços de 1º Círculo e estilhaça feitiços de 2º Círculo.' },
  { circle: 'Solar', name: 'Contramagia de Adamante', cost: '20m ou 25m + 3 FV', sourceLine: 18365,
    text: 'Como Contramagia de Esmeralda (três ações reflexivas de 0 tiques): extingue feitiços de 1º e 2º Círculos sem danos colaterais e estilhaça feitiços de 3º Círculo com explosão arcana.' },
  { circle: 'Solar', name: 'Viagem sem Distância', cost: '25m + 3 FV', sourceLine: 18392,
    text: 'Teletransporta instantaneamente o feiticeiro para qualquer local já visto (ou observado magicamente) dentro de (Essência × 10) milhas que não esteja protegido contra viagem mágica.' },
  { circle: 'Solar', name: 'Demônio do Terceiro Círculo', cost: '40+m + 3 FV', sourceLine: 18393,
    text: 'Convoca um tenente dos Yozis apenas durante a Calibração (pôr do sol à meia-noite). O demônio possui (FV + Essência) efetivo entre 18 e 25; reduzir sua parada custa 10m por dado.' },
  { circle: 'Solar', name: 'Chuva da Ruína', cost: '60m + 3 FV', sourceLine: 18431,
    text: 'Conjurável apenas após o pôr do sol. Invoca tempestade venenosa e relâmpagos esverdeados até o amanhecer: cada ação exposta aplica 1 dose de veneno letal (1 dado/ação), corrói objetos e tem 1 em 10 de chance de raio de 12L.' },
];

