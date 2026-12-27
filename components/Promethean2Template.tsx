import React from 'react';
import promethean2TransJson from '../data/promethean2Transmutations.json' with { type: 'json' };
import { classicButton as button } from './ClassicSheetUI';
import type { OtherCharacter } from '../lib/otherClassic';
import {
  promethean2Elpides, promethean2Lineages, promethean2Refinements, promethean2Torments,
  type Promethean2Traits, type Promethean2TransmutationEntry,
} from '../lib/promethean2';

const catalog: Record<string, Promethean2TransmutationEntry> = promethean2TransJson;
const basicRefinements = Object.entries(promethean2Refinements)
  .filter(([, entry]) => entry.tier === 'Básico')
  .map(([name]) => name);

export function Promethean2Template({ character, update, field, help }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  help: (name: string) => React.ReactNode;
}) {
  const t = character.promethean2;
  const change = (patch: Partial<Promethean2Traits>) => update({ promethean2: { ...t, ...patch } });
  const bestowments = Object.hasOwn(promethean2Lineages, t.lineage) ? promethean2Lineages[t.lineage] : [];
  const refinement = Object.hasOwn(promethean2Refinements, t.refinement) ? promethean2Refinements[t.refinement] : undefined;
  const [choice, setChoice] = React.useState('');

  const allowedGroups = new Set(refinement?.transmutations ?? []);
  const selectedGroups = new Set(t.transmutations.map(name => catalog[name]?.group));
  const available = Object.entries(catalog)
    .filter(([name, entry]) =>
      name !== entry.group &&
      allowedGroups.has(entry.group) &&
      !selectedGroups.has(entry.group) &&
      !t.transmutations.includes(name))
    .sort((a, b) => a[1].group.localeCompare(b[1].group, 'pt-BR') || a[0].localeCompare(b[0], 'pt-BR'));

  return <div className="space-y-4">
    <fieldset className="classic-group space-y-3">
      <legend>Modelo dos Criados {help('Criação de personagem')}</legend>
      <label className="block">Linhagem {help(t.lineage)}
        <select aria-label="Linhagem" className={field} value={t.lineage}
          onChange={event => change({ lineage: event.target.value, bestowment: '' })}>
          <option value="">Escolha</option>
          {Object.keys(promethean2Lineages).map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Dádiva (Bestowment) {help(t.bestowment)}
        <select aria-label="Dádiva" className={field} value={t.bestowment} disabled={!bestowments.length}
          onChange={event => change({ bestowment: event.target.value })}>
          <option value="">Escolha</option>
          {bestowments.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Refinamento (Básico inicial) {help(t.refinement)}
        <select aria-label="Refinamento" className={field} value={t.refinement}
          onChange={event => change({ refinement: event.target.value, transmutations: [] })}>
          <option value="">Escolha</option>
          {basicRefinements.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      {refinement && <p>Transmutações do Refinamento: {refinement.transmutations.join(' e ')}.</p>}
      <label className="block">Papel inicial (opcional)
        <input aria-label="Papel inicial" className={field} maxLength={200} value={t.role}
          onChange={event => change({ role: event.target.value })} />
      </label>
      <label className="block">Elpis {help('Elpis')}
        <input aria-label="Elpis" className={field} maxLength={200} list="promethean2-elpides" value={t.elpis}
          onChange={event => change({ elpis: event.target.value })} />
        <datalist id="promethean2-elpides">{promethean2Elpides.map(name => <option key={name} value={name} />)}</datalist>
      </label>
      <label className="block">Tormento {help('Tormento')}
        <input aria-label="Tormento" className={field} maxLength={200} list="promethean2-torments" value={t.torment}
          onChange={event => change({ torment: event.target.value })} />
        <datalist id="promethean2-torments">{promethean2Torments.map(name => <option key={name} value={name} />)}</datalist>
      </label>
      <p>Azoth inicial: {t.azoth} · Pyros máximo: 10 (começa com 5) {help('Azoth')}</p>
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Transmutações (Alambiques) {help('Transmutações')}</legend>
      <p>{t.transmutations.length}/2 escolhidos (1 de cada Transmutação do Refinamento).</p>
      <div className="space-y-1">
        {t.transmutations.map(name => <div key={name} className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1">{name} · {catalog[name]?.group} {help(name)}</span>
          <button type="button" className={button} onClick={() => change({ transmutations: t.transmutations.filter(item => item !== name) })}>Remover</button>
        </div>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="block flex-1">Adicionar Alambique {choice && help(choice)}
          <select aria-label="Adicionar Alambique" className={field} value={choice} disabled={!refinement}
            onChange={event => setChoice(event.target.value)}>
            <option value="">Escolha</option>
            {available.map(([name, entry]) =>
              <option key={name} value={name}>{entry.group} · {name}</option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={!choice} onClick={() => {
          change({ transmutations: [...t.transmutations, choice] });
          setChoice('');
        }}>Adicionar</button>
      </div>
    </fieldset>
  </div>;
}
