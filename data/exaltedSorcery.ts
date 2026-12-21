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
