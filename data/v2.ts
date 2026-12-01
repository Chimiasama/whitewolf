import englishExcerpts from './v2BookExcerpts';
import portugueseExcerpts from './v2PtBookExcerpts';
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

export const v2Archetypes = [
  'Arquiteto', 'Bon Vivant', 'Valentão', 'Samaritano', 'Criança', 'Conformista',
  'Esperto', 'Ranzinza', 'Excêntrico', 'Diretor', 'Fanático', 'Galante', 'Bufão',
  'Juiz', 'Solitário', 'Mártir', 'Rebelde', 'Sobrevivente', 'Tradicionalista', 'Visionário',
];
export const v2Derangements = [
  'Personalidades múltiplas', 'Fantasia', 'Regressão', 'Perfeccionismo', 'Supercompensação',
  'Obsessão', 'Paranoia', 'Amnésia', 'Maníaco-depressão', 'Delírios de grandeza',
];

export const v2Disciplines = [
  'Animalismo', 'Auspícios', 'Rapidez', 'Dominação', 'Fortitude', 'Ofuscação',
  'Potência', 'Presença', 'Metamorfose', 'Taumaturgia',
];

export const v2FirstRituals = [
  'Defesa do Refúgio Sagrado', 'Despertar com o Frescor do Anoitecer',
  'Comunicação com o Senhor', 'Proteção contra a Estaca de Madeira', 'Toque do Demônio',
];

export const v2Paths = ['Sedução das Chamas', 'Movimento da Mente', 'Controle do Clima'];

export function v2Reference(name: string, locale: 'pt' | 'en' = 'pt'): ReferenceEntry {
  const english = locale === 'en';
  const excerpts = english ? englishExcerpts : portugueseExcerpts;
  const excerpt = Object.hasOwn(excerpts, name) ? excerpts[name] : undefined;
  const language = english ? 'en' : 'pt-BR';
  if (!excerpt) return {
    title: name, language,
    text: english ? 'Character sheet entry defined by the Storyteller.' : 'Entrada da ficha definida pelo Narrador.',
    source: english ? 'Character sheet' : 'Ficha do personagem',
  };
  const source = english ? 'Vampire: The Masquerade · Second Edition · docs/Vampire2ed, lines'
    : 'Vampiro: A Máscara · 2ª edição · docs/Vampiro2edPTBR, linhas';
  const details = name === 'Pontos de bônus' ? [english
    ? 'Costs used by the app: Humanity 2 freebie points per dot, Willpower 1 per dot.'
    : 'Custos usados no aplicativo: Humanidade 2 pontos de bônus por ponto, Força de Vontade 1 por ponto.'] : undefined;
  return { title: name, text: excerpt.text, language, details, source: `${source} ${excerpt.lines}` };
}
