import excerpts from './v20BookExcerpts';
import { clans } from '../lib/v20';
import { qualities, flaws } from './v20';
import type { ReferenceEntry } from '../components/ClassicReference';

const book = 'Vampiro: A Máscara — Edição de 20º Aniversário';
export function v20Reference(name: string): ReferenceEntry {
  const passage = excerpts[name as keyof typeof excerpts] ??
    excerpts[`Poder: ${name.toLocaleLowerCase('pt-BR')}` as keyof typeof excerpts];
  const trait = [...qualities, ...flaws].find(([key]) => key === name);
  const details = Object.hasOwn(clans, name)
    ? [`Disciplinas · ${clans[name].join(', ') || 'Conforme a crônica'}`]
    : trait ? [`Valor · ${trait.slice(1).join(' ou ')} ponto(s)`] : undefined;
  return passage
    ? { title: name, text: passage[0], details, language: 'pt-BR', source: `${book} · ${passage[1]}` }
    : { title: name, text: 'Esta opção não tem um trecho identificado no índice do livro.', details, source: 'Ficha do personagem' };
}
