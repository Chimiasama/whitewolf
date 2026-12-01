import React from 'react';
import { ReferenceButton } from './ClassicReference';
import { RoseIcon } from './ui/GothicFrame';
import { ChevronLeft } from './ui/Icons';
import { ThemeControl } from '../lib/theme';

type Game = 'vampire' | 'mage' | 'fighter';
type Marker = 'dot' | 'blood' | 'spark' | 'box';

export const classicField = 'classic-field';
export const classicButton = 'classic-button';

export function ClassicHeader({ game, title, step, steps, navigationLabel, complete, onBack, selectStep }: {
  game: Game; title: string; step: number; steps: string[]; navigationLabel: string;
  complete: boolean; onBack: () => void; selectStep: (step: number) => void;
}) {
  return <>
    <header className="classic-header">
      <div className="classic-header-top">
        <button type="button" className="classic-back" onClick={onBack}><ChevronLeft />Voltar à tela inicial</button>
        <details className="classic-theme">
          <summary>Tema</summary>
          <div className="classic-theme-menu"><ThemeControl /></div>
        </details>
      </div>
      <div className="classic-title">
        <span className="classic-emblem" aria-hidden="true">
          {game === 'vampire' ? <RoseIcon className="h-7 w-7" /> : game === 'mage' ? '✦' : '↗'}
        </span>
        <h1>{title}</h1>
      </div>
    </header>
    {!complete && <nav aria-label={navigationLabel} className="classic-steps">
      {steps.map((name, index) => <button type="button" key={name} aria-current={index === step ? 'step' : undefined} onClick={() => selectStep(index)}>
        <span aria-hidden="true">{index + 1}</span>{name}
      </button>)}
    </nav>}
  </>;
}

export function ClassicMarkers({ value, maximum, marker = 'dot' }: {
  value: number; maximum: number; marker?: Marker;
}) {
  return <span className={`classic-markers classic-markers--${marker}`} aria-hidden="true">
    {Array.from({ length: Math.max(0, Math.max(maximum, value)) }, (_, index) =>
      <span key={index} data-filled={index < value} />)}
  </span>;
}

export function ClassicRating({ name, value, maximum, add, remove, increment = 1, help, marker }: {
  key?: string; name: string; value: number; maximum: number; add?: () => void;
  remove?: () => void; increment?: number; help?: () => void; marker?: Marker;
}) {
  return <div className="classic-rating">
    <div className="classic-rating-label">
      <span>{name}</span>{help && <ReferenceButton title={name} open={help} />}
    </div>
    <div className="classic-rating-controls">
      <ClassicMarkers value={value} maximum={maximum} marker={marker} />
      <button type="button" aria-label={`Diminuir ${name}`} onClick={remove} disabled={!remove}>−{increment > 1 && increment}</button>
      <output aria-label={name}>{value}</output>
      <button type="button" aria-label={`Aumentar ${name}`} onClick={add} disabled={!add}>+{increment > 1 && increment}</button>
    </div>
  </div>;
}
