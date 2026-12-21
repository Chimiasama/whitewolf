import extra from './darkness2ExtraMerits.json' with { type: 'json' };
import original from './darkness2Merits.json' with { type: 'json' };

type Requirement = readonly [string, number];
type Merit = { dots: number[]; text: string; first: number; last: number; style?: boolean; choice?: boolean; requires?: Requirement[] };
export const revisedMeritCatalog: Record<string, Merit> = Object.fromEntries(Object.entries({ ...extra, ...original }).map(([name, merit]) => [name, { ...merit, ...('requires' in merit ? { requires: merit.requires as [string, number][] } : {}) }])) as Record<string, Merit>;

const all: Record<string, Requirement[]> = {
  Parkour: [['Destreza', 3], ['Esportes', 2]],
  'Proeza Automotiva': [['Destreza', 3], ['Condução', 3], ['Raciocínio', 3]],
  Eloquência: [['Manipulação', 3], ['Lábia', 2]],
  Aprisionamento: [['Vigor', 3], ['Força', 2], ['Esportes', 2], ['Briga', 2]],
  'Armas Improvisadas': [['Raciocínio', 3], ['Armamento', 1]],
  'Armas Leves': [['Destreza', 3], ['Armamento', 2], ['Esportes', 2]],
  'Armas Pesadas': [['Vigor', 3], ['Força', 3], ['Armamento', 2], ['Esportes', 2]],
  'Artes Marciais': [['Determinação', 3], ['Destreza', 3], ['Briga', 2], ['Esportes', 2]],
  Atirador: [['Autocontrole', 3], ['Determinação', 3], ['Armas de Fogo', 2]],
  'Briga de Rua': [['Vigor', 3], ['Autocontrole', 3], ['Briga', 2], ['Manha', 2]],
  'Defesa Armada': [['Destreza', 3], ['Armamento', 2], ['Combate Defensivo', 1]],
  'Defesa Desarmada': [['Destreza', 3], ['Briga', 2], ['Combate Defensivo', 1]],
  Pistoleiro: [['Autocontrole', 3], ['Destreza', 3], ['Esportes', 2], ['Armas de Fogo', 2]],
  'Táticas Policiais': [['Armamento', 1], ['Briga', 2]],
};
export function revisedMeritRequirement(name: string, rating: (trait: string) => number, choices: Record<string, string>) {
  const missing = (all[name] ?? []).filter(([trait, value]) => rating(trait) < value).map(([trait, value]) => `${trait} ${value}`);
  if (name === 'Armas Leves' && rating('Raciocínio') < 3 && rating('Luta Rápida') < 2) missing.push('Raciocínio 3 ou Luta Rápida');
  if (name === 'Defesa Armada' && choices['Combate Defensivo'] !== 'Armamento') missing.push('Combate Defensivo: Armamento');
  if (name === 'Defesa Desarmada' && choices['Combate Defensivo'] !== 'Briga') missing.push('Combate Defensivo: Briga');
  return missing.join(' e ') || undefined;
}
