import { solarSorcerySpells, solarSorcerySpells2e } from './exaltedSorcery';
import { solarCharms } from './exaltedCharms';
import charmMetaJson from './exalted3CharmMeta.json' with { type: 'json' };
import charmTextsJson from './exalted3CharmTexts.json' with { type: 'json' };
import charmMeta2Json from './exalted2CharmMeta.json' with { type: 'json' };
import charmTexts2Json from './exalted2CharmTexts.json' with { type: 'json' };
import spellTexts3Json from './exalted3SpellTexts.json' with { type: 'json' };
import { exaltedBackgrounds, exaltedSkills, exaltedVirtues, isSolar2, type ExaltedCharacter } from '../lib/exalted';

const charmMeta = charmMetaJson as Record<string, { t: string; k: string; d: string; l: number }>;
const charmTexts = charmTextsJson as Record<string, string>;
const charmMeta2 = charmMeta2Json as Record<string, { t: string; k: string; d: string; l: number }>;
const charmTexts2 = charmTexts2Json as Record<string, string>;
const spellTexts3 = spellTexts3Json as Record<string, { keywords: string; duration: string; sourceLine: number; text: string }>;

const universalSolar2eReferences: { match: RegExp; title: string; sourceLine: number; text: string }[] = [
  {
    match: /^Primeira Excelência\b/,
    title: 'Primeira Excelência — Essência Avassaladora',
    sourceLine: 13138,
    text: 'Custo · 1 partícula por dado.\n\nTipo · Reflexivo (Etapa 1 para atacante, Etapa 2 para defensor) · Duração · Instantâneo · Palavras-chave · Combo-OK.\n\nRequisitos · Habilidade 1, Essência 1.\n\nAdiciona 1 dado à rolagem da Habilidade para cada partícula gasta (máximo: Atributo + Habilidade). Em valores estáticos como DV, role 1 dado por partícula gasta; cada sucesso eleva (Atributo + Habilidade) em +2 (ou +1 no DV).',
  },
  {
    match: /^Segunda Excelência\b/,
    title: 'Segunda Excelência — Essência Triunfante',
    sourceLine: 13254,
    text: 'Custo · 2 partículas por sucesso.\n\nTipo · Reflexivo (Etapa 1 para atacante, Etapa 2 para defensor) · Duração · Instantâneo · Palavras-chave · Combo-OK.\n\nRequisitos · Habilidade 1, Essência 1.\n\nAdiciona 1 sucesso automático para cada 2 partículas gastas (máximo: Atributo + Habilidade em partículas). Cada sucesso equivale a 2 dados comprados com a Primeira Excelência. Incompatível com a Terceira Excelência na mesma rolagem.',
  },
  {
    match: /^Terceira Excelência\b/,
    title: 'Terceira Excelência — Essência Ressurgente',
    sourceLine: 13301,
    text: 'Custo · 4 partículas.\n\nTipo · Reflexivo (Etapa 4 para atacante, Etapa 6 para defensor) · Duração · Instantâneo · Palavras-chave · Combo-OK.\n\nRequisitos · Habilidade 1, Essência 1.\n\nPermite repetir uma rolagem da Habilidade e escolher o melhor resultado. Em valores estáticos (DV), eleva (Atributo + Habilidade) pela graduação da Habilidade (+metade da Habilidade no DV). Incompatível com as duas primeiras Excelências.',
  },
  {
    match: /^Maestria Infinita\b/,
    title: 'Maestria Infinita',
    sourceLine: 13324,
    text: 'Custo · 2 partículas+, 1 Força de Vontade.\n\nTipo · Simples · Duração · Uma cena · Palavras-chave · Nenhuma.\n\nRequisitos · Habilidade 4, Essência 3 (e qualquer Excelência da Habilidade).\n\nCada 2 partículas comprometidas reduzem em 1 o custo das três primeiras Excelências da Habilidade (mínimo 0). Em Essência 3, compromete no máximo 6 partículas; em Essência 4+, sem limite. Incompatível com Fluxo de Essência.',
  },
  {
    match: /^Fluxo de Essência\b/,
    title: 'Fluxo de Essência',
    sourceLine: 13425,
    text: 'Custo · —.\n\nTipo · Permanente · Duração · Instantâneo · Palavras-chave · Nenhuma.\n\nRequisitos · Habilidade 5, Essência 4 (e qualquer Excelência da Habilidade).\n\nPermite invocar a Primeira, Segunda e Terceira Excelências da Habilidade como poderes inatos em vez de Encantos (combináveis com outros Encantos da Habilidade ou Combos sem precisar estar no Combo). Respeita limites de parada e incompatibilidade da Terceira Excelência; incompatível com descontos de Maestria Infinita.',
  },
];

export const solarMerits: Record<string, { dots: number[]; text: string }> = {
  Aliados: { dots: [1, 3, 5], text: 'Um aliado ativo com poder e influência proporcionais à graduação. Pode ser comprado para pessoas distintas.' },
  Contatos: { dots: [1, 3, 5], text: 'Uma rede de informantes de um meio específico, da comunidade local a organizações de grande alcance.' },
  Comando: { dots: [2, 3, 4, 5], text: 'Comando reconhecido sobre uma força militar organizada. A graduação mede o porte da força.' },
  'Resistência Ilimitada': { dots: [2], text: 'Exige Vigor 3 ou Resistência 3. Reduz em dois a dificuldade para resistir à fadiga ou permanecer acordado.' },
  'Concepção Seletiva': { dots: [1], text: 'Permite controlar a própria fertilidade conscientemente.' },
  Ambidestria: { dots: [1, 2], text: 'Remove a penalidade de −1 por usar a mão não dominante. No nível dois, os pés também são preênseis.' },
  Artefato: { dots: [2, 3, 4, 5], text: 'Um objeto de poder da Criação. Armas e armaduras de materiais mágicos normalmente começam em três pontos. Um artefato pode dar acesso a Evocações.' },
  Apoio: { dots: [2, 3, 4], text: 'Posição formal numa organização. O nível mede sua autoridade e acesso aos meios dela.' },
  Culto: { dots: [1, 2, 3, 4, 5], text: 'Pessoas que veneram o personagem. O nível mede a extensão da fé e o alcance de seus benefícios.' },
  'Senso de Perigo': { dots: [3], text: 'Um instinto incomum de perceber ameaças iminentes.' },
  'Senso de Direção': { dots: [1], text: 'Capacidade de manter a orientação mesmo sem marcos familiares.' },
  'Memória Eidética': { dots: [2], text: 'Capacidade de recordar com precisão detalhes de experiências anteriores.' },
  Familiar: { dots: [1, 2, 3], text: 'Companheiro animal com um vínculo especial com o personagem.' },
  Seguidores: { dots: [1, 2, 3], text: 'Pessoas leais ao personagem que o ajudam e acompanham.' },
  Gigante: { dots: [4], text: 'Exige Vigor 3. A estatura excepcional concede um nível adicional de Vitalidade −0 e impõe −3 aos testes de disfarce para se passar por alguém de menor estatura.' },
  'Pedra do Lar': { dots: [2, 4], text: 'Gema sobrenatural nascida de um santuário de Essência.' },
  Influência: { dots: [1, 2, 3, 4, 5], text: 'Renome ou influência social em um domínio da Criação.' },
  Idioma: { dots: [1], text: 'Cada aquisição representa um idioma adicional.' },
  Santuário: { dots: [3, 5], text: 'Estrutura erguida num foco de Essência para canalizar seu poder.' },
  Mentor: { dots: [1, 2, 3], text: 'Um mestre que compartilha conhecimento e orientação.' },
  'Sentido de Perigo': { dots: [3], text: 'Percepção instintiva de ameaças iminentes.' },
  Domínio: { dots: [2, 4], text: 'Lugar natural em que a Essência se concentra. O grau indica a força do local.' },
  'Reflexos Rápidos': { dots: [3], text: 'Exige Raciocínio 3. O personagem reage rapidamente diante de uma ameaça, recebendo vantagem em testes de Juntar-se à Batalha.' },
  'Pés Ligeiros': { dots: [4], text: 'Exige Destreza 3. O personagem se desloca com velocidade incomum, recebendo +1 em testes de corrida e perseguição.' },
  'Estômago de Ferro': { dots: [1], text: 'Tolerância a alimentos e água impróprios.' },
  'Força Muscular': { dots: [1, 2, 3], text: 'Exige Força 3. Força excepcional para proezas de levantar, empurrar e quebrar, somando dados extras a façanhas de força.' },
  'Imunidade Natural': { dots: [2], text: 'Exige Vigor 3. Resistência natural a doenças mundanas.' },
  'Tolerância à Dor': { dots: [4], text: 'Exige Resistência 4. Reduz ou ignora as penalidades causadas por ferimentos.' },
  'Saque Rápido': { dots: [1, 4], text: 'Exige 3 pontos em Arquearia, Briga, Armas Brancas, Artes Marciais ou Arremesso. Permite sacar uma arma rapidamente; no nível 4, inclui armas pesadas e artefatos.' },
  Servidores: { dots: [2, 4], text: 'Um ajudante individual, com competência conforme a graduação.' },
  'Fôlego Forte': { dots: [1], text: 'Exige Esportes 3. Prenda a respiração por minutos iguais a Vigor + Esportes.' },
  'Temperado pelos Elementos': { dots: [2], text: 'Adaptação a condições ambientais severas.' },
  'Resistência a Toxinas': { dots: [3], text: 'Exige Vigor 3 ou Resistência 3. Resistência aos efeitos de toxinas e venenos.' },
  'Artista Marcial': { dots: [4], text: 'Exige Briga 1. Permite adquirir pontos em Artes Marciais e aprender os Encantos dos estilos para os quais o personagem se qualificar.' },
  Recursos: { dots: [1, 2, 3, 4, 5], text: 'Riqueza, renda e acesso a bens. O nível estabelece o que o personagem pode adquirir regularmente.' },
};
const skills: Record<string,string> = {
  Arquearia: 'Manejo de arcos e outras armas de projétil cobertas pela Habilidade.',
  'Artes Marciais': 'Treinamento em técnicas de combate. Na 3ª edição, exige o Mérito Artista Marcial e é comprada separadamente para cada estilo.',
  'Armas Brancas': 'Luta com espadas, lanças e outras armas de contato.',
  Arremesso: 'Uso de armas arremessadas, como facas e dardos.',
  Guerra: 'Comando, estratégia e tática em conflitos armados.',
  Integridade: 'Firmeza das convicções e resistência à influência que procura mudá-las.',
  Performance: 'Expressão artística diante de plateias por música, dança, atuação ou oratória.',
  Presença: 'Influência pessoal exercida diretamente por carisma, persuasão ou intimidação.',
  Resistência: 'Capacidade de suportar esforço, ferimentos e privações.',
  Sobrevivência: 'Orientação e sobrevivência em ambientes selvagens e trato com animais.',
  Ofícios: 'Construção, reparo e criação de objetos. Na 3ª edição, registra-se um Ofício separado por área de prática.',
  Investigação: 'Busca e interpretação de pistas e informações.',
  Erudição: 'Conhecimento acadêmico, tradição, história e teoria.',
  Medicina: 'Diagnóstico e tratamento de ferimentos e doenças.',
  Ocultismo: 'Conhecimento da Essência, dos espíritos e das artes sobrenaturais.',
  Esportes: 'Proezas físicas como correr, saltar e escalar.',
  Prontidão: 'Atenção ao ambiente e percepção de ameaças.',
  Esquiva: 'Movimento para evitar ataques e outros perigos.',
  Furto: 'Furtos, arrombamentos e conhecimento de artifícios criminosos.',
  Furtividade: 'Mover-se ou permanecer sem ser percebido.',
  Burocracia: 'Administração, comércio e funcionamento das instituições.',
  Linguística: 'Uso de idiomas, escrita e comunicação pela palavra escrita.',
  Cavalgar: 'Condução de montarias e combate montado.',
  Navegação: 'Condução de embarcações e manejo de sua tripulação.',
  Socialização: 'Etiqueta, costumes e percepção das relações sociais.',
  Briga: 'Combate desarmado sem recorrer a um estilo de Artes Marciais.',
};
const castes: Record<string, [string,string]> = {
  Aurora: ['Seu brilho inspira temor e imponência durante uma cena.', 'No auge da anima, aumenta a Iniciativa ao retornar à base depois de um ataque decisivo bem-sucedido. Pode restaurar Encantos de combate e movimento por dez partículas uma vez por dia e soma metade da Essência, arredondada para cima, a tentativas de intimidar.'],
  Zênite: ['A anima pode incinerar cadáveres e proteger o Solar contra criaturas das trevas.', 'Pode incinerar cadáveres e transmitir sentimentos do falecido, fortalecer um ataque decisivo contra uma criatura das trevas ou compelir um espírito a se materializar.'],
  Crepúsculo: ['Pode usar a anima como escudo.', 'Pode obter Dureza 5 por um turno, desaparecer até o próximo pôr do sol ou fazer um pacto com certos espíritos para torná-los familiares.'],
  Noite: ['Pode silenciar a manifestação da anima e envolver-se num manto que dificulta a detecção.', 'Pode tratar um gasto periférico como pessoal por um instante, ignorar penalidades de Furtividade e, no auge da anima, ocultar a própria identidade.'],
  Eclipse: ['Pode sancionar juramentos e invocar imunidade diplomática perante espíritos, demônios e o Povo Belo.', 'Pode consagrar juramentos, reivindicar imunidade diplomática e aprender poderes de entidades que possuam a palavra-chave Eclipse.'],
};
const attributes: Record<string,string> = {
  Força: 'Potência física para erguer, empurrar ou golpear.', Destreza: 'Agilidade, equilíbrio e coordenação.', Vigor: 'Resistência física a cansaço e trauma.',
  Carisma: 'Magnetismo pessoal e capacidade de inspirar.', Manipulação: 'Capacidade de conduzir decisões por meios indiretos.', Aparência: 'Impacto da apresentação e das características visíveis.',
  Percepção: 'Capacidade de notar detalhes.', Inteligência: 'Raciocínio analítico, aprendizado e memória.', Raciocínio: 'Rapidez para reagir e decidir sob pressão.',
};
const virtues = ['Empatia e disposição a perdoar.', 'Resistência emocional diante de dificuldades.', 'Autocontrole e clareza sob pressão.', 'Coragem diante de perigo.'];
const backgrounds = ['Amigos que prestam ajuda.', 'Dispositivo maravilhoso, geralmente da Primeira Era.', 'Posição e posto numa organização.', 'Fontes de informação em lugares úteis.', 'Mortais que veneram o personagem.', 'Companheiro animal.', 'Mortais que seguem o personagem.', 'Alcance do personagem na sociedade.', 'Local de poder e Essência.', 'Professor e conselheiro.', 'Dinheiro e bens materiais.'];

const martialStyleReferences: Record<string, { line: number; text: string }> = {
  'Serpente': { line: 31975, text: 'Enfatiza velocidade e precisão.\n\nArmas · Golpes desarmados, bastão de sete seções e espada de gancho.\n\nArmadura · Leve.' },
  'Tigre': { line: 32254, text: 'Combina investidas, derrubadas e garras.\n\nArmas · Golpes desarmados e garras de tigre.\n\nArmadura · Leve.' },
  'Rouxinol de Voz Prateada': { line: 33570, text: 'Usa o canto para influenciar aliados e adversários. O primeiro Encanto permite atacar com kiai.\n\nArmas · Golpes desarmados e ataques vocais habilitados pelo Encanto Voz do Pássaro Noturno.\n\nArmadura · Leve.' },
  'Demônio Justo': { line: 33883, text: 'Estilo de armas de descarga de chamas, frequentemente associado a um código de justiça.\n\nArmas · Bastões de fogo e outras armas de descarga de chamas.\n\nArmadura · Leve ou média.' },
  'Garra Negra': { line: 34153, text: 'Usa a aparência de vulnerabilidade para influenciar adversários e testemunhas. Todo praticante tem um Vínculo de amor com seu mestre. Consulte o Narrador para registrá-lo.\n\nArmas · Golpes desarmados.\n\nArmadura · Incompatível com armadura.' },
  'Cortesã da Pérola Sonhadora': { line: 34446, text: 'Combina movimentos de dança, influência e ataques de surpresa.\n\nArmas · Golpes desarmados, leques de guerra e chicotes. Repertório de Armas Elegantes permite armas improvisadas.\n\nArmadura · Incompatível com armadura.' },
  'Demônio de Aço': { line: 34813, text: 'Estilo de duas espadas. Seus Encantos usam cargas da mão secundária.\n\nArmas · Um par de espadas, uma em cada mão.\n\nArmadura · Leve ou média.' },
  'Ponto Luminoso no Vazio': { line: 32524, text: 'Esgrima de saque rápido. Seus praticantes buscam a abertura para encerrar o duelo com um golpe preciso.\n\nArmas · Espadas de corte e seus equivalentes em artefato, como daiklaves ceifadoras.\n\nArmadura · Leve ou média.' },
  'Ceifador Branco': { line: 32862, text: 'Usa o alcance das armas de haste para enfrentar adversários numerosos. Seus Encantos podem acumular e consumir halos de Essência.\n\nArmas · Foice, lança, bastão e ataques desarmados que imitam movimentos de armas de haste.\n\nArmadura · Qualquer tipo.' },
  'Sombra Ébano': { line: 33088, text: 'Combina Furtividade, deslocamento entre esconderijos e ataques de surpresa.\n\nArmas · Correntes de combate, sais, garras de tigre, facas e ataques desarmados.\n\nArmadura · Incompatível com armadura.' },
  Grou: { line: 33286, text: 'Estilo defensivo que combina esquivas, contra-ataques e tentativas de resolver o conflito pela influência social.\n\nArmas · Leques de guerra, espadas de gancho e golpes desarmados.\n\nArmadura · Incompatível com armadura.' },
};

export function exaltedReference(c: ExaltedCharacter, name: string) {
  const second = isSolar2(c);
  const source = second ? 'Exalted 2ª edição · capítulos 2 e 3' : 'Exalted 3ª edição · capítulos 3 e 4';
  const styleName = name.startsWith('Artes Marciais · ') ? name.slice('Artes Marciais · '.length) : '';
  const style = !second && Object.hasOwn(martialStyleReferences, styleName) ? martialStyleReferences[styleName] : undefined;
  if (style) return {
    title: styleName, text: style.text,
    source: `Exalted 3ª edição · capítulo 7 · transcrição em docs, linha ${style.line} · consulta em PT-BR`,
    language: 'pt-BR' as const,
  };
  if (!second && name === 'Cura Exaltada') return {
    title: name, text: 'Todo Exaltado possui este Mérito gratuitamente. As feridas não infeccionam e o corpo se recupera sem as complicações usuais, respeitando os limites de lesões que destroem ou separam partes do corpo.',
    source: 'Exalted 3ª edição · pp. 165–166', language: 'pt-BR' as const,
  };
  if (name === 'Experiência') return {
    title: name, language: 'pt-BR' as const, source: second ? 'Exalted 2ª edição · capítulo 6' : 'Exalted 3ª edição · pp. 177–178',
    text: second
      ? 'Atributo: nível atual × 4. Habilidade de Casta ou Favorecida: nível atual × 2, menos 1. Outra Habilidade: nível atual × 2. Habilidade nova: 3. Essência: nível atual × 8. Virtude: nível atual × 3. Força de Vontade: nível atual × 2. Encanto Solar: 8 se associado a uma Habilidade de Casta ou Favorecida e 10 nos demais casos. Feitiço: 8 com Ocultismo de Casta ou Favorecido e 10 nos demais casos. O livro também estabelece períodos de treinamento.'
      : 'Cada personagem recebe cinco pontos de experiência por sessão. Atributo: nível atual × 4. Habilidade de Casta ou Favorecida: nível atual × 2, menos 1. Outra Habilidade: nível atual × 2. Habilidade nova ou Especialização: 3. Mérito do tipo Comprado: novo nível × 3. Força de Vontade: 8. Encanto Solar: 8 para Habilidade de Casta ou Favorecida e 10 nos demais casos. Encantos de Artes Marciais usam Briga para o desconto e feitiços usam Ocultismo. Evocação: 10. A experiência Solar pode comprar outras características, mas não Encantos Solares.',
  };
  if (second) {
    const spell2 = solarSorcerySpells2e.find(item => item.name === name);
    if (spell2) return {
      title: name,
      text: [`Círculo ${spell2.circle}. Custo · ${spell2.cost}`, spell2.text].join('\n\n'),
      source: `Exalted 2ª edição · capítulo 5, feitiçaria · transcrição em docs, linha ${spell2.sourceLine} · consulta em PT-BR`,
      sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Exalted%202ed%20ingl%C3%AAs#L${spell2.sourceLine}`,
      language: 'pt-BR' as const,
    };
  } else {
    const spell = solarSorcerySpells.find(item => item.name === name);
    if (spell) {
      const detail = spellTexts3[spell.name];
      return {
        title: name,
        text: [
          `Círculo ${spell.circle}. Custo · ${spell.cost}`,
          detail ? `Duração · ${detail.duration} · Palavras-chave · ${detail.keywords}.` : '',
          detail?.text ?? '',
        ].filter(Boolean).join('\n\n'),
        source: `Exalted 3ª edição · capítulo 7, feitiçaria${detail ? ` · transcrição em docs, linha ${detail.sourceLine}` : ''} · consulta em PT-BR`,
        sourceUrl: detail ? `https://github.com/Chimiasama/whitewolf/blob/main/docs/Exalted%203ed%20ingl%C3%AAs#L${detail.sourceLine}` : undefined,
        language: 'pt-BR' as const,
      };
    }
  }
  if (second) {
    const universal = universalSolar2eReferences.find(item => item.match.test(name));
    if (universal) return {
      title: name,
      text: universal.text,
      source: `Exalted 2ª edição · capítulo 5 · transcrição em docs, linha ${universal.sourceLine} · consulta em PT-BR`,
      sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Exalted%202ed%20ingl%C3%AAs#L${universal.sourceLine}`,
      language: 'pt-BR' as const,
    };
  }
  const charm = solarCharms[c.edition].find(item => item.name === name);
  if (charm) {
    const prerequisites = typeof charm.prerequisite === 'string' ? [charm.prerequisite] : charm.prerequisite ?? [];
    const meta = second ? charmMeta2[charm.name] : charmMeta[charm.name];
    const sourceLine = charm.sourceLine ?? meta?.l;
    return {
      title: name,
      text: [
        (second ? charmTexts2[charm.name] : charmTexts[charm.name]) || charm.text,
        meta ? `Tipo · ${meta.t} · Duração · ${meta.d} · Palavras-chave · ${meta.k}.` : '',
        `Requisitos · ${charm.style ?? charm.skill} ${charm.minimum}, Essência ${charm.essence}.`,
        prerequisites.length ? `Encantos anteriores · ${prerequisites.join(', ')}.` : '',
        ...(charm.repurchases ?? []).map((upgrade, index) => `Recompra ${index + 1} · ${charm.skill} ${upgrade.minimum ?? charm.minimum}, Essência ${upgrade.essence}${upgrade.prerequisite ? ' e ' + upgrade.prerequisite : ''}.`),
        charm.choice ? `Escolha ${charm.choice.count} entre: ${charm.choice.names.join(', ')}.` : '',
      ].filter(Boolean).join('\n\n'),
      source: `${second ? 'Exalted 2ª edição · capítulo 5' : `Exalted 3ª edição · capítulo ${charm.style ? 7 : 6}`}${sourceLine ? ` · transcrição em docs, linha ${sourceLine}` : ''} · consulta em PT-BR`,
      sourceUrl: sourceLine ? `https://github.com/Chimiasama/whitewolf/blob/main/docs/${second ? 'Exalted%202ed%20ingl%C3%AAs' : 'Exalted%203ed%20ingl%C3%AAs'}#L${sourceLine}` : undefined,
      language: 'pt-BR' as const,
    };
  }
  const text = castes[name]?.[second ? 0 : 1] ?? attributes[name] ?? (exaltedSkills(c.edition).includes(name) ? skills[name] : undefined)
    ?? (second ? virtues[exaltedVirtues.indexOf(name)] ?? backgrounds[exaltedBackgrounds.indexOf(name)] : solarMerits[name]?.text);
  return typeof text === 'string' && text ? { title: name, text, source: source + ' · consulta em PT-BR', language: 'pt-BR' as const } : undefined;
}
