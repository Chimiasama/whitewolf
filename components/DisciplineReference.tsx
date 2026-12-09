import React from 'react';
import { BookSources, cleanBookText, powerReferenceKey } from '../lib/bookReferences';
import { useI18n } from '../lib/i18n';
import { DisciplineDetail } from '../types';
import { ReferenceText } from './ReferenceText';

export function DisciplineReference({ discipline }: { discipline: DisciplineDetail }) {
  const { locale } = useI18n();
  const pt = locale === 'pt';
  const powerName = (id: string) => discipline.powers.find(power => power.id === id)?.name || id;
  return <div className="space-y-4">
    <ReferenceText text={discipline.description} />
    {[...new Set(discipline.powers.map(power => power.level))].sort((a,b) => a-b).map(level =>
      <section key={level} className="space-y-3">
        <h3 className="border-b pb-1 font-bold">
          <span aria-hidden="true" className="mr-2 tracking-wider">{'•'.repeat(level)}</span>
          {pt ? 'Nível' : 'Level'} {level}
        </h3>
        {discipline.powers.filter(power => power.level === level).map(power =>
          <article key={power.id} className="space-y-2">
            <h4 className="font-semibold">{power.name}</h4>
            <ReferenceText text={power.description} />
            {power.cost && <p>{pt ? 'Custo' : 'Cost'}: {power.cost}</p>}
            {power.system && <><h5 className="font-semibold">{pt ? 'Sistema' : 'System'}</h5>
              <ReferenceText text={cleanBookText(power.system)} /></>}
            {power.amalgam?.map(requirement => <p key={requirement.discipline}>{pt ? 'Amálgama' : 'Amalgam'}: {requirement.discipline} {requirement.level}</p>)}
            {power.prerequisite && <p>{pt ? 'Pré-requisito' : 'Prerequisite'}: {powerName(power.prerequisite)}</p>}
            {!!power.prerequisiteAny?.length && <p>{pt ? 'Pré-requisito (um deles)' : 'Prerequisite (one of these)'}: {power.prerequisiteAny.map(powerName).join(pt ? ' ou ' : ' or ')}</p>}
            <BookSources sourceKey={powerReferenceKey(discipline.name,power.id)} title={power.name} />
          </article>)}
      </section>)}
  </div>;
}
