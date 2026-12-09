export const w2Title = 'Lobisomem: O Apocalipse — 2ª edição';
export type GarouEdition = 'w2' | 'w3';
export const garouTitles = { w2: w2Title, w3: 'Lobisomem: O Apocalipse — 3ª edição revisada' };

const prefix = (edition: GarouEdition) => `whitewolf_${edition}_character_v1:`;
export const w2SaveKey = (edition: GarouEdition = 'w2') => prefix(edition) + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');

export function w2Library(storage: Storage, edition: GarouEdition = 'w2') {
  const entries: { key: string; name: string; complete: boolean }[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(prefix(edition))) continue;
    try {
      const value = JSON.parse(storage.getItem(key) ?? 'null');
      if (value?.edition === edition && value.schemaVersion === 1 && typeof value.name === 'string' && typeof value.complete === 'boolean') {
        entries.push({ key, name:value.name, complete:value.complete });
      }
    } catch { /* Ignore malformed saves. */ }
  }
  return entries;
}
