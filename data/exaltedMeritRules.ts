export const solarMeritPrerequisites: Record<string, { group: 'attributes' | 'skills'; names: string[]; minimum: number }> = {
  Gigante: { group: 'attributes', names: ['Vigor'], minimum: 3 },
  'Resistência Ilimitada': { group: 'skills', names: ['Resistência'], minimum: 3 },
  'Reflexos Rápidos': { group: 'attributes', names: ['Raciocínio'], minimum: 3 },
  'Pés Ligeiros': { group: 'attributes', names: ['Destreza'], minimum: 3 },
  'Força Muscular': { group: 'attributes', names: ['Força'], minimum: 3 },
  'Imunidade Natural': { group: 'attributes', names: ['Vigor'], minimum: 3 },
  'Tolerância à Dor': { group: 'skills', names: ['Resistência'], minimum: 4 },
  'Saque Rápido': { group: 'skills', names: ['Arquearia', 'Briga', 'Armas Brancas', 'Artes Marciais', 'Arremesso'], minimum: 3 },
  'Fôlego Forte': { group: 'skills', names: ['Esportes'], minimum: 3 },
  'Resistência a Toxinas': { group: 'skills', names: ['Resistência'], minimum: 3 },
  'Artista Marcial': { group: 'skills', names: ['Briga'], minimum: 1 },
};
