export const expansionTitles = {
  hunted1: 'Os Caçadores Caçados — 1ª edição',
  awakening1: 'Mago: O Despertar — 1ª edição',
  hunter1: 'Caçador: A Revanche — 1ª edição',
  daFae: 'Idade das Trevas: Fée',
  lost1: 'Changeling: Os Perdidos — 1ª edição',
  promethean1: 'Prometeu: Os Criados — 1ª edição',
  geist1: 'Geist: Os Devoradores de Pecados — 1ª edição',
} as const;
export type ExpansionEdition = keyof typeof expansionTitles;
export const expansionEditions = Object.keys(expansionTitles) as ExpansionEdition[];
export const isExpansionEdition = (edition: unknown): edition is ExpansionEdition =>
  typeof edition === 'string' && Object.hasOwn(expansionTitles, edition);
export const expansionKey = (edition: ExpansionEdition) => `whitewolf_${edition}_${crypto.randomUUID()}`;

export function expansionLibrary(storage: Storage, edition: ExpansionEdition) {
  const entries: { key: string; name: string; complete: boolean }[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(`whitewolf_${edition}_`)) continue;
    try {
      const value = JSON.parse(storage.getItem(key) ?? 'null');
      if (value?.edition === edition && value.schemaVersion === 1 && typeof value.name === 'string' && typeof value.complete === 'boolean') {
        entries.push({ key, name: value.name, complete: value.complete });
      }
    } catch { /* Invalid storage is ignored by the library. */ }
  }
  return entries;
}
