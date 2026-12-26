export const lost2Seemings: Record<string, { regalia: string; category: 'Poder' | 'Refinamento' | 'Resistência'; attributes: readonly string[] }> = {
  Bestiais: { regalia: 'Corcel', category: 'Resistência', attributes: ['Perseverança', 'Vigor', 'Autocontrole'] },
  Noturnos: { regalia: 'Espelho', category: 'Refinamento', attributes: ['Inteligência', 'Destreza', 'Manipulação'] },
  Elementais: { regalia: 'Espada', category: 'Resistência', attributes: ['Perseverança', 'Vigor', 'Autocontrole'] },
  Belíssimos: { regalia: 'Coroa', category: 'Poder', attributes: ['Força', 'Inteligência', 'Presença'] },
  Ogros: { regalia: 'Escudo', category: 'Poder', attributes: ['Força', 'Inteligência', 'Presença'] },
  Sábios: { regalia: 'Joias', category: 'Refinamento', attributes: ['Inteligência', 'Destreza', 'Manipulação'] },
};

export const lost2Regalias = ['Coroa', 'Joias', 'Espelho', 'Escudo', 'Corcel', 'Espada'] as const;
export const lost2Courts = ['Sem Corte', 'Primavera', 'Verão', 'Outono', 'Inverno'] as const;
export const lost2Kiths = [
  'Artista', 'Brilhante', 'Mordomo', 'Devorador', 'Mergulhador do Inferno', 'Coração de Caçador',
  'Dedo de Sanguessuga', 'Pele de Espelho', 'Cantor Noturno', 'Tabelião', 'Companheiro', 'Pele de Neve',
] as const;

export const lost2Needles = [
  'Bon Vivant', 'Mestre de Xadrez', 'Comandante', 'Compositor', 'Conselheiro', 'Ousado', 'Dínamo',
  'Protetor', 'Provedor', 'Erudito', 'Contador de Histórias', 'Professor', 'Tradicionalista', 'Visionário',
] as const;
export const lost2Threads = [
  'Aceitação', 'Raiva', 'Família', 'Amizade', 'Ódio', 'Honra', 'Alegria', 'Amor', 'Memória', 'Vingança',
] as const;

export type Lost2ContractEntry = {
  group: string;
  tier: string;
  first: number;
  last: number;
  text: string;
};

export const newLost2Traits = () => ({
  seeming: '',
  kith: '',
  court: '',
  bonusAttribute: '',
  secondRegalia: '',
  needle: '',
  thread: '',
  mien: '',
  frailties: '',
  wyrd: 1,
  contracts: [] as string[],
});
export type Lost2Traits = ReturnType<typeof newLost2Traits>;

export const lost2MeritCost = (t: Lost2Traits) => (t.wyrd - 1) * 5;

export function lost2Issues(t: Lost2Traits, touchstone: string, contracts: Record<string, Lost2ContractEntry>) {
  const errors: string[] = [];
  const seeming = Object.hasOwn(lost2Seemings, t.seeming) ? lost2Seemings[t.seeming] : undefined;
  if (!seeming) errors.push('Escolha a Aparência (Seeming).');
  if (seeming && !seeming.attributes.includes(t.bonusAttribute)) errors.push('Escolha o Atributo bônus da Aparência.');
  if (!t.court || !(lost2Courts as readonly string[]).includes(t.court)) errors.push('Escolha a Corte (ou Sem Corte).');
  if (!t.secondRegalia || t.secondRegalia === seeming?.regalia || !(lost2Regalias as readonly string[]).includes(t.secondRegalia)) {
    errors.push('Escolha uma segunda Regalia favorecida diferente da Aparência.');
  }
  if (!t.needle.trim() || !t.thread.trim()) errors.push('Defina a Agulha e a Linha.');
  if (!t.mien.trim()) errors.push('Descreva o Aspecto (Mien) feérico.');
  if (!touchstone.trim()) errors.push('Registre a Pedra de Toque inicial.');
  if (t.wyrd < 1 || t.wyrd > 3) errors.push('O Wyrd inicial deve ficar entre 1 e 3.');

  const valid = t.contracts.filter(name => Object.hasOwn(contracts, name));
  const common = valid.filter(name => contracts[name].tier !== 'Real');
  const royal = valid.filter(name => contracts[name].tier === 'Real');
  const favored = new Set([seeming?.regalia, t.secondRegalia].filter(Boolean));
  const favoredCommon = common.filter(name => favored.has(contracts[name].group));
  const allowedRoyalGroups = new Set([...favored, ...(t.court && t.court !== 'Sem Corte' ? [t.court] : [])]);
  const badRoyal = royal.some(name => !allowedRoyalGroups.has(contracts[name].group));
  if (valid.length !== t.contracts.length || new Set(valid).size !== valid.length || common.length !== 4 || royal.length !== 2 || favoredCommon.length < 2 || badRoyal) {
    errors.push('Escolha 4 Contratos Comuns/Goblin (ao menos 2 de Regalias favorecidas) e 2 Contratos Reais da sua Corte ou Regalias favorecidas.');
  }
  return errors;
}

export function lost2Summary(t: Lost2Traits): [string, string][] {
  return [
    ['Aparência', t.seeming],
    ['Kith', t.kith || 'Nenhum'],
    ['Corte', t.court],
    ['Regalia favorecida', [lost2Seemings[t.seeming]?.regalia, t.secondRegalia].filter(Boolean).join(', ')],
    ['Agulha', t.needle],
    ['Linha', t.thread],
    ['Aspecto', t.mien],
    ['Fraquezas', t.frailties || 'Nenhuma'],
    ['Wyrd', String(t.wyrd)],
    ['Contratos', t.contracts.join(', ')],
  ];
}
