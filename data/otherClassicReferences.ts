import excerpts from './otherClassicBookExcerpts';
import requiem1Pt from '../docs/traducoes/requiem-1.json' with { type: 'json' };
import requiem2Pt from '../docs/traducoes/requiem-2.json' with { type: 'json' };
import { otherTitles, type OtherEdition } from '../lib/otherClassic';
import type { ReferenceEntry } from '../components/ClassicReference';

const files: Record<OtherEdition, string> = {
  requiem1: 'Vampire the Requem 1ed', requiem2: 'Vampire the Requiem 2ed', changeling2: 'Changeling2edPTBR',
};
const translations = { requiem1: requiem1Pt, requiem2: requiem2Pt };
export function otherReference(edition: OtherEdition, name: string, locale: 'pt' | 'en' = 'pt'): ReferenceEntry | undefined {
  const translated = locale === 'pt' && edition !== 'changeling2';
  const source: (typeof excerpts)[string] = translated ? translations[edition] : excerpts[edition];
  if (!Object.hasOwn(source, name)) return undefined;
  const excerpt = source[name];
  return { title: name, text: excerpt.text, language: translated || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: translated ? `${otherTitles[edition]} · tradução PT-BR · original nas linhas ${excerpt.lines}`
      : `${otherTitles[edition]} · docs/${files[edition]}, linhas ${excerpt.lines}` };
}
