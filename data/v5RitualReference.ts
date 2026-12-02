import excerpts from './v5RitualExcerpts.json' with { type: 'json' };
import portuguese from './v5RitualPortuguese.json' with { type: 'json' };

type RitualEntry = { file: string; line: number; text: string };
const originals: Record<string, RitualEntry> = excerpts;
const translations: Record<string, string> = portuguese;

const titles: Record<string, string> = {
  Vapire5edenglish: 'Vampire: The Masquerade, 5th Edition',
  Vampire5edCultsoftheBloddGods: 'Cults of the Blood Gods',
  Vampire5edForbiddenReligions: 'Forbidden Religions',
  Vampire5edPlayersGuide01: 'Vampire: The Masquerade Players Guide',
  Vampire5edPlayersGuide02: 'V5 Player’s Guide — Bully',
};

export function v5RitualReference(id: string, locale: string) {
  if (!Object.hasOwn(originals, id)) return;
  const { file, line, text } = originals[id];
  return {
    text: locale === 'pt' ? translations[id] : text,
    source: titles[file],
    sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/${file}#L${line}`,
    community: file === 'Vampire5edPlayersGuide02',
  };
}

export function v5RitualRules(id: string, ceremony: boolean) {
  if (ceremony) return 'oblivion-ceremony-rules';
  if (id.startsWith('v5-warding-circle-')) return 'warding-circle-rules';
  if (id === 'v5-ward-ghouls' || id.startsWith('v5-ward-against-')) return 'ward-rules';
  return 'blood-ritual-rules';
}
