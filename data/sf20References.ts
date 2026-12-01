import excerpts from './sf20BookExcerpts';
import { byId, labels, maneuverLabel, styleResources, type Category } from '../lib/sf20';
import type { ReferenceEntry } from '../components/ClassicReference';

const book = 'Street Fighter RPG — 20 Anos';
const basic: Record<string, string> = {
  jab: 'Soco', strong: 'Soco', fierce: 'Soco', short: 'Chute', forward: 'Chute', roundhouse: 'Chute',
  block: 'Bloqueio', move: 'Movimentos comuns', grab: 'Apresamento',
  bite: 'Antecedente: Híbrido Animal', tail: 'Antecedente: Híbrido Animal', claw: 'Antecedente: Híbrido Animal',
};

function reference(title: string, key: string, page?: number): ReferenceEntry {
  const entry = excerpts[key];
  return entry
    ? { title, text: entry[0], language: 'pt-BR', source: `${book} · ${page ? `p. ${page} · ` : ''}${entry[1]}` }
    : { title, text: 'Esta opção não tem um trecho identificado no índice do livro.', source: 'Ficha do personagem' };
}

export function sfTrait(name: string, category?: Category): ReferenceEntry {
  const title = category === name ? labels[category] : name;
  const key = title.replace(/ permanente$/, '');
  const background = category === 'backgrounds' ? `Antecedente: ${key}` : key;
  return reference(title, [background, key, category === 'techniques' ? 'Outras Técnicas' : ''].find(item => excerpts[item]) ?? key);
}

export function sfStyle(name: string): ReferenceEntry {
  const [chi, willpower] = styleResources[name];
  return { ...reference(name, `Estilo: ${name}`), details: [`Chi inicial ${chi}`, `Força de Vontade inicial ${willpower}`] };
}

export function sfMove(id: string, title: string, page: number): ReferenceEntry {
  const move = byId[id];
  if (!move) return reference(title, basic[id] ?? 'Outras Técnicas', page);
  return {
    ...reference(maneuverLabel(move), id, move.page),
    details: move.name === 'Dragon Punch' ? ['Também conhecido como Shoryuken.'] : undefined,
  };
}
