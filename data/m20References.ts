import excerpts from './m20BookExcerpts';
import { affiliations } from '../lib/m20';
import { mageFlaws, mageMerits } from './m20';
import type { ReferenceEntry } from '../components/ClassicReference';

const book = 'Mago: A Ascensão — Edição de 20º Aniversário';
export function m20Reference(name: string): ReferenceEntry {
  const key = name === 'Gênio (Avatar)' ? 'Avatar' : name;
  const group = Object.values(affiliations).find(items => Object.hasOwn(items, key));
  const options = mageMerits[key] ?? mageFlaws[key];
  const details = group ? [`Afinidade · ${group[key].join(', ')}`]
    : options ? [`Valor · ${options.join(' ou ')} ponto(s)`] : undefined;
  const passage = excerpts[key as keyof typeof excerpts];
  return passage
    ? { title: name, text: passage[0], details, language: 'pt-BR', source: `${book} · ${passage[1]}` }
    : { title: name, text: 'Esta opção não tem um trecho identificado no índice do livro.', details, source: 'Ficha do personagem' };
}
