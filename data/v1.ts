import { v2Archetypes } from './v2';
import excerpts from './v1BookExcerpts';
import type { ReferenceEntry } from '../components/ClassicReference';

export const v1Archetypes = [...v2Archetypes, 'Cavaleiro', 'Planejador'];
export const v1FirstRituals = [
  'Defesa do Refúgio Sagrado', 'Despertar com o Frescor do Anoitecer', 'Comunicação com o Senhor',
  'Proteção contra a Estaca de Madeira', 'Toque do Demônio',
];
export const v1Forms = ['Gosto do Sangue', 'Sedução das Chamas', 'Movimento da Mente', 'Controle do Clima'];

export function v1Reference(name: string, locale: 'pt' | 'en'): ReferenceEntry {
  const item = Object.hasOwn(excerpts, name) ? excerpts[name] : undefined;
  return item ? {
    title: name, language: 'en', text: item.text,
    source: `Vampire: The Masquerade · 1ª edição · docs/Vampire1ed, linhas ${item.lines}`,
  } : {
    title: name,
    text: locale === 'en' ? 'No passage has been indexed for this entry.' : 'Trecho ainda não indexado para esta entrada.',
    source: 'Ficha do personagem',
  };
}
