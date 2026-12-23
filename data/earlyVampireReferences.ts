import { sabbatElderReference } from './sabbatElderPowers';
import excerpts from './earlyVampireExcerpts.json' with { type: 'json' };
import { earlySabbatAbilities, earlySabbatClans, earlySabbatPaths } from './earlySabbat';
import { medievalAbilities, medievalClans, medievalPaths } from './medievalVampire';

const sabbatNotes: Record<string, string> = {
  'Sabá': 'Personagens do Sabá começam com quatro pontos em Disciplinas, nenhum em Antecedentes e cinco pontos adicionais em Virtudes. Podem comprar Antecedentes com os 15 pontos de bônus.',
  'Trilha da Sabedoria': 'O personagem pode conservar a Humanidade (máximo cinco) ou escolher uma Trilha. As Trilhas deste Guia usam Frieza, Instinto e Moral. A Força de Vontade inicial deriva de Moral.',
  'Identidade Alternativa': 'O personagem mantém uma identidade em outro clã ou seita para operar sob cobertura. Tremere antitribu não podem assumir este Antecedente.',
  'Membro da Mão Negra': 'Posição na Mão Negra, com direitos, obrigações e acesso a ajuda em situações de grande necessidade. Exige filiação ao Sabá.',
  'Reconhecimento do Bando': 'Respeito e influência junto aos membros do próprio bando. O valor varia de aceito a líder reconhecido.',
  'Não Possui Reflexo': 'O vampiro não aparece no espelho. Lasombra já têm essa fraqueza de clã.',
  'Cura Lenta': 'O personagem gasta dois Pontos de Sangue para curar um nível normal de dano e cura um nível agravado a cada cinco dias.',
  Silêncio: 'A dificuldade dos testes de Furtividade é reduzida em dois.',
  'Parente Vampiro': 'Representa um parente vampiro. Custa um ponto se o contato é distante, dois se está sempre por perto e três se integra o próprio bando.',
  Frieza: 'Capacidade de presenciar e cometer atos vis sem angústia mental.',
  Instinto: 'Capacidade de entregar-se ao frenesi e conservar algum controle consciente sobre ele.',
  Moral: 'A coragem do personagem ligada à coragem do bando. Determina a Força de Vontade inicial.',
  'Trilha de Caim': 'Busca compreender a condição vampírica examinando a origem da maldição e o legado de Caim.',
  'Trilha dos Cátaros': 'Trata a existência material como corrompida e encontra propósito na experiência dos sentidos.',
  'Trilha da Morte e da Alma': 'Estuda a morte e o que separa a vida, a não vida e o destino da alma.',
  'Trilha das Revelações Malignas': 'Busca compreensão e poder pelo diabolismo.',
  'Trilha da Harmonia': 'Procura o equilíbrio entre a natureza predatória dos vampiros e o mundo em que vivem.',
  'Trilha do Acordo Honrado': 'Orienta a existência vampírica por juramentos, lealdade e códigos de honra.',
  'Trilha do Poder e da Voz Interior': 'Valoriza a força de vontade, o aperfeiçoamento e o poder sobre o próprio destino.',
  Adivinhação: 'Emprego de técnicas de vidência, como cartas e leitura das mãos, para interpretar ou convencer o consulente.',
  Esmola: 'Conseguir ajuda de desconhecidos abordando-os e contando uma história convincente.',
  'Luta às Cegas': 'Técnicas para lutar sem ver o adversário. Cada nível reduz em um a dificuldade de agir enquanto cego.',
  'Alterações Corporais': 'Prática de tatuagem, escarificação e outras alterações do corpo.',
  'Engolir Fogo': 'Arte de apagar chamas com a boca. Cada sucesso reduz o dano em um nível de Vitalidade.',
  'Caminhar sobre o Fogo': 'Técnicas e concentração para saltar fogueiras ou caminhar sobre brasas. Aplica a redução de dano de Engolir Fogo ao contato com as chamas.',
  'Encantar Serpentes': 'Capacidade de acalmar serpentes para manipulá-las, inclusive em rituais.',
  Tortura: 'Conhecimento de técnicas de interrogatório por sofrimento. É uma Habilidade secundária usada em determinadas crônicas.',
  'Conhecimento da Mão Negra': 'História, rituais, estratégias, conflitos e membros conhecidos da Mão Negra.',
  'Cultura do Sabá': 'História, lendas, rituais e estratégias da seita.',
  'Cultura da Camarilla': 'História, líderes, lendas e práticas da Camarilla, incluindo a Máscara.',
  'Cultura do Esgoto': 'Conhecimento de redes subterrâneas, rotas, refúgios e sobrevivência nos esgotos.',
};
const medievalNotes: Record<string, string> = {
  'Valores iniciais': 'Gaste 7/5/3 em Atributos, 13/9/5 em Habilidades, quatro pontos em Disciplinas, cinco em Antecedentes, sete em Virtudes e 15 pontos de bônus.',
  Disciplinas: 'Gaste quatro pontos nas Disciplinas do clã. Caitiff podem escolher entre as Disciplinas do livro. Pontos de bônus podem comprar Disciplinas de fora do clã.',
  Habilidades: 'Priorize Talentos, Perícias e Conhecimentos em 13/9/5. O limite na distribuição inicial é três por Habilidade. Os pontos de bônus permitem atingir cinco.',
  Caminho: 'O Caminho indica a moralidade do Cainita e define quais Virtudes ele usa. Seu nível inicial é a soma de Consciência ou Convicção com Autocontrole ou Instinto.',
  Geração: 'A geração inicial é a 12ª. Cada círculo no Antecedente Geração aproxima o Cainita de Caim em uma geração, até a 7ª na criação.',
  Mortis: 'Disciplina dos Capadócios voltada ao controle sobrenatural do processo da morte.\n\n• Máscara da Morte\n•• Murchar\n••• Despertar\n•••• Sussurros da Morte\n••••• Morte Negra',
  'Máscara da Morte': 'Mortis 1. Dá ao praticante ou ao alvo a aparência de um cadáver.',
  Murchar: 'Mortis 2. Ao tocar a vítima, o Capadócio provoca envelhecimento e reduz temporariamente seus Atributos Físicos.',
  Despertar: 'Mortis 3. Permite tentar despertar o próprio vampiro ou outro Cainita do torpor.',
  'Sussurros da Morte': 'Mortis 4. O Cainita assume o estado de um cadáver e fica inativo. Ele gasta dois Pontos de Sangue para despertar.',
  'Morte Negra': 'Mortis 5. Por meio do toque, o Capadócio pode provocar morte prematura em um mortal ou torpor em outro vampiro.',
  Herborismo: 'Conhecimento de plantas úteis e suas aplicações, inclusive em preparações medicinais.',
  Senescalia: 'Administração de um domínio ou propriedade, inclusive de sua gente e de seus recursos.',
  Instrução: 'Conhecimentos adquiridos por meio do estudo formal.',
  'Sabedoria Popular': 'Tradições, relatos e crenças transmitidos pela população.',
};
function bookExcerpt(book: 'sabbat' | 'medieval', name: string) {
  const entries: Record<string, { text: string; lines?: string; source?: string; sourceUrl?: string; complementarySource?: string }> = excerpts[book];
  if (!Object.hasOwn(entries, name)) return;
  const { text, lines, source, sourceUrl, complementarySource } = entries[name];
  const title = book === 'sabbat' ? 'Guia do Jogador para o Sabá' : 'Vampiro: A Idade das Trevas';
  const attribution = [source ?? `${title} · linhas ${lines}`, complementarySource].filter(Boolean).join(' · ');
  return { title: name, text, language: 'pt-BR' as const, source: attribution, ...(sourceUrl ? { sourceUrl } : {}) };
}
export function earlySabbatReference(name: string, sabbat: boolean) {
  const special = ['Frieza', 'Instinto', 'Moral', 'Trilha da Sabedoria'];
  const excerpt = (sabbat || !special.includes(name) ? bookExcerpt('sabbat', name) : undefined) ?? (sabbat ? sabbatElderReference(name) : undefined);
  const clan = Object.hasOwn(earlySabbatClans, name) ? earlySabbatClans[name as keyof typeof earlySabbatClans] : undefined;
  const text = clan ? clan.length ? `Disciplinas do clã: ${clan.join(', ')}.` : 'Os Panders seguem as regras de Disciplinas dos Caitiff.'
    : Object.hasOwn(earlySabbatPaths, name) ? `${sabbatNotes[name]}\n\nVirtudes: Frieza, Instinto e Moral.`
    : Object.hasOwn(sabbatNotes, name) && (sabbat || !special.includes(name) || Object.values(earlySabbatAbilities).flat().includes(name)) ? sabbatNotes[name] : undefined;
  if (excerpt) {
    if (clan && text && !excerpt.text.startsWith('Disciplinas do clã:')) return { ...excerpt, text: text + '\n\n' + excerpt.text };
    if (Object.hasOwn(earlySabbatPaths, name) && name !== 'Trilha das Revelações Malignas') {
      return { ...excerpt, text: excerpt.text + '\n\nVirtudes: Frieza, Instinto e Moral.' };
    }
    return excerpt;
  }
  return text ? { title: name, text, language: 'pt-BR' as const, source: 'Guia do Jogador para o Sabá · consulta resumida' } : undefined;
}
export function medievalVampireReference(name: string) {
  const excerpt = bookExcerpt('medieval', name);
  const clan = Object.hasOwn(medievalClans, name) ? medievalClans[name as keyof typeof medievalClans] : undefined;
  const path = Object.hasOwn(medievalPaths, name) ? medievalPaths[name as keyof typeof medievalPaths] : undefined;
  const text = clan ? clan.length ? `Disciplinas do clã: ${clan.join(', ')}.` : 'Caitiff distribuem os quatro círculos iniciais entre as Disciplinas disponíveis.'
    : path ? `Virtudes: ${path.conviction ? 'Convicção' : 'Consciência'}, ${path.instinct ? 'Instinto' : 'Autocontrole'} e Coragem.`
    : Object.hasOwn(medievalNotes, name) ? medievalNotes[name]
    : Object.entries(medievalAbilities).find(([, names]) => names.includes(name))?.[0];
  if (excerpt) {
    const metadata = path || (clan && !excerpt.text.startsWith('Disciplinas do clã:')) ? text : undefined;
    return metadata ? { ...excerpt, text: metadata + '\n\n' + excerpt.text } : excerpt;
  }
  return text ? { title: name, text, language: 'pt-BR' as const, source: 'Vampiro: A Idade das Trevas · consulta resumida' } : undefined;
}
