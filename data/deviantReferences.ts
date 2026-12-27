import deviantCoreTexts from './deviantCoreReferences.json' with { type: 'json' };
import deviantPowersTexts from './deviantPowers.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';
import type { DeviantPowerEntry } from '../lib/deviant';

type CoreEntry = { first: number; last: number; text: string };
const coreMap: Record<string, CoreEntry> = deviantCoreTexts;
const powerMap: Record<string, DeviantPowerEntry> = deviantPowersTexts;

export function deviantReference(name: string): ReferenceEntry | undefined {
  if (Object.hasOwn(powerMap, name)) {
    const entry = powerMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Deviant: The Renegades · ${entry.kind} (${entry.group}) · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  if (Object.hasOwn(coreMap, name)) {
    const entry = coreMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Deviant: The Renegades · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  return undefined;
}
