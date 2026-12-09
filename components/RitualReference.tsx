import React from 'react';
import { ReferenceText } from './ReferenceText';
import { NECROMANTIC_POWERS } from '../data/expandedPowers';
import { v5RitualReference, v5RitualRules } from '../data/v5RitualReference';
import { BLOOD_RITUALS } from '../data/bloodRituals';
import { OBLIVION_CEREMONIES } from '../data/oblivionCeremonies';
import { HelpLabel } from './HelpLabel';
import { useI18n } from '../lib/i18n';

type Ritual = {
  id: string;
  level: number;
  description: string;
  prerequisite?: string;
};

export function RitualReference({ ritual, ceremony = false }: { ritual: Ritual; ceremony?: boolean }) {
  const { locale } = useI18n();
  const pt = locale === 'pt';
  const entry = v5RitualReference(ritual.id, locale);
  const rules = v5RitualReference(v5RitualRules(ritual.id, ceremony), locale);
  const prerequisite = NECROMANTIC_POWERS.find(power => power.id === ritual.prerequisite);
  return <div className="space-y-3">
    <p>{pt ? 'Nível' : 'Level'} {ritual.level} · {pt ? 'Aprendizado' : 'Learning'} {ritual.level * 3} XP</p>
    {ritual.prerequisite && <p>{pt ? 'Poder obrigatório' : 'Required power'}: {prerequisite?.name ?? ritual.prerequisite}</p>}
    <ReferenceText text={entry?.text ?? ritual.description} />
    {entry && <a className="underline" href={entry.sourceUrl} target="_blank" rel="noreferrer">
      {entry.source}{entry.community && (pt ? ' · Conteúdo comunitário' : ' · Community content')}
    </a>}
    {rules && <details>
      <summary className="cursor-pointer font-semibold">
        {pt ? 'Regras de conjuração' : 'Casting rules'}
      </summary>
      <ReferenceText text={rules.text} />
    </details>}
  </div>;
}

export function RitualHelp({ ritual }: { ritual: { id: string; name: string; description: string } }) {
  const ceremony = OBLIVION_CEREMONIES.find(entry => entry.id === ritual.id);
  const catalogEntry = ceremony ?? BLOOD_RITUALS.find(entry => entry.id === ritual.id);
  const content = catalogEntry
    ? <RitualReference ritual={catalogEntry} ceremony={!!ceremony} />
    : <p>{ritual.description}</p>;
  return <HelpLabel title={ritual.name} content={content}>{ritual.name}</HelpLabel>;
}
