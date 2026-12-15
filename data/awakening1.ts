export const awakeningPaths: Record<string, { ruling: string[]; inferior: string; resistance: string }> = {
  Acanthus: { ruling: ['Sorte', 'Tempo'], inferior: 'Forças', resistance: 'Autocontrole' },
  Mastigos: { ruling: ['Espaço', 'Mente'], inferior: 'Matéria', resistance: 'Determinação' },
  Moros: { ruling: ['Matéria', 'Morte'], inferior: 'Espírito', resistance: 'Autocontrole' },
  Obrimos: { ruling: ['Forças', 'Primórdio'], inferior: 'Morte', resistance: 'Determinação' },
  Thyrsus: { ruling: ['Espírito', 'Vida'], inferior: 'Mente', resistance: 'Autocontrole' },
};
export const awakeningOrders: Record<string, string[]> = {
  'Concílio Livre': ['Ciências', 'Ofícios', 'Persuasão'],
  'Escada de Prata': ['Astúcia', 'Expressão', 'Persuasão'],
  'Guardiões do Véu': ['Astúcia', 'Dissimulação', 'Investigação'],
  Mysterium: ['Investigação', 'Ocultismo', 'Sobrevivência'],
  'Seta Adamantina': ['Esportes', 'Intimidação', 'Medicina'],
  Apóstata: [],
};
export const arcana = Object.values(awakeningPaths).flatMap(path => path.ruling).sort((a, b) => a.localeCompare(b, 'pt-BR'));
export const awakeningMerits = {
  Artefato: [3,4,5], Biblioteca: [1,2,3,4,5], Destino: [1,2,3,4,5], Familiar: [3,4],
  'Língua Sublime': [1], 'Objeto Aprimorado': [1,2,3,4,5], 'Objeto Imbuído': [3,4,5],
  Ocultação: [1,2,3], Oratório: [1,2,3,4,5], Sacrário: [1,2,3,4,5],
  'Servidor Sonâmbulo': [1,2,3,4,5], Servo: [3], Sonho: [1,2,3,4,5],
  'Status no Consilium': [1,2,3,4,5], 'Status na Ordem': [1,2,3,4,5],
};
export const awakeningXp = [
  ['Atributo', 'Novo nível × 5'], ['Habilidade', 'Novo nível × 3'], ['Especialização', '3'],
  ['Arcano regente', 'Novo nível × 6'], ['Arcano comum', 'Novo nível × 7'], ['Arcano inferior', 'Novo nível × 8'],
  ['Clássico', '2 por círculo'], ['Vantagem', 'Novo nível × 2'], ['Gnose', 'Novo nível × 8'],
  ['Sabedoria', 'Novo nível × 3'], ['Força de Vontade sacrificada', '8'],
];
