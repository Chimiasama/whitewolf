import React, { useContext } from 'react';
import { fifthEditionBane, fifthEditionClan, fifthEditionTrait } from '../data/fifthEditionReferences';
import { BookReferenceScope } from '../lib/bookReferences';
import { ReferenceDisclosure } from './ReferenceSections';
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

export function FifthEditionClanReference({ id }: { id: string }) {
  const entry = fifthEditionClan(id);
  if (!entry) return null;
  return <div lang="pt-BR" className="space-y-3 text-sm text-gray-300">
    <ReferenceDisclosure title="Quem são (texto completo do livro)">
      <ReferenceText text={entry.whoAre} />
    </ReferenceDisclosure>
    <ReferenceDisclosure title="Arquétipos do clã">
      <ReferenceText text={entry.archetypes} />
    </ReferenceDisclosure>
    <ReferenceDisclosure title="Disciplinas do clã">
      <ReferenceText text={entry.disciplines} />
    </ReferenceDisclosure>
    <p className="text-xs text-gray-500">
      Fonte: <a className="underline hover:text-gray-300" href={entry.url} target="_blank" rel="noreferrer">{entry.source}</a>
    </p>
  </div>;
}

