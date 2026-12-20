// Tempo do Sangue Fraco, capítulo 3, pp. 71–81.
export const revisedThinBloodQualities = [
  ['Inofensivo aos Animais', 1], ['Enfrentar as Chamas', 3], ['Contato Sobrenatural', 3],
] as const;

export const revisedThinBloodFlaws = [
  ['Anos Devastadores', 2], ['Aversão ao Sangue', 4], ['Fraqueza de Clã', 2],
  ['Decrepitude', 3], ['Sem Presas', 2], ['Compulsão por Contar', 2],
  ['Aversão a Rosas Silvestres', 1], ['Fetiche Alimentar', 1], ['Fetiche de Poder', 3], ['Protegido', 3],
] as const;

export const revisedThinBloodXpCosts = [
  ['Nova Habilidade', '3'], ['Nova Trilha de Taumaturgia ou Necromancia', '10'],
  ['Nova Disciplina', '15'], ['Atributo', 'Atual × 4'], ['Habilidade', 'Atual × 2'],
  ['Disciplina do clã', 'Atual × 10'], ['Outra Disciplina', 'Atual × 14'],
  ['Disciplina de Caitiff', 'Atual × 12'], ['Trilha secundária', 'Atual × 8'],
  ['Virtude', 'Atual × 2'], ['Humanidade', 'Atual × 2'], ['Força de Vontade', 'Atual'],
] as const;

export const dhampirXpCosts = [
  ['Nova Habilidade', '3'], ['Nova Trilha de Taumaturgia', '20'], ['Nova Disciplina', '20'],
  ['Força de Vontade', 'Atual'], ['Humanidade', 'Atual × 2'], ['Virtude', 'Atual × 2'],
  ['Habilidade', 'Atual × 2'], ['Atributo', 'Atual × 5'], ['Trilha de Taumaturgia', 'Atual × 15'],
  ['Disciplina', 'Atual × 25'],
] as const;

const notes: Record<string, string> = {
  Dhampir: 'Descendente vivo de um vampiro da 15ª geração. Começa com Potência 1 e um ponto em outra Disciplina comum. Regenera um ponto da própria reserva de sangue por dia, sem gasto diário para despertar. Absorve dano letal e de contusão com Vigor e não sofre Rötschreck. Um dhampir carniçal pode aprender círculos adicionais, conforme a geração de quem fornece a vitae.',
  'Visão Interior': 'Antecedente exclusivo de vampiros de 14ª e 15ª gerações. Pressentimentos, sonhos ou visões revelam indícios sobre conflitos e segredos dos Membros.',
  'Inofensivo aos Animais': 'Animais reagem ao vampiro como a um mortal. Reduza em um a dificuldade dos testes de Animalismo.',
  'Enfrentar as Chamas': 'Receba dois dados adicionais nos testes de Rötschreck diante do fogo.',
  'Contato Sobrenatural': 'O vampiro conhece um ser sobrenatural disposto a conversar e trocar favores.',
  'Anos Devastadores': 'O vampiro envelhece lentamente. Após curar dano agravado, envelhece um ano no decorrer de um dia de sono.',
  'Aversão ao Sangue': 'Para assimilar o sangue ingerido fora de frenesi, faça um teste de Vigor com dificuldade 8.',
  'Fraqueza de Clã': 'O Caitiff herda a fraqueza de um clã. Essa fraqueza não concede afinidade com as Disciplinas do clã.',
  Decrepitude: 'Ao curar um nível de dano agravado, teste Vigor. A dificuldade é cinco mais o dano atual. Uma falha deixa marcas; uma falha crítica reduz um Atributo Físico ou Aparência a critério do Narrador.',
  'Sem Presas': 'O vampiro não possui presas e precisa de outro meio para extrair sangue.',
  'Compulsão por Contar': 'O vampiro sente necessidade de contar agrupamentos de objetos pequenos e iguais. Resista com Força de Vontade, com dificuldade determinada pela quantidade.',
  'Aversão a Rosas Silvestres': 'Ramos floridos de rosas silvestres repelem o vampiro.',
  'Fetiche Alimentar': 'Escolha a parte do corpo pela qual o vampiro se alimenta. Alimentar-se por outra parte exige Força de Vontade, dificuldade 6.',
  'Fetiche de Poder': 'Escolha um objeto. Sem ele, ativar qualquer Disciplina exige Força de Vontade, dificuldade 8.',
  Protegido: 'Um mortal depende da proteção do personagem e frequentemente precisa de ajuda.',
  'Décima Quarta Geração': 'Vale dois pontos de Defeito. Dos dez pontos de sangue, oito podem alimentar Disciplinas, cura e aumento de Atributos. O teto de Disciplina é quatro.',
  'Décima Quinta Geração': 'Vale quatro pontos de Defeito. Só Caitiff. Dos dez pontos de sangue, seis servem para Disciplinas, cura e aumento de Atributos, com custo dobrado. O teto de Disciplina é três. Luz solar causa dano letal. Pode tolerar comida por cerca de uma hora e não cria carniçais, laços de sangue ou prole vampírica.',
};

export function revisedThinBloodReference(name: string) {
  return Object.hasOwn(notes, name) ? {
    title: name, text: notes[name], source: 'Tempo do Sangue Fraco · capítulo 3 · referência de regra', language: 'pt-BR' as const,
  } : undefined;
}
