import awakeningSpells from '../data/awakening2Spells.json' with { type: 'json' };
import React from 'react';
import { ClassicRating, classicButton as button } from './ClassicSheetUI';
import type { OtherCharacter } from '../lib/otherClassic';
import { geistAttributes, geistBurdens, geistCeremonies, geistHaunts, geistKeys2, hasMageOrder, mageArcana, vices, virtues, mageOrders, magePaths, mageResistance, type RevisedTraits } from '../lib/revisedTemplates';

export function RevisedTemplate({ character, update, field, label, help, meritLeft }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  label: (name: string) => string; help: (name: string) => React.ReactNode; meritLeft: number;
}) {
  const t = character.revised;
  const mage = character.edition === 'awakening2';
  const change = (patch: Partial<RevisedTraits>) => update({ revised: { ...t, ...patch } });
  const input = (title: string, value: string, onChange: (value: string) => void) =>
    <label className="block">{title}<input className={field} maxLength={4000} value={value} onChange={event => onChange(event.target.value)} /></label>;
  const select = (title: string, value: string, names: readonly string[], onChange: (value: string) => void) =>
    <label className="block">{title} {help(title)}<select aria-label={title} className={field} value={value} onChange={event => onChange(event.target.value)}>
      <option value="">Escolha</option>{names.map(name => <option key={name} value={name}>{label(name)}</option>)}
    </select></label>;
  const text = (title: string, key: keyof Pick<RevisedTraits, 'nimbus'|'tool'|'burdenAspiration'|'secondTouchstone'|'companion'|'remembrance'|'remembranceTrait'|'geistVirtue'|'geistVice'|'geistTrigger'|'geistBan'|'geistBane'>) =>
    input(title, t[key], value => change({ [key]: value }));
  const path = Object.hasOwn(magePaths, t.path) ? magePaths[t.path] : undefined;
  const affinity = Object.hasOwn(geistBurdens, t.burden) ? geistBurdens[t.burden] : [];
  const powers = mage ? mageArcana : geistHaunts;
  const spent = Object.values(t.dots).reduce((sum, dots) => sum + dots, 0);
  const powerBudget = mage ? 6 : 3;
  const [ceremonyChoice, setCeremonyChoice] = React.useState('');
  const availableCeremonies = Object.keys(geistCeremonies).filter(name =>
    geistCeremonies[name] <= meritLeft && !t.ceremonies.some(item => item.name === name));
  return <div className="space-y-4">
    <fieldset className="classic-group space-y-3">
      <legend>{mage ? 'Modelo Desperto' : 'Modelo Devorador de Pecados'} {help('Criação de personagem')}</legend>
      {mage ? <>
        {select('Senda', t.path, Object.keys(magePaths), value => change({ path: value }))}
        {help(t.path)}
        {path && <p>Regentes: {path.ruling.join(', ')} · Inferior: {path.inferior}</p>}
        {select('Ordem', t.order, Object.keys(mageOrders), value => change({ order: value }))}
        {help(t.order)}
        {hasMageOrder(t.order) && <p>Habilidades Clássicas: {mageOrders[t.order].map(label).join(', ')}. Status 1, Língua Sublime e Ocultismo +1 gratuitos.</p>}
        {select('Atributo de Resistência gratuito', t.resistance, mageResistance.filter(name => (character.attributes[name] ?? 0) < 4 || name === t.resistance), value => change({ resistance: value }))}
        {text('Nimbus', 'nimbus')}
        {text('Ferramenta Mágica Dedicada', 'tool')}
      </> : <>
        {select('Fardo', t.burden, Object.keys(geistBurdens), value => change({ burden: value }))}
        {help(t.burden)}
        {affinity.length > 0 && <p>Assombrações de afinidade: {affinity.join(', ')}</p>}
        {text('Aspiração do Fardo', 'burdenAspiration')}
        {input('Pedra de Toque do Fardo', character.touchstone, touchstone => update({ touchstone }))}
        {t.potency === 3 && text('Pedra de Toque da Recordação', 'secondTouchstone')}
        {select('Chave inata', t.key, geistKeys2, value => change({ key: value }))}{help(t.key)}
      </>}
      <label>{mage ? 'Gnose' : 'Sinergia'}<select className={field} value={t.potency} onChange={event => change({ potency: Number(event.target.value) })}>
        {[1,2,3].filter(level => (level - t.potency) * 5 <= meritLeft || level <= t.potency).map(level => <option key={level} value={level}>{level} · {(level - 1) * 5} pontos de Vantagem</option>)}
      </select></label>
      {mage && t.obsessions.slice(0, t.potency === 3 ? 2 : 1).map((value, index) => <div key={index}>
        {input(`Obsessão ${index + 1}`, value, next => change({ obsessions: t.obsessions.map((item, at) => at === index ? next : item) }))}
      </div>)}
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>{mage ? 'Arcanos' : 'Assombrações'} {help(mage ? 'Arcanos' : 'Assombrações')}</legend>
      <p>{spent} de {powerBudget} gastos</p>
      <div className="grid gap-2 md:grid-cols-2">{powers.map(name => {
        const value = t.dots[name] ?? 0;
        const adjust = (dots: number) => change({ dots: { ...t.dots, [name]: dots } });
        const max = mage && path?.inferior === name ? 0 : 3;
        return <div key={name}><ClassicRating name={name} value={value} maximum={3}
          add={spent < powerBudget && value < max && (!mage || value < 2 || !Object.values(t.dots).includes(3)) ? () => adjust(value + 1) : undefined}
          remove={value > 0 ? () => adjust(value - 1) : undefined} />{!mage && help(name)}</div>;
      })}</div>
    </fieldset>
    {mage ? (['rotes', 'praxes'] as const).map(group => <fieldset className="classic-group space-y-2" key={group}>
      <legend>{group === 'rotes' ? 'Clássicos' : 'Praxes'} {help(group === 'rotes' ? 'Clássicos' : 'Praxes')}</legend>
      {t[group].slice(0, group === 'rotes' ? 3 : t.potency).map((spell, index) => {
        const patch = (next: Partial<typeof spell>) => change({ [group]: t[group].map((item, at) => at === index ? { ...item, ...next } : item) });
        const title = group === 'rotes' ? 'Clássico' : 'Práxis';
        const listed = awakeningSpells.some(item => item.name === spell.name);
        return <div className="grid gap-2 sm:grid-cols-3" key={index}>
          <label>{title} {index + 1} {help(spell.name)}<input aria-label={`${title} ${index + 1}`} className={field} value={spell.name} maxLength={4000}
            list={`awakening-spells-${group}-${index}`} onChange={event => {
              const name = event.target.value;
              const entry = awakeningSpells.find(item => item.name === name);
              patch(entry ? { name, arcana: entry.arcana, dots: entry.dots } : { name });
            }} />
            <datalist id={`awakening-spells-${group}-${index}`}>
              {awakeningSpells.filter(item => item.dots <= (t.dots[item.arcana] ?? 0) && (!spell.arcana || item.arcana === spell.arcana)).map(item =>
                <option key={item.name} value={item.name}>{item.arcana} {item.dots}</option>)}
            </datalist>
          </label>
          {listed ? <p>Arcano: {spell.arcana}</p> : select(`Arcano · ${title} ${index + 1}`, spell.arcana, mageArcana.filter(name => t.dots[name] || name === spell.arcana), arcana => patch({ arcana, dots: 1 }))}
          <label>Círculo<select disabled={listed} className={field} value={spell.dots} onChange={event => patch({ dots: Number(event.target.value) })}>
            {Array.from({ length: Math.max(t.dots[spell.arcana] ?? 0, spell.dots) }, (_, offset) => offset + 1).map(level =>
              <option key={level} disabled={level > (t.dots[spell.arcana] ?? 0)}>{level}</option>)}
          </select></label>
        </div>;
      })}
    </fieldset>) : <>
      <fieldset className="classic-group space-y-2">
        <legend>Geist vinculado {help('Geist vinculado')}</legend>
        {text('Título do Geist', 'companion')}
        {text('Recordação', 'remembrance')}
        {text('Habilidade ou Mérito da Recordação', 'remembranceTrait')}
        <p>{Object.values(t.geistStats).reduce((sum, dots) => sum + dots, 0)} de 12 gastos</p>
        {geistAttributes.map(name => {
          const dots = t.geistStats[name] ?? 0;
          const set = (value: number) => change({ geistStats: { ...t.geistStats, [name]: value } });
          return <ClassicRating key={name} name={name} value={dots + 1} maximum={9}
            add={dots < 8 && Object.values(t.geistStats).reduce((sum, value) => sum + value, 0) < 12 ? () => set(dots + 1) : undefined}
            remove={dots > 0 ? () => set(dots - 1) : undefined} />;
        })}
        {select('Virtude do Geist', t.geistVirtue, virtues, value => change({ geistVirtue: value }))}
        {select('Vício do Geist', t.geistVice, vices, value => change({ geistVice: value }))}
        {text('Gatilho de Crise', 'geistTrigger')}
        {text('Proibição', 'geistBan')}
        {text('Perdição', 'geistBane')}
        {select('Chave do Geist', t.geistKey, geistKeys2, value => change({ geistKey: value }))}{help(t.geistKey)}
      </fieldset>
      <fieldset className="classic-group space-y-2">
        <legend>Cerimônias {help('Cerimônias')}</legend>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">Inatas: {(['Conceder Regalia', 'Vincular a Krewe', 'Porta-voz dos Mortos', 'Fazer a Passagem'] as const).map(name => <span key={name} className="inline-flex items-center gap-1">{name}{help(name)}</span>)}</p>
        {t.ceremonies.map((item, index) => <div key={index} className="flex flex-wrap items-end gap-2">
          {input(`Cerimônia ${index + 1}`, item.name, name => change({ ceremonies: t.ceremonies.map((other, at) => at === index ? { ...item, name } : other) }))}
          {help(item.name)}
          <label>Círculo<select className={field} value={item.dots} onChange={event => change({ ceremonies: t.ceremonies.map((other, at) => at === index ? { ...item, dots: Number(event.target.value) } : other) })}>
            {[1,2,3,4,5].filter(level => level <= item.dots + meritLeft || level === item.dots).map(level => <option key={level}>{level}</option>)}
          </select></label>
          <button type="button" className={button} onClick={() => change({ ceremonies: t.ceremonies.filter((_, at) => at !== index) })}>Remover</button>
        </div>)}
        {select('Cerimônias do livro', ceremonyChoice, availableCeremonies, setCeremonyChoice)}{ceremonyChoice && help(ceremonyChoice)}
        <button type="button" className={button} disabled={!availableCeremonies.includes(ceremonyChoice)} onClick={() => {
          change({ ceremonies: [...t.ceremonies, { name: ceremonyChoice, dots: geistCeremonies[ceremonyChoice] }] });
          setCeremonyChoice('');
        }}>Adicionar do livro</button>
        <button type="button" className={button} disabled={meritLeft < 1} onClick={() => change({ ceremonies: [...t.ceremonies, { name: '', dots: 1 }] })}>Registrar outra Cerimônia</button>
      </fieldset>
    </>}
  </div>;
}
