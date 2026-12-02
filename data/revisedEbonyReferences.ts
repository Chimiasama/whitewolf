import excerpts from './revisedEbonyBookExcerpts';
import { v20Reference } from './v20References';
import type { ReferenceEntry } from '../components/ClassicReference';

const titles = {
  v3: 'Vampiro: A Máscara · 3ª edição',
  ebony: 'Vampiros do Reino de Ébano',
};
const sharedDisciplines = new Set([
  'Animalismo', 'Rapidez', 'Quimerismo', 'Demência', 'Dominação', 'Fortitude',
  'Necromancia', 'Ofuscação', 'Tenebrosidade', 'Potência', 'Presença', 'Serpentis',
]);

export function revisedEbonyReference(edition: keyof typeof excerpts, name: string): ReferenceEntry | undefined {
  if (edition === 'ebony' && name === 'Obeah') return v20Reference(name);
  const local = excerpts[edition];
  const book = Object.hasOwn(local, name) ? edition : 'v3';
  const source = excerpts[book];
  if (!Object.hasOwn(source, name)) return undefined;
  const entry = source[name];
  const origin = `${titles[book]} · linhas ${entry.lines}`;
  const base = book === 'ebony' && sharedDisciplines.has(name) ? excerpts.v3[name] : undefined;
  return {
    title: name, language: 'pt-BR',
    text: base ? `${entry.text}\n\n${titles.v3}\n\n${base.text}` : entry.text,
    source: base ? `${origin} · ${titles.v3} · linhas ${base.lines}` : origin,
  };
}
