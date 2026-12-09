import React from 'react';
import { ReferenceText } from './ReferenceText';
import { w5RiteReference } from '../data/w5RiteReference';
import { useI18n } from '../lib/i18n';

export function W5RiteReference({ id }: { id: string }) {
  const { locale } = useI18n();
  const entry = w5RiteReference(id, locale);
  if (!entry) return null;
  return <div lang={locale === 'pt' ? 'pt-BR' : 'en'} className="space-y-3">
    <ReferenceText text={entry.text} />
    <a className="underline" href={entry.sourceUrl} target="_blank" rel="noreferrer">{locale === 'pt' ? 'Abrir trecho do livro em inglês' : 'Open book passage'}</a>
  </div>;
}
