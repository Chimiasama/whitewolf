import React from 'react';
import { ReferenceText } from './ReferenceText';
import { w5RiteReference } from '../data/w5RiteReference';

export function W5RiteReference({ id }: { id: string }) {
  const entry = w5RiteReference(id, 'pt');
  if (!entry) return null;
  return <div lang="pt-BR" className="space-y-3">
    <ReferenceText text={entry.text} />
    <a className="underline" href={entry.sourceUrl} target="_blank" rel="noreferrer">Abrir trecho do livro em inglês</a>
  </div>;
}
