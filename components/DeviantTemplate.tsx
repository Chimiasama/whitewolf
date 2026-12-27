import React from 'react';
import deviantPowersJson from '../data/deviantPowers.json' with { type: 'json' };
import { classicButton as button } from './ClassicSheetUI';
import type { OtherCharacter } from '../lib/otherClassic';
import {
  deviantClades, deviantForms, deviantOrigins,
  type DeviantPowerEntry, type DeviantTraits,
} from '../lib/deviant';

const powers: Record<string, DeviantPowerEntry> = deviantPowersJson;

export function DeviantTemplate({ character, update, field, help }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  help: (name: string) => React.ReactNode;
}) {
  const t = character.deviant;
  const change = (patch: Partial<DeviantTraits>) => update({ deviant: { ...t, ...patch } });
  const [variationChoice, setVariationChoice] = React.useState('');
  const [scarChoice, setScarChoice] = React.useState('');

  const availableVariations = Object.entries(powers)
    .filter(([name, entry]) => entry.kind === 'Variação' && !t.variations.includes(name))
    .sort((a, b) => a[1].group.localeCompare(b[1].group, 'pt-BR') || a[0].localeCompare(b[0], 'pt-BR'));
  const availableScars = Object.entries(powers)
    .filter(([name, entry]) => entry.kind === 'Cicatriz' && !t.scars.includes(name))
    .sort((a, b) => a[1].group.localeCompare(b[1].group, 'pt-BR') || a[0].localeCompare(b[0], 'pt-BR'));

  return <div className="space-y-4">
    <fieldset className="classic-group space-y-3">
      <legend>Modelo Desviante {help('Criação de personagem')}</legend>
      <label className="block">Origem {help(t.origin)}
        <select aria-label="Origem" className={field} value={t.origin} onChange={event => change({ origin: event.target.value })}>
          <option value="">Escolha</option>
          {deviantOrigins.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Clado {help(t.clade)}
        <select aria-label="Clado" className={field} value={t.clade} onChange={event => change({ clade: event.target.value })}>
          <option value="">Escolha</option>
          {deviantClades.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Forma {help(t.form)}
        <select aria-label="Forma" className={field} value={t.form} onChange={event => change({ form: event.target.value })}>
          <option value="">Escolha</option>
          {deviantForms.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Pedra de Toque
        <input aria-label="Pedra de Toque" className={field} maxLength={400} value={character.touchstone}
          onChange={event => update({ touchstone: event.target.value })} />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">Convicção {help('Convicção')}
          <select aria-label="Convicção" className={field} value={t.conviction} onChange={event => change({ conviction: Number(event.target.value) })}>
            {[0, 1, 2, 3, 4, 5].map(level => <option key={level} value={level}>{level}</option>)}
          </select>
        </label>
        <label className="block">Lealdade {help('Lealdade')}
          <select aria-label="Lealdade" className={field} value={t.loyalty} onChange={event => change({ loyalty: Number(event.target.value) })}>
            {[0, 1, 2, 3, 4, 5].map(level => <option key={level} value={level}>{level}</option>)}
          </select>
        </label>
        <label className="block">Aclimatação
          <select aria-label="Aclimatação" className={field} value={t.acclimation} onChange={event => change({ acclimation: Number(event.target.value) })}>
            {[0, 1, 2, 3, 4, 5].map(level => <option key={level} value={level}>{level}</option>)}
          </select>
        </label>
      </div>
      <p>Adaptações: Determinação Teimosa (Universal) + 2 do Clado {help('Adaptações')}</p>
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Variações {help('Variações')}</legend>
      <p>{t.variations.length} selecionada(s).</p>
      <div className="space-y-1">
        {t.variations.map(name => <div key={name} className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1">{name} · {powers[name]?.group} {help(name)}</span>
          <button type="button" className={button} onClick={() => change({ variations: t.variations.filter(item => item !== name) })}>Remover</button>
        </div>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="block flex-1">Adicionar Variação {variationChoice && help(variationChoice)}
          <select aria-label="Adicionar Variação" className={field} value={variationChoice} onChange={event => setVariationChoice(event.target.value)}>
            <option value="">Escolha</option>
            {availableVariations.map(([name, entry]) => <option key={name} value={name}>{entry.group} · {name}</option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={!variationChoice} onClick={() => {
          change({ variations: [...t.variations, variationChoice] });
          setVariationChoice('');
        }}>Adicionar</button>
      </div>
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Cicatrizes {help('Cicatrizes')}</legend>
      <p>{t.scars.length} selecionada(s).</p>
      <div className="space-y-1">
        {t.scars.map(name => <div key={name} className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1">{name} · {powers[name]?.group} {help(name)}</span>
          <button type="button" className={button} onClick={() => change({ scars: t.scars.filter(item => item !== name) })}>Remover</button>
        </div>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="block flex-1">Adicionar Cicatriz {scarChoice && help(scarChoice)}
          <select aria-label="Adicionar Cicatriz" className={field} value={scarChoice} onChange={event => setScarChoice(event.target.value)}>
            <option value="">Escolha</option>
            {availableScars.map(([name, entry]) => <option key={name} value={name}>{entry.group} · {name}</option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={!scarChoice} onClick={() => {
          change({ scars: [...t.scars, scarChoice] });
          setScarChoice('');
        }}>Adicionar</button>
      </div>
    </fieldset>
  </div>;
}
