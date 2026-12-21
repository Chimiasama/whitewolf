import catalog from './demonPowers.json' with { type: 'json' };

export const demonCatalog = catalog;
export const demonCatalogEntry = (name: string) =>
  catalog.find(entry => entry.name.toLocaleLowerCase('pt-BR') === name.trim().toLocaleLowerCase('pt-BR'));

export const demonPowerSuggestions = Object.fromEntries([...new Set(catalog.map(entry => entry.group))].map(group =>
  [group, catalog.filter(entry => entry.group === group).map(entry => entry.name)]));
