import { vigilCatalogOrganization, vigilTactics } from './vigilCatalog';
import vigilPowerTextsJson from './vigilPowerTexts.json' with { type: 'json' };
import vigil1CCJson from './vigil1CompactsConspiracies.json' with { type: 'json' };
import vigil1WFJson from './vigil1WitchFinders.json' with { type: 'json' };
import vigil1MRJson from './vigil1MortalRemains.json' with { type: 'json' };
import vigil1NSJson from './vigil1NightStalkers.json' with { type: 'json' };
import vigil1SSJson from './vigil1SpiritSlayers.json' with { type: 'json' };
import vigil1BBBBJson from './vigil1BlockByBloodyBlock.json' with { type: 'json' };
import slasherPowerTextsJson from './slasherPowerTexts.json' with { type: 'json' };
import { professions, slasherTraits, undertakingOf, type VigilEdition } from '../lib/vigil';

type VigilPowerText = { line: number; text: string };
type VigilSupplementText = { first: number; last: number; group: string; text: string };
type SlasherText = { first: number; last: number; text: string };
const vigilPowerTexts = vigilPowerTextsJson as {
  vigil1Endowments: Record<string, VigilPowerText>;
  vigil1Tactics: Record<string, VigilPowerText>;
  vigil2Endowments: Record<string, VigilPowerText>;
  vigil2Tactics: Record<string, VigilPowerText>;
};
const vigil1CC = vigil1CCJson as Record<string, VigilSupplementText>;
const vigil1WF = vigil1WFJson as Record<string, VigilSupplementText>;
const vigil1MR = vigil1MRJson as Record<string, VigilSupplementText>;
const vigil1NS = vigil1NSJson as Record<string, VigilSupplementText>;
const vigil1SS = vigil1SSJson as Record<string, VigilSupplementText>;
const vigil1BBBB = vigil1BBBBJson as Record<string, VigilSupplementText>;
const slasherPowerTexts = slasherPowerTextsJson as {
  undertakings: Record<string, SlasherText>;
  traits: Record<string, SlasherText>;
};
const VIGIL1_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Hunter%20the%20Vigil%201ed%20(Cr%C3%B4nica%20das%20trevas)%20ingl%C3%AAs';
const VIGIL2_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Hunter%20the%20Vigil%202ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs';
const SLASHER_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Slasher%201ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs';

export function vigilReference(edition: VigilEdition, title: string) {
  const slasher = edition === 'slasher';
  const second = edition === 'vigil2';
  let source = slasher ? 'Slasher · capítulo 2, pp. 88–116' : second ? 'Hunter: The Vigil 2ª edição · capítulo 3' : 'Hunter: The Vigil 1ª edição · capítulo 2, pp. 54–64';
  let sourceUrl: string | undefined;
  let text = '';
  if (title === 'Criação de personagem') text = slasher
    ? 'O suplemento usa a base humana da primeira edição. Distribua Atributos em 5/4/3 e Habilidades em 11/7/4. A Senda concede um Atributo característico inicial de 4 para Retalhador ou 5 para Flagelo. O quinto ponto do Retalhador custa dois da categoria. Escolha duas Habilidades da Senda com pelo menos dois pontos e dedique pelo menos uma das três Especialidades a uma delas. Distribua sete pontos de Vantagens. A Moralidade inicial vai de zero a quatro, sem conversão em experiência. O mesmo modelo pode representar um personagem de jogador, antagonista ou coadjuvante.'
    : second
      ? 'Escolha conceito, três Aspirações, Virtude, Vício e ao menos uma Pedra de Toque. Distribua Atributos em 5/4/3, Habilidades em 11/7/4 e três Especialidades. A célula pode escolher três Táticas favorecidas. Todos recebem Treinamento Profissional 1. Pacto ou conspiração concede Status 1, e conspiração concede dois Dons iniciais. Distribua sete pontos de Méritos. A Integridade inicial é 7. O livro também concede três Experiências para compras iniciais.'
      : 'Faça um mortal da primeira edição e aplique o modelo de caçador. A Profissão concede uma Especialidade adicional numa das duas Habilidades associadas. O patamar define a filiação: célula independente, pacto ou conspiração. Para começar filiado, compre pelo menos um ponto de Status na organização.';
  if (second && title === 'Treinamento Profissional') text = 'Escolha uma profissão e duas Habilidades profissionais.\n\n• Rede de contatos: receba dois pontos de Contatos ligados à área.\n\n•• Educação contínua: testes com Habilidades profissionais recebem a regra de repetir noves.\n\n••• Conhecimento amplo: escolha uma terceira Habilidade profissional e duas Especialidades no grupo.\n\n•••• Treinamento em serviço: ganhe um ponto em uma Habilidade profissional. Novos pontos comprados nessas Habilidades concedem uma Batida.\n\n••••• Rotina: gaste um ponto de Força de Vontade antes de um teste de Habilidade profissional para refazer os dados que falharam na primeira rolagem.';
  if (slasher && Object.hasOwn(slasherPowerTexts.traits, title)) {
    const trait = slasherPowerTexts.traits[title];
    source = `Slasher · linhas ${trait.first}–${trait.last} · consulta em PT-BR`;
    sourceUrl = `${SLASHER_DOC_URL}#L${trait.first}-L${trait.last}`;
    text = trait.text;
  } else if (slasher && undertakingOf(title)) {
    const entry = slasherPowerTexts.undertakings[title];
    if (entry) {
      source = `Slasher · linhas ${entry.first}–${entry.last} · consulta em PT-BR`;
      sourceUrl = `${SLASHER_DOC_URL}#L${entry.first}-L${entry.last}`;
      const traits = slasherTraits(title).map(name => [name, slasherPowerTexts.traits[name]?.text ?? ''].filter(Boolean).join('\n\n'));
      text = [entry.text, ...traits].join('\n\n');
    }
  }
  if (edition === 'vigil1' && Object.hasOwn(professions, title)) text = `Habilidades associadas à Profissão: ${professions[title].join(' e ')}. Escolha uma Especialidade adicional em uma delas.`;
  const organization = slasher ? undefined : vigilCatalogOrganization(edition, title);
  if (organization) {
    const entry = (second ? vigilPowerTexts.vigil2Endowments : vigilPowerTexts.vigil1Endowments)[title];
    source = entry
      ? `Hunter: The Vigil ${second ? '2ª' : '1ª'} edição · Dons, linha ${entry.line} · consulta em PT-BR`
      : second ? 'Hunter: The Vigil 2ª edição · Dons, pp. 102–124' : 'Hunter: The Vigil 1ª edição · Dons das conspirações';
    if (entry) sourceUrl = `${second ? VIGIL2_DOC_URL : VIGIL1_DOC_URL}#L${entry.line}`;
    text = `Dom da conspiração ${organization}.` + (entry ? `\n\n${entry.text}` : '');
  }
  if (vigilTactics[edition].some(name => name === title)) {
    const entry = (second ? vigilPowerTexts.vigil2Tactics : vigilPowerTexts.vigil1Tactics)[title];
    source = entry
      ? `Hunter: The Vigil ${second ? '2ª' : '1ª'} edição · Táticas, linha ${entry.line} · consulta em PT-BR`
      : second ? 'Hunter: The Vigil 2ª edição · Táticas, pp. 154–161' : 'Hunter: The Vigil 1ª edição · Táticas, pp. 211–228';
    if (entry) sourceUrl = `${second ? VIGIL2_DOC_URL : VIGIL1_DOC_URL}#L${entry.line}`;
    text = 'Tática da célula.' + (entry ? `\n\n${entry.text}` : '');
  }
  if (edition === 'vigil1' && !text && Object.hasOwn(vigil1CC, title)) {
    const entry = vigil1CC[title];
    return {
      title,
      text: entry.text,
      source: `Hunter: The Vigil 1ª edição — Compacts and Conspiracies · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  if (edition === 'vigil1' && !text && Object.hasOwn(vigil1WF, title)) {
    const entry = vigil1WF[title];
    return {
      title,
      text: entry.text,
      source: `Hunter: The Vigil 1ª edição — Witch Finders · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  if (edition === 'vigil1' && !text && Object.hasOwn(vigil1MR, title)) {
    const entry = vigil1MR[title];
    return {
      title,
      text: entry.text,
      source: `Hunter: The Vigil 1ª edição — Mortal Remains · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  if (edition === 'vigil1' && !text && Object.hasOwn(vigil1NS, title)) {
    const entry = vigil1NS[title];
    return {
      title,
      text: entry.text,
      source: `Hunter: The Vigil 1ª edição — Night Stalkers · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  if (edition === 'vigil1' && !text && Object.hasOwn(vigil1SS, title)) {
    const entry = vigil1SS[title];
    return {
      title,
      text: entry.text,
      source: `Hunter: The Vigil 1ª edição — Spirit Slayers · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  if (edition === 'vigil1' && !text && Object.hasOwn(vigil1BBBB, title)) {
    const entry = vigil1BBBB[title];
    return {
      title,
      text: entry.text,
      source: `Hunter: The Vigil 1ª edição — Block by Bloody Block · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  return text ? { title, text, source, ...(sourceUrl ? { sourceUrl } : {}), language: 'pt-BR' as const } : undefined;
}
