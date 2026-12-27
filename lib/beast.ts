export const beastFamilies = ['Anakim', 'Eshmaki', 'Makara', 'Namtaru', 'Ugallu', 'Inguma', 'Talassii'] as const;
export const beastHungers = ['Tiranos', 'Coletores', 'Predadores', 'Nêmesis', 'Devastadores', 'Segredos', 'Transgressão'] as const;
export const beastLegends = ['Implacável', 'Sedutor', 'Inesperado', 'Cruel', 'Vigilante'] as const;
export const beastLives = ['Cauteloso', 'Honesto', 'Leal', 'Paternal', 'Tímido'] as const;

export type BeastPowerEntry = {
  kind: string;
  family: string;
  first: number;
  last: number;
  text: string;
};

export const newBeastTraits = () => ({
  family: '',
  hunger: '',
  legend: '',
  life: '',
  horror: '',
  lair: 1,
  satiety: 2,
  atavisms: [] as string[],
  nightmares: [] as string[],
});
export type BeastTraits = ReturnType<typeof newBeastTraits>;

export const beastMeritCost = (t: BeastTraits) => (t.lair - 1) * 5;

export function beastIssues(t: BeastTraits, powers: Record<string, BeastPowerEntry>) {
  const errors: string[] = [];
  if (!(beastFamilies as readonly string[]).includes(t.family)) errors.push('Escolha a Família.');
  if (!(beastHungers as readonly string[]).includes(t.hunger)) errors.push('Escolha a Fome.');
  if (!t.legend.trim() || !t.life.trim()) errors.push('Defina Lenda e Vida.');
  if (!t.horror.trim()) errors.push('Descreva o Horror.');
  if (t.lair < 1 || t.lair > 3) errors.push('O Covil inicial deve ficar entre 1 e 3.');
  if (t.satiety < 2 || t.satiety > 7) errors.push('A Saciedade inicial deve ficar entre 2 e 7.');

  const validAtavisms = t.atavisms.filter(name => Object.hasOwn(powers, name) && powers[name].kind === 'Atavismo');
  const familyAligned = validAtavisms.some(name => powers[name].family === t.family);
  if (validAtavisms.length !== t.atavisms.length || new Set(validAtavisms).size !== 2 || !familyAligned) {
    errors.push('Escolha 2 Atavismos distintos (ao menos 1 da sua Família).');
  }

  const validNightmares = t.nightmares.filter(name => Object.hasOwn(powers, name) && powers[name].kind !== 'Atavismo');
  if (validNightmares.length !== t.nightmares.length || new Set(validNightmares).size !== 2) {
    errors.push('Escolha 2 Pesadelos distintos.');
  }
  return errors;
}

export function beastSummary(t: BeastTraits): [string, string][] {
  return [
    ['Família', t.family],
    ['Fome', t.hunger],
    ['Lenda', t.legend],
    ['Vida', t.life],
    ['Horror', t.horror],
    ['Covil', String(t.lair)],
    ['Saciedade', String(t.satiety)],
    ['Atavismos', t.atavisms.join(', ')],
    ['Pesadelos', t.nightmares.join(', ')],
  ];
}
