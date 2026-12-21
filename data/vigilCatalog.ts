import type { VigilEdition } from '../lib/vigil';

type VigilOptions = Record<string, readonly string[]>;

const shared = {
  'A Lucifuge': ['Invocar o Abismo', 'Forjado no Fogo', 'Olhar do Penitente', 'Fogo Infernal', 'Mandato do Inferno', 'Sentir Fraqueza', 'Língua de Babel'],
  'Malleus Maleficarum': ['Dádiva de Lázaro', 'Proteção de Epipódio', 'Bênção do Pastor', 'Vade Retro Satana'],
  'Os Ascendentes': ['Sopro do Dragão', 'Olho de Rá'],
};

const second: VigilOptions = {
  ...shared,
  'Força-Tarefa VALKYRIE': ['Óculos Etéricos', 'Munição de Cápsula Etérica', 'Visor Huginn', 'Canhão Mjolnir', 'Soro Muninn', 'Retículo Odin'],
  'Malleus Maleficarum': [...shared['Malleus Maleficarum'], 'Espada da Ira'],
  'Os Ascendentes': ['Água de Amon', 'Sopro de Ma’at', ...shared['Os Ascendentes'], 'Pena de Bennu', 'Incenso do Outro Mundo', 'Vapores Mesméricos'],
  'Conselho dos Ossos': ['Marca da Foice', 'Escudo Áurico', 'Poder Emprestado', 'Comandar Fantasma', 'Reflexo Sombrio', 'Arma Efêmera', 'Expulsão', 'Fala dos Fantasmas', 'Conhecer a Morte'],
  VASCU: ['Terceiro Olho', 'Processo Wintergreen', 'Códice', 'Salão de Espelhos', 'Polígrafo', 'Pós-cognição', 'Velocidade do Pensamento', 'Garra', 'Marcar'],
  'Grupo Cheiron': ['Olhos do Diabo', 'Mão da Glória', 'Enxame de Defesa Pessoal', 'Nódulo Regenerativo', 'Atenuador de Ressonância Sonora', 'Atenuador Temporal'],
};

const first: VigilOptions = {
  ...shared,
  'Força-Tarefa VALKYRIE': ['Granada Equalizadora', 'Gungnir Multifuncional', 'Munição Etérica'],
  'Malleus Maleficarum': [...shared['Malleus Maleficarum'], 'Proteção Abençoada', 'Santificação da Virgem'],
  'A Lucifuge': ['Invocar o Abismo', 'Familiar Crepuscular'],
  'Os Ascendentes': ['Elixir do Coração Ardente', 'Sopro do Dragão'],
  'Grupo Cheiron': ['Arma de Último Recurso'],
};

export function vigilCatalogEndowments(edition: VigilEdition, organization: string) {
  return (edition === 'vigil2' ? second : first)[organization] ?? [];
}

export const vigilTactics = {
  vigil1: ['Imolação Controlada', 'Encurralar', 'Inutilizar Garras', 'Desprogramação', 'Odontologia', 'Desaparecer', 'Exorcismo',
    'Cortar os Tendões', 'Colheita', 'Medições', 'Apoio Moral'],
  vigil2: ['Identificação', 'Conhecimento de Monstros', 'Traçar Perfil', 'Varredura', 'Tiro Localizado', 'Capturar', 'Imolação Controlada',
    'Encurralar', 'Colheita', 'Atrair', 'Dispersar', 'Descarga de Adrenalina', 'Expor', 'Libertar a Mente'],
  slasher: [],
} as const;

export function vigilCatalogOrganization(edition: VigilEdition, name: string) {
  return Object.entries(edition === 'vigil2' ? second : first).find(([, names]) => names.includes(name))?.[0];
}
