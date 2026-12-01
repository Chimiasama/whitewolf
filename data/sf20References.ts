import { sfPortuguese } from './sf20Portuguese';
import excerpts from './sf20BookExcerpts';
import { byId, labels, maneuverLabel, styleResources, type Category } from '../lib/sf20';
import type { ReferenceEntry } from '../components/ClassicReference';

const book = 'Street Fighter RPG — 20 Anos';
const basic: Record<string, string> = {
  jab: 'Soco', strong: 'Soco', fierce: 'Soco', short: 'Chute', forward: 'Chute', roundhouse: 'Chute',
  block: 'Bloqueio', move: 'Movimentos comuns', grab: 'Apresamento',
  bite: 'Antecedente: Híbrido Animal', tail: 'Antecedente: Híbrido Animal', claw: 'Antecedente: Híbrido Animal',
};

function reference(title: string, key: string, locale: 'pt' | 'en', page?: number): ReferenceEntry {
  const entry = excerpts[key];
  return entry
    ? { title: sfPortuguese(title, locale), text: entry[0], language: 'pt-BR', source: `${book} · ${page ? `p. ${page} · ` : ''}${entry[1]}` }
    : { title: sfPortuguese(title, locale), text: 'Esta opção não tem um trecho identificado no índice do livro.', source: 'Ficha do personagem' };
}

export function sfTrait(name: string, category?: Category, locale: 'pt' | 'en' = 'pt'): ReferenceEntry {
  const title = category === name ? labels[category] : name;
  const key = title.replace(/ permanente$/, '');
  const background = category === 'backgrounds' ? `Antecedente: ${key}` : key;
  return reference(title, [background, key, category === 'techniques' ? 'Outras Técnicas' : ''].find(item => excerpts[item]) ?? key, locale);
}

export function sfStyle(name: string, locale: 'pt' | 'en' = 'pt'): ReferenceEntry {
  const [chi, willpower] = styleResources[name];
  return { ...reference(name, `Estilo: ${name}`, locale), details: [`Chi inicial ${chi}`, `Força de Vontade inicial ${willpower}`] };
}

export function sfMove(id: string, title: string, page: number, locale: 'pt' | 'en' = 'pt'): ReferenceEntry {
  const move = byId[id];
  if (!move) return reference(title, basic[id] ?? 'Outras Técnicas', locale, page);
  return {
    ...reference(maneuverLabel(move), id, locale, move.page),
    details: move.name === 'Dragon Punch' && locale === 'en' ? ['Também conhecido como Shoryuken.'] : undefined,
  };
}
