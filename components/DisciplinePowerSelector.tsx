import React, { useCallback } from 'react';
import { powerPrerequisitesMet } from '../lib/powerRequirements';
import { DisciplineDetail, Disciplines } from '../types';
import { CatalogPicker } from './CatalogPicker';

export interface DisciplinePowerSelectorProps {
  disciplineKey: string;
  dots: number;
  selectedPowerIds: string[];
  onSelectPowers: (ids: string[]) => void;
  disciplineDetails: DisciplineDetail;
  allDisciplines: Disciplines;
}

export const DisciplinePowerSelector: React.FC<DisciplinePowerSelectorProps> = ({
  disciplineKey: sDisciplineKey,
  dots: nDots,
  selectedPowerIds: aSelectedPowerIds,
  onSelectPowers: fnOnSelectPowers,
  disciplineDetails: oDisciplineDetails,
  allDisciplines: oAllDisciplines,
}) => {
  const fnCheckValidity = useCallback((sTestId: string) => {
    const oPower = oDisciplineDetails.powers.find(p => p.id === sTestId);
    if (!oPower) return false;

    if (!powerPrerequisitesMet(oPower, aSelectedPowerIds)) return false;

    if (oPower.amalgam) {
      for (const oReq of oPower.amalgam) {
        if ((oAllDisciplines[oReq.discipline] || 0) < oReq.level) return false;
      }
    }

    const aTestList = [...aSelectedPowerIds, sTestId];
    const aLevels = aTestList.map(id => oDisciplineDetails.powers.find(p => p.id === id)?.level || 0);
    aLevels.sort((a: number, b: number) => b - a);
    for (let i = 0; i < aLevels.length; i++) {
      if (aLevels[i] > nDots - i) return false;
    }
    return true;
  }, [aSelectedPowerIds, nDots, oDisciplineDetails, oAllDisciplines]);

  const fnTogglePower = (sPowerId: string) => {
    if (aSelectedPowerIds.includes(sPowerId)) {
      fnOnSelectPowers(aSelectedPowerIds.filter(id => id !== sPowerId));
    } else if (aSelectedPowerIds.length < nDots && fnCheckValidity(sPowerId)) {
      fnOnSelectPowers([...aSelectedPowerIds, sPowerId]);
    }
  };

  return (
    <div className="mt-4">
      <p className="mb-2 text-sm text-gray-300">
        {aSelectedPowerIds.length} / {nDots} {sDisciplineKey === 'thinbloodalchemy' ? 'fórmulas escolhidas' : 'poderes escolhidos'}
      </p>
      <CatalogPicker
        label={`${oDisciplineDetails.name} — ${sDisciplineKey === 'thinbloodalchemy' ? 'fórmulas' : 'poderes'}`}
        multiple
        selected={aSelectedPowerIds}
        onToggle={fnTogglePower}
        options={oDisciplineDetails.powers.map(p => ({
          id: p.id,
          name: p.name,
          summary: `Nível ${p.level} · ${p.cost || 'Consulte o sistema'}`,
          unavailable: aSelectedPowerIds.includes(p.id)
            ? undefined
            : p.level > nDots
              ? `Exige ${p.level} pontos nesta Disciplina.`
              : aSelectedPowerIds.length >= nDots
                ? 'Todos os espaços de poder foram preenchidos.'
                : !fnCheckValidity(p.id)
                  ? 'Exige pré-requisito, amálgama ou espaço de nível compatível.'
                  : undefined,
          details: (
            <>
              <p>{p.description}</p>
              <p className="mt-2">{p.system}</p>
              {p.amalgam?.map((r, i) => <p key={i}>Amálgama: {r.discipline} {r.level}</p>)}
              {p.prerequisite && <p>Pré-requisito: {oDisciplineDetails.powers.find(x => x.id === p.prerequisite)?.name || p.prerequisite}</p>}
              {p.prerequisiteAny?.length && (
                <p>Pré-requisito (um deles): {p.prerequisiteAny.map(id => oDisciplineDetails.powers.find(item => item.id === id)?.name || id).join(' ou ')}</p>
              )}
            </>
          ),
        }))}
      />
    </div>
  );
};
