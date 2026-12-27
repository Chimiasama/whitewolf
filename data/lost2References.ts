import lost2CoreTexts from './lost2CoreReferences.json' with { type: 'json' };
import lost2ContractsTexts from './lost2Contracts.json' with { type: 'json' };
import lost2OakTexts from './lost2OakAshThorn.json' with { type: 'json' };
import type { ReferenceEntry } from '../components/ClassicReference';
import type { Lost2ContractEntry } from '../lib/lost2';

type CoreEntry = { first: number; last: number; text: string };
const coreMap: Record<string, CoreEntry> = lost2CoreTexts;
const oakMap: Record<string, CoreEntry> = lost2OakTexts;
const contractMap: Record<string, Lost2ContractEntry> = lost2ContractsTexts;

export function lost2Reference(name: string): ReferenceEntry | undefined {
  if (Object.hasOwn(contractMap, name)) {
    const entry = contractMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Changeling: The Lost 2ª edição · Contrato ${entry.tier} (${entry.group}) · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  if (Object.hasOwn(oakMap, name)) {
    const entry = oakMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Changeling: The Lost 2ª edição — Oak, Ash and Thorn · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  if (Object.hasOwn(coreMap, name)) {
    const entry = coreMap[name];
    return {
      title: name,
      text: entry.text,
      source: `Changeling: The Lost 2ª edição · linhas ${entry.first}–${entry.last}`,
      language: 'pt-BR',
    };
  }
  return undefined;
}
