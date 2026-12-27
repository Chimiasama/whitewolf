import beastCoreTexts from './beastCoreReferences.json' with { type: 'json' };
import beastPowersTexts from './beastPowers.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';
import type { BeastPowerEntry } from '../lib/beast';

type CoreEntry = { first: number; last: number; text: string };
const coreMap: Record<string, CoreEntry> = beastCoreTexts;
const powerMap: Record<string, BeastPowerEntry> = beastPowersTexts;

export function beastReference(name: string): ReferenceEntry | undefined {
  if (Object.hasOwn(powerMap, name)) {
    const entry = powerMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Beast: The Primordial · ${entry.kind} (${entry.family}) · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  if (Object.hasOwn(coreMap, name)) {
    const entry = coreMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Beast: The Primordial · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  return undefined;
}
