import type { ReferenceEntry } from '../components/ClassicReference';
import { osiris } from './hunted1';

export const osirisPowers = [
  'Restaurar a Humanidade', 'Banindo o Sinal de Thoth', 'Dom de Ápis', 'Pilar de Osíris', 'Paradoxo',
  'Livro de Anúbis', 'Invocação do Amanhecer', 'Ritual da Mumificação', 'Bênção de Rá',
];
const descriptions = [
  'A primeira disciplina ensinada aos novos Filhos de Osíris é a habilidade em readquirir a Humanidade perdida. Deve ser usada em até uma semana após a perda. Medite por uma hora por ponto e teste Consciência + Empatia, com dificuldade igual à Humanidade pretendida. Cada sucesso recupera um ponto perdido. Uma falha crítica exige penitência. O uso bem-sucedido também recupera os níveis de Bardo perdidos.',
  'O Filho aprende um gesto místico contra influências sobrenaturais. Teste Destreza + Ocultismo, dificuldade 8. Some os sucessos à dificuldade da influência dirigida contra ele, inclusive Disciplinas, feitiços e Fé.',
  'O Filho pode beber de animais e obter de seu sangue a mesma nutrição que obteria com a vitae dos mortais. Contanto que os rituais apropriados sejam mantidos, esta habilidade não diminuirá com o tempo.',
  'Um ritual de uma noite consagra um lugar como Templo. Teste Força de Vontade com dificuldade determinada pelo Narrador. Cada sucesso sustenta o Templo por uma semana. Feitiços e Disciplinas no Templo têm a dificuldade reduzida em três. Muito tempo sem meditar em um Templo aumenta em um a dificuldade para evitar frenesi e torna seus gatilhos mais frequentes.',
  'Teste Raciocínio + Manipulação contra a Força de Vontade de cada ouvinte. Quem for afetado fica em transe e precisa testar Força de Vontade, dificuldade 7, para agir pelo restante da cena. Depois, a dificuldade de ferir o Filho aumenta em um.',
  'Após um ritual meditativo, teste Empatia + Ocultismo, dificuldade 6. Um beijo protege o mortal do Abraço por tantas semanas quanto os sucessos. Uma tentativa de Abraço o torna Carniçal. Em caso de falha, espere um mês lunar para tentar de novo. Uma falha crítica impede outra tentativa para aquele mortal.',
  'Teste Ocultismo + Manipulação contra a Humanidade do alvo para fazê-lo dormir como durante o dia. Cada sucesso corresponde a uma hora. Divida a parada para afetar mais alvos. Proteções do sono vampírico continuam aplicáveis.',
  'Após prender o alvo ritualmente e celebrar oito horas de ritual, teste Força de Vontade contra a do alvo. Cada sucesso corresponde a um século em torpor. A vítima pode tentar despertar uma vez por século. A dificuldade começa em 9 e cai um ponto por século.',
  'Após um mês de ascetismo, teste Humanidade, dificuldade 10. Cada sucesso concede uma hora ao sol sem dano. Uma falha crítica impede nova tentativa por uma década. A cada hora ao sol o Filho pode testar Humanidade ou uma Virtude, dificuldade 9, para tentar elevá-la.',
];
export function osirisReference(name: string): ReferenceEntry | undefined {
  const source = 'Os Caçadores Caçados · 1ª edição';
  if (name === osiris) return { title:name, language:'pt-BR', source:`${source} · p. 50–51`, text:
    'Antecedentes\n\nTodos os seus integrantes provêm de outros clãs ou são Caitiff. Existem, portanto, pouquíssimos neófitos entre eles, mas, como a filosofia dos Filhos de Osíris exige de seus integrantes um nível alto de Humanidade, também é raro que eles recrutem anciões. O nível mínimo de Humanidade que um vampiro precisa possuir para ser convidado é 8.\n\nDisciplinas da Seita\n\nQualquer uma que os Membros possuíssem antes de pertencer à seita. Além disso, todos devem aprender a Disciplina Bardo.\n\nRefúgio\n\nEles vivem comunalmente em refúgios chamados Templos, usados para meditação e estudo do Bardo.' };
  if (name === 'Bardo') return { title:name, language:'pt-BR', source:`${source} · p. 52–54`, text:
    'Esta é a Disciplina dos Filhos de Osíris, passada de uma geração para outra desde que o próprio Osíris a descobriu. Ela consiste no alcance de um estado constante de consciência mística, que se consegue apenas pela prática dos hábitos rígidos e ascéticos dos Filhos de Osíris.\n\nO Filho de Osíris precisa manter sua Humanidade igual ao seu nível mais alto de Bardo. Restaurar a Humanidade pode recuperar níveis perdidos.\n\n' +
    osirisPowers.map((power,index) => `${'•'.repeat(index+1)} ${power}\n\n${descriptions[index]}`).join('\n\n') +
    '\n\nRitual de nível nove · Renascimento\n\nUma Filha de Ísis supervisiona o ritual. Os residentes do Templo doam vitae e o vampiro testa Força de Vontade, dificuldade 10, para curar-se com essa vitae e retornar da Morte Final. O renascido perde a capacidade de criar progênie e carniçais. Só funciona uma vez por século.' };
  const index = osirisPowers.indexOf(name);
  if (index >= 0) return { title:name, language:'pt-BR', source:`${source} · Bardo ${index+1}`, text:descriptions[index] };
}
