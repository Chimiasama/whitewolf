import { ClassicChoice } from './ClassicChoice';
import { firstEditionGifts, firstEditionRites } from '../data/forsaken1Powers';
import type { ReactNode } from 'react';
import { auspices, auspiceOf, classicGiftLimit, firstGiftGroups, forsakenPowers, forsakenRenown, moonFacets, renownNames, riteCost, secondGiftOptions, tribes } from '../lib/forsaken';
import type { OtherCharacter } from '../lib/otherClassic';

export function ForsakenTemplate({ character, update, help, label, field, meritLeft }: {
  character: OtherCharacter;
  update: (patch: Partial<OtherCharacter>) => void;
  help: (name: string) => ReactNode;
  label: (name: string) => string;
  field: string;
  meritLeft: number;
}) {
  const t = character.forsaken;
  const second = character.edition === 'forsaken2';
  const auspice = auspiceOf(character);
  const renown = forsakenRenown(character);
  const moon = moonFacets(character);
  const change = (patch: Partial<typeof t>) => update({ forsaken: { ...t, ...patch } });
  const editText = (name: string, value: string, set: (value: string) => void) => <label className="block">
    {name} <input className={field} maxLength={4000} value={value} onChange={e => set(e.target.value)} />
  </label>;
  const select = (name: string, value: string, options: readonly string[], set: (value: string) => void) => <label className="block">
    {name} {help(name)}
    <select aria-label={name} className={field} value={value} onChange={e => set(e.target.value)}>
      <option value="">Selecione</option>{options.map(option => <option key={option} value={option}>{label(option)}</option>)}
    </select>
  </label>;
  const setRitePoints = (points: number) => change({ ritePoints: points,
    classicRites: Array.from({ length: points + Number(t.ritualTraining) }, (_, index) => t.classicRites[index] ?? ''),
    rites: second && riteCost(t.rites) > 2 + points ? [] : t.rites,
  });
  return <div className="space-y-4">
    <fieldset className="classic-group space-y-3">
      <legend>Modelo Uratha</legend>
      {select(second ? 'Auspício' : 'Augúrio', character.lineage, Object.keys(auspices), lineage => update({ lineage, forsaken: {
        ...t, bonusSkill: '', specialty: '', gifts: ['', '', ''],
      } }))}
      {select('Tribo', character.faction, Object.keys(tribes), faction => update({ faction, forsaken: { ...t, gifts: ['', '', ''] } }))}
      {select(second ? 'Habilidade de Auspício' : 'Habilidade da Especialização de Augúrio', t.bonusSkill,
        auspice?.skills.filter(name => second ? (character.skills[name] ?? 0) < 5 : !!character.skills[name]) ?? [],
        bonusSkill => change({ bonusSkill, specialty: '' }))}
      {!second && t.bonusSkill && editText('Especialização de Augúrio', t.specialty, specialty => change({ specialty }))}
      {select('Renome adicional', t.renown, renownNames, value => change({ renown: value, gifts: ['', '', ''] }))}
      <p>{Object.entries(renown).map(([name, value]) => `${name} ${value}`).join(' · ')}</p>
      {second && <>
        {editText('Pedra de Toque da Carne', character.touchstone, touchstone => update({ touchstone }))}
        {editText('Pedra de Toque da Sombra', t.boneTouchstone, boneTouchstone => change({ boneTouchstone }))}
        {editText('Gatilhos de Kuruth', t.kuruth, kuruth => change({ kuruth }))}
      </>}
    </fieldset>
    <fieldset className="classic-group space-y-3">
      <legend>Dons {help('Dons')}</legend>
      {second ? <>
        {moon.length > 0 && <p>Facetas da Lua recebidas pelo Auspício · {moon.map(power => power.name).join(', ')}</p>}
        {[0, 1, 2].filter(slot => slot < 2 || (moon.length > 0 && moon.length < 2)).map(slot => {
          const options = secondGiftOptions(character, slot);
          return <label key={slot} className="block">{slot === 2 ? 'Faceta de Lobo' : `Faceta da Sombra ${slot + 1}`}
            <select className={field} value={t.gifts[slot]} onChange={e => change({ gifts: t.gifts.map((id, at) => at === slot ? e.target.value : id) })}>
              <option value="">Selecione</option>
              {options.map(power => <option key={power.id} value={power.id}>{power.group} · {power.name} ({power.renown})</option>)}
            </select> {help(options.find(power => power.id === t.gifts[slot])?.name ?? '')}
          </label>;
        })}
      </> : <>
        <p>Escolha os Dons pela lista e pelo Renome primário. O limite atual é {classicGiftLimit(character)}.</p>
        {t.classicGifts.slice(0, t.ritualTraining ? 2 : 3).map((gift, slot) => {
          const setGift = (patch: Partial<typeof gift>) => change({classicGifts: t.classicGifts.map((item, at) => at === slot ? {...item, ...patch} : item)});
          const slotName = ['Auspício', character.faction === 'Lobos Fantasmas' ? 'Lista comum' : 'Tribo', 'Escolha livre'][slot];
          const catalog = (firstEditionGifts[gift.group] ?? []).slice(0, classicGiftLimit(character));
          const knownGift = catalog.indexOf(gift.name);
          const others = t.classicGifts.slice(0, t.ritualTraining ? 2 : 3).filter((_, index) => index !== slot);
          const options = catalog.filter((name, level) => name === gift.name ||
            !others.some(selected => selected.name === name) && catalog.slice(0, level).every(earlier => others.some(selected => selected.name === earlier)));
          return <div key={slot} className="grid gap-2 sm:grid-cols-3">
            {select(`Lista de Dom · ${slotName}`, gift.group, firstGiftGroups(character, slot), group => setGift({ group, name: '', level: 1 }))}
            <ClassicChoice label={`Dom · ${slotName}`} value={gift.name} disabled={!gift.group} custom help={help}
              options={options.map(name => ({ value: name, label: `${name} · ${catalog.indexOf(name) + 1}` }))}
              onChange={name => setGift({ name, level: catalog.includes(name) ? catalog.indexOf(name) + 1 : gift.level })} />
            {knownGift < 0 && <label>Círculo
              <select className={field} value={gift.level} onChange={e => setGift({level: Number(e.target.value)})}>
                {Array.from({length: Math.max(1, classicGiftLimit(character))}, (_, index) => <option key={index}>{index + 1}</option>)}
              </select>
            </label>}
          </div>;
        })}
        <label><input type="checkbox" checked={t.ritualTraining} onChange={e => change({ ritualTraining: e.target.checked,
          ritePoints: e.target.checked ? t.ritePoints : 0,
          classicRites: e.target.checked ? [''] : [],
        })} /> Trocar a escolha livre por Rituais 1 e um Rito de nível 1</label>
      </>}
    </fieldset>
    {(second || t.ritualTraining) && <fieldset className="classic-group space-y-3">
      <legend>Ritos {help('Ritos')}</legend>
      <p>Vantagens disponíveis · {meritLeft}</p>
      <label className="block">Círculos adicionais comprados com Vantagens
        <select className={field} value={t.ritePoints} onChange={e => setRitePoints(Number(e.target.value))}>
          {Array.from({length: Math.max(0, Math.min(second ? 5 : 7, t.ritePoints + Math.max(0, meritLeft))) + 1},
            (_, index) => <option key={index}>{index}</option>)}
        </select>
      </label>
      {second ? <>
        <p>{riteCost(t.rites)} / {2 + t.ritePoints} círculos em Ritos</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {forsakenPowers.filter(power => power.kind === 'rite').map(power => {
            const active = t.rites.includes(power.id);
            return <label key={power.id}><input type="checkbox" checked={active}
              disabled={!active && riteCost(t.rites) + (power.level ?? 0) > 2 + t.ritePoints}
              onChange={() => change({rites: active ? t.rites.filter(id => id !== power.id) : [...t.rites, power.id]})} />
              {' '}{power.name} · {power.level}
            </label>;
          })}
        </div>
      </> : t.classicRites.map((name, index) => <ClassicChoice key={index} label={`Rito de nível 1 · ${index + 1}`}
        value={name} custom help={help} options={firstEditionRites.filter(rite => !t.classicRites.some((item, at) => at !== index && item === rite))}
        onChange={value => change({ classicRites: t.classicRites.map((item, at) => at === index ? value : item) })} />)}
    </fieldset>}
  </div>;
}
