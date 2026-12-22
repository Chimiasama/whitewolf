import React from 'react';
import { BookSources, cleanBookText, powerReferenceKey } from '../lib/bookReferences';
import { DisciplineDetail } from '../types';
import { ReferenceText } from './ReferenceText';

export function DisciplineReference({ discipline }: { discipline: DisciplineDetail }) {
  const powerName = (id: string) => discipline.powers.find(power => power.id === id)?.name || id;
  return <div className="space-y-4">
    <ReferenceText text={discipline.description} />
    {[...new Set(discipline.powers.map(power => power.level))].sort((a, b) => a - b).map(level =>
      <section key={level} className="space-y-3">
        <h3 className="border-b pb-1 font-bold">
          <span aria-hidden="true" className="mr-2 tracking-wider">{'•'.repeat(level)}</span>
          Nível {level}
        </h3>
        {discipline.powers.filter(power => power.level === level).map(power =>
          <article key={power.id} className="space-y-2">
            <h4 className="font-semibold">{power.name}</h4>
            <ReferenceText text={power.description} />
            {power.cost && <p>Custo: {power.cost}</p>}
            {power.system && <><h5 className="font-semibold">Sistema</h5>
              <ReferenceText text={cleanBookText(power.system)} /></>}
            {power.amalgam?.map(requirement => <p key={requirement.discipline}>Amálgama: {requirement.discipline} {requirement.level}</p>)}
            {power.prerequisite && <p>Pré-requisito: {powerName(power.prerequisite)}</p>}
            {!!power.prerequisiteAny?.length && <p>Pré-requisito (um deles): {power.prerequisiteAny.map(powerName).join(' ou ')}</p>}
            <BookSources sourceKey={powerReferenceKey(discipline.name, power.id)} title={power.name} />
          </article>)}
      </section>)}
  </div>;
}
