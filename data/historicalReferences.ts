import books from './historicalBooks.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';

export function historicalReference(book: keyof typeof books, name: string): ReferenceEntry | undefined {
  const catalog = books[book];
  const refs = catalog.refs as Record<string, { text: string; line: number }>;
  const traits = catalog.traits as Record<string, { text: string; line: number }>;
  const entry = Object.hasOwn(refs, name) ? refs[name] : Object.hasOwn(traits, name) ? traits[name] : undefined;
  if (entry) return { title: name, text: entry.text, language: 'pt-BR', source: `${catalog.book} · linha ${entry.line}` };
}
