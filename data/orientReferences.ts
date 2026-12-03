import type { ReferenceEntry } from '../components/ClassicReference';
import { orientRestoredDisciplines } from './orientRestoredDisciplines';
import { orientDisciplines } from './orientDisciplineReferences';
import { v2Reference } from './v2';
import { v20Reference } from './v20References';

const identity: Record<string, string> = {
  Norte: 'Os vampiros do norte são incumbidos de manter as tradições dos Kuei-jin e de punir os indivíduos que as infringem. Eles atuam como magistrados e juízes de sua espécie, investigando e arbitrando disputas. Sua cor é o preto. Seu número é o 6.',
  Oeste: 'Os sábios dizem que os vampiros do oeste mantêm os laços com os mortos e os mundos do além. O trabalho dos vampiros ligados ao oeste é levar a cabo as punições determinadas pelos mandarins. Também é sua responsabilidade interpretar e cumprir os desejos dos espíritos do Reino Médio. Sua cor é o branco, seu número é o 9.',
  Centro: 'Os vampiros do Centro da Grande Roda são, falando metaforicamente, a alma de sua sociedade. Eles exploram sua própria natureza e também ajudam outros a encontrar um lugar em meio às relações intrincadas do universo. Sua cor é o amarelo, seu número é o 5.',
  Sul: 'Os vampiros do sul são a força motriz da Roda das Eras. Mudando sempre, nunca previsível, um vampiro do sul muitas vezes se vê em conflito com os membros mais tradicionais de sua sociedade. Eles são os líderes dos Kuei-jin, os criadores e destruidores. Sua cor é o vermelho, seu número é o 7.',
  Leste: 'Os vampiros ligados ao leste são os “ceifeiros”, a casta celeireira dos Kuei-jin. É sua responsabilidade manter-se entre os rebanhos mortais durante a noite, assegurando-se de que tudo esteja em harmonia. Sua cor é o azul e seu número é o 8.',
  'O Uivo do Tigre-Demônio': 'O Caminho do Sul, do Fogo e da Chama-Fantasma. Sua Virtude é o P’o.',
  'O Caminho do Grou Resplandecente': 'O Caminho do Norte, da Água e do Sangue. Sua Virtude é o Hun.',
  'O Canto das Sombras': 'O Caminho do Oeste, do Metal e dos Ossos. Sua Virtude é o Yin.',
  'A Trilha dos Mil Sussurros': 'O Caminho do Centro, da Terra e do Jade. Sua Virtude é o Equilíbrio.',
  'A Dança do Dragão Inquieto': 'O Caminho do Leste, da Madeira e da Carne. Sua Virtude é o Yang.',
  Bandido: 'O Bandido pode forçar um teste de natureza sombria sempre que alguém tenta ordenar o personagem a fazer algo ou tenta colocá-lo “em seu devido lugar”.',
  Bárbaro: 'O Bárbaro procura rejeitar os costumes tradicionais Kuei-jin e substituí-los pelos métodos indisciplinados dos Kin-jin.\n\nO Bárbaro pode forçar um teste de natureza sombria sempre que a lealdade a uma prática tradicional causar dor ou algum outro tipo de desconforto ao Kuei-jin. Ele também pode tentar se manifestar sempre que o Cataio entra em contato com um Kin-jin.',
  Enganador: 'O Enganador não vê utilidade na verdade, seja ela boa, ruim ou indiferente. Ele pratica a mentira apenas para mentir.\n\nO Enganador pode forçar um teste de natureza sombria sempre que uma mentira for mais vantajosa para o Kuei-jin do que uma verdade seria.',
  Demônio: 'O Demônio procura devorar tudo. Qualquer coisa mais fraca que o Kuei-jin é uma presa, e qualquer coisa mais forte é um poder que pode ser subjugado através da traição.\n\nO Demônio pode forçar um teste de natureza sombria quando vê uma oportunidade de tornar-se mais forte através da destruição de outro.',
  Tolo: 'Um Hun atormentado pelo Tolo irá sofrer uma não-vida frustrante, pois o P’o pede explicações até mesmo para as ações mais simples ou óbvias.\n\nO Tolo pode forçar um teste de natureza sombria sempre que o Hun não souber o que dizer ou fazer.',
  Legalista: 'O P’o Legalista não tolera um desvio na ordem celestialmente determinada. Não há espaço para interpretações ou improvisações no mundo desse P’o.\n\nO P’o Legalista pode forçar um teste de natureza sombria em qualquer momento em que faltar ao devido respeito por um inferior, sendo que é o P’o quem decide exatamente o que é um “inferior”.',
  Macaco: 'Ele é uma criatura do momento, e cada novo prazer ou distração é a coisa mais importante do mundo.\n\nO Macaco força um teste de natureza sombria se encontrar uma distração que possa desviar a atenção do Kuei-jin de um objetivo determinado.',
  Escravo: 'O Escravo não confia no julgamento do Kuei-jin, o qual ele procura atrapalhar o tempo todo. Sempre que possível, o Escravo faz de tudo para colocar o Kuei-jin sob o controle de outra pessoa.\n\nO Escravo pode forçar um teste de natureza sombria sempre que o Kuei-jin estiver na presença de alguém que pareça mais velho, forte ou sábio. O Escravo também pode tentar assumir o controle sempre que as decisões do Hun tiverem um resultado desastroso.',
};
const traits: Record<string, string> = {
  Yin: 'A Virtude Yin quantifica a sintonia do personagem com as energias sombrias e negativas. Ela é usada quando se resiste à alma de fogo, quando se utiliza ou localiza Disciplinas baseadas no Yin e quando se lida com fantasmas e outros espíritos Yin.',
  Yang: 'É o Yang que dá ao Kuei-jin um corpo após o Segundo Alento, mas também é o Yang que causa a fome extraordinária do vampiro. Ele é a paixão e a fúria, a força que impele o Kuei-jin à luta e ao triunfo mesmo após a morte.',
  Hun: 'A Virtude Hun assemelha-se à Consciência ou à Humanidade, embora também quantifique o senso de honra e razão do personagem.',
  'P’o': 'O P’o mede a força da Besta do personagem.\n\nA assim chamada “natureza de fogo” e a “natureza sombria” são manifestações da influência do P’o.',
  'Força de Vontade': 'A Força de Vontade é utilizada basicamente da mesma forma como fazemos em outros jogos. A Força de Vontade inicial de um Cataio é igual ao seu nível de Hun.',
  'Shintai do Sangue': 'Assim como um alquimista pratica a transmutação, o praticante do Shintai do Sangue aprende a concentrar o Chi através dos humores do corpo morto-vivo.',
  'Shintai dos Ossos': 'Concentração do corpo como um receptáculo para energias da morte.',
  'Shintai do Jade': 'Polarização do corpo para agir como uma “matéria de alma” para concentrar o Chi.',
  'Shintai da Carne': 'Os dons Yang inquietantes dos “dragões de jade”.',
  'Shintai da Chama-Fantasma': 'Conjuração da chama do tempo das sombras do mundo espiritual.',
  Equilíbrio: 'Manutenção de um equilíbrio harmonioso entre o Yin e o Yang, o Hun e o P’o.',
  'Prana Yang': 'Sintonia do corpo com seu Yang interior. A graduação da Disciplina é limitada pelo menor valor entre Destreza e Vigor. Seus poderes exigem que o vampiro possa se movimentar.',
  'Prana Yin': 'Sintonia do corpo com seu Yin interior. A graduação da Disciplina é limitada pelo menor valor entre Percepção e Vigor.',
  Trama: 'Manipulação do Chi no ambiente.',
  Cultivo: 'O P’o precisa ser compreendido e controlado.',
  'Chi’iu Muh': 'Os segredos verdadeiros do terceiro olho.',
  Interiorizar: 'Concentração da vontade para feitos prodigiosos e para perceber verdades ocultas.',
  Obrigação: 'A alma mais forte prevalece e a família é mais forte que o indivíduo.',
  'Vento Negro': 'Velocidade selvagem, assustadora e reflexos dados pelo Demônio.',
  'Shintai Demoníaco': 'Permite que o P’o possua o corpo e transforma-o num demônio. A transformação demora três turnos e custa três pontos de Chi Demoníaco. Cada ponto na Disciplina acrescenta uma característica à forma, que é sempre a mesma. Seus bônus cumulativos são Força, Destreza e Vigor +1 no primeiro nível, Força +1 no segundo, Vigor +1 no terceiro, Força +1 no quarto e Destreza +1 no quinto. Carisma e Aparência caem a zero durante a transformação.',
  Garras: 'A forma demoníaca ganha garras que infligem dano agravado de Força +2.',
  'Armadura Demoníaca': 'A armadura acrescenta um dado para absorver dano, inclusive agravado. Esta característica pode ser escolhida mais de uma vez.',
  'Arma Demoníaca': 'Uma arma mística de mão aparece na forma demoníaca e causa dano agravado conforme o tipo de arma.',
  'Braços Extras': 'Um par extra de braços acrescenta dois dados para agarrar ou simular ataques múltiplos.',
  Imundície: 'Oponentes muito próximos perdem um dado em suas paradas, exceto os que também estiverem em forma demoníaca.',
  Horror: 'A forma afeta humanos de modo semelhante ao Delírio. Uma segunda escolha permite ativar ou desativar o efeito à vontade.',
  Hoste: 'Rostos demoníacos podem morder automaticamente oponentes agarrados, infligindo dano agravado de Força +1.',
  'Tamanho Enorme': 'A forma gigante recebe três Níveis de Vitalidade extras no grau Escoriado.',
  Bocarra: 'A mordida com as presas da forma demoníaca inflige dano agravado de Força +3.',
  Espinhos: 'Colisões corporais causam dano agravado. Quem sofre uma falha crítica ao atacar a forma com Briga ou Artes Marciais pode sofrer dano agravado igual à própria Força.',
  Cauda: 'A cauda preênsil pode usar armas, golpear e executar manobras marciais adequadas.',
  'Ferrão de Escorpião': 'A cauda adquire um ferrão capaz de aplicar veneno. Esta característica exige a Cauda.',
  'Terceiro Olho': 'O olho adicional concede um dado em testes de Percepção e é independente da Disciplina Chi’iu Muh.',
  Asas: 'A forma demoníaca adquire asas.',
  Wu: 'Essa “família” pode ser um grupo relacionado ou um bando variado de discípulos.',
  'Equilíbrio do Chi': 'Um personagem com uma Virtude do Chi dois ou mais pontos acima da oposta é considerado sintonizado com a Virtude do Chi em questão.',
  'Natureza Hun': 'A Natureza Hun determina a personalidade “normal” do personagem.',
  'Natureza P’o': 'A Natureza P’o é a personalidade do Demônio do personagem — o que os Kin-jin chamam de Besta.',
  Horóscopo: 'Você recebeu augúrios particularmente auspiciosos — ou agourentos. Principalmente no Quincunx, tais presságios são encarados com muita seriedade.',
  'Talismã de Jade': 'Você foi abençoado com um talismã que armazena Chi.',
  Nushi: 'Na maioria dos casos, esse Antecedente não se aplica diretamente ao personagem, mas ao wu como um todo. Os personagens recebem a homenagem de um espírito Yin ou Yang dos mundos espirituais.',
  Ritos: 'O Antecedente Ritos indica quantos níveis de ritos um personagem conhece no começo da crônica. Um personagem pode conhecer muitos ritos pequenos ou um rito grande.',
  Rituais: 'Você não pode realizar um rito de um nível maior do que seu nível no Conhecimento Rituais.',
  Acrobacia: 'Você é um acrobata treinado que conhece os truques da ginástica extravagante.\n\nCada ponto que você possui nessa Perícia permite que você ignore a perda de um Nível de Vitalidade por dano em quedas.',
  'Ofícios': 'Os Kuei-jin adoram a estética, e as criações do artesanato que sejam práticas e belas são muito estimadas por eles.',
  'Artes Marciais': 'Os personagens que tiveram treinamento em artes marciais podem usar essa Perícia para substituir o Talento Briga.\n\nDurante a criação do personagem, a Perícia Artes Marciais custa dois pontos de Perícia por ponto desejado. Se a Perícia for aumentada com pontos de bônus, cada ponto adicional comprado custa três pontos de bônus.',
  Atuação: 'A Perícia Atuação indica algum nível de domínio de uma forma particular de arte: música, drama, pintura, dança ou alguma outra coisa.',
  Predição: 'Você é excepcionalmente habilidoso nas práticas formais e informais de previsão do futuro e interpretação de augúrios.',
  Tortura: 'Os mandarins Cataios valorizam a verdade, e alguns Kuei-jin conhecem os tipos de maldades engenhosas e algumas crueldades suficientemente brutais para fazer um Tolo dizer a verdade.',
  Enigmas: 'Essa Característica, um reflexo dos koans Zen e charadas taoistas, permite que você resolva enigmas, compreenda koans, decifre significados ocultos e navegue pelos mundos espirituais.',
  Linguística: 'Cada ponto em Linguística dobra a capacidade de idiomas “extras” do personagem. Assim, um ponto fornece um idioma adicional, dois fornecem dois, três fornecem quatro, quatro fornecem oito e cinco fornecem dezesseis.',
  Akuma: 'Você foi tachado de akuma, um pária controlado pelo demônio. Você foi proscrito pela sociedade Kuei-jin e dispensado de qualquer consideração em relação aos Cinco Caminhos.',
  'Mentor Demoníaco': 'Se você realmente serviu os Reis Yama, você pode escolher a Qualidade Mentor Demoníaco, que é uma Qualidade separada de cinco pontos que pode ser comprada apenas por um akuma.',
  Contaminado: 'Você ingeriu Chi contaminado e carrega sua mácula.',
  'Corpo Diferente': 'Você retornou ao mundo num corpo diferente daquele que sua alma habitou durante a vida mortal. Esse corpo não é inteiramente confortável para você.',
  Analfabeto: 'Você não sabe ler nem escrever. Não importa quantos pontos de Linguística possua, sua aptidão é apenas para falar em todas as línguas.',
  'Ancestrais Vingativos': 'Seus ancestrais não aprovam o que você se tornou e procuram toda e qualquer oportunidade para fazer com que você saiba disso.',
};
const restoredTraits: Record<string, { line: number; text: string }> = {
  'Artefato Mágico': { line: 6535, text: `Você possui um ou mais artefatos criados em alguma Era anterior. Esses artefatos místicos podem ser armas, joias ou outras relíquias místicas. Os artefatos podem ter sido oferecidos por mentores ou mandarins, ou, o que é improvável, você pode simplesmente tê-los encontrado ou roubado. Quanto maior seu índice neste Antecedente, mais poderoso é o artefato, ou mais poderosos são os artefatos. Veja o Capítulo Oito para alguns exemplos.

• Você possui um artefato de Nível Um.
•• Você possui um artefato de Nível Dois ou dois artefatos de Nível Um.
••• Você possui um ou mais artefatos com um total de três níveis.
•••• Você possui um ou mais artefatos com um total de quatro níveis.
••••• Você possui um ou mais artefatos com um total de cinco níveis.` },
  Meditação: { line: 4864, text: `Às vezes, quem procura respostas senta-se e medita. Assumindo a posição de lótus, bane todos os pensamentos que o distraem (uma façanha em si) e leva suas percepções a perspectivas extraordinárias. Sabe-se de ascetas mortais que meditam até sua pele rachar e seus estômagos ficarem vazios. Os vampiros têm menos paciência e disciplina. Mesmo assim, um Kuei-jin treinado é capaz de meditar profundamente por noites ou mesmo semanas antes que a fome atravesse sua concentração. Nesse estado de transe, ele pode controlar diversos poderes da alma ou simplesmente chegar à beira da iluminação. Quanto mais longa a meditação, maior o potencial de percepção.` },
};

export function orientReference(title: string): ReferenceEntry | undefined {
  if (Object.hasOwn(restoredTraits, title)) {
    const entry = restoredTraits[title];
    return { title, text: entry.text, language: 'pt-BR', source: 'Vampiros do Oriente · texto restaurado do OCR',
      sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Vampiros%20do%20Oriente%20PTBR#L${entry.line}` };
  }
  const text = identity[title] ?? traits[title];
  const discipline = Object.hasOwn(orientDisciplines, title) ? orientDisciplines[title] : undefined;
  const restored = Object.hasOwn(orientRestoredDisciplines, title) ? orientRestoredDisciplines[title] : undefined;
  if (discipline) return {
    title, language: 'pt-BR',
    text: restored ?? [text, ...discipline.levels.map((level, index) => `${discipline.levels.length === 1 ? 'Níveis 1 a 5' : `Nível ${index + 1}`} — ${level}`)].join('\n\n'),
    source: `Vampiros do Oriente · Forças na Terra, pp. ${discipline.pages} · ${restored ? 'texto restaurado do OCR' : 'resumo em PT-BR'}`,
    sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Vampiros%20do%20Oriente%20PTBR#L${discipline.lines}`,
  };
  if (text) return { title, text, language: 'pt-BR', source: 'Vampiros do Oriente · Criação de personagem e Forças na Terra · trechos revisados e complementos de regras' };
  const secondEdition = v2Reference(title);
  if (secondEdition.source !== 'Ficha do personagem') return secondEdition;
  const shared = v20Reference(title);
  return shared.language === 'pt-BR' ? shared : undefined;
}
