export const camarillaClans: Record<string, string[]> = {
  'Lasombra antitribu': ['Dominação', 'Tenebrosidade', 'Potência'],
  'Filhas da Cacofonia': ['Fortitude', 'Melpominee', 'Presença'],
  Samedi: ['Fortitude', 'Ofuscação', 'Tanatose'],
  'Gárgulas': ['Fortitude', 'Potência', 'Visceratika', 'Voo'],
};

export const camarillaWeaknesses: Record<string, string> = {
  'Lasombra antitribu': 'Sem reflexo. Sofre um nível adicional de dano por luz solar.',
  Gárgulas: 'Aparência 0. −2 na Força de Vontade para resistir à Dominação e a outros efeitos de controle mental.',
};

export const camarillaArchetypes = ['Idealista', 'Soldado', 'Diletante', 'Cientista'];

export const camarillaAbilities = {
  Talentos: ['Diplomacia', 'Barganha', 'Intriga', 'Procura'],
  Perícias: ['Acrobacia', 'Caçar', 'Camuflagem'],
  Conhecimentos: ['Economia', 'Pirataria de Dados', 'História', 'Psicologia'],
};

type Trait = readonly [string, ...number[]];
export const camarillaQualities: Trait[] = [
  ['Brigão', 1], ['Fisionomia Amigável', 1], ['Frieza Lógica', 1], ['Conhecimento Proveitoso', 1],
  ['Aptidão com Computadores', 2], ['Precoce', 3], ['Frequentador do Elísio', 1], ['Ex-Carniçal', 1],
  ['Inofensivo', 1], ['Protegido', 1], ['Reputação', 1], ['Veterano', 1], ['Favor', 1, 2, 3, 4, 5, 6],
  ['Valentão', 2], ['Velho Companheiro', 2], ['Peregrino', 2], ['Informações sobre o Inimigo', 2],
  ['Informações Alheias', 2], ['Amigo do Xerife', 2], ['Domínio', 2, 4], ['Identidade Alternativa', 3],
  ['Conhecedor Subterrâneo', 3], ['Informante', 3], ['Estrela Ascendente', 3], ['Posto na Camarilla', 3, 4, 5],
  ['Amigo de um Clã', 4], ['Laços Quebrados', 4], ['Amigo da Primigênie', 4], ['Hárpia', 5], ['Primógeno', 7],
  ['Aura Enganosa', 1], ['Toque de Cura', 1], ['Inofensivo aos Animais', 1], ['Diablerie Oculta', 3], ['Disciplina Adicional', 5],
];
export const camarillaFlaws: Trait[] = [
  ['Tique Nervoso', 1], ['Mordida Entorpecida', 2], ['Ferimento Exposto', 2, 4], ['Presas Permanentes', 3],
  ['Olhos Incandescentes', 3], ['Impaciente', 1], ['Teimoso', 1], ['Estereótipo', 2], ['Sede de Inocência', 2],
  ['Vítima da Máscara', 2], ['Culpa Destruidora', 4], ['Apresentação Desastrosa', 1], ['Dispensável', 1],
  ['Compreensão Falha', 1], ['Recém-Chegado', 1], ['Novato', 1], ['Alvo de Recrutamento', 1], ['Simpatizante', 1],
  ['Unido ao Sangue', 2], ['Joguete', 2], ['Pretendente Fugaz', 2], ['Fracassado', 2], ['Infrator da Máscara', 2],
  ['Chamas do Passado', 2], ['Senhores Rivais', 2], ['Presunçoso', 2], ['Desgraça para o Sangue', 3],
  ['Ex-Príncipe', 3], ['Caçado como um Cão', 3], ['Dedo-Duro', 3], ['Dormindo com o Inimigo', 3],
  ['Inimigo de um Clã', 4], ['Mestre Repugnante', 4], ['Visado', 4], ['Vítima de Caçada de Sangue', 4, 6],
  ['Alvo de Risos', 5], ['Lista Vermelha', 7], ['Brisa Frígida', 1], ['Marca do Amaldiçoado', 2],
  ['Visão Agonizante', 2], ['Senhor das Moscas', 2],
];
export const camarillaRestrictedDisciplines = new Set([
  'Quimerismo', 'Melpominee', 'Mytherceria', 'Necromancia', 'Obeah', 'Tenebrosidade',
  'Quietus', 'Serpentis', 'Tanatose', 'Visceratika', 'Vicissitude', 'Voo',
]);
