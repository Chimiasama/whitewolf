import React, { useMemo, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { FifthEditionReference } from './FifthEditionReference';
import { HelpLabel } from './HelpLabel';
import { InfoModal } from './InfoModal';

const DOTS_ARRAY_5 = [0, 1, 2, 3, 4];
const DOTS_ARRAY_6 = [0, 1, 2, 3, 4, 5];

export interface PointAllocatorProps {
  items: string[];
  values: Record<string, number>;
  onChange: (item: string, value: number) => void;
  pool: number[];
  translationPrefix?: string;
  baseValue?: number;
  customRenderer?: (item: string) => React.ReactNode;
  renderAfterItem?: (item: string, value: number) => React.ReactNode;
  colorClass?: string;
  accentColorClass?: string;
}

export const PointAllocator: React.FC<PointAllocatorProps> = ({
  items: aItems,
  values: oValues,
  onChange: fnOnChange,
  pool: aPool,
  translationPrefix: sTranslationPrefix,
  baseValue: nBaseValue = 0,
  customRenderer: fnCustomRenderer,
  renderAfterItem: fnRenderAfterItem,
}) => {
  const { t: fnT } = useI18n();
  const [sActiveItem, fnSetActiveItem] = useState<string | null>(null);

  const aSortedPool = useMemo(() => [...aPool].sort((a: number, b: number) => b - a), [aPool]);
  const aAssignedValues = useMemo(
    () => aItems.map(sItem => oValues[sItem] || nBaseValue).filter(v => v > nBaseValue),
    [oValues, aItems, nBaseValue]
  );

  const oPoolUsage = useMemo(() => {
    const oCounts = aSortedPool.reduce((oAcc, nVal) => {
      oAcc[nVal] = (oAcc[nVal] || 0) + 1;
      return oAcc;
    }, {} as Record<number, number>);
    const oUsed = aAssignedValues.reduce((oAcc, nVal) => {
      oAcc[nVal] = (oAcc[nVal] || 0) + 1;
      return oAcc;
    }, {} as Record<number, number>);
    const oAvailable = { ...oCounts };
    Object.keys(oUsed).forEach(k => {
      const nKey = parseInt(k);
      if (oAvailable[nKey]) {
        oAvailable[nKey] = Math.max(0, oAvailable[nKey] - oUsed[nKey]);
      }
    });
    return { counts: oCounts, used: oUsed, available: oAvailable };
  }, [aSortedPool, aAssignedValues]);

  const oGroups = useMemo((): Record<string, string[]> => {
    if (aItems.length <= 3) return { [fnT('finishingTouches.disciplines.title')]: aItems };
    if (aItems.length === 9) {
      return {
        [fnT('characterSheet.attributes.physical')]: aItems.slice(0, 3),
        [fnT('characterSheet.attributes.social')]: aItems.slice(3, 6),
        [fnT('characterSheet.attributes.mental')]: aItems.slice(6, 9),
      };
    }
    return {
      [fnT('characterSheet.skills.physical')]: aItems.slice(0, 9),
      [fnT('characterSheet.skills.social')]: aItems.slice(9, 18),
      [fnT('characterSheet.skills.mental')]: aItems.slice(18, 27),
    };
  }, [aItems, fnT]);

  const oItemNames = useMemo(() => {
    const oNames: Record<string, string> = {};
    aItems.forEach(sItem => {
      oNames[sItem] = sTranslationPrefix ? fnT(`${sTranslationPrefix}.${sItem}`) : sItem;
    });
    return oNames;
  }, [aItems, sTranslationPrefix, fnT]);

  const remainingSummary = Object.entries(oPoolUsage.available)
    .filter(([, n]) => Number(n) > 0)
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([dots, count]) => `${count} de ${dots}`)
    .join(' · ');

  const fnHandleItemInteraction = (sItem: string) => {
    fnSetActiveItem(sActiveItem === sItem ? null : sItem);
  };

  return (
    <div className="space-y-2">
      <p className="mb-4 rounded-lg border border-gray-700 p-3 text-sm text-gray-300" role="status">
        {remainingSummary ? `Falta distribuir: ${remainingSummary}` : 'Distribuição preenchida'}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {Object.entries(oGroups).map(([sGroupName, aGroupItems]) => (
          <div key={sGroupName} className={Object.keys(oGroups).length === 1 ? 'lg:col-span-3' : ''}>
            {Object.keys(oGroups).length > 1 && (
              <h3 className="text-red-500 font-bold text-lg mb-1 border-b border-gray-700 pb-1 font-cinzel">{sGroupName}</h3>
            )}
            <div className="space-y-2">
              {(aGroupItems as string[]).map(sItem => {
                const nValue = oValues[sItem] || nBaseValue;
                return (
                  <div key={sItem} className="relative group">
                    <HelpLabel block title={oItemNames[sItem] || sItem} content={<FifthEditionReference id={sItem} />}>
                      <button
                        onClick={() => fnHandleItemInteraction(sItem)}
                        className={`w-full flex justify-between items-center p-2 rounded-md border transition-all duration-200 ${
                          sActiveItem === sItem
                            ? 'bg-gray-800 border-red-500 ring-1 ring-red-500 shadow-lg'
                            : 'bg-gray-800/60 border-gray-700 hover:border-gray-500 hover:bg-gray-700'
                        }`}
                      >
                        <span className="font-bold text-gray-200 text-sm">
                          {fnCustomRenderer ? fnCustomRenderer(sItem) : oItemNames[sItem]}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className={`text-xl font-bold w-6 text-right ${nValue > nBaseValue ? 'text-red-400' : 'text-gray-600'}`}>
                            {nValue}
                          </span>
                          <div className="flex flex-shrink-0 space-x-1">
                            {DOTS_ARRAY_5.map((nI) => (
                              <div
                                key={nI}
                                className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                                  nValue > nI ? 'bg-red-600 border-red-400 shadow-[0_0_6px_rgba(220,38,38,0.7)]' : 'bg-transparent border-gray-600'
                                }`}
                              ></div>
                            ))}
                          </div>
                        </div>
                      </button>
                    </HelpLabel>
                    {(oValues[sItem] || 0) > 0 && fnRenderAfterItem && (
                      <div className="mt-2 ml-2">
                        {fnRenderAfterItem(sItem, oValues[sItem])}
                      </div>
                    )}
                    {sActiveItem === sItem && (
                      <InfoModal title={sTranslationPrefix ? oItemNames[sItem] : sItem} onClose={() => fnSetActiveItem(null)}>
                        <div className="space-y-6">
                          <details><summary>Consultar descrição</summary><FifthEditionReference id={sItem} /></details>
                          <div className="flex justify-center gap-3 flex-wrap">
                            {DOTS_ARRAY_6.map((nVal) => {
                              const nCount = oPoolUsage.available[nVal] || 0;
                              const bIsCurrent = (oValues[sItem] || nBaseValue) === nVal;
                              const bIsDisabled = nCount === 0 && !bIsCurrent && nVal > 0;
                              if (nVal === 0 && nBaseValue > 0) return null;
                              return (
                                <button
                                  key={nVal}
                                  disabled={bIsDisabled}
                                  onClick={() => { fnOnChange(sItem, nVal); fnSetActiveItem(null); }}
                                  className={`w-14 h-14 rounded-full border-2 font-bold flex flex-col items-center justify-center transition-all duration-200 ${
                                    bIsCurrent
                                      ? 'bg-red-600 border-red-400 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] scale-110'
                                      : bIsDisabled
                                        ? 'bg-gray-800 border-gray-700 text-gray-700 cursor-not-allowed opacity-30'
                                        : 'bg-gray-700 border-gray-500 text-gray-300 hover:border-red-500 hover:text-white hover:bg-gray-600'
                                  }`}
                                >
                                  <span className="text-xl">{nVal}</span>
                                  <span className="text-[10px] font-bold">{nCount}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </InfoModal>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
