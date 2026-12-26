import { newKrewe } from './geistKrewe';
export type RevisedTemplateEdition = 'awakening2' | 'geist2';
export const isRevisedTemplate = (edition: string): edition is RevisedTemplateEdition => edition === 'awakening2' || edition === 'geist2';

export const magePaths: Record<string, { ruling: string[]; inferior: string }> = {
  Acanthus: { ruling: ['Sorte', 'Tempo'], inferior: 'Forças' },
  Mastigos: { ruling: ['Espaço', 'Mente'], inferior: 'Matéria' },
  Moros: { ruling: ['Matéria', 'Morte'], inferior: 'Espírito' },
  Obrimos: { ruling: ['Forças', 'Primórdio'], inferior: 'Morte' },
  Thyrsus: { ruling: ['Espírito', 'Vida'], inferior: 'Mente' },
};
export const mageArcana = Object.values(magePaths).flatMap(path => path.ruling).sort((a, b) => a.localeCompare(b, 'pt-BR'));
export const mageResistance = ['Autocontrole', 'Determinação', 'Vigor'];
export const mageOrders: Record<string, string[]> = {
  'Seta Adamantina': ['Esportes', 'Intimidação', 'Medicina'],
  'Concílio Livre': ['Persuasão', 'Ciência', 'Ofícios'],
  'Guardiões do Véu': ['Manha', 'Lábia', 'Investigação'],
  Mysterium: ['Investigação', 'Ocultismo', 'Sobrevivência'],
  'Escada de Prata': ['Manha', 'Expressão', 'Persuasão'],
  'Profetas do Trono': ['Investigação', 'Ocultismo', 'Persuasão'],
  Hegemonia: ['Empatia', 'Persuasão', 'Política'],
  'Pan-óptico': ['Manha', 'Lábia', 'Investigação'],
  Paternoster: ['Acadêmicos', 'Expressão', 'Ocultismo'],
  Pretoriano: ['Esportes', 'Furto', 'Intimidação'],
  Inominável: [],
};
export const hasMageOrder = (order: string) => Object.hasOwn(mageOrders, order) && mageOrders[order].length > 0;

export const geistBurdens: Record<string, string[]> = {
  Faminto: ['Ossuário', 'Marionete', 'Membrana'],
  Enlutado: ['Maldição', 'Oráculo', 'Mortalha'],
  Vingativo: ['Maldição', 'Memória', 'Fúria'],
  Persistente: ['Membrana', 'Memória', 'Túmulo'],
  Benevolente: ['Lamento', 'Marionete', 'Mortalha'],
};
export const geistHaunts = [...new Set(Object.values(geistBurdens).flat())].sort((a, b) => a.localeCompare(b, 'pt-BR'));
export const geistKeys2 = ['Bestas', 'Sangue', 'Acaso', 'Vento Frio', 'Águas Profundas', 'Doença', 'Terra de Sepultura', 'Chama da Pira', 'Quietude'];
export const geistAttributes = ['Poder','Refinamento','Resistência'];

export const revisedSpell = () => ({ name: '', arcana: '', dots: 1 });
export const newRevisedTraits = () => ({
  path: '', order: '', resistance: '', nimbus: '', tool: '', potency: 1, dots: {} as Record<string, number>,
  rotes: Array.from({ length: 3 }, revisedSpell), praxes: Array.from({ length: 3 }, revisedSpell), obsessions: ['', ''],
  burden: '', burdenAspiration: '', key: '', secondTouchstone: '', companion: '', remembrance: '', remembranceTrait: '',
  geistVirtue: '', geistVice: '', geistTrigger: '', geistBan: '', geistBane: '', geistKey: '',
  krewe: newKrewe(),
  geistStats: {} as Record<string, number>, ceremonies: [] as { name: string; dots: number }[],
});
export type RevisedTraits = ReturnType<typeof newRevisedTraits>;
export const revisedMeritCost = (t: RevisedTraits) => (t.potency - 1) * 5 + t.ceremonies.reduce((sum, item) => sum + item.dots, 0);

export function mageIssues(t: RevisedTraits, base: { resistance: number; occult: number }) {
  const errors: string[] = [];
  const path = Object.hasOwn(magePaths, t.path) ? magePaths[t.path] : undefined;
  if (!path || !Object.hasOwn(mageOrders, t.order) || !t.tool.trim() || !t.nimbus.trim()) errors.push('Registre Senda, Ordem, Nimbus e ferramenta dedicada.');
  if (!mageResistance.includes(t.resistance) || base.resistance >= 5 || (hasMageOrder(t.order) && base.occult >= 5)) errors.push('Confira o Atributo de Resistência e o ponto gratuito de Ocultismo da Ordem.');
  const rules = path?.ruling.map(name => t.dots[name] ?? 0) ?? [];
  const ruling = rules.reduce((sum, value) => sum + value, 0);
  const dots = Object.values(t.dots);
  const pattern = dots.filter(Boolean).sort((a, b) => b - a).join('/');
  if (!['3/2/1','3/1/1/1','2/2/2','2/2/1/1','2/1/1/1/1'].includes(pattern) ||
      rules.some(value => !value) || ruling < 3 || ruling > 5 || (path && t.dots[path.inferior])) errors.push('Distribua seis círculos de Arcanos, com 3–5 entre os dois Regentes e nenhum no Inferior.');
  const praxes = t.praxes.slice(0, t.potency);
  const powers = [...t.rotes, ...praxes];
  if (powers.some(item => !item.name.trim() || !(t.dots[item.arcana] >= item.dots)) ||
      [t.rotes, praxes].some(items => new Set(items.map(item => item.name.trim().toLowerCase())).size !== items.length)) errors.push('Registre três Clássicos e uma Práxis por Gnose, dentro dos níveis de Arcanos.');
  if (t.obsessions.slice(0, t.potency === 3 ? 2 : 1).some(value => !value.trim())) errors.push('Registre as Obsessões da Gnose inicial.');
  return errors;
}
export function geistIssues(t: RevisedTraits, touchstone: string) {
  const errors: string[] = [];
  const affinity = Object.hasOwn(geistBurdens, t.burden) ? geistBurdens[t.burden] : [];
  if (!affinity.length || !t.burdenAspiration.trim() || !touchstone.trim() || (t.potency === 3 && !t.secondTouchstone.trim())) errors.push('Registre Fardo, Aspiração do Fardo e Pedras de Toque.');
  if (Object.values(t.dots).reduce((sum, value) => sum + value, 0) !== 3 ||
      affinity.reduce((sum, name) => sum + (t.dots[name] ?? 0), 0) < 2) errors.push('Distribua três círculos de Assombrações, com pelo menos dois em afinidades do Fardo.');
  if (!geistKeys2.includes(t.key) || !geistKeys2.includes(t.geistKey)) errors.push('Escolha a Chave inata do Devorador e a do Geist.');
  if ([t.companion, t.remembrance, t.remembranceTrait, t.geistVirtue, t.geistVice, t.geistTrigger, t.geistBan, t.geistBane].some(value => !value.trim()) ||
      geistAttributes.reduce((sum, name) => sum + (t.geistStats[name] ?? 0), 0) !== 12) errors.push('Complete os traços do Geist vinculado e distribua 12 pontos entre seus Atributos.');
  if (t.ceremonies.some(item => !item.name.trim() || (Object.hasOwn(geistCeremonies, item.name) && geistCeremonies[item.name] !== item.dots)) ||
      new Set(t.ceremonies.map(item => item.name.trim().toLowerCase())).size !== t.ceremonies.length) errors.push('Registre Cerimônias distintas no círculo indicado pelo livro.');
  return errors;
}

export function revisedSummary(edition: RevisedTemplateEdition, t: RevisedTraits): [string, string][] {
  const powers = Object.entries(t.dots).filter(([, dots]) => dots > 0).map(([name, dots]) => `${name} ${dots}`).join(', ');
  const spells = (items: RevisedTraits['rotes']) => items.filter(item => item.name).map(item => `${item.name} (${item.arcana} ${item.dots})`).join('; ');
  if (edition === 'awakening2') return [
    ['Senda', t.path], ['Ordem', t.order], ['Nimbus', t.nimbus], ['Ferramenta dedicada', t.tool], ['Atributo de Resistência', t.resistance],
    ['Arcanos', powers], ['Clássicos', spells(t.rotes)], ['Praxes', spells(t.praxes.slice(0, t.potency))],
    ['Obsessões', t.obsessions.slice(0, t.potency === 3 ? 2 : 1).filter(Boolean).join('; ')],
  ];
  const power = 1 + (t.geistStats.Poder ?? 0), finesse = 1 + (t.geistStats.Refinamento ?? 0), resistance = 1 + (t.geistStats.Resistência ?? 0);
  return [
    ['Fardo', t.burden], ['Aspiração do Fardo', t.burdenAspiration], ['Chave inata', t.key], ['Assombrações', powers],
    ['Cerimônias inatas', 'Conceder Regalia, Vincular a Krewe, Porta-voz dos Mortos e Fazer a Passagem'],
    ['Cerimônias', t.ceremonies.filter(item => item.name).map(item => `${item.name} ${item.dots}`).join('; ')],
    ['Pedra de Toque da Recordação', t.potency === 3 ? t.secondTouchstone : ''], ['Geist', t.companion], ['Recordação', t.remembrance],
    ['Traço da Recordação', t.remembranceTrait], ['Atributos do Geist', geistAttributes.map(name => `${name} ${1 + (t.geistStats[name] ?? 0)}`).join(', ')],
    ['Defesa do Geist', String(Math.min(power, finesse))], ['Tamanho do Geist', '5'], ['Iniciativa do Geist', String(finesse + resistance)],
    ['Deslocamento do Geist', String(5 + power + finesse)],
    ['Virtude do Geist', t.geistVirtue], ['Vício do Geist', t.geistVice], ['Gatilho de Crise', t.geistTrigger],
    ['Proibição', t.geistBan], ['Perdição', t.geistBane], ['Chave do Geist', t.geistKey],
  ];
}

export const geistCeremonies: Record<string, number> = {
  'Câmera do Morto': 1, 'Vigília da Morte': 1, 'Mandíbula do Adivinho': 1, 'Perfume de Ishtar': 1, 'Telefone dos Amantes': 1,
  'Beijo da Menina Corvo': 2, 'Presentes de Perséfone': 2, 'Armadilha de Fantasmas': 2, 'Chave Mestra': 2,
  'Travessia do Gato Preto': 3, 'Códice Sangrento': 3, 'Ceia Silenciosa': 3,
  'Forjar Âncora': 4, 'Homúnculo de Larvas': 4, 'Vincular Fantasma': 5, 'Retorno de Perséfone': 5,
  // Memento Mori (Geist 2e supplement)
  'Maria Sangrenta Me Fez Mal': 1, 'Empréstimo Estendido': 1, 'Perdendo a Religião': 1, 'Para os Que Ficaram': 1,
  'O Amor do Vazio': 2, 'O Que É Velho É Novo': 2,
  'Avenida dos Invernos Perdidos': 3, 'O Fluxo Insano do DJ Amadeus': 3, 'Meu Querubim de Vinte Dólares': 3, 'A Jornada de Tripitaka': 3,
  'Venha Como Você É': 4, 'Trilhando o Caminho do Destruidor': 4,
  'Lei Escrita em Sangue': 5, 'Passe Adiante': 5, 'Correndo com as Tesouras de Átropos': 5,
};
