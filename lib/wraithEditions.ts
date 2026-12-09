export const wraithTitles = {
  wr1: 'Aparição: O Limbo — 1ª edição',
  wr2: 'Aparição: O Esquecimento — 2ª edição',
  wr20: 'Aparição: O Oblívio — 20º Aniversário',
} as const;
export type WraithEdition = keyof typeof wraithTitles;
export const wraithEditions = Object.keys(wraithTitles) as WraithEdition[];
export const isWraithEdition = (edition: unknown): edition is WraithEdition =>
  typeof edition === 'string' && Object.hasOwn(wraithTitles, edition);
export const wraithSaveKey = (edition: WraithEdition) => `whitewolf_${edition}_${crypto.randomUUID()}`;

export function wraithLibrary(storage: Storage, edition: WraithEdition) {
  const entries: { key: string; name: string; complete: boolean }[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(`whitewolf_${edition}_`)) continue;
    try {
      const saved = JSON.parse(storage.getItem(key) ?? 'null');
      if (saved?.edition === edition && saved.schemaVersion === 1 && typeof saved.name === 'string' && typeof saved.complete === 'boolean') {
        entries.push({ key, name: saved.name, complete: saved.complete });
      }
    } catch { /* Ignore invalid storage entries. */ }
  }
  return entries;
}
