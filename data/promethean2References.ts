import promethean2CoreTexts from './promethean2CoreReferences.json' with { type: 'json' };
import promethean2TransTexts from './promethean2Transmutations.json' with { type: 'json' };
import promethean2TormentedTexts from './promethean2Tormented.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';
import type { Promethean2TransmutationEntry } from '../lib/promethean2';

type CoreEntry = { first: number; last: number; text: string };
type TormentedEntry = { first: number; last: number; group: string; text: string };
const coreMap: Record<string, CoreEntry> = promethean2CoreTexts;
const transMap: Record<string, Promethean2TransmutationEntry> = promethean2TransTexts;
const tormentedMap: Record<string, TormentedEntry> = promethean2TormentedTexts;

export function promethean2Reference(name: string): ReferenceEntry | undefined {
  if (Object.hasOwn(transMap, name)) {
    const entry = transMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Promethean: The Created 2ª edição · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  if (Object.hasOwn(tormentedMap, name)) {
    const entry = tormentedMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Promethean 2ª edição — Night Horrors: The Tormented · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  if (Object.hasOwn(coreMap, name)) {
    const entry = coreMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Promethean: The Created 2ª edição · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  return undefined;
}
