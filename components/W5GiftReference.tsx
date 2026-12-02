import React from 'react';
import { w5GiftReference } from '../data/w5GiftReference';
import { useI18n } from '../lib/i18n';

export function W5GiftReference({ id }: { id: string }) {
  const { locale } = useI18n();
  const entry = w5GiftReference(id, locale);
  if (!entry) return null;
  return <>
    <p className="whitespace-pre-line">{entry.description}</p>
    <dl className="grid gap-1">
      {entry.fields.map(([label, value]) => <div key={label}><dt className="inline font-semibold">{label}</dt>{' '}<dd className="inline">{value}</dd></div>)}
    </dl>
    <p className="whitespace-pre-line"><strong>{locale === 'pt' ? 'Sistema' : 'System'}</strong>{': '}{entry.system}</p>
    <a className="underline" href={entry.sourceUrl} target="_blank" rel="noreferrer">{locale === 'pt' ? 'Abrir trecho do livro' : 'Open book passage'}</a>
  </>;
}
