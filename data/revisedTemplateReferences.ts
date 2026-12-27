import awakeningSpells from './awakening2Spells.json' with { type: 'json' };
import awakeningCoreTexts from './awakening2CoreReferences.json' with { type: 'json' };
import awakeningPathsOrdersTexts from './awakening2PathsOrders.json' with { type: 'json' };
import awakeningSignsTexts from './awakening2SignsOfSorcery.json' with { type: 'json' };
import geist2Powers from './geist2PowerTexts.json' with { type: 'json' };
import geist2CoreTexts from './geist2CoreReferences.json' with { type: 'json' };
import geist2MeritsTexts from './geist2MeritsReferences.json' with { type: 'json' };
import geist2MementoMoriTexts from './geist2MementoMori.json' with { type: 'json' };
import { geistBurdens, hasMageOrder, mageOrders, magePaths, type RevisedTemplateEdition } from '../lib/revisedTemplates';

const awakening2BookBase = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Mago%20o%20Despertar%202%20ed%20%28Cr%C3%B4nica%20das%20Trevas%29';
const geist2BookBase = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Geist%20the%20Sin%20Eaters%202ed%20%28Cr%C3%B4nica%20das%20Trevas%29';
type Geist2PowerEntry = { first: number; last: number; text: string };
const awakening2Core: Record<string, Geist2PowerEntry> = awakeningCoreTexts;
const awakening2PathsOrders: Record<string, Geist2PowerEntry> = awakeningPathsOrdersTexts;
const awakening2Signs: Record<string, Geist2PowerEntry> = awakeningSignsTexts;
const geist2Haunts: Record<string, Geist2PowerEntry> = geist2Powers.haunts;
const geist2Keys: Record<string, Geist2PowerEntry> = geist2Powers.keys;
const geist2Ceremonies: Record<string, Geist2PowerEntry> = geist2Powers.ceremonies;
const geist2Core: Record<string, Geist2PowerEntry> = geist2CoreTexts;
const geist2Merits: Record<string, Geist2PowerEntry> = geist2MeritsTexts;
const geist2MementoMori: Record<string, Geist2PowerEntry> = geist2MementoMoriTexts;

const mageReference: Record<string, string> = {
  'Criação de personagem': 'Crie o Conceito, Virtude, Vício e três Aspirações. Priorize Atributos, distribua 5/4/3 pontos. Priorize Habilidades, distribua 11/7/4 pontos. Escolha três Especializações de Habilidade.\n\nDepois aplique o modelo Desperto: Senda, Ordem, Nimbus, ferramenta dedicada, seis círculos de Arcanos, três Clássicos, Gnose, Obsessões e Praxes. A Ordem concede os benefícios de Status, Língua Sublime e Ocultismo. Aplique o ponto gratuito de Resistência antes de calcular as características derivadas.',
  Arcanos: 'Seu personagem começa com seis pontos no total em Arcanos. Ele pode ter apenas um Arcano com três pontos nesse momento. Três a cinco de seus pontos iniciais devem estar em seus Arcanos Regentes, e ambos devem ter pelo menos um círculo. Nenhum de seus pontos iniciais pode ir para os Arcanos Inferiores.',
  Clássicos: 'Seu personagem começa a jogar com três clássicos. Ele só pode ter clássicos iguais ou inferiores à pontuação de seus Arcanos iniciais.',
  Praxes: 'O mago desenvolve uma Praxis gratuitamente para cada círculo de Gnose, e pode comprar outras por um ponto de Experiência Arcana. O personagem deve ser capaz de lançar o feitiço improvisado para transformá-lo em uma Praxis.',
  Experiência: 'Cinco Atos formam uma Experiência. Cinco Atos Arcanos formam uma Experiência Arcana. Atributo: 4. Habilidade: 2. Especialização: 1. Vantagem: 1 por ponto. Gnose: 5. Arcano dentro do limite: 4. Arcano acima do limite: 5. Clássico: 1. Práxis adicional: 1 Experiência Arcana. Sabedoria: 2 Experiências Arcanas por ponto. Recomprar Força de Vontade sacrificada: 1. Dote de Legado: 1, apenas Arcana se aprendido sem tutor.',
};
const geistReference: Record<string, string> = {
  'Criação de personagem': 'Monte primeiro a ficha mortal, com três Aspirações, Atributos 5/4/3, Habilidades 11/7/4 e três Especialidades. Depois aplique Fardo, Raiz, Florescimento, Pedra de Toque, Assombrações e Chave.\n\nGaste dez pontos entre Vantagens, Cerimônias e Sinergia. Tolerância à Biologia é gratuita. Com Sinergia 3, escolha uma segunda Pedra de Toque ligada à Recordação do Geist. O Plasma começa cheio.',
  Assombrações: 'Poderes que decorrem do acordo entre o Devorador e seu Geist. Distribua três círculos, com pelo menos dois em Assombrações de afinidade do Fardo. Chaves podem ampliar seus efeitos.',
  'Geist vinculado': 'Descreva o Geist, sua Recordação e uma Habilidade ou Vantagem de até três círculos associada a ela. Começa com um ponto em Poder, Refinamento e Resistência e recebe doze pontos para distribuir, com máximo inicial nove em cada. Registre Virtude, Vício, Gatilho de Crise, Proibição, Perdição e Chave. O Posto inicial é 3, ou 4 com Geist Temível.',
  Cerimônias: 'Cerimônias podem ser compradas com os pontos iniciais de Vantagem. Confira no verbete da Cerimônia o círculo e os requisitos.',
  Raiz: 'Expressa a relação do personagem com o mundo dos mortos.',
  Florescimento: 'Expressa a relação do personagem com o mundo dos vivos.',
  'Geist Temível': 'Seu Geist vinculado começa no Posto 4.',
  Experiência: 'Atributo: 4. Habilidade: 2. Especialidade: 1. Vantagem: 1. Assombração de afinidade: 3. Outra Assombração: 4. Cerimônia: 2. Sinergia: 5. Experiências de Sinergia são reservadas à Sinergia e Experiências de Krewe aos traços do grupo.',
};
function geist2PowerRef(name: string, entry: Geist2PowerEntry) {
  return {
    title: name,
    text: entry.text,
    source: `Geist: The Sin-Eaters 2ª edição · linhas ${entry.first}–${entry.last}`,
    sourceUrl: `${geist2BookBase}#L${entry.first}-L${entry.last}`,
    language: 'pt-BR' as const,
  };
}
function awakening2PowerRef(name: string, entry: Geist2PowerEntry) {
  return {
    title: name,
    text: entry.text,
    source: `Mago: O Despertar 2ª edição · linhas ${entry.first}–${entry.last}`,
    sourceUrl: `${awakening2BookBase}#L${entry.first}-L${entry.last}`,
    language: 'pt-BR' as const,
  };
}
export function revisedTemplateReference(edition: RevisedTemplateEdition, name: string) {
  const mage = edition === 'awakening2';
  const source = mage ? 'Mago: O Despertar 2ª edição · pp. 85–90 e 118' : 'Geist: The Sin-Eaters 2ª edição · pp. 71–78 e 85–89';
  const spell = mage ? awakeningSpells.find(item => item.name === name) : undefined;
  if (spell) {
    const isSos = spell.text.includes('Signs of Sorcery');
    return isSos
      ? { title: name, text: spell.text, source: `Mago: O Despertar 2ª edição — Signs of Sorcery · linhas ${spell.first}–${spell.last}`, language: 'pt-BR' as const }
      : { title: name, text: spell.text, source: `Mago: O Despertar 2ª edição · linhas ${spell.first}–${spell.last}`, language: 'pt-BR' as const,
          sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Mago%20o%20Despertar%202%20ed%20%28Cr%C3%B4nica%20das%20Trevas%29#L${spell.first}-L${spell.last}` };
  }
  if (mage && Object.hasOwn(awakening2Signs, name)) {
    const entry = awakening2Signs[name];
    return { title: name, text: entry.text, source: `Mago: O Despertar 2ª edição — Signs of Sorcery · linhas ${entry.first}–${entry.last}`, language: 'pt-BR' as const };
  }
  if (mage && Object.hasOwn(awakening2PathsOrders, name)) return awakening2PowerRef(name, awakening2PathsOrders[name]);
  if (mage && Object.hasOwn(awakening2Core, name)) return awakening2PowerRef(name, awakening2Core[name]);
  const book = mage ? mageReference : geistReference;
  let text = Object.hasOwn(book, name) ? book[name] : '';
  if (mage && Object.hasOwn(magePaths, name)) text = `Arcanos Regentes: ${magePaths[name].ruling.join(' e ')}. Arcano Inferior: ${magePaths[name].inferior}.`;
  if (mage && Object.hasOwn(mageOrders, name)) text = hasMageOrder(name)
    ? `Habilidades Clássicas: ${mageOrders[name].join(', ')}. A filiação fornece Status 1, Língua Sublime e um círculo de Ocultismo.`
    : 'Um Mago Inominável não recebe os benefícios de filiação a uma Ordem.';
  if (!mage && Object.hasOwn(geist2Haunts, name)) return geist2PowerRef(name, geist2Haunts[name]);
  if (!mage && Object.hasOwn(geist2Keys, name)) return geist2PowerRef(name, geist2Keys[name]);
  if (!mage && Object.hasOwn(geist2Ceremonies, name)) return geist2PowerRef(name, geist2Ceremonies[name]);
  if (!mage && Object.hasOwn(geist2Core, name)) return geist2PowerRef(name, geist2Core[name]);
  if (!mage && Object.hasOwn(geist2Merits, name)) return geist2PowerRef(name, geist2Merits[name]);
  if (!mage && Object.hasOwn(geist2MementoMori, name)) {
    const entry = geist2MementoMori[name];
    return {
      title: name,
      text: entry.text,
      source: `Geist: The Sin-Eaters 2ª edição — Memento Mori · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR' as const,
    };
  }
  if (!mage && Object.hasOwn(geistBurdens, name)) text = `Afinidades: ${geistBurdens[name].join(', ')}. Registre uma Aspiração específica do Fardo além das três iniciais.`;
  return text ? { title: name, text, source, language: 'pt-BR' as const } : undefined;
}
