import { vices, virtues } from './revisedTemplates';
export const ephemeralAttributes = ['Poder', 'Refinamento', 'Resistência'] as const;
export const kreweArchetypes: Record<string, string[]> = {
  Fúrias: ['Perfume de Ishtar', 'Chave Mestra', 'Travessia do Gato Preto'],
  Enlutados: ['Mandíbula do Adivinho', 'Presentes de Perséfone', 'Códice Sangrento'],
  Necropolitanos: ['Telefone dos Amantes', 'Beijo da Menina Corvo', 'Ceia Silenciosa'],
  Peregrinos: ['Câmera do Morto', 'Presentes de Perséfone', 'Códice Sangrento'],
  Coveiros: ['Vigília da Morte', 'Beijo da Menina Corvo', 'Ceia Silenciosa'],
};
export const newGhostCelebrant = () => ({
  name: '', concept: '', virtue: '', vice: '', ban: '', bane: '', remains: '', anchor: '', manifestation: '',
  size: 5, attributes: [3, 3, 3], influence: [1, 1], aspirations: ['', ''], numina: ['', '', ''],
});
export const newLivingCelebrant = () => ({ name: '', concept: '', aspiration: '', actions: ['', '', ''] });
export const kreweMeritCaps: Record<string, number> = { 'Boa Gestão do Tempo': 1, Recursos: 5, 'Lugar Seguro': 5, 'Membros Sobrenaturais': 5 };
export const kreweAttributeCaps = [5, 5, 7, 7, 9, 9, 12, 12, 15, 15];
export const newKrewe = () => ({
  name: '', archetype: '', virtue: '', creed: '', doctrines: ['', '', ''], attributes: [3, 3, 3],
  initiation: '', merits: [] as { name: string; dots: number }[],
  ghosts: [] as ReturnType<typeof newGhostCelebrant>[], living: [] as ReturnType<typeof newLivingCelebrant>[],
});
export type Krewe = ReturnType<typeof newKrewe>;

export function kreweIssues(krewe: Krewe) {
  const issues: string[] = [];
  if (!krewe.name.trim() || !Object.hasOwn(kreweArchetypes, krewe.archetype) || !krewe.virtue.trim() ||
    !krewe.creed.trim() || krewe.doctrines.some(value => !value.trim())) issues.push('Complete identidade, Arquétipo, Virtude, Credo e três Doutrinas.');
  if (krewe.attributes.reduce((sum, value) => sum + value, 0) !== 9) issues.push('Distribua seis círculos além dos três gratuitos da Krewe.');
  if (krewe.merits.some(merit => !merit.name.trim()) || krewe.merits.reduce((sum, merit) => sum + merit.dots, 0) !== 7 ||
    new Set(krewe.merits.map(merit => merit.name.trim().toLocaleLowerCase('pt-BR'))).size !== krewe.merits.length) {
    issues.push('Distribua sete círculos em Vantagens da Krewe.');
  }
  krewe.ghosts.forEach((ghost, index) => {
    if (!virtues.includes(ghost.virtue) || !vices.includes(ghost.vice) || ![ghost.name, ghost.remains, ghost.anchor, ghost.manifestation, ...ghost.aspirations, ...ghost.numina].every(value => value.trim()) ||
      ghost.attributes.reduce((sum, value) => sum + value, 0) !== 9 || ghost.influence.reduce((sum, value) => sum + value, 0) !== 2) {
      issues.push(`Complete Âncoras, Manifestações, Influências, Aspirações, atributos e Numina do fantasma ${index + 1}.`);
    }
  });
  krewe.living.forEach((member, index) => {
    if (![member.name, member.concept, member.aspiration, ...member.actions].every(value => value.trim())) {
      issues.push(`Complete a ficha do celebrante vivo ${index + 1}.`);
    }
  });
  return issues;
}

export function ghostValues(ghost: ReturnType<typeof newGhostCelebrant>) {
  const [power, finesse, resistance] = ghost.attributes;
  return {
    Posto: 2, Corpus: resistance + ghost.size, Defesa: Math.min(power, finesse), Tamanho: ghost.size,
    Iniciativa: finesse + resistance, Deslocamento: 5 + power + finesse, 'Força de Vontade': Math.min(10, finesse + resistance),
  };
}

export function kreweRows(krewe: Krewe & { esotery?: number; learnedCeremonies?: string[] }): [string, string | number][] {
  const attributes = (dots: number[]) => ephemeralAttributes.map((name, index) => `${name} ${dots[index]}`).join(' · ');
  return [
    ['Arquétipo', krewe.archetype], ['Virtude', krewe.virtue], ['Credo', krewe.creed], ['Doutrinas', krewe.doctrines.filter(Boolean).join(' · ')],
    ['Atributos', attributes(krewe.attributes)], ['Esoteria', krewe.esotery ?? 1], ['Congregação', 5 + krewe.attributes[2]], ['Celebrantes estimados', 10 * krewe.attributes[2]],
    ['Vantagens', [`Lugar Seguro ${1 + (krewe.merits.find(item => item.name === 'Lugar Seguro')?.dots ?? 0)}`,
      ...krewe.merits.filter(item => item.name !== 'Lugar Seguro').map(item => `${item.name} ${item.dots}`)].join(', ')],
    ['Iniciação no Culto de Mistério', krewe.initiation],
    ['Cerimônias', ['Conceder Regalia', ...(kreweArchetypes[krewe.archetype] ?? []), ...(krewe.learnedCeremonies ?? [])].join(', ')],
    ...krewe.ghosts.filter(ghost => ghost.name).flatMap((ghost): [string, string][] => [
      [`Fantasma · ${ghost.name}`, [ghost.concept, attributes(ghost.attributes), ...Object.entries(ghostValues(ghost)).map(([name, value]) => `${name} ${value}`)].filter(Boolean).join(' · ')],
      ['Virtude e Vício', [ghost.virtue, ghost.vice].filter(Boolean).join(' · ')], ['Aspirações', ghost.aspirations.filter(Boolean).join(' · ')],
      ['Âncoras e Influências', [ghost.remains, ghost.anchor].map((name, index) => `${name} ${ghost.influence[index]}`).join(' · ')],
      ['Manifestações', ['Forma Crepuscular', ghost.manifestation].filter(Boolean).join(', ')], ['Numina', ghost.numina.filter(Boolean).join(', ')],
      ['Interdição e Perdição', [ghost.ban, ghost.bane].filter(Boolean).join(' · ')],
    ]),
    ...krewe.living.filter(member => member.name).flatMap((member): [string, string][] => [
      [`Celebrante vivo · ${member.name}`, [member.concept, member.aspiration].filter(Boolean).join(' · ')],
      ['Ações', member.actions.map((action, index) => `${action} ${5 - index}`).join(' · ') + ' · Outras ações 2'],
    ]),
  ];
}

export function parseKrewe(value: unknown): Krewe {
  const data = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  const text = (input: unknown) => typeof input === 'string' ? input.slice(0, 4000) : '';
  const list = (input: unknown, max: number) => Array.isArray(input) ? input.slice(0, max) : [];
  const strings = (input: unknown, size: number) => Array.from({ length: size }, (_, index) => text(list(input, size)[index]));
  const integer = (input: unknown, fallback: number, low: number, high: number) =>
    typeof input === 'number' && Number.isInteger(input) && input >= low && input <= high ? input : fallback;
  const numbers = (input: unknown, defaults: number[], low: number, high: number) =>
    defaults.map((fallback, index) => integer(list(input, defaults.length)[index], fallback, low, high));
  const krewe = newKrewe();
  for (const key of ['name', 'archetype', 'virtue', 'creed', 'initiation'] as const) krewe[key] = text(data[key]);
  krewe.doctrines = strings(data.doctrines, 3);
  krewe.attributes = numbers(data.attributes, [3, 3, 3], 1, 7);
  krewe.merits = list(data.merits, 7).map(item => ({ name: text(item?.name), dots: integer(item?.dots, 1, 1, 5) }));
  krewe.ghosts = list(data.ghosts, 20).map(item => ({
    name: text(item?.name), concept: text(item?.concept), virtue: text(item?.virtue), vice: text(item?.vice), ban: text(item?.ban),
    bane: text(item?.bane), remains: text(item?.remains), anchor: text(item?.anchor), manifestation: text(item?.manifestation),
    size: integer(item?.size, 5, 1, 10), attributes: numbers(item?.attributes, [3, 3, 3], 1, 7),
    influence: numbers(item?.influence, [1, 1], 0, 2), aspirations: strings(item?.aspirations, 2), numina: strings(item?.numina, 3),
  }));
  krewe.living = list(data.living, 20).map(item => ({
    name: text(item?.name), concept: text(item?.concept), aspiration: text(item?.aspiration), actions: strings(item?.actions, 3),
  }));
  return krewe;
}
