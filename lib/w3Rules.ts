import book from '../data/w3Book.json' with { type: 'json' };

export const w3Title = 'Lobisomem: O Apocalipse — 3ª edição revisada';
export const w3Skills = {
  Talentos: ['Prontidão', 'Esportes', 'Briga', 'Esquiva', 'Empatia', 'Expressão', 'Intimidação', 'Instinto Primitivo', 'Manha', 'Lábia'],
  Perícias: ['Empatia com Animais', 'Ofícios', 'Condução', 'Etiqueta', 'Armas de Fogo', 'Liderança', 'Armas Brancas', 'Performance', 'Furtividade', 'Sobrevivência'],
  Conhecimentos: ['Computador', 'Enigmas', 'Investigação', 'Direito', 'Lingüística', 'Medicina', 'Ocultismo', 'Política', 'Rituais', 'Ciência'],
};
export const w3Backgrounds = ['Aliados', 'Ancestrais', 'Contatos', 'Fetiche', 'Mentor', 'Parentes', 'Raça Pura', 'Recursos', 'Ritos', 'Totem'];
export const w3Deformities = ['Acessos de Loucura', 'Albino', 'Alopécico', 'Cego', 'Convulsões', 'Corcunda', 'Cornos',
  'Couro Duro', 'Doença Debilitante', 'Membro Atrofiado', 'Sem Cauda', 'Sem Olfato', 'Sistema Imunológico Fraco'];
export const w3Restricted = ['Ofícios', 'Condução', 'Etiqueta', 'Armas de Fogo', 'Computador', 'Direito', 'Lingüística', 'Política', 'Ciência'];
export const w3Forms = {
  'Forma Hominídea': {},
  'Forma Glabro': { Força: 2, Vigor: 2, Manipulação: -2, Aparência: -1 },
  'Forma Crinos': { Força: 4, Vigor: 3, Destreza: 1 },
  'Forma Hispo': { Força: 3, Vigor: 3, Destreza: 2 },
  'Forma Lupina': { Força: 1, Vigor: 2, Destreza: 2 },
};
export const w3Book = book;
