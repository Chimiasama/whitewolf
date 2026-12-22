const source = 'Os Caçadores Caçados · 1ª edição';
const entries: Record<string, [number,string]> = {
  Motivação: [2486, 'A Motivação é o que levou o personagem a caçar vampiros. Pode ser vingança, senso de dever ou outra razão pessoal.'],
  Método: [2513, 'O Método é a forma pela qual o caçador age. Pense se o personagem usa lógica e investigação, recorre ao misticismo ou prefere a força direta.'],
  Residência: [2511, 'Ao invés de Refúgio, anote Residência. Esta é a sua casa ou base, onde você vive quando descansa da caçada. Você pode ter duas ou mais — uma para a vida pública e outra para se esconder quando as sombras estiverem vasculhando as ruas à sua procura.'],
  'Pontos de Bônus': [2531, 'O caçador possui 21 Pontos de Bônus. Ele pode somá-los aos seus Atributos, suas Habilidades, Vantagens, Humanidade e Força de Vontade. Ele pode usá-los também para comprar Qualidades e Defeitos, conforme listadas no Guia dos Jogadores, ou pode comprar Númina, os poderes sobrenaturais que podem ser possuídos por um mortal.'],
  Númina: [2668, 'Os mortais não podem comprar Disciplinas vampíricas. Um caçador mortal pode ter Númina: Habilidades Psíquicas, Taumaturgia e Fé. Durante a criação de personagem, a Númina é comprada somente com Pontos de Bônus.'],
  Fé: [2928, 'Custa 5 pontos de bônus para comprar um nível de Fé. Para aumentar a Fé com experiência, até o nível 5 o custo é o nível corrente × 3. Acima de 5, custa o nível atual × 5.'],
  Telepatia: [2692, 'Permite ler mentes. O personagem testa Inteligência + Empatia. Nos primeiros níveis, capta emoções e pensamentos superficiais. Nos níveis mais altos, alcança memórias, pensamentos profundos e segredos. Cada nível custa 7 bônus. Adquirir um segundo poder psíquico custa 14 bônus.'],
  Psicocinese: [2717, 'Permite mover objetos com a mente. Teste Raciocínio + Esportes, dificuldade 8. Gestos ajudam nos níveis iniciais. A graduação determina o peso, a distância e quantos objetos podem ser movidos.'],
  Clarividência: [2734, 'Uso dos sentidos à distância. O alcance progride do prédio onde o personagem está para a cidade, região, país e enfim qualquer parte do mundo. Os níveis mais altos permitem usar mais sentidos.'],
  Premonição: [2757, 'Capacidade de ver o futuro.'],
  Mediunidade: [2757, 'Capacidade de ver e conversar com espíritos.'],
  'Experiência Extracorporal': [2757, 'Capacidade de realizar projeção astral.'],
  'Invocação de Feitiço': [2770, 'Para conjurar, teste Invocação de Feitiço + graduação do feitiço, dificuldade igual à graduação + 4. Um feitiço exige que o Atributo Mental correspondente seja pelo menos igual à sua graduação.'],
  Duração: [2770, 'Permite prolongar os efeitos de um feitiço. Requer que a Invocação seja bem-sucedida.'],
  Extensão: [2770, 'Permite ampliar a área de um feitiço. Requer que a Invocação seja bem-sucedida.'],
  Ritual: [2799, 'Permite realizar rituais taumatúrgicos. O personagem precisa ter em Ritual pelo menos a graduação do ritual que deseja aprender.'],
  'Pele Grossa': [2591, 'Um vampiro precisa vencer um teste de Força + Potência contra o Vigor do caçador para perfurar a pele com a mordida enquanto ele estiver se debatendo.'],
  'Sangue Venenoso': [2607, 'Cada ponto de sangue que um Membro beber causa a ele um nível de dano não agravado.'],
  'Sangue Potente': [2599, 'Um Membro recebe dois pontos de sangue por ponto bebido. Isso faz do caçador um alvo cobiçado.'],
  'Semelhança com Membros': [2611, 'O caçador pode ser confundido com um Membro devido à sua aparência.'],
  'Aura Pálida': [2625, 'Qualquer cor que a sua aura assumir será pálida, como a de um vampiro. Se um vampiro obtiver menos de cinco sucessos num teste de Percepção de Aura, ele acreditará que você é um deles.'],
  Invisível: [2629, 'A sua natureza faz com que seja muito difícil para os Membros olharem para você. Para eles, você possui nível 1 de Ofuscação.'],
  'Punho de Deus': [2633, 'Designa um ataque que causa dano agravado contra vampiros. Exige Humanidade 7 ou mais.'],
  'Visão Clara': [2646, 'Você pode atravessar todos os níveis de Ofuscação vampírica com um teste de Percepção + Prontidão contra o nível de Ofuscação + 3.'],
  'Viciado em Vitae Vampírica': [2585, 'Você precisa da sensação que o sangue vampírico lhe dá. Quando não está bebendo sangue de vampiro, sente-se morto e desestimulado.'],
  Hemofílico: [2597, 'Um corte não para de sangrar sem ajuda médica. Um vampiro não consegue fechar o ferimento da mordida com uma lambida.'],
  'Vontade de Ferro': [2620, 'Custa um ponto extra (total de quatro pontos) para que um caçador mortal seja imune à Dominação dos vampiros.'],
  'Vontade Fraca': [2621, 'O caçador fica mais suscetível à Dominação e não pode empregar Taumaturgia.'],
  'A Besta Interior': [2664, 'O caçador está sujeito aos impulsos violentos da própria Besta.'],
};
const spells: readonly [string,number,number,string,string][] = [
  ['Faro para Vampiros',2804,1,'Percepção','O invocador sente a presença de um Membro nas proximidades, sem localizar o alvo.'],
  ['Fuga aos Olhos dos Mortos-Vivos',2806,2,'Percepção','Some os sucessos da invocação à dificuldade de carniçais e vampiros que procuram pelo invocador enquanto ele se esconde.'],
  ['Vozes dos Mortos',2808,3,'Percepção','Permite conversar com recém-falecidos próximos cujas cordas vocais ainda possam ser usadas.'],
  ['Manto das Sombras',2810,4,'Percepção','Na escuridão, enquanto imóvel, o invocador fica invisível à visão comum. Outros sentidos e Percepção da Aura ainda podem detectá-lo.'],
  ['Visão Verdadeira',2812,5,'Percepção','Permite ver através da névoa e da poeira e disputar Percepção + Prontidão contra Raciocínio + Furtividade para penetrar Ofuscação.'],
  ['Dom da Psiquê',2816,1,'Inteligência','Revela o estado mental atual do alvo, como frenesi, sono, torpor ou meditação.'],
  ['Retorno da Luz',2818,2,'Inteligência','Enquanto o feitiço estiver ativo, o alvo fica protegido contra uma condição mental ou sobrenatural (como medo sobrenatural, coerção mental ou influência emocional — definição exata a critério do Narrador).'],
  ['Confissão',2827,3,'Inteligência','Após invocar, teste Carisma + Intimidação contra a Força de Vontade do alvo para constrangê-lo a responder sinceramente.'],
  ['Proteção da Mente',2831,4,'Inteligência','Os sucessos da invocação reduzem os sucessos de tentativas externas de Dominação sobre o alvo.'],
  ['Coração do Mal',2833,5,'Inteligência','Revela quem realmente está por trás das ações de um indivíduo, incluindo Dominação, subornos e Laços de Sangue.'],
  ['Trazer ao Corpo',2837,1,'Raciocínio','Acorda uma pessoa de sono profundo. Não desperta vampiros em torpor.'],
  ['Luz do Espírito Verdadeiro',2839,2,'Raciocínio','A convicção do invocador o torna mais persuasivo. Some os sucessos da invocação conforme o teste social descrito.'],
  ['Alma da Árvore',2841,3,'Raciocínio','Encanta uma estaca. Some os sucessos do feitiço à tentativa de empalar um vampiro com ela.'],
  ['Escudo do Pensador',2843,4,'Raciocínio','Cada sucesso da invocação reduz os sucessos de Presença que afetariam a pessoa protegida.'],
  ['Lampejo',2845,5,'Raciocínio','Cria uma explosão de luz que cega quem pode vê-la e pode levar vampiros ao frenesi.'],
];
const powers = spells.map(([name,line,level,group,text]) => {
  const id = `feitico-${line}`;
  entries[id] = [line,text];
  return { id,name,group,level };
});
export default { powers, refs: Object.fromEntries(Object.entries(entries).map(([name,[line,text]]) => [name,{ line,text,book:source }])) };
