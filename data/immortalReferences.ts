import { demonIncarnations, mummyDecree, mummyGuild, mummyGuildAffinity1, type ImmortalEdition } from '../lib/immortalTemplates';

const demonNotes: Record<string,string> = {
  'Criação de personagem': 'Priorize Atributos em 5/4/3 e Habilidades em 11/7/4. Além das três Especialidades básicas, escolha uma que possa ameaçar a Cobertura. Defina Virtude, Vício, três Aspirações, Encarnação, Agenda, Cobertura, quatro poderes e a forma demoníaca. Distribua dez pontos em Vantagens, Primum e Coberturas adicionais. A primeira Cobertura começa em 7 e o Éter inicial é igual a esse valor.',
  'Embutidos e Explorações': 'Escolha quatro poderes, com pelo menos um Embutido da categoria favorecida pela Encarnação. Um Embutido deve ser sua Primeira Chave. Cada Exploração deve ter como pré-requisito um Embutido apropriado que o personagem já possui, aprovado pelo Narrador.',
  'Forma demoníaca': 'Escolha três Modificações, duas Tecnologias, uma Propulsão e um Processo. O Primum 3 concede outra Modificação. A forma reflete a função desempenhada pelo personagem quando era anjo.',
  Comprometimentos: 'Com quem você compartilhou uma parte de si quando caiu?\n\nQuem suspeita que você não é humano, mas ainda não sabe?\n\nQuem poderia entregá-lo aos anjos agora, se quisesse?\n\nA quem você confiaria sua parte mais verdadeira se realmente precisasse?\n\nQuem acha que tem algo contra você, quando na verdade tem só uma ilusão?',
  Experiência: 'Atributo: 4. Habilidade: 2. Especialidade: 1. Vantagem: 1. Embutido ou Exploração: 2. Primum: 5. Força de Vontade permanente perdida: 1 para recomprar. Cobertura usa regras próprias de Experiência de Cobertura.',
  'Matéria-Prima': 'Embutido Cacofônico. Teste Manipulação + Ofícios para destruir um objeto e atrair outro de mesmo Tamanho por coincidência sobrenatural. Em caso de sucesso, o substituto chega em até uma hora.',
  'Ler Hostilidade': 'Embutido Instrumental. Teste Raciocínio + Lábia. Com sucesso, até o fim da cena o demônio reconhece a intenção hostil de quem entra e não é surpreendido por esses personagens.',
  'No Meu Bolso': 'Embutido Mundano. Teste Destreza + Furto para produzir das possibilidades da Cobertura um objeto que caiba razoavelmente no bolso.',
  'Nunca Estive Aqui': 'Embutido Mundano. Teste Manipulação + Furtividade menos a Determinação da testemunha. Em caso de sucesso, ela esquece a presença do demônio na cena anterior, sem perder outras lembranças dele.',
  'Desejo do Coração': 'Embutido Vocal. Teste Raciocínio + Empatia menos o Autocontrole do alvo. Com sucesso, descubra uma Aspiração por ponto de Primum, começando pelas de curto prazo. Se o Primum exceder o número de Aspirações, pode revelar Virtude ou Vício.',
  'Placas Blindadas': 'A forma tem armadura 3/2 em todo o corpo. As placas integram o corpo e aplicam −1 à Defesa e ao Deslocamento enquanto ativas.',
  Asas: 'O demônio pode voar. Ao voar, use fator de espécie 10 no cálculo do Deslocamento.',
};
export function immortalReference(edition: ImmortalEdition, name: string) {
  const first = edition === 'mummy1';
  let source = edition === 'demon' ? 'Demon: The Descent · pp. 76–89 e 196' : first ? 'Mummy: The Curse 1ª edição · pp. 64–74' : 'Mummy: The Curse 2ª edição · pp. 93–102';
  let text = '';
  if (edition === 'demon') {
    if (Object.hasOwn(demonNotes, name)) text = demonNotes[name];
    if (Object.hasOwn(demonIncarnations, name)) text = `Categoria favorecida de Embutidos: ${demonIncarnations[name]}. Registre pelo menos um Embutido dessa categoria.`;
  } else {
    const decree = mummyDecree(name), guild = mummyGuild(name);
    if (decree) text = `Pilar definidor: ${decree.pillar}. Escolha entre ${decree.attributes.join(' e ')} para receber um ponto gratuito.${first ? '' : ` Afinidade gratuita: ${decree.affinity}.`}`;
    if (guild) text = `Receptáculo favorecido: ${guild.vessel}. ${first ? 'Afinidade gratuita: ' + mummyGuildAffinity1[name] : 'Escolha uma Afinidade de Guilda: ' + guild.affinities.join(', ')}.`;
    if (name === 'Criação de personagem') text = first
      ? 'Crie a base humana da primeira edição. Depois escolha Decreto, Juiz, Guilda, Atributo favorecido, Pilares, Afinidades e Elocuções. Distribua sete pontos de Vantagem. A Memória começa em três e o Sekhem normalmente começa em dez. A criação também concede 20 XP.'
      : 'Crie a base humana revisada com três Aspirações. Aplique Equilíbrio, Fardo, Decreto, Juiz, Guilda, Atributo favorecido, Pilares, Afinidades e Elocuções. Distribua dez pontos de Vantagem, além de Culto 1 e Tumba 1 gratuitos. A Memória começa em três e a criação concede dez Experiências.';
    if (name === 'Experiência') text = first
      ? 'Atributo: novo nível × 4. Habilidade: novo nível × 3. Especialidade: 3. Vantagem: novo nível × 2. Pilar definidor: novo nível × 2. Outro Pilar: novo nível × 3. Afinidade favorecida: 15. Outra Afinidade: 17. Elocução: 15. Memória: novo nível × 3.'
      : 'Atributo: 4. Habilidade: 2. Especialidade: 1. Vantagem: 1. Pilar definidor: 2. Outro Pilar: 3. Afinidade ou Elocução: 4. Memória: 3, somente com Experiência de Reminiscência.';
    if (name === 'Pilares') text = first
      ? 'Distribua nove pontos. Nenhum Pilar ultrapassa o do Decreto e no máximo um fica vazio. O quinto círculo custa dois pontos e exige pelo menos um ponto nos outros quatro Pilares. Cada três pontos de Vantagem compram um ponto adicional para a alocação.'
      : 'Distribua nove pontos entre Ab, Ba, Ka, Ren e Sheut. Cada Pilar pode ir de zero a cinco e nenhum pode superar o Pilar definidor do Decreto.';
    if (name === 'Afinidades e Elocuções') text = first
      ? 'Receba a Afinidade de Guilda e a Afinidade da Alma do Juiz e Decreto. Escolha outra Afinidade e uma Elocução com pré-requisitos cumpridos. Se todos os Pilares tiverem pontos, escolha uma segunda Elocução.'
      : 'Receba a Afinidade do Decreto. Escolha uma da Guilda, uma da Alma associada ao Pilar definidor e outra da Alma. Escolha duas Elocuções além da Elocução inata Sonhos dos Deuses Mortos.';
  }
  if (edition === 'demon' && ['Placas Blindadas','Asas'].includes(name)) source = 'Demon: The Descent · capítulo 3, forma demoníaca';
  return text ? { title:name, text, source, language:'pt-BR' as const } : undefined;
}
