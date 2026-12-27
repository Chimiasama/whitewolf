export const promethean2Lineages: Record<string, readonly string[]> = {
  Frankenstein: ['Força do Titã', 'Peças de Reposição'],
  Galateia: ['Aspecto Sobrenatural', 'Musa Simbiótica'],
  'Osíris': ['Revivificação', 'Língua de Cadáver'],
  Tammuz: ['Coração de Barro', 'Inscrição'],
  Ulgan: ['Fluidez do Crepúsculo', 'Carne Efêmera'],
  'Sem Carne': ['Coração de Aço', 'A Alma Está no Software'],
  Extempore: [
    'Força do Titã', 'Peças de Reposição', 'Aspecto Sobrenatural', 'Musa Simbiótica',
    'Revivificação', 'Língua de Cadáver', 'Coração de Barro', 'Inscrição',
    'Fluidez do Crepúsculo', 'Carne Efêmera', 'Coração de Aço', 'A Alma Está no Software',
  ],
};

export const promethean2Refinements: Record<string, { tier: 'Básico' | 'Complexo'; transmutations: readonly [string, string] }> = {
  Aurum: { tier: 'Básico', transmutations: ['Engano', 'Mesmerizar'] },
  Cuprum: { tier: 'Básico', transmutations: ['Metamorfose', 'Sensorium'] },
  Ferrum: { tier: 'Básico', transmutations: ['Corporeum', 'Vitalidade'] },
  Plumbum: { tier: 'Básico', transmutations: ['Inquietação', 'Saturninus'] },
  Stannum: { tier: 'Básico', transmutations: ['Eletrificação', 'Inquietação'] },
  Aes: { tier: 'Complexo', transmutations: ['Benefício', 'Corporeum'] },
  Argentum: { tier: 'Complexo', transmutations: ['Sensorium', 'Spiritus'] },
  Cobalus: { tier: 'Complexo', transmutations: ['Contaminação', 'Mesmerizar'] },
  Mercurius: { tier: 'Complexo', transmutations: ['Alquimicus', 'Vulcanus'] },
  Phosphorum: { tier: 'Complexo', transmutations: ['Luciferus', 'Vulcanus'] },
};

export const promethean2Elpides = [
  'Determinação', 'Empatia', 'Medo', 'Fúria', 'Inspiração', 'Alegria', 'Amor', 'Tristeza', 'Dor', 'Gratidão',
] as const;

export const promethean2Torments = [
  'Alienado', 'Desajeitado', 'Desânimo', 'Lógico', 'Impiedoso', 'Metódico', 'Obsessão', 'Paranoia', 'Paixão', 'Ingênuo',
] as const;

export type Promethean2TransmutationEntry = {
  group: string;
  first: number;
  last: number;
  text: string;
};

export const newPromethean2Traits = () => ({
  lineage: '',
  refinement: '',
  bestowment: '',
  role: '',
  elpis: '',
  torment: '',
  azoth: 1,
  transmutations: [] as string[],
});
export type Promethean2Traits = ReturnType<typeof newPromethean2Traits>;

export function promethean2Issues(t: Promethean2Traits, catalog: Record<string, Promethean2TransmutationEntry>) {
  const errors: string[] = [];
  const bestowments = Object.hasOwn(promethean2Lineages, t.lineage) ? promethean2Lineages[t.lineage] : undefined;
  const refinement = Object.hasOwn(promethean2Refinements, t.refinement) ? promethean2Refinements[t.refinement] : undefined;
  if (!bestowments) errors.push('Escolha a Linhagem.');
  if (bestowments && !bestowments.includes(t.bestowment)) errors.push('Escolha a Dádiva (Bestowment) da Linhagem.');
  if (!refinement || refinement.tier !== 'Básico') errors.push('Escolha um Refinamento Básico inicial (Aurum, Cuprum, Ferrum, Plumbum ou Stannum).');
  if (!t.elpis.trim() || !t.torment.trim()) errors.push('Defina Elpis e Tormento.');
  if (t.azoth < 1 || t.azoth > 10) errors.push('Azoth inválido.');

  const valid = t.transmutations.filter(name => Object.hasOwn(catalog, name));
  const groups = new Set(valid.map(name => catalog[name].group));
  if (
    refinement &&
    (valid.length !== t.transmutations.length ||
      valid.length !== 2 ||
      !refinement.transmutations.every(group => groups.has(group)))
  ) {
    errors.push(`Escolha 1 Alambique de cada Transmutação do Refinamento (${refinement.transmutations.join(' e ')}).`);
  }
  return errors;
}

export function promethean2Summary(t: Promethean2Traits): [string, string][] {
  return [
    ['Linhagem', t.lineage],
    ['Refinamento', t.refinement],
    ['Dádiva', t.bestowment],
    ['Papel', t.role || 'Não definido'],
    ['Elpis', t.elpis],
    ['Tormento', t.torment],
    ['Azoth', String(t.azoth)],
    ['Transmutações', t.transmutations.join(', ')],
  ];
}
