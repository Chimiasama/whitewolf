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
  Indomável: [['Determinação', 3]],
  'Olho para o Estranho': [['Determinação', 2], ['Ocultismo', 1]],
  Perito: [['Determinação', 2]],
  'Prodígio Investigativo': [['Raciocínio', 3], ['Investigação', 3]],
  'Tolerante à Biologia': [['Determinação', 3]],
  'Aproveitar a Vantagem': [['Raciocínio', 3], ['Autocontrole', 3]],
  'Ás do Volante': [['Condução', 3]],
  'Flexibilidade nas Juntas': [['Destreza', 3]],
  Galgo: [['Esportes', 3], ['Raciocínio', 3], ['Vigor', 3]],
  'Gênio Automotivo': [['Ofícios', 3], ['Condução', 1], ['Ciência', 1]],
  Implacável: [['Esportes', 2], ['Vigor', 3]],
  Inquebrável: [['Vigor', 3]],
  'Mãos Leves': [['Furto', 3]],
  'Saque Rápido': [['Raciocínio', 3]],
  'Bom Gosto': [['Ofícios', 2]],
  'Fonte de Inspiração': [['Presença', 3]],
  Habitué: [['Socialização', 2]],
  Intocável: [['Manipulação', 3], ['Lábia', 2]],
  'Livro Fechado': [['Manipulação', 3], ['Determinação', 3]],
  Marqueteiro: [['Manipulação', 3], ['Lábia', 2]],
  Negociante: [['Contatos', 2], ['Raciocínio', 3]],
  Suborno: [['Persuasão', 2]],
  'Táticas Militares': [['Presença', 3]],
  'Virar o Jogo': [['Autocontrole', 3], ['Manipulação', 3], ['Raciocínio', 3]],
  'Vontade de Ferro': [['Determinação', 4]],
  'Golpe Baixo': [['Briga de Rua', 3], ['Lábia', 2]],
  'Luta Rápida': [['Destreza', 3]],
  'Mata Leão': [['Briga', 2]],
  Navalha: [['Armamento', 1], ['Briga de Rua', 2]],
  'Pele de Aço': [['Vigor', 3]],
  Ligeiro: [['Esportes', 2]],
  'Médium': [['Empatia', 2]],
  'Mente de um Louco': [['Empatia', 3]],
};
const any: Record<string, Requirement[]> = {
  'Boa Gestão do Tempo': [['Acadêmicos', 2], ['Ciência', 2]],
  'Observador Treinado': [['Raciocínio', 3], ['Autocontrole', 3]],
  Demolidor: [['Força', 3], ['Inteligência', 3]],
  'Resistência Férrea': [['Vigor', 3], ['Determinação', 3]],
  'Combate Defensivo': [['Armamento', 1], ['Briga', 1]],
  'Pele de Aço': [['Artes Marciais', 2], ['Briga de Rua', 2]],
  'Reflexos Rápidos': [['Raciocínio', 3], ['Destreza', 3]],
};
export function revisedMeritRequirement(name: string, rating: (trait: string) => number, choices: Record<string, string>) {
  const missing = (all[name] ?? []).filter(([trait, value]) => rating(trait) < value).map(([trait, value]) => `${trait} ${value}`);
  const alternatives = any[name];
  if (alternatives && !alternatives.some(([trait, value]) => rating(trait) >= value)) {
    missing.push(alternatives.map(([trait, value]) => `${trait} ${value}`).join(' ou '));
  }
  if (name === 'Armas Leves' && rating('Raciocínio') < 3 && rating('Luta Rápida') < 2) missing.push('Raciocínio 3 ou Luta Rápida');
  if (name === 'Defesa Armada' && choices['Combate Defensivo'] !== 'Armamento') missing.push('Combate Defensivo: Armamento');
  if (name === 'Defesa Desarmada' && choices['Combate Defensivo'] !== 'Briga') missing.push('Combate Defensivo: Briga');
  return missing.join(' e ') || undefined;
}

