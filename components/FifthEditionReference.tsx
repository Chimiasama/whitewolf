import React, { useContext } from 'react';
import { fifthEditionBane, fifthEditionTrait } from '../data/fifthEditionReferences';
import { BookReferenceScope } from '../lib/bookReferences';
import { ReferenceText } from './ReferenceText';
import { useI18n } from '../lib/i18n';

export function FifthEditionReference({ id, bane = false }: { id: string; bane?: boolean }) {
  const { locale } = useI18n();
  const game = useContext(BookReferenceScope);
  const entry = bane ? fifthEditionBane(id, locale) : fifthEditionTrait(id, game, locale);
  if (!entry) return null;
  return <div lang={locale === 'pt' ? 'pt-BR' : 'en'} className="space-y-3">
    <ReferenceText text={entry.text} />
    <a className="underline" href={entry.url} target="_blank" rel="noreferrer">{entry.book}</a>
  </div>;
}
