export const deviantOrigins = ['Autúrgico', 'Epimorfo', 'Exomorfo', 'Genotipal', 'Patológico'] as const;
export const deviantClades = ['Cefalista', 'Quimérico', 'Coativo', 'Invasivo', 'Mutante'] as const;
export const deviantForms = ['Amálgama', 'Feito por Si', 'Simbionte', 'Transmissível'] as const;

export type DeviantPowerEntry = {
  kind: string;
  group: string;
  first: number;
  last: number;
  text: string;
};

export const newDeviantTraits = () => ({
  origin: '',
  clade: '',
  form: '',
  conviction: 1,
  loyalty: 1,
  acclimation: 0,
  variations: [] as string[],
  scars: [] as string[],
});
export type DeviantTraits = ReturnType<typeof newDeviantTraits>;

export function deviantIssues(t: DeviantTraits, touchstone: string, catalog: Record<string, DeviantPowerEntry>) {
  const errors: string[] = [];
  if (!(deviantOrigins as readonly string[]).includes(t.origin)) errors.push('Escolha a Origem.');
  if (!(deviantClades as readonly string[]).includes(t.clade)) errors.push('Escolha o Clado.');
  if (!(deviantForms as readonly string[]).includes(t.form)) errors.push('Escolha a Forma.');
  if (!touchstone.trim()) errors.push('Registre ao menos uma Pedra de Toque.');
  if (t.variations.length < 1 || t.variations.some(name => !Object.hasOwn(catalog, name) || catalog[name].kind !== 'Variação')) {
    errors.push('Escolha ao menos uma Variação válida.');
  }
  if (t.scars.some(name => !Object.hasOwn(catalog, name) || catalog[name].kind !== 'Cicatriz')) {
    errors.push('Revise as Cicatrizes selecionadas.');
  }
  return errors;
}

export function deviantSummary(t: DeviantTraits): [string, string][] {
  return [
    ['Origem', t.origin],
    ['Clado', t.clade],
    ['Forma', t.form],
    ['Convicção', String(t.conviction)],
    ['Lealdade', String(t.loyalty)],
    ['Aclimatação', String(t.acclimation)],
    ['Variações', t.variations.join(', ')],
    ['Cicatrizes', t.scars.join(', ') || 'Nenhuma'],
  ];
}
