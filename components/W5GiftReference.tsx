import React from 'react';
import { ReferenceText } from './ReferenceText';
import { w5GiftReference } from '../data/w5GiftReference';

export function W5GiftReference({ id }: { id: string }) {
  const entry = w5GiftReference(id, 'pt');
  if (!entry) return null;
  return <>
    <ReferenceText text={entry.description} />
    <dl className="grid gap-1">
      {entry.fields.map(([label, value]) => <div key={label}><dt className="inline font-semibold">{label}</dt>{' '}<dd className="inline">{value}</dd></div>)}
    </dl>
    <p className="whitespace-pre-line"><strong>Sistema</strong>{': '}{entry.system}</p>
    <a className="underline" href={entry.sourceUrl} target="_blank" rel="noreferrer">Abrir trecho do livro</a>
  </>;
}
