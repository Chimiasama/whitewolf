import type { ReferenceEntry } from '../components/ClassicReference';

export const v2Abilities = {
  Talentos: ['Interpretação', 'Prontidão', 'Esportes', 'Briga', 'Esquiva', 'Empatia', 'Intimidação', 'Liderança', 'Manha', 'Lábia'],
  Perícias: ['Empatia com Animais', 'Condução', 'Etiqueta', 'Armas de Fogo', 'Armas Brancas', 'Música', 'Reparos', 'Segurança', 'Furtividade', 'Sobrevivência'],
  Conhecimentos: ['Burocracia', 'Computador', 'Finanças', 'Investigação', 'Direito', 'Linguística', 'Medicina', 'Ocultismo', 'Política', 'Ciência'],
} as const;

export const v2Clans: Record<string, string[]> = {
  Brujah: ['Rapidez', 'Potência', 'Presença'],
  Gangrel: ['Animalismo', 'Fortitude', 'Metamorfose'],
  Malkaviano: ['Auspícios', 'Dominação', 'Ofuscação'],
  Nosferatu: ['Animalismo', 'Ofuscação', 'Potência'],
  Toreador: ['Auspícios', 'Rapidez', 'Presença'],
  Tremere: ['Auspícios', 'Dominação', 'Taumaturgia'],
  Ventrue: ['Dominação', 'Fortitude', 'Presença'],
  Caitiff: [],
};

export const v2Weaknesses: Record<string, string> = {
  Brujah: 'A dificuldade dos testes de frenesi aumenta em 2.',
  Gangrel: 'Cada frenesi deixa uma nova característica animal. A cada cinco características, reduza um Atributo Social em 1.',
  Malkaviano: 'Começa com uma perturbação que nunca supera por completo, mesmo usando Força de Vontade.',
  Nosferatu: 'Tem Aparência 0 e falha em ações que dependem dela.',
  Toreador: 'A beleza pode deixá-lo imóvel, em contemplação. Um teste de Força de Vontade permite romper o fascínio rapidamente.',
  Tremere: 'Começa um passo mais próximo do Laço de Sangue com o clã, após beber o sangue de seus sete anciões.',
  Ventrue: 'Escolha um tipo de sangue que pode beber. A restrição vale mesmo sob fome extrema.',
};

const archetypeNotes: Record<string, string> = {
  Arquiteto: 'Constrói algo duradouro, com valor para os outros.',
  'Bon Vivant': 'Busca prazer e aproveita a vida enquanto pode.',
  Valentão: 'Impõe sua vontade pela força ou pela intimidação.',
  Samaritano: 'Cuida dos outros e os ajuda a enfrentar dificuldades.',
  Criança: 'Busca proteção, atenção e apoio de quem está ao redor.',
  Conformista: 'Encontra seu lugar apoiando um grupo e seus objetivos.',
  Esperto: 'Procura tirar proveito das situações por meio da astúcia.',
  Ranzinza: 'Espera o pior e desconfia das boas intenções alheias.',
  Excêntrico: 'Desafia convenções e segue padrões próprios.',
  Diretor: 'Organiza pessoas e situações para que cumpram um objetivo.',
  Fanático: 'Dedica-se a uma causa acima de outros interesses.',
  Galante: 'Busca atenção e admiração com suas ações.',
  Bufão: 'Usa humor para aliviar a tensão e enfrentar a adversidade.',
  Juiz: 'Pondera os fatos, resolve disputas e busca justiça.',
  Solitário: 'Prefere agir de forma independente.',
  Mártir: 'Aceita sacrifícios pessoais em favor dos outros ou de uma causa.',
  Rebelde: 'Resiste à autoridade e desafia imposições.',
  Sobrevivente: 'Resiste mesmo quando as circunstâncias parecem insuperáveis.',
  Tradicionalista: 'Defende métodos consagrados e costumes conhecidos.',
  Visionário: 'Enxerga possibilidades além do que os outros imaginam.',
};
export const v2Archetypes = Object.keys(archetypeNotes);
export const v2Derangements = [
  'Personalidades múltiplas', 'Fantasia', 'Regressão', 'Perfeccionismo', 'Supercompensação',
  'Obsessão', 'Paranoia', 'Amnésia', 'Maníaco-depressão', 'Delírios de grandeza',
];

const powers: Record<string, string[]> = {
  Animalismo: [
    'Sussurros Selvagens. Comunique-se com um animal por contato visual e tente obter sua cooperação.',
    'O Chamado. Imite o chamado de uma espécie para atrair os animais que o ouvirem.',
    'Canção da Serenidade. Reprima a vontade animal de um mortal ou animal, tornando-o passivo.',
    'Compartilhar o Espírito. Transfira sua consciência para um animal e aja através dele.',
    'Expulsar a Besta. Transfira seu frenesi iminente para outro indivíduo.',
  ],
  Auspícios: [
    'Sentidos Aguçados. Intensifique seus sentidos e perceba estímulos mais tênues.',
    'Percepção da Aura. Leia a aura para interpretar emoções e pistas sobre a natureza do alvo.',
    'O Toque do Espírito. Receba impressões psíquicas deixadas em um objeto.',
    'Telepatia. Projete pensamentos e sonde a mente de outra pessoa.',
    'Projeção Psíquica. Separe a consciência do corpo e viaje em forma astral.',
  ],
  Rapidez: ['Gaste 1 Ponto de Sangue por turno de uso. Cada ponto em Rapidez concede uma ação adicional com a parada de dados completa.'],
  Dominação: [
    'Comando à Mente Cansada. Dê uma ordem de uma palavra por contato visual.',
    'Hipnotizar. Implante uma sugestão mais elaborada, com efeito imediato ou condicionado.',
    'A Mente Esquecida. Examine, apague ou altere lembranças.',
    'Condicionamento. Enfraqueça aos poucos a resistência do alvo às suas ordens e dificulte interferência de outros dominadores.',
    'Possessão. Assuma o controle do corpo de um mortal enquanto seu próprio corpo fica inerte.',
  ],
  Fortitude: ['Cada ponto soma um dado à absorção normal e permite usar a própria Fortitude para absorver dano de fogo e luz solar.'],
  Ofuscação: [
    'Manto de Sombras. Permaneça imóvel e oculto onde houver cobertura.',
    'Presença Invisível. Mova-se sem ser percebido enquanto evita chamar atenção.',
    'Máscara das Mil Faces. Faça observadores perceberem outra aparência.',
    'Desaparecer do Olho da Mente. Desapareça diante de quem já estava observando você.',
    'Ocultar o Grupo. Estenda seus efeitos de Ofuscação a outras pessoas.',
  ],
  Potência: ['Cada ponto dá um sucesso automático na maioria dos testes de Força. Em Briga e Armas Brancas, conte esses sucessos na rolagem de dano. O efeito é passivo.'],
  Presença: [
    'Fascínio. Desperte interesse e simpatia nas pessoas próximas.',
    'Olhar Aterrorizante. Ameace o alvo com seus traços vampíricos para provocar medo.',
    'Transe. Desperte devoção no alvo, que continua capaz de agir por conta própria.',
    'Convocação. Chame alguém que já conheceu para que venha até você.',
    'Majestade. Projete uma aura imponente que torna difícil confrontá-lo.',
  ],
  Metamorfose: [
    'Brilho dos Olhos Vermelhos. Enxergue na escuridão completa.',
    'Garras do Lobo. Faça crescer garras que infligem dano agravado.',
    'Fusão com a Terra. Afunde em solo exposto e encontre abrigo.',
    'Sombra da Besta. Transforme-se em lobo ou morcego.',
    'Forma de Névoa. Transforme-se em névoa, atravesse frestas e escape de ataques físicos.',
  ],
  Taumaturgia: [
    'Um Gosto por Sangue. Toque o sangue e teste Percepção + Ocultismo, dificuldade 7, para descobrir informações sobre ele.',
    'Fúria do Sangue. Toque um vampiro e teste Destreza + Lábia contra a Força de Vontade do alvo para forçá-lo a gastar sangue.',
    'Potência do Sangue. Teste Manipulação + Sobrevivência, dificuldade 8, para reduzir temporariamente sua geração efetiva.',
    'Furto de Vitae. Teste Inteligência + Medicina para puxar sangue à vista a até cerca de 15 metros.',
    'Caldeirão de Sangue. Toque o alvo e teste Força de Vontade para feri-lo e destruir seu sangue.',
  ],
};
export const v2Disciplines = Object.keys(powers);

const ritualNotes: Record<string, string> = {
  'Defesa do Refúgio Sagrado': 'Após uma hora de preparo, as janelas próximas refletem a luz solar enquanto o conjurador permanece na área. Usa o sangue do conjurador nas janelas.',
  'Despertar com o Frescor do Anoitecer': 'Prepare antes de dormir para despertar em caso de perigo durante o dia e agir nos dois primeiros turnos sem o limite de dados da Humanidade.',
  'Comunicação com o Senhor': 'Use um objeto que pertenceu ao senhor para abrir uma comunicação telepática de mão dupla a qualquer distância.',
  'Proteção contra a Estaca de Madeira': 'O primeiro golpe que cravaria uma estaca no coração destrói a madeira. Dura até o próximo pôr do sol enquanto a lasca do ritual permanece na boca.',
  'Toque do Demônio': 'Uma moeda do conjurador induz antipatia pelo mortal que a carrega até o amanhecer, exceto em quem já tem laços afetivos próximos com ele.',
};
export const v2FirstRituals = Object.keys(ritualNotes);
export const v2Paths = ['Sedução das Chamas', 'Movimento da Mente', 'Controle do Clima'];

const notes: Record<string, string> = {
  Natureza: 'Arquétipo que expressa as motivações mais íntimas. Agir de acordo com a Natureza pode recuperar Força de Vontade.',
  Comportamento: 'Arquétipo que expressa a personalidade que o personagem mostra aos outros.',
  'Força de Vontade': 'Mede a determinação. Em geral, gaste 1 ponto para obter um sucesso automático em uma ação quando permitido. Começa igual à Coragem antes dos bônus e custa 2 pontos de bônus por graduação.',
  Humanidade: 'Mede a ligação com a moral humana, afeta a degeneração e limita a atividade diurna. Começa pela soma de Consciência e Autocontrole antes dos bônus e custa 1 ponto de bônus por graduação.',
  Sangue: 'A reserva inicial é 1d10. O sangue alimenta poderes, permite curar ferimentos e aumentar temporariamente Atributos Físicos. A geração determina a capacidade e o gasto por turno.',
  'Pontos de Sangue': 'A reserva inicial é 1d10. Gaste sangue para curar ferimentos, aumentar Atributos Físicos ou ativar efeitos que o exijam.',
  Geração: 'Mede a distância do vampiro em relação a Caim. Sem o Antecedente, a criação começa na 13ª geração. Cada ponto reduz esse número em um, até a 8ª.',
  'Ritual inicial': 'O primeiro ponto em Taumaturgia concede um ritual de nível 1. As trilhas são aprendidas em crônica com um tutor ou texto e experiência.',
  Interpretação: 'Representar emoções, interpretar papéis e assumir uma persona convincente.',
  Esquiva: 'Evitar golpes, disparos e outros perigos imediatos.',
  Música: 'Cantar, tocar instrumentos e realizar apresentações musicais.',
  Reparos: 'Consertar aparelhos e mecanismos com ferramentas disponíveis.',
  Burocracia: 'Navegar por procedimentos, formulários e organizações administrativas.',
  Linguística: 'Conhecer e usar idiomas além da língua nativa.',
  Vitalidade: 'A ficha registra ferimentos normais e agravados. O nível de Vitalidade determina a penalidade de dados.',
  Disciplinas: 'A criação reserva três pontos para Disciplinas de clã. Caitiff pode distribuí-los pelas dez Disciplinas básicas. Pontos de bônus podem comprar qualquer uma delas.',
  Força: 'Potência física para levantar, carregar, arrombar e causar dano em combate corpo a corpo.',
  Destreza: 'Agilidade, reflexos e coordenação dos movimentos.',
  Vigor: 'Resistência física à fadiga e a ferimentos.',
  Carisma: 'Capacidade de atrair, inspirar e influenciar pela personalidade.',
  Manipulação: 'Capacidade de conduzir as ações de outros por persuasão ou dissimulação.',
  Aparência: 'Impacto da apresentação física e da primeira impressão.',
  Percepção: 'Capacidade de notar estímulos, detalhes e mudanças no ambiente.',
  Inteligência: 'Capacidade de raciocinar, recordar e resolver problemas.',
  Raciocínio: 'Rapidez de pensamento e capacidade de improvisar sob pressão.',
  Prontidão: 'Perceber rapidamente o que acontece ao redor, como um ruído ou alguém se aproximando.',
  Esportes: 'Praticar atividades físicas como correr, saltar, escalar e nadar.',
  Briga: 'Lutar desarmado com golpes, agarrões, mordidas ou garras.',
  Empatia: 'Perceber as emoções e os pontos de vista de outra pessoa.',
  Intimidação: 'Usar ameaças e pressão para amedrontar ou obter cooperação.',
  Liderança: 'Inspirar, dirigir ou coordenar outras pessoas.',
  Manha: 'Encontrar informações e fazer contatos no ambiente das ruas.',
  Lábia: 'Ocultar motivações, enganar e perceber segundas intenções.',
  'Empatia com Animais': 'Entender, adestrar e lidar com animais.',
  Condução: 'Dirigir veículos e manter o controle em circunstâncias difíceis.',
  Etiqueta: 'Conhecer convenções sociais e agir de modo adequado à ocasião.',
  'Armas de Fogo': 'Manusear, disparar e cuidar de armas de fogo.',
  'Armas Brancas': 'Lutar com armas de combate corpo a corpo.',
  Segurança: 'Entender fechaduras, alarmes e medidas de segurança.',
  Furtividade: 'Mover-se ou agir sem ser visto ou ouvido.',
  Sobrevivência: 'Encontrar abrigo, alimento e caminhos em ambientes hostis.',
  Finanças: 'Entender dinheiro, investimentos e operações financeiras.',
  Investigação: 'Reunir indícios e conectar pistas para descobrir o que aconteceu.',
  Direito: 'Conhecer leis, procedimentos legais e o funcionamento da justiça.',
  Medicina: 'Compreender o corpo, diagnosticar doenças e tratar ferimentos.',
  Ocultismo: 'Estudar tradições ocultas, práticas místicas e o sobrenatural.',
  Política: 'Entender disputas de poder, instituições e articulações políticas.',
  Ciência: 'Compreender princípios científicos e aplicar métodos de observação e experimentação.',
  Aliados: 'Mortais que ajudam por amizade ou interesse comum. Cada ponto representa um aliado.',
  Contatos: 'Fontes principais de informação e uma rede de contatos menores. Para localizar contatos menores, teste Contatos com dificuldade 7.',
  Fama: 'Reconhecimento entre mortais, com acesso a círculos sociais e maior risco de ser reconhecido.',
  Influência: 'Poder de obter resultados e favores na sociedade mortal.',
  Lacaios: 'Serviçais ou assistentes leais, como carniçais ou outros seguidores.',
  Mentor: 'Um ou mais vampiros experientes que orientam e apoiam o personagem.',
  Rebanho: 'Grupo de mortais dos quais o vampiro pode se alimentar com facilidade.',
  Recursos: 'Meios financeiros, bens e renda à disposição do personagem.',
  Status: 'Reputação e posição na sociedade dos vampiros.',
  Consciência: 'Determina a capacidade de sentir remorso quando viola a Humanidade.',
  Autocontrole: 'Permite conter a Besta e resistir ao frenesi.',
  Coragem: 'Permite enfrentar ameaças como fogo e sol. Define a Força de Vontade inicial antes dos bônus.',
  'Sedução das Chamas': 'Cria chamas à vista. Elas iluminam, mas só queimam quando o taumaturgo as libera.',
  'Movimento da Mente': 'Move objetos com a mente. Um alvo vivo pode resistir com um teste oposto de Força de Vontade.',
  'Controle do Clima': 'Altera fenômenos meteorológicos como vento e precipitação.',
  Computador: 'Operar computadores e usar programas e sistemas de informação.',
};

export function v2Reference(name: string): ReferenceEntry {
  const source = 'Vampire: The Masquerade · 2ª edição';
  if (Object.hasOwn(v2Clans, name)) return {
    title: name,
    text: name === 'Caitiff' ? 'Vampiro sem clã. Pode distribuir os pontos iniciais entre as dez Disciplinas do livro básico.' : v2Weaknesses[name],
    details: v2Clans[name].length ? [`Disciplinas · ${v2Clans[name].join(', ')}`] : undefined,
    source: `${source} · Características`,
  };
  if (Object.hasOwn(powers, name)) return {
    title: name,
    text: powers[name].length === 1 ? powers[name][0] : 'Cada graduação dá acesso ao efeito correspondente.',
    details: powers[name].length === 1 ? undefined : powers[name].map((text, index) => `Nível ${index + 1} · ${text}`),
    source: `${source} · Disciplinas`,
  };
  const text = notes[name] ?? archetypeNotes[name] ?? ritualNotes[name];
  if (text) return { title: name, text, source: `${source} · ${ritualNotes[name] ? 'Taumaturgia' : 'Criação e características'}` };
  return { title: name, text: 'Descrição a definir com o Narrador.', source: 'Entrada da ficha' };
}
