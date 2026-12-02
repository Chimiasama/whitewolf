import type { ReferenceEntry } from '../components/ClassicReference';

type Note = readonly [pt: string, en: string];
const mortalTraits: Record<string, Note> = {
  Força: ['Potência física para erguer, arrastar ou golpear.', 'Physical power for lifting, dragging, or striking.'],
  Destreza: ['Coordenação, agilidade e precisão dos movimentos.', 'Coordination, agility, and precision of movement.'],
  Vigor: ['Resistência física a esforço, lesões e privações.', 'Physical endurance under exertion, injury, and deprivation.'],
  Presença: ['A capacidade de atrair a atenção e se impor pela própria postura.', 'The ability to command attention and make an impression.'],
  Manipulação: ['A capacidade de influenciar outros por persuasão indireta, barganha ou dissimulação.', 'The ability to influence others through indirection, bargaining, or deception.'],
  Autocontrole: ['A capacidade de manter a calma e administrar reações sob pressão.', 'The ability to stay calm and control your reactions under pressure.'],
  Inteligência: ['Raciocínio analítico, memória e capacidade de aplicar conhecimento.', 'Analytical thought, memory, and the ability to apply knowledge.'],
  Raciocínio: ['Percepção imediata e rapidez para reagir a uma mudança.', 'Immediate awareness and speed of reaction to a change.'],
  Determinação: ['Concentração e firmeza para prosseguir apesar de distrações e pressão.', 'Focus and resolve to persist in the face of distractions and pressure.'],
  Esportes: ['Correr, saltar, escalar, nadar, arremessar e outras atividades atléticas.', 'Running, jumping, climbing, swimming, throwing, and other athletic activity.'],
  Briga: ['Combate desarmado, incluindo golpes e agarrões.', 'Unarmed combat, including strikes and grappling.'],
  Condução: ['Operar veículos e manobrar sob condições difíceis.', 'Operating vehicles and maneuvering under difficult conditions.'],
  'Armas de Fogo': ['Usar e conhecer armas de fogo.', 'Using and understanding firearms.'],
  Furto: ['Bater carteiras, abrir fechaduras e contornar sistemas de segurança.', 'Picking pockets and locks and bypassing security.'],
  Furtividade: ['Evitar ser visto ou ouvido, esconder-se e seguir alguém discretamente.', 'Avoiding detection, hiding, and following someone discreetly.'],
  Sobrevivência: ['Orientar-se, achar abrigo e sobreviver em ambientes hostis.', 'Finding one’s way, sheltering, and surviving in hostile environments.'],
  Armamento: ['Usar armas de combate corpo a corpo, como facas e bastões.', 'Using close-combat weapons such as knives and clubs.'],
  'Empatia com Animais': ['Entender, lidar com e treinar animais.', 'Understanding, handling, and training animals.'],
  Empatia: ['Perceber emoções, intenções e as reações de outra pessoa.', 'Reading the emotions, intentions, and reactions of others.'],
  Expressão: ['Comunicar ideias ou emoções por discurso, escrita ou arte.', 'Conveying ideas or emotions through speech, writing, or art.'],
  Intimidação: ['Pressionar alguém por ameaça, medo ou demonstração de poder.', 'Pressuring someone through threats, fear, or displays of power.'],
  Persuasão: ['Convencer com argumentos e negociar a adesão de outras pessoas.', 'Convincing others through argument and negotiation.'],
  Socialização: ['Circular em grupos, fazer relações e agir conforme a ocasião social.', 'Navigating gatherings, making connections, and reading social conventions.'],
  Manha: ['Conhecer o submundo urbano e saber a quem recorrer nas ruas.', 'Knowing the urban underworld and whom to approach on the streets.'],
  Lábia: ['Mentir, dissimular e ocultar motivações ou intenções.', 'Lying, dissembling, and concealing motives or intentions.'],
  Acadêmicos: ['Conhecimentos de humanidades e suas aplicações em pesquisa.', 'Knowledge of the humanities and its application in research.'],
  Computador: ['Usar sistemas, programas e redes e diagnosticar problemas neles.', 'Using systems, software, and networks and diagnosing their problems.'],
  Ofícios: ['Fabricar, reparar ou avaliar objetos e trabalhos manuais.', 'Making, repairing, and appraising objects and skilled handiwork.'],
  Investigação: ['Encontrar pistas e conectar evidências de uma cena ou relato.', 'Finding clues and connecting evidence from a scene or account.'],
  Medicina: ['Avaliar lesões e doenças e administrar tratamento.', 'Assessing injuries and illnesses and administering treatment.'],
  Ocultismo: ['Conhecer tradições esotéricas, crenças e relatos sobrenaturais.', 'Knowing esoteric traditions, beliefs, and accounts of the supernatural.'],
  Política: ['Entender poder, instituições, relações de influência e suas disputas.', 'Understanding power, institutions, influence, and rivalries.'],
  Ciência: ['Aplicar conhecimentos e métodos das ciências naturais.', 'Applying the knowledge and methods of natural sciences.'],
  Aliados: ['Pessoas ou organizações dispostas a prestar ajuda no seu meio.', 'People or organizations willing to offer help within their sphere.'],
  Contatos: ['Fontes de informação em determinados ambientes ou profissões.', 'Sources of information within particular communities or professions.'],
  Mentor: ['Uma pessoa mais experiente que pode orientar, apoiar ou interceder.', 'A more experienced person who can offer guidance, support, or intervention.'],
  Recursos: ['Renda, patrimônio e acesso a bens materiais.', 'Income, assets, and access to material goods.'],
  Lacaios: ['Um assistente que presta serviços ao personagem e cujas capacidades devem ser definidas na crônica.', 'An assistant who serves the character and whose capabilities should be defined for the chronicle.'],
};
const virtueNotes: Record<string, Note> = {
  Caridade: ['Ajudar quem precisa, mesmo quando isso exige um sacrifício pessoal.', 'Helping someone in need even at a personal cost.'],
  Fé: ['Agir com confiança em uma crença ou num princípio maior diante da adversidade.', 'Acting with trust in a belief or higher principle in the face of adversity.'],
  Fortaleza: ['Sustentar uma convicção diante de pressão ou tentação.', 'Standing by a conviction under pressure or temptation.'],
  Esperança: ['Acreditar que é possível superar a adversidade e encorajar outros a fazer o mesmo.', 'Believing that adversity can be overcome and encouraging others to do the same.'],
  Justiça: ['Defender o que considera justo mesmo quando isso traz custos.', 'Defending what is right even when doing so carries a cost.'],
  Prudência: ['Preferir decisões ponderadas a uma vantagem imediata e arriscada.', 'Choosing measured judgment over an immediate but risky advantage.'],
  Temperança: ['Conter os excessos e agir com moderação quando seria fácil ceder.', 'Exercising moderation and restraint when it would be easy to give in.'],
  Avareza: ['Querer acumular bens ou vantagens além da necessidade.', 'Seeking to accumulate possessions or advantages beyond need.'],
  Gula: ['Consumir ou se entregar a prazeres em excesso.', 'Overindulging in consumption or pleasure.'],
  Inveja: ['Desejar o que outro possui e ressentir-se por isso.', 'Coveting what someone else has and resenting them for it.'],
  Ira: ['Ceder à raiva e reagir de maneira desproporcional.', 'Giving in to anger and reacting disproportionately.'],
  Luxúria: ['Perseguir a gratificação de um desejo intenso apesar das consequências.', 'Pursuing the gratification of an intense desire despite the consequences.'],
  Orgulho: ['Colocar o próprio status ou senso de superioridade acima de outras considerações.', 'Putting personal status or superiority above other considerations.'],
  Preguiça: ['Evitar esforço ou responsabilidade mesmo quando agir é importante.', 'Avoiding effort or responsibility even when action matters.'],
};
const havenNotes: Record<string, Note> = {
  'Localização do refúgio': ['Cada ponto dá um dado adicional aos testes de caça do personagem que controla o refúgio e de quem ele deixa entrar. Refúgios sem pontos em Localização ficam em lugares isolados e não dão esse benefício.', 'Each dot gives one bonus die to hunting checks for the character who controls the haven and anyone permitted to use it. A haven with no Location dots is isolated and provides no benefit.'],
  'Tamanho do refúgio': ['Um ponto equivale a 1–2 cômodos, dois a 3–4, três a 5–8 ou a um recinto amplo, quatro a 9–15 e cinco a uma propriedade ou rede de túneis com inúmeros espaços. Sem pontos, o espaço comporta pouco mais que o dono e um acompanhante.', 'One dot is 1–2 rooms, two is 3–4, three is 5–8 or a large enclosure, four is 9–15, and five is an estate or network of tunnels with countless spaces. Without dots, there is little room beyond the owner and a companion.'],
  'Segurança do refúgio': ['Cada ponto subtrai um dado das tentativas de entrada sem autorização e dá +1 à Iniciativa de quem está dentro contra intrusos.', 'Each dot subtracts one die from attempts to intrude and gives those inside +1 Initiative against intruders.'],
};

export function requiem1ReferenceNote(title: string, locale: 'pt' | 'en'): ReferenceEntry | undefined {
  const catalog = [havenNotes, virtueNotes, mortalTraits].find(values => Object.hasOwn(values, title));
  if (!catalog) return;
  const [pt, en] = catalog[title];
  const source = catalog === havenNotes ? 'Vampiro: O Réquiem, 1ª edição · Refúgio, pp. 100–101'
    : catalog === virtueNotes ? 'World of Darkness Rulebook (2004) · Virtues and Vices, pp. 100–105'
    : 'World of Darkness Rulebook (2004) · Attributes, Skills and Merits';
  const note = locale === 'pt' ? 'consulta resumida' : 'reference summary';
  return { title, text: locale === 'pt' ? pt : en, language: locale === 'pt' ? 'pt-BR' : 'en', source: `${source} · ${note}`,
    sourceUrl: catalog === havenNotes ? 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Vampire%20the%20Requem%201ed#L8266' : undefined };
}
