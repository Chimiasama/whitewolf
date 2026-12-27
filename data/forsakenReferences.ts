import { firstEditionGiftCatalog, firstEditionRiteCatalog } from './forsaken1Powers';
import forsaken1PowerTextsJson from './forsaken1PowerTexts.json' with { type: 'json' };
import forsaken2PowerTextsJson from './forsaken2PowerTexts.json' with { type: 'json' };
import forsaken2ThePackJson from './forsaken2ThePack.json' with { type: 'json' };
import { auspices, forsakenPowers, tribes } from '../lib/forsaken';

const forsaken1PowerTexts = forsaken1PowerTextsJson as Record<string, { line: number; text: string }>;
const forsaken2PowerTexts = forsaken2PowerTextsJson as Record<string, string>;
const forsaken2ThePack = forsaken2ThePackJson as Record<string, { first: number; last: number; text: string }>;
const FORSAKEN1_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Lobisomem%20os%20Destitu%C3%ADdos%201ed%20ptbr%20ocr%20(Cr%C3%B4nica%20das%20Trevas)';

const first: Record<string, string> = {
  'Criação de personagem': 'Distribua Atributos (5/4/3), Habilidades (11/7/4) e três Especializações como na base mortal de 2004. Aplique o modelo Uratha e então gaste sete círculos em Vantagens.',
  Augúrio: 'O Augúrio é a fase da Lua sob a qual ocorreu a Primeira Transformação. Ele concede um círculo de Renome e uma Especialização entre três Habilidades. Se nenhuma das três foi comprada, a Especialização é perdida.',
  Tribo: 'A Tribo concede um círculo de Renome primário e suas listas de Dons. Lobos Fantasmas são independentes e recebem o Renome do Augúrio e o Renome de escolha livre.',
  Dons: 'Escolha um Dom de uma lista de Augúrio, um de uma lista da Tribo e um de escolha livre. Lobos Fantasmas usam uma lista comum no lugar da lista tribal. O círculo mais alto de Dom não pode ultrapassar o maior Renome primário. Os Dons lunares são restritos ao próprio Augúrio.',
  Ritos: 'Você pode trocar a escolha livre de Dom por Rituais 1 e um rito de nível 1. O exemplo de criação também compra um segundo rito de nível 1 por um círculo de Vantagem.',
  Harmonia: 'Harmonia mede a relação do personagem com os lados humano e lupino de sua existência. O valor inicial padrão é 7 e a Essência inicial é igual a essa Harmonia.',
  'Instinto Primitivo': 'O Instinto Primitivo começa em 1 e pode ser aumentado com pontos de Vantagem.',
  Experiência: 'Atributo: novo índice × 5. Habilidade: novo índice × 3. Especialização: 3. Dom ou Ritual relacionado: novo índice × 5. Outro Dom: novo índice × 7. Rito: nível × 2. Vantagem: novo índice × 2, salvo Totem, que custa 3 por círculo. Instinto Primitivo: novo índice × 8. Renome primário: novo índice × 6. Outro Renome: novo índice × 8. Harmonia: novo índice × 3. Força de Vontade: 8.',
};
const second: Record<string, string> = {
  'Criação de personagem': 'Escolha conceito e três Aspirações. Distribua Atributos (5/4/3), Habilidades (11/7/4) e três Especializações antes de aplicar o modelo Uratha. Depois distribua dez círculos de Vantagens.',
  Auspício: 'A fase da Lua na Primeira Transformação orienta o papel do Uratha. O Auspício concede um círculo de Renome e um círculo em uma das três Habilidades associadas, até o limite de cinco.',
  Tribo: 'A Tribo concede um círculo de Renome e afinidade com três Dons da Sombra. Lobos Fantasmas não têm Tribo e começam com dois círculos de Renome, incluindo o círculo de escolha livre.',
  Totem: 'Você recebe um círculo de Totem. Os círculos investidos fortalecem o espírito totêmico e somam dados às ações sociais com ele, até um total de cinco círculos.',
  'Língua Primeva': 'Cada Uratha recebe gratuitamente a Língua Primeva como Idioma.',
  Sangue: 'Sangue descreve como o Uratha age durante a caçada, quando as garras estão à mostra e vidas estão em jogo.',
  Osso: 'Osso descreve como o Uratha vê a si mesmo quando a caçada termina e a fúria recua.',
  Dons: 'Receba a primeira Faceta da Lua do Auspício e escolha duas Facetas de Dons da Sombra diferentes entre as afinidades do Auspício ou da Tribo. Se tiver Renome 2 no Renome do Auspício, receba a segunda Faceta da Lua. Caso contrário, escolha uma Faceta de Lobo. Toda Faceta escolhida exige ao menos um círculo no Renome associado.',
  Ritos: 'Comece com dois círculos em Ritos. Você pode gastar até cinco círculos de Vantagens em círculos de Ritos adicionais, um por um.',
  Harmonia: 'Harmonia mede o equilíbrio entre Carne e Sombra. A ficha começa com Harmonia 7 e sete pontos de Essência.',
  'Instinto Primitivo': 'Começa em 1. Cada círculo adicional custa cinco círculos de Vantagens, até o máximo inicial de três.',
  Experiência: 'Cinco Atos valem uma Experiência. Atributo: 4. Habilidade: 2. Especialização: 1. Vantagem: 1. Dom por afinidade: 3. Dom fora da afinidade: 5. Faceta adicional: 2. Faceta de Lobo: 1. Renome: 3. Rito: 1 por círculo. Instinto Primitivo: 5.',
};
export function forsakenReference(edition: 'forsaken1' | 'forsaken2', name: string) {
  const revised = edition === 'forsaken2';
  const topics = revised ? second : first;
  let text = Object.hasOwn(topics, name) ? topics[name] : undefined;
  if (Object.hasOwn(auspices, name)) {
    const auspice = auspices[name as keyof typeof auspices];
    text = `${auspice.moon}. Renome primário: ${auspice.renown}. Habilidades: ${auspice.skills.join(', ')}. Afinidades: ${(revised ? auspice.second : auspice.first).join(', ')}.`;
  }
  if (Object.hasOwn(tribes, name)) {
    const tribe = tribes[name as keyof typeof tribes];
    const gifts = !revised && name === 'Aqueles que Caçam nas Trevas' ? ['Dissimulação', 'Elementos', 'Natureza']
      : !revised && name === 'Sombras Descarnadas' ? ['Intuição', 'Morte', 'Proteção'] : tribe.gifts;
    text = tribe.renown ? `Renome primário: ${tribe.renown}. Afinidades: ${gifts.join(', ')}.` : topics.Tribo;
  }
  const power = revised ? forsakenPowers.find(power => power.name === name || power.original === name) : undefined;
  if (power) {
    const header = `${power.original} no original. ${power.group} · ${power.renown ? `Renome associado: ${power.renown}.` : `Círculo: ${power.level}.`}`;
    const detail = forsaken2PowerTexts[power.id];
    return {
      title: power.name,
      text: detail ? `${header}\n\n${detail}` : header,
      language: 'pt-BR' as const,
      source: `Werewolf: The Forsaken, 2ª edição · transcrição em docs, linha ${power.id} · consulta em PT-BR`,
      sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Werewolf%20the%20Forsaken%202ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs#L${power.id}`,
    };
  }
  if (revised && Object.hasOwn(forsaken2ThePack, name)) {
    const entry = forsaken2ThePack[name];
    return {
      title: name,
      text: entry.text,
      language: 'pt-BR' as const,
      source: `Werewolf: The Forsaken, 2ª edição — The Pack · linhas ${entry.first}–${entry.last}`,
    };
  }
  if (!revised && !text) {
    const gift = firstEditionGiftCatalog.find(item => item.name === name);
    const rite = firstEditionRiteCatalog[name];
    const entry = forsaken1PowerTexts[name];
    if (gift || rite) {
      const header = gift ? `Dom de ${gift.group} · ${'●'.repeat(gift.level)}.` : `Rito · ${'●'.repeat(rite)}.`;
      return {
        title: name,
        text: entry ? `${header}\n\n${entry.text}` : header,
        language: 'pt-BR' as const,
        source: entry
          ? `Lobisomem: Os Destituídos, 1ª edição · transcrição em docs, linha ${entry.line} · PT-BR revisado`
          : 'Lobisomem: Os Destituídos, 1ª edição · criação de personagens · consulta resumida',
        ...(entry ? { sourceUrl: `${FORSAKEN1_DOC_URL}#L${entry.line}` } : {}),
      };
    }
  }
  if (!text) return;
  return { title: name, text, language: 'pt-BR' as const, source: revised
    ? 'Werewolf: The Forsaken, 2ª edição · criação de personagem · tradução resumida'
    : 'Lobisomem: Os Destituídos, 1ª edição · criação de personagens · consulta resumida' };
}
