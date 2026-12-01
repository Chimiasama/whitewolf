import excerpts from './otherClassicBookExcerpts';
import { otherTitles, type OtherEdition } from '../lib/otherClassic';
import type { ReferenceEntry } from '../components/ClassicReference';

const files: Record<OtherEdition, string> = {
  requiem1: 'Vampire the Requem 1ed', requiem2: 'Vampire the Requiem 2ed', changeling2: 'Changeling2edPTBR',
};
export function otherReference(edition: OtherEdition, name: string): ReferenceEntry | undefined {
  const source = excerpts[edition];
  if (!Object.hasOwn(source, name)) return undefined;
  const excerpt = source[name];
  return { title: name, text: excerpt.text, language: edition === 'changeling2' ? 'pt-BR' : 'en',
    source: `${otherTitles[edition]} · docs/${files[edition]}, linhas ${excerpt.lines}` };
}
