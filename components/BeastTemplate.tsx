import React from 'react';
import beastPowersJson from '../data/beastPowers.json' with { type: 'json' };
import { classicButton as button } from './ClassicSheetUI';
import type { OtherCharacter } from '../lib/otherClassic';
import {
  beastFamilies, beastHungers, beastLegends, beastLives,
  type BeastPowerEntry, type BeastTraits,
} from '../lib/beast';

const powers: Record<string, BeastPowerEntry> = beastPowersJson;

export function BeastTemplate({ character, update, field, help, meritLeft }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  help: (name: string) => React.ReactNode; meritLeft: number;
}) {
  const t = character.beast;
  const change = (patch: Partial<BeastTraits>) => update({ beast: { ...t, ...patch } });
  const [atavismChoice, setAtavismChoice] = React.useState('');
  const [nightmareChoice, setNightmareChoice] = React.useState('');

  const availableAtavisms = Object.entries(powers)
    .filter(([name, entry]) => entry.kind === 'Atavismo' && !t.atavisms.includes(name))
    .sort((a, b) => a[1].family.localeCompare(b[1].family, 'pt-BR') || a[0].localeCompare(b[0], 'pt-BR'));
  const availableNightmares = Object.entries(powers)
    .filter(([name, entry]) => entry.kind !== 'Atavismo' && !t.nightmares.includes(name))
    .sort((a, b) => a[1].kind.localeCompare(b[1].kind, 'pt-BR') || a[0].localeCompare(b[0], 'pt-BR'));

  return <div className="space-y-4">
    <fieldset className="classic-group space-y-3">
      <legend>Modelo da Fera {help('Criação de personagem')}</legend>
      <label className="block">Família {help(t.family)}
        <select aria-label="Família" className={field} value={t.family} onChange={event => change({ family: event.target.value })}>
          <option value="">Escolha</option>
          {beastFamilies.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Fome {help(t.hunger)}
        <select aria-label="Fome" className={field} value={t.hunger} onChange={event => change({ hunger: event.target.value })}>
          <option value="">Escolha</option>
          {beastHungers.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Lenda {help('Lenda')}
        <input aria-label="Lenda" className={field} maxLength={200} list="beast-legends" value={t.legend}
          onChange={event => change({ legend: event.target.value })} />
        <datalist id="beast-legends">{beastLegends.map(name => <option key={name} value={name} />)}</datalist>
      </label>
      <label className="block">Vida {help('Vida')}
        <input aria-label="Vida" className={field} maxLength={200} list="beast-lives" value={t.life}
          onChange={event => change({ life: event.target.value })} />
        <datalist id="beast-lives">{beastLives.map(name => <option key={name} value={name} />)}</datalist>
      </label>
      <label className="block">Horror
        <input aria-label="Horror" className={field} maxLength={1000} value={t.horror}
          onChange={event => change({ horror: event.target.value })} />
      </label>
      <label className="block">Covil {help('Covil')}
        <select aria-label="Covil" className={field} value={t.lair} onChange={event => change({ lair: Number(event.target.value) })}>
          {[1, 2, 3].filter(level => (level - t.lair) * 5 <= meritLeft || level <= t.lair).map(level =>
            <option key={level} value={level}>{level} · {(level - 1) * 5} pontos de Vantagem</option>)}
        </select>
      </label>
      <label className="block">Saciedade inicial {help('Saciedade')}
        <select aria-label="Saciedade inicial" className={field} value={t.satiety} onChange={event => change({ satiety: Number(event.target.value) })}>
          {[2, 3, 4, 5, 6, 7].map(level => <option key={level} value={level}>{level}</option>)}
        </select>
      </label>
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Atavismos {help('Atavismos')}</legend>
      <p>{t.atavisms.length}/2 escolhidos (ao menos 1 da sua Família).</p>
      <div className="space-y-1">
        {t.atavisms.map(name => <div key={name} className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1">{name} · {powers[name]?.family} {help(name)}</span>
          <button type="button" className={button} onClick={() => change({ atavisms: t.atavisms.filter(item => item !== name) })}>Remover</button>
        </div>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="block flex-1">Adicionar Atavismo {atavismChoice && help(atavismChoice)}
          <select aria-label="Adicionar Atavismo" className={field} value={atavismChoice} onChange={event => setAtavismChoice(event.target.value)}>
            <option value="">Escolha</option>
            {availableAtavisms.map(([name, entry]) => <option key={name} value={name}>{entry.family} · {name}</option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={!atavismChoice} onClick={() => {
          change({ atavisms: [...t.atavisms, atavismChoice] });
          setAtavismChoice('');
        }}>Adicionar</button>
      </div>
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Pesadelos {help('Pesadelos')}</legend>
      <p>{t.nightmares.length}/2 escolhidos (Comuns ou de Parentesco).</p>
      <div className="space-y-1">
        {t.nightmares.map(name => <div key={name} className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1">{name} · {powers[name]?.kind} {help(name)}</span>
          <button type="button" className={button} onClick={() => change({ nightmares: t.nightmares.filter(item => item !== name) })}>Remover</button>
        </div>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="block flex-1">Adicionar Pesadelo {nightmareChoice && help(nightmareChoice)}
          <select aria-label="Adicionar Pesadelo" className={field} value={nightmareChoice} onChange={event => setNightmareChoice(event.target.value)}>
            <option value="">Escolha</option>
            {availableNightmares.map(([name, entry]) => <option key={name} value={name}>{entry.family} · {name}</option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={!nightmareChoice} onClick={() => {
          change({ nightmares: [...t.nightmares, nightmareChoice] });
          setNightmareChoice('');
        }}>Adicionar</button>
      </div>
    </fieldset>
  </div>;
}
