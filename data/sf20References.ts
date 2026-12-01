import { byId, labels, maneuverLabel, styleResources, type Category } from '../lib/sf20';
import type { ReferenceEntry } from '../components/ClassicReference';

const book = 'Street Fighter RPG — 20 Anos';
const traits: Record<string, string> = {
  Força: 'Mede a potência física. Entra no dano da maioria das manobras corporais junto com a Técnica e o modificador da manobra.',
  Destreza: 'Mede coordenação e agilidade. É a base da Velocidade das manobras físicas.',
  Vigor: 'Mede resistência física. É a base da Absorção e ajuda a determinar quando um lutador fica atordoado.',
  Carisma: 'Mede a capacidade de atrair atenção, inspirar confiança ou cativar pela personalidade.',
  Manipulação: 'Mede a capacidade de influenciar decisões por persuasão, engano ou pressão.',
  Aparência: 'Mede o impacto inicial da presença física e a impressão que ela causa.',
  Percepção: 'Mede a capacidade de perceber detalhes, perigos e mudanças no ambiente.',
  Inteligência: 'Mede raciocínio lógico e compreensão. Substitui Força no cálculo normal do dano de manobras de Foco.',
  Raciocínio: 'Mede rapidez mental e reação diante do inesperado. Substitui Destreza na Velocidade de manobras de Foco.',
  Prontidão: 'Capacidade de perceber sinais imediatos, como uma emboscada ou algo fora do lugar.',
  Interrogação: 'Capacidade de conduzir perguntas e extrair informação de alguém relutante.',
  Intimidação: 'Capacidade de influenciar os outros pela ameaça ou pelo medo.',
  Perspicácia: 'Capacidade de ler intenções, emoções e sinais do comportamento alheio.',
  Manha: 'Familiaridade com a vida nas ruas, contatos informais e costumes do submundo.',
  Lábia: 'Capacidade de blefar, disfarçar intenções e convencer por meio da conversa.',
  Administrar: 'Organização de pessoas, recursos e operações.',
  Instrução: 'Capacidade de ensinar uma habilidade a outra pessoa.',
  Procurar: 'Capacidade de vasculhar e localizar pessoas, pistas ou objetos.',
  'Luta às Cegas': 'Treinamento para combater quando a visão está prejudicada, dependendo de outros sentidos.',
  Condução: 'Capacidade de dirigir veículos, inclusive durante manobras difíceis.',
  Liderança: 'Capacidade de dar direção e manter um grupo coordenado.',
  Segurança: 'Conhecimento prático de fechaduras, alarmes e sistemas de proteção.',
  Furtividade: 'Capacidade de se deslocar ou agir sem atrair atenção.',
  Sobrevivência: 'Treinamento para se orientar e encontrar abrigo e recursos em ambientes hostis.',
  Apostar: 'Experiência com jogos de azar, apostas e leitura de adversários.',
  Demolições: 'Conhecimento técnico usado na ficção para lidar com demolições.',
  Disfarce: 'Capacidade de alterar a apresentação física para esconder a própria identidade.',
  Arena: 'Quando Conhecimento, indica familiaridade com o circuito, locais de luta e seus participantes. Quando Antecedente, representa acesso a um local próprio ou controlado.',
  Computador: 'Conhecimento de computadores e sistemas de informação.',
  Investigação: 'Capacidade de reunir evidências, examinar pistas e reconstruir o que ocorreu.',
  Medicina: 'Conhecimento de cuidados, diagnóstico e tratamento de ferimentos.',
  Mistérios: 'Conhecimento sobre tradições ocultas, fenômenos inexplicáveis e práticas místicas.',
  'Conhecimento de Estilo': 'Conhecimento teórico de estilos de luta, suas tradições e formas de treinamento.',
  Ciência: 'Conhecimento das disciplinas científicas e de seus métodos.',
  Cibernética: 'Conhecimento fictício de próteses, implantes e sistemas cibernéticos.',
  Direito: 'Conhecimento de leis e procedimentos legais.',
  Publicidade: 'Capacidade de divulgar eventos, equipes e lutas para atrair público.',
  Reparos: 'Conhecimento de manutenção e conserto de máquinas e equipamentos.',
  Finanças: 'Conhecimento de dinheiro, negócios e investimentos.',
  Linguística: 'Conhecimento de idiomas além daquele aprendido naturalmente pelo personagem.',
  Aliados: 'Pessoas de confiança que podem ajudar o lutador quando têm condições de fazê-lo.',
  Mascote: 'Animal associado ao lutador. Uma graduação maior representa um companheiro mais excepcional ou um vínculo mais estreito.',
  Apoio: 'Estrutura ou organização que oferece ajuda ao personagem.',
  Contatos: 'Rede de pessoas que fornece informações ou acesso a recursos específicos.',
  Fama: 'Reconhecimento público do lutador fora do seu círculo imediato.',
  Empresário: 'Pessoa que organiza oportunidades, negocia e ajuda o lutador na carreira.',
  Recursos: 'Dinheiro, posses e capacidade de obter bens ou serviços.',
  Sensei: 'Mestre ou instrutor que orienta o desenvolvimento do lutador.',
  Staff: 'Equipe de apoio que acompanha o lutador e desempenha funções especializadas.',
  'Híbrido Animal': 'Origem que combina traços humanos e animais. Altera o orçamento de Atributos, concede Mascote e Esportes e permite escolher manobras básicas do híbrido. Em graduações altas, pode conceder habilidades naturais.',
  Cibernético: 'Representa melhorias cibernéticas. Alterações iniciais afetam Atributos, Habilidades, Honra e Saúde. O Antecedente também pode substituir Foco para aprender determinadas manobras.',
  Elemental: 'Representa afinidade com ar, água, fogo ou terra. A graduação e o elemento determinam o acesso às manobras elementais.',
  Soco: 'Técnica usada nas manobras de mãos, braços e golpes similares. Entra no dano e nos pré-requisitos de manobras dessa categoria.',
  Chute: 'Técnica usada em golpes com pernas e pés. Entra no dano e nos pré-requisitos das manobras de chute.',
  Bloqueio: 'Técnica defensiva. No bloqueio básico, some sua graduação ao Vigor para calcular a Absorção.',
  Apresamento: 'Técnica de agarrar, projetar e imobilizar adversários. Várias manobras de apresamento ignoram o benefício de bloquear.',
  Esportes: 'Técnica de mobilidade atlética. É a base do Movimento nas cartas e um pré-requisito de manobras acrobáticas.',
  Foco: 'Técnica que canaliza energia interior. Em geral, as cartas de Foco usam Raciocínio na Velocidade e Inteligência no Dano.',
  Chi: 'Reserva de energia interior, com valor inicial definido pelo estilo. O custo de uma manobra pode consumir Chi temporário. Um teste de Honra após o combate pode recuperar pontos. A reserva permanente tem teto 10.',
  'Força de Vontade': 'Representa determinação. O estilo define o valor inicial e algumas manobras consomem pontos temporários. Normalmente gasta-se no máximo um ponto por turno. Testes de Honra podem recuperar pontos após o combate. O teto permanente é 10.',
  Saúde: 'Reserva que diminui com o dano. Em zero, o lutador fica inconsciente. A criação padrão começa em 10, a cibernética em 12 e o teto é 20. Dano excedente é tratado como agravado.',
  Honra: 'Mede a conduta do lutador segundo seu código. O valor permanente também é usado no teste de recuperação de Chi ou Força de Vontade após um combate.',
  Glória: 'Mede a reputação do lutador no circuito. Resultados e ações marcantes podem alterar seus pontos temporários.',
  'Pontos de Poder': 'Orçamento para manobras especiais e combos. Começa em 7. Quatro pontos de bônus compram um ponto adicional. Confira o custo por estilo e os requisitos antes de comprar.',
  'Renome temporário': 'Pontos registrados separadamente para Honra e Glória. O Narrador concede ou retira pontos de acordo com as ações e resultados do lutador.',
  Combos: 'Sequência comprada de duas ou três manobras executadas em turnos consecutivos. A segunda e a terceira recebem +2 de Velocidade em sequência. A opção atordoante também acumula dano para atordoamento.',
};
const styles: Record<string, string> = {
  'Aikidô': 'Estilo defensivo que redireciona a força do adversário. Favorece bloqueios, projeções e controle com pouco impacto direto.',
  Baraqah: 'Arte de disciplina espiritual e combate. A prática combina movimentos defensivos, redirecionamento e domínio do Chi.',
  Boxe: 'Estilo de ringue baseado em socos, guarda, movimentação e pressão. Seu repertório se concentra nas mãos.',
  Capoeira: 'Arte afro-brasileira que combina ginga, ritmo, acrobacia, chutes e esquivas.',
  'Forças Especiais': 'Treinamento militar versátil, com técnicas de combate próximo e ênfase em eficiência.',
  'Jeet Kune Dô': 'Abordagem adaptável que combina técnicas de várias origens. A criação pode registrar um estilo anterior, que altera os custos de algumas manobras.',
  'Jiu Jitsu': 'Prioriza controle, projeções e imobilizações. Na criação, exige Apresamento 2 e Esportes 2 e concede Throw e Breakfall.',
  Kabaddi: 'Estilo que associa disciplina corporal e mental a manobras de Foco. Seu repertório inclui técnicas de Chi e alcance incomum.',
  'Karatê Shotokan': 'Estilo disciplinado com golpes diretos, chutes e domínio do Chi. Tem custo próprio para Dragon Punch.',
  'Kickboxing Ocidental': 'Estilo de ringue que combina o jogo de mãos do boxe com chutes e pressão atlética.',
  'Kung Fu': 'Estilo de repertório amplo, com movimentos inspirados em diferentes escolas, golpes, defesas e técnicas de Chi.',
  'Kung Fu do Corvo Majestoso': 'Escola de Kung Fu voltada a uma postura controlada e ataques repentinos, com repertório próprio.',
  'Ler Drit': 'Estilo com ênfase em poderes psíquicos e uso agressivo do Foco.',
  Lua: 'Arte havaiana com repertório voltado ao domínio em curta distância e às manobras de controle.',
  'Luta Livre': 'Estilo de ringue centrado em apresamentos, projeções e manobras de grande impacto.',
  'Luta Livre Nativo Americana': 'Estilo que combina apresamentos poderosos, projeções e técnicas atléticas.',
  'Muay Thai': 'Arte tailandesa com ênfase em pernas, joelhos, cotovelos e golpes de curta distância.',
  Ninjitsu: 'Estilo que combina técnicas de infiltração, mobilidade e manobras especiais próprias.',
  'Ninjitsu Espanhol': 'Estilo acrobático e veloz, com opções de luta armada e deslocamento.',
  Pancrácio: 'Estilo de origem grega que combina golpes diretos e apresamentos.',
  Sambo: 'Estilo de projeções, controle corporal e apresamentos de grande potência.',
  Savate: 'Arte francesa de combate que combina boxe e chutes precisos.',
  Silat: 'Família de artes do Sudeste Asiático com golpes, controles, técnicas de Foco e repertório armado.',
  'Soul Power': 'Estilo voltado à energia psíquica, com manobras de Foco e disciplina interior.',
  Sumô: 'Estilo japonês que usa equilíbrio, força e deslocamento para controlar o espaço e mover o adversário.',
  'Tai Chi Chuan': 'Arte de movimentos controlados, redirecionamento e cultivo do Chi. Começa com Chi elevado.',
  'Wu Shu': 'Estilo chinês acrobático, com chutes, deslocamentos e manobras que valorizam precisão e agilidade.',
};
const basic: Record<string,string> = {
  jab: 'Soco rápido e leve.', strong: 'Soco que equilibra Velocidade e Dano.', fierce: 'Soco pesado com menos Velocidade e Movimento.',
  short: 'Chute curto e rápido.', forward: 'Chute intermediário com mais Dano e menos Movimento.', roundhouse: 'Chute circular forte, com menor Velocidade.',
  block: traits.Bloqueio, move: 'Usa o turno para percorrer uma distância maior sem atacar.', grab: traits.Apresamento,
  bite: 'Manobra básica de híbrido que usa o Antecedente Híbrido Animal no lugar de uma Técnica para o Dano.',
  tail: 'Manobra básica de híbrido com cauda. Usa o Antecedente Híbrido Animal para o Dano.',
  claw: 'Manobra básica de híbrido com garras. Usa o Antecedente Híbrido Animal para o Dano.',
};
export function sfTrait(name: string, category?: Category): ReferenceEntry {
  const title = category === name ? labels[category] : name;
  const key = title.replace(/ permanente$/, '');
  const text = traits[key] ?? (category === 'techniques' ? 'Técnica usada para calcular cartas de combate com o equipamento correspondente. Sua graduação entra nas manobras desse equipamento.' : 'Característica registrada na ficha conforme as opções da crônica.');
  const chapter = ['Pontos de Poder', 'Combos'].includes(key) ? 'cap. 6' : 'cap. 4';
  return { title, text, source: `${book} · ${chapter}` };
}
export function sfStyle(name: string): ReferenceEntry {
  const [chi, willpower] = styleResources[name];
  return { title: name, text: styles[name], details: [`Chi inicial ${chi}`, `Força de Vontade inicial ${willpower}`], source: `${book} · cap. 5, pp. 53–74` };
}
const moveDescriptions: Record<string, string> = {
  'Buffalo Punch': 'Golpe descendente com as mãos unidas, que troca Velocidade por Dano. Seu Movimento é fixo em um hexágono.',
  'Dashing Punch': 'Soco em avanço que permite cobrir mais distância que um soco básico. Consome Força de Vontade.',
  'Elbow Smash': 'Golpe de cotovelo de curta distância. Use a Técnica Soco e os modificadores da carta.',
  Haymaker: 'Soco amplo e pesado, com ênfase em Dano. Use os modificadores da carta.',
  'Head Butt': 'Cabeçada classificada como manobra de Soco. Use os modificadores da carta.',
  'Spinning Back Fist': 'O lutador gira e atinge com o dorso do punho. Use a Técnica Soco.',
  'Double-Hit Knee': 'Joelhada dupla. Consulte os modificadores de Dano para os dois impactos.',
  'Flash Kick': 'Chute que sobe em arco durante uma cambalhota. Requer Chute, Esportes e Foco.',
  'Flying Knee Thrust': 'Joelhada em salto com avanço, resolvida pela Técnica Chute.',
  'Handstand Kick': 'Chute executado com o corpo invertido e apoiado nas mãos.',
  'Lightning Leg': 'Série de chutes rápidos que concentra vários impactos numa só manobra.',
  'Reverse Frontal Kick': 'Chute frontal com trajetória invertida. A carta usa a Técnica Chute.',
  'Scissor Kick': 'Chute em que as pernas se abrem em tesoura. Consulte a carta para os modificadores.',
  'Air Suplex': 'Projeção de apresamento que permite executar um suplex no ar.',
  'Improved Pin': 'Variação avançada de imobilização. Use os requisitos e os modificadores da carta.',
  'Siberian Suplex': 'Variação de suplex associada ao repertório de Sambo. Usa Apresamento para o Dano.',
  'Upper Tail Strike': 'Golpe ascendente com a cauda de um híbrido animal.',
  Drench: 'Manobra de Foco que projeta água elemental contra o alvo.',
  'Elemental Skin': 'Manobra que envolve o lutador em seu elemento para alterar sua proteção conforme a carta.',
  'Fire Strike': 'Ataque de Foco que manifesta fogo elemental.',
  'Inferno Strike': 'Manobra de Foco que intensifica os efeitos do fogo elemental.',
  Vacuum: 'Manobra de Foco do elementalista do Ar que altera o ar na área atingida.',
  Venom: 'Manobra de Foco que permite ao híbrido animal usar um ataque venenoso.',
};
export function sfMove(id: string, title: string, page: number): ReferenceEntry {
  const move = byId[id];
  if (!move) return { title, text: basic[id] ?? 'Carta calculada com a Técnica e os modificadores do equipamento registrado na ficha.', source: `${book} · p. ${page}` };
  const summary = move.name === 'Dragon Punch'
    ? 'Dragon Punch, também chamado Shoryuken, é um uppercut em salto. Conta como Manobra Aérea. Se causar dano a um oponente no ar, derruba o alvo. Um alvo no chão é empurrado um hexágono. Pode interromper um projétil para saltar sobre ele, mas nessa reação não atinge quem o disparou.'
    : moveDescriptions[move.name]
      ? `${moveDescriptions[move.name]}${move.rules && !/^use os modificadores abaixo[.!]?$/i.test(move.rules) ? '\n\n' + move.rules : ''}`
      : move.rules || (move.name === 'Rising Storm Crow' ? 'Uma projeção aérea que exige deslocar-se pelo menos dois hexágonos antes de alcançar o alvo. São dois testes de dano, um de Força −3 e outro de Força ×2, que se acumulam para atordoar. O alvo cai mesmo sem sofrer dano e pode ser arremessado na direção do movimento.' : 'Manobra especial resolvida pelos modificadores de sua carta.');
  return { title: maneuverLabel(move), text: summary, source: `${book} · p. ${move.page}`, details: [
    `Pré-requisitos · ${move.requirements || 'Nenhum'}`,
    `Custo em jogo · ${move.Custo}`,
    `Velocidade ${move.Velocidade} · Dano ${move.Dano} · Movimento ${move.Movimento}`,
    `Pontos de Poder · ${Object.entries(move.costs).map(([style, value]) => `${style} ${value}`).join(' · ')}`,
  ] };
}
