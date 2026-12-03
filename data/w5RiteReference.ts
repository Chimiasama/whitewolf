import excerpts from './w5RiteExcerpts.json' with { type: 'json' };
import translations from './w5RitePortuguese';

const entries: Record<string, { line: number; text: string }> = excerpts;

export function w5RiteReference(id: string, locale: string) {
  if (!Object.hasOwn(entries, id)) return;
  const entry = entries[id];
  const [description, pool, system] = translations[id.slice('w5-rite-'.length)];
  return {
    sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Werewolf5ed#L${entry.line}`,
    text: locale === 'pt' ? [description, pool && `Parada · ${pool}`, system && `Sistema · ${system}`].filter(Boolean).join('\n\n') : entry.text,
  };
}
