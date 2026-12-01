import { v2Archetypes } from './v2';
import excerpts from './v1BookExcerpts';
import portugueseExcerpts from '../docs/traducoes/mascara-1.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';

export const v1Archetypes = [...v2Archetypes, 'Cavaleiro', 'Planejador'];
export const v1FirstRituals = [
  'Defesa do Refúgio Sagrado', 'Despertar com o Frescor do Anoitecer', 'Comunicação com o Senhor',
  'Proteção contra a Estaca de Madeira', 'Toque do Demônio',
];
export const v1Forms = ['Gosto do Sangue', 'Sedução das Chamas', 'Movimento da Mente', 'Controle do Clima'];

export function v1Reference(name: string, locale: 'pt' | 'en'): ReferenceEntry {
  const selected: typeof excerpts = locale === 'pt' ? portugueseExcerpts : excerpts;
  const item = Object.hasOwn(selected, name) ? selected[name] : undefined;
  return item ? {
    title: name, language: locale === 'pt' ? 'pt-BR' : 'en', text: item.text,
    source: locale === 'pt'
      ? `Vampiro: A Máscara · 1ª edição · tradução PT-BR · original nas linhas ${item.lines}`
      : `Vampire: The Masquerade · 1st edition · docs/Vampire1ed, lines ${item.lines}`,
  } : {
    title: name,
    text: locale === 'en' ? 'No passage has been indexed for this entry.' : 'Trecho ainda não indexado para esta entrada.',
    source: 'Ficha do personagem',
  };
}
