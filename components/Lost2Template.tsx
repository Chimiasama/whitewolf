import React from 'react';
import lost2ContractsJson from '../data/lost2Contracts.json' with { type: 'json' };
import { classicButton as button } from './ClassicSheetUI';
import type { OtherCharacter } from '../lib/otherClassic';
import {
  lost2Courts, lost2Kiths, lost2Needles, lost2Regalias, lost2Seemings, lost2Threads,
  type Lost2ContractEntry, type Lost2Traits,
} from '../lib/lost2';

const contracts: Record<string, Lost2ContractEntry> = lost2ContractsJson;

export function Lost2Template({ character, update, field, help, meritLeft }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  help: (name: string) => React.ReactNode; meritLeft: number;
}) {
  const t = character.lost2;
  const change = (patch: Partial<Lost2Traits>) => update({ lost2: { ...t, ...patch } });
  const seeming = Object.hasOwn(lost2Seemings, t.seeming) ? lost2Seemings[t.seeming] : undefined;
  const [contractChoice, setContractChoice] = React.useState('');

  const favored = new Set([seeming?.regalia, t.secondRegalia].filter(Boolean));
  const selectedCommon = t.contracts.filter(name => Object.hasOwn(contracts, name) && contracts[name].tier !== 'Real');
  const selectedRoyal = t.contracts.filter(name => Object.hasOwn(contracts, name) && contracts[name].tier === 'Real');
  const allowedRoyalGroups = new Set([...favored, ...(t.court && t.court !== 'Sem Corte' ? [t.court] : [])]);
  const availableContracts = Object.entries(contracts)
    .filter(([name, entry]) => !t.contracts.includes(name) && (entry.tier !== 'Real' || allowedRoyalGroups.has(entry.group)))
    .sort((a, b) => a[1].group.localeCompare(b[1].group, 'pt-BR') || a[0].localeCompare(b[0], 'pt-BR'));

  return <div className="space-y-4">
    <fieldset className="classic-group space-y-3">
      <legend>Modelo dos Perdidos {help('Criação de personagem')}</legend>
      <label className="block">Aparência (Seeming) {help(t.seeming)}
        <select aria-label="Aparência (Seeming)" className={field} value={t.seeming}
          onChange={event => {
            const next = event.target.value;
            change({ seeming: next, bonusAttribute: '', secondRegalia: t.secondRegalia === lost2Seemings[next]?.regalia ? '' : t.secondRegalia });
          }}>
          <option value="">Escolha</option>
          {Object.keys(lost2Seemings).map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      {seeming && <>
        <p>Regalia favorecida automática: {seeming.regalia}. Categoria do bônus: {seeming.category}.</p>
        <label className="block">Atributo bônus da Aparência
          <select aria-label="Atributo bônus da Aparência" className={field} value={t.bonusAttribute}
            onChange={event => change({ bonusAttribute: event.target.value })}>
            <option value="">Escolha</option>
            {seeming.attributes.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
      </>}
      <label className="block">Segunda Regalia favorecida
        <select aria-label="Segunda Regalia favorecida" className={field} value={t.secondRegalia}
          onChange={event => change({ secondRegalia: event.target.value })}>
          <option value="">Escolha</option>
          {lost2Regalias.filter(name => name !== seeming?.regalia).map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Kith (opcional) {help(t.kith)}
        <select aria-label="Kith" className={field} value={t.kith} onChange={event => change({ kith: event.target.value })}>
          <option value="">Nenhum</option>
          {lost2Kiths.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Corte {help(t.court)}
        <select aria-label="Corte" className={field} value={t.court} onChange={event => change({ court: event.target.value })}>
          <option value="">Escolha</option>
          {lost2Courts.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      {t.court && t.court !== 'Sem Corte' && <p>Cortesão recebe 1 círculo gratuito na Vantagem Manto ({t.court}).</p>}
      <label className="block">Agulha (Needle) {help('Agulha')}
        <input aria-label="Agulha" className={field} maxLength={200} list="lost2-needles" value={t.needle} onChange={event => change({ needle: event.target.value })} />
        <datalist id="lost2-needles">{lost2Needles.map(name => <option key={name} value={name} />)}</datalist>
      </label>
      <label className="block">Linha (Thread) {help('Linha')}
        <input aria-label="Linha" className={field} maxLength={200} list="lost2-threads" value={t.thread} onChange={event => change({ thread: event.target.value })} />
        <datalist id="lost2-threads">{lost2Threads.map(name => <option key={name} value={name} />)}</datalist>
      </label>
      <label className="block">Pedra de Toque {help('Pedra de Toque')}
        <input aria-label="Pedra de Toque" className={field} maxLength={400} value={character.touchstone} onChange={event => update({ touchstone: event.target.value })} />
      </label>
      <label className="block">Aspecto (Mien) feérico {help('Aspecto')}
        <input aria-label="Aspecto" className={field} maxLength={1000} value={t.mien} onChange={event => change({ mien: event.target.value })} />
      </label>
      <label className="block">Fraquezas (opcional)
        <input aria-label="Fraquezas" className={field} maxLength={1000} value={t.frailties} onChange={event => change({ frailties: event.target.value })} />
      </label>
      <label className="block">Wyrd {help('Wyrd')}
        <select aria-label="Wyrd" className={field} value={t.wyrd} onChange={event => change({ wyrd: Number(event.target.value) })}>
          {[1, 2, 3].filter(level => (level - t.wyrd) * 5 <= meritLeft || level <= t.wyrd).map(level =>
            <option key={level} value={level}>{level} · {(level - 1) * 5} pontos de Vantagem</option>)}
        </select>
      </label>
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Contratos {help('Contratos')}</legend>
      <p>Comuns/Goblin: {selectedCommon.length}/4 · Reais: {selectedRoyal.length}/2 (ao menos 2 Comuns das Regalias favorecidas).</p>
      <div className="space-y-1">
        {t.contracts.map(name => <div key={name} className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1">{name} · {contracts[name]?.group} ({contracts[name]?.tier}) {help(name)}</span>
          <button type="button" className={button} onClick={() => change({ contracts: t.contracts.filter(item => item !== name) })}>Remover</button>
        </div>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="block flex-1">Adicionar Contrato {contractChoice && help(contractChoice)}
          <select aria-label="Adicionar Contrato" className={field} value={contractChoice} onChange={event => setContractChoice(event.target.value)}>
            <option value="">Escolha</option>
            {availableContracts.map(([name, entry]) =>
              <option key={name} value={name}>{entry.group} · {name} ({entry.tier})</option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={!contractChoice} onClick={() => {
          change({ contracts: [...t.contracts, contractChoice] });
          setContractChoice('');
        }}>Adicionar</button>
      </div>
    </fieldset>
  </div>;
}
