import { useTheme } from '../lib/theme';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicSpecialtyField } from './ClassicSpecialtyField';
import { ClassicIdentityField } from './ClassicIdentityField';
import React, { useState } from 'react';
import { ClassicChoice } from './ClassicChoice';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { ClassicHeader, ClassicMarkers, ClassicRating, SheetIdentity, SheetTraitColumns, classicButton as button, classicField as field } from './ClassicSheetUI';
import {
  attributeCap, auspices, backgroundAllowed, bonusCosts, checkW2, chosenGifts,
  fetishLevel, formRating, garouRules, garouTitles, garouVitalities, giftAllowed, giftKey, giftSources, newW2Character, parseW2,
  priorities, races, renownNames, ritualUnits, skillAllowed, spentW2Bonus, stats, sumW2,
  tribeAllowed, w2Rating, w2Reference, w2Renown, w2Steps, type GarouEdition, type W2Bonus, type W2Character,
} from '../lib/w2';

const labels = { attributes: 'Atributos', skills: 'Habilidades', backgrounds: 'Antecedentes', Fúria: 'Fúria', Gnose: 'Gnose', 'Força de Vontade': 'Força de Vontade' };
const sources = { race: 'Raça', auspice: 'Augúrio', tribe: 'Tribo' };
const none = { value: '', label: 'Escolha uma opção' };

export function W2Creation({ edition = 'w2', storageKey, onBack }: { edition?: GarouEdition; storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const [c, setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const character = parseW2(JSON.parse(saved));
        if (character.edition === edition) return character;
      }
    } catch { /* Malformed or unavailable storage does not prevent a new sheet. */ }
    return newW2Character(edition);
  });
  const [entry, setEntry] = useState<ReferenceEntry | null>(null);
  const [bonusCategory, setBonusCategory] = useState<W2Bonus>('attributes');
  const [status, setStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [form, setForm] = useState('Forma Hominídea');
  const { backgrounds, deformities, equipmentReferences, forms: formModifiers, gifts, rituals, groups: traitGroups,
    tribes, riteBackground, riteSkill } = garouRules(edition);
  const { attributes } = traitGroups;
  const allTraits = Object.entries(traitGroups).flatMap(([key, groups]) =>
    Object.values(groups).flat().map(name => ({ key: key as keyof typeof traitGroups, name })));
  const specialtyTraits = allTraits.filter(({ key, name }) => w2Rating(c, key, name) >= 4);
  const bonusLeft = 15 - spentW2Bonus(c);
  const pending = checkW2(c);
  const currentGifts = chosenGifts(c);
  const renown = w2Renown(c);
  const review = w2Steps.length - 1;

  function update(patch: Partial<W2Character>) {
    const next = { ...c, ...patch };
    if (w2Rating(next, 'backgrounds', 'Totem') === 0) next.totem = '';
    setCharacter(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus('');
    } catch { setStatus('Não foi possível salvar no navegador. Exporte o JSON para guardar a ficha.'); }
  }
  function consult(id: string) {
    const reference = w2Reference(id, edition);
    return reference ? () => setEntry(reference) : undefined;
  }
  function help(id: string) {
    const open = consult(id);
    return open && <ReferenceButton title={w2Reference(id, edition)?.title ?? id} open={open} />;
  }
  function choice(label: string, value: string, options: readonly (string | { value: string; label: string })[], change: (value: string) => void) {
    return <ClassicChoice label={label} value={value} options={[none, ...options]} onChange={change} help={help} fieldReference={label} />;
  }
  function changeIdentity(key: 'race' | 'auspice' | 'tribe' | 'gender', value: string) {
    if (c[key] === value) return;
    let next = { ...c, [key]: value };
    if (key === 'race' && value !== 'Impuro') next = { ...next, deformities: [], customDeformity: '' };
    if (!tribeAllowed(next, next.tribe)) next = { ...next, tribe: '' };
    const initialGifts = { ...next.initialGifts };
    for (const source of giftSources) if (!giftAllowed(next, initialGifts[source], source)) initialGifts[source] = '';
    update({
      ...next, initialGifts, extraGifts: next.extraGifts.filter(id => giftAllowed(next, id)),
      skills: Object.fromEntries(Object.entries(next.skills).filter(([name]) => skillAllowed(next, name))),
      backgrounds: Object.fromEntries(Object.entries(next.backgrounds).filter(([name]) => backgroundAllowed(next, name))),
      bonus: { ...next.bonus, backgrounds: Object.fromEntries(Object.entries(next.bonus.backgrounds).filter(([name]) => backgroundAllowed(next, name))) },
    });
  }
  function identityInput(label: string, key: 'name' | 'concept' | 'pack' | 'appearance' | 'notes' | 'customDeformity') {
    if (key !== 'customDeformity') return <ClassicIdentityField setting={c.race === 'Lupino' ? 'garouLupus' : 'garou'}
      kind={key} label={label} value={c[key]} multiline={key === 'notes'} onChange={value => update({ [key]: value })} />;
    return <label>{label}<input className={field} value={c[key]} maxLength={4000} onChange={event => update({ [key]: event.target.value })} /></label>;
  }
  function traitAllocation(key: keyof typeof traitGroups) {
    const groups: Record<string, string[]> = traitGroups[key];
    const order = c.order[key];
    return <>
      <div className="grid gap-3 sm:grid-cols-3">
        {priorities[key].map((budget, index) => <label key={index}>{['Primária', 'Secundária', 'Terciária'][index]} · {budget} pontos
          <select className={field} value={order[index] ?? ''} disabled={index > order.length} onChange={event => {
            const next = order.slice(0, index);
            if (event.target.value) next.push(event.target.value);
            const retained = order.slice(0, index).flatMap(group => groups[group]);
            update({ order: { ...c.order, [key]: next }, [key]: Object.fromEntries(Object.entries(c[key]).filter(([name]) => retained.includes(name))) });
          }}>
            <option value="">Escolha a categoria</option>
            {Object.keys(groups).filter(name => !order.slice(0, index).includes(name)).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>)}
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        {order.map((group, index) => {
          const names = groups[group];
          if (!names) return null;
          const left = priorities[key][index] - names.reduce((sum, name) => sum + (c[key][name] ?? 0), 0);
          return <section className="classic-group" key={group}>
            <h3>{group} · {left} disponíveis</h3>
            {names.map(name => {
              const base = c[key][name] ?? 0;
              const maximum = key === 'attributes' ? attributeCap(c, name) : 3;
              const shown = base + Number(key === 'attributes');
              const allowed = key === 'attributes' || skillAllowed(c, name);
              const set = (value: number) => update({ [key]: { ...c[key], [name]: value } });
              return <div key={name}><ClassicRating name={name} value={shown} maximum={maximum} help={consult(name)}
                add={allowed && left > 0 && shown < maximum && w2Rating(c, key, name) < 5 ? () => set(base + 1) : undefined}
                remove={base > 0 ? () => set(base - 1) : undefined} />
                {!allowed && <p className="text-xs">Lupinos podem comprar com pontos de bônus.</p>}
              </div>;
            })}
          </section>;
        })}
      </div>
    </>;
  }
  function giftOptions(source?: typeof giftSources[number], current?: string) {
    const existing = new Set(currentGifts.filter(id => id !== current).map(id => giftKey(gifts.find(gift => gift.id === id)!.name)));
    const seen = new Set<string>();
    return gifts.filter(gift => {
      const key = giftKey(gift.name);
      if (!giftAllowed(c, gift.id, source) || existing.has(key) || (!source && seen.has(key))) return false;
      seen.add(key);
      return true;
    }).map(gift => ({ value: gift.id, label: gift.name }));
  }
  function adjustBackground(name: string, value: number) {
    update({ backgrounds: { ...c.backgrounds, [name]: value } });
  }
  const availableRituals = 2 * w2Rating(c, 'backgrounds', riteBackground) - c.rituals.reduce((sum, name) => sum + ritualUnits(name, edition), 0);
  const availableFetishes = w2Rating(c, 'backgrounds', 'Fetiche') - c.fetishes.reduce((sum, name) => sum + fetishLevel(name, edition), 0);
  const namesForBonus = bonusCategory === 'attributes' || bonusCategory === 'skills' ? Object.values(traitGroups[bonusCategory]).flat()
    : bonusCategory === 'backgrounds' ? backgrounds : [bonusCategory];
  function downloadJson() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${c.name.trim() || 'personagem'}-${edition}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="classic-creator" data-classic-game="werewolf">
    <ClassicHeader game="werewolf" title={garouTitles[edition]} step={c.step} steps={w2Steps} navigationLabel="Etapas de criação"
      complete={c.complete} onBack={onBack} selectStep={step => update({ step })} />
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title">{c.complete ? c.name : w2Steps[c.step]}</h2>
      {!c.complete && c.step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {identityInput('Nome', 'name')}{identityInput('Conceito', 'concept')}
          {choice('Raça', c.race, Object.keys(races), value => changeIdentity('race', value))}
          {choice('Augúrio', c.auspice, Object.keys(auspices), value => changeIdentity('auspice', value))}
          {choice('Gênero', c.gender, ['Feminino', 'Masculino', 'Outro'], value => changeIdentity('gender', value))}
          {choice('Tribo', c.tribe, Object.keys(tribes).filter(name => tribeAllowed(c, name)), value => changeIdentity('tribe', value))}
          {edition === 'w3' && <label><input type="checkbox" checked={c.stargazerApproved} onChange={event => {
            const stargazerApproved = event.target.checked;
            if (!stargazerApproved && c.tribe === 'Portadores da Luz Interior') {
              const next = { ...c, stargazerApproved, tribe: '' };
              update({ ...next, initialGifts: { ...c.initialGifts, tribe: '' }, extraGifts: c.extraGifts.filter(id => giftAllowed(next, id)) });
            } else update({ stargazerApproved });
          }} /> Portadores da Luz Interior autorizados pelo Narrador</label>}
          {identityInput('Matilha', 'pack')}{identityInput('Aparência', 'appearance')}
        </div>
        {c.race === 'Impuro' && <fieldset className="classic-group">
          <legend>{edition === 'w3' ? 'Deformidade · escolha uma' : 'Deformidades · escolha pelo menos uma'}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {deformities.map(name => <div className="flex items-center gap-2" key={name}>
              <label><input type="checkbox" checked={c.deformities.includes(name)} onChange={event => {
                const selected = event.target.checked
                  ? edition === 'w3' ? [name] : [...c.deformities, name]
                  : c.deformities.filter(item => item !== name);
                const patch: Partial<W2Character> = { deformities: selected };
                if (edition === 'w3' && event.target.checked) patch.customDeformity = '';
                if (selected.includes('Doenças de Pelugem')) {
                  patch.backgrounds = { ...c.backgrounds, 'Raça Pura': 0 };
                  patch.bonus = { ...c.bonus, backgrounds: { ...c.bonus.backgrounds, 'Raça Pura': 0 } };
                }
                if (edition === 'w3' && selected.includes('Couro Duro')) {
                  patch.attributes = { ...c.attributes, Aparência: 0 };
                  patch.bonus = { ...patch.bonus ?? c.bonus, attributes: { ...c.bonus.attributes, Aparência: 0 } };
                }
                update(patch);
              }} /> {name}</label>{help(name)}
            </div>)}
          </div>
          <label>Outra deformidade aprovada pelo Narrador
            <input className={field} value={c.customDeformity} maxLength={4000} onChange={event => update({
              customDeformity: event.target.value,
              deformities: edition === 'w3' && event.target.value.trim() ? [] : c.deformities,
            })} />
          </label>
        </fieldset>}
      </>}
      {!c.complete && c.step === 1 && traitAllocation('attributes')}
      {!c.complete && c.step === 2 && traitAllocation('skills')}
      {!c.complete && c.step === 3 && <>
        <div className="grid gap-3 lg:grid-cols-2">
          <section className="classic-group">
            <h3>Antecedentes · {5 - sumW2(c.backgrounds)} disponíveis</h3>
            {tribes[c.tribe]?.pureBreed && <p>Presas de Prata exigem Raça Pura 3 nos pontos iniciais.</p>}
            {backgrounds.map(name => {
              const value = c.backgrounds[name] ?? 0;
              const allowed = backgroundAllowed(c, name);
              const remaining = 5 - sumW2(c.backgrounds);
              const reserved = Math.max(0, (tribes[c.tribe]?.pureBreed ?? 0) - (c.backgrounds['Raça Pura'] ?? 0));
              return <div key={name}><ClassicRating name={name} value={value} maximum={5} help={consult(name)}
                add={allowed && remaining > (name === 'Raça Pura' ? 0 : reserved) && w2Rating(c, 'backgrounds', name) < 5 ? () => adjustBackground(name, value + 1) : undefined}
                remove={value > 0 ? () => adjustBackground(name, value - 1) : undefined} />
                {!allowed && <p className="text-xs">Indisponível para este personagem.</p>}
              </div>;
            })}
          </section>
          <section className="classic-group">
            <h3>Dons iniciais {help('Dons iniciais')}</h3>
            {giftSources.map(source => <div key={source}>
              {choice(`Dom de ${sources[source]}`, c.initialGifts[source], giftOptions(source, c.initialGifts[source]),
                id => update({ initialGifts: { ...c.initialGifts, [source]: id } }))}
            </div>)}
            <h3>Renome permanente {help('Renome')} {help('Tabela de Renome')}</h3>
            {renownNames.map((name, i) => c.auspice === 'Ragabash'
              ? <ClassicRating key={name} name={name} value={renown[i]} maximum={3} help={consult(name)}
                  add={renown.reduce((sum, n) => sum + n, 0) < 3 ? () => update({ renown: renown.map((n, index) => n + Number(index === i)) }) : undefined}
                  remove={renown[i] ? () => update({ renown: renown.map((n, index) => n - Number(index === i)) }) : undefined} />
              : <p key={name}>{name} · {renown[i]} {help(name)}</p>)}
            <p>Posto 1 · Cliath {help('Posto')}</p>
          </section>
        </div>
      </>}
      {!c.complete && c.step === 4 && <>
        <h3>Pontos de bônus · {bonusLeft} de 15 disponíveis {help('Pontos de Bônus')}</h3>
        <label>Categoria de bônus<select className={field} value={bonusCategory} onChange={event => setBonusCategory(event.target.value as W2Bonus)}>
          {(Object.keys(bonusCosts) as W2Bonus[]).map(key => <option key={key} value={key}>{labels[key]} · {bonusCosts[key]} por ponto</option>)}
        </select></label>
        <div className="grid gap-2 lg:grid-cols-2">
          {namesForBonus.map(name => {
            const value = w2Rating(c, bonusCategory, name);
            const count = c.bonus[bonusCategory][name] ?? 0;
            const max = stats.some(stat => stat === name) ? 10 : bonusCategory === 'attributes' ? attributeCap(c, name) : 5;
            const adjust = (delta: number) => update({ bonus: { ...c.bonus, [bonusCategory]: { ...c.bonus[bonusCategory], [name]: count + delta } } });
            return <ClassicRating key={name} name={name} value={value} maximum={max} help={consult(name)}
              add={value < max && (bonusCategory !== 'backgrounds' || backgroundAllowed(c, name)) && bonusLeft >= bonusCosts[bonusCategory] ? () => adjust(1) : undefined}
              remove={count > 0 ? () => adjust(-1) : undefined} />;
          })}
        </div>
        <section className="classic-group">
          <h3>Dons adicionais · 7 pontos por Dom</h3>
          {bonusLeft >= 7 && choice('Comprar Dom adicional', '', giftOptions(), id => {
            if (id) update({ extraGifts: [...c.extraGifts, id] });
          })}
          {c.extraGifts.map(id => <div key={id}>{gifts.find(gift => gift.id === id)?.name} {help(id)}
            <button type="button" className={button} onClick={() => update({ extraGifts: c.extraGifts.filter(item => item !== id) })}>Remover Dom</button>
          </div>)}
        </section>
      </>}
      {(c.step >= 3 || c.complete) && <>
        {(w2Rating(c, 'backgrounds', riteBackground) > 0 || c.rituals.length > 0) && <details className="classic-group">
          <summary>Rituais · {availableRituals / 2} níveis disponíveis</summary>
          {!c.complete && choice('Aprender ritual', '', rituals.filter(ritual => !c.rituals.includes(ritual.name)
            && ritualUnits(ritual.name, edition) <= availableRituals && ritual.level <= w2Rating(c, 'skills', riteSkill))
            .map(ritual => ({ value: ritual.name, label: `${ritual.name} · ${ritual.level || 'Pequeno'}` })),
            name => { if (name) update({ rituals: [...c.rituals, name] }); })}
          {c.rituals.map(name => <div key={name}>{name} {help(name)} {!c.complete && <button type="button" className={button}
            onClick={() => update({ rituals: c.rituals.filter(item => item !== name) })}>Remover {name}</button>}</div>)}
        </details>}
        {(w2Rating(c, 'backgrounds', 'Fetiche') > 0 || c.fetishes.length > 0 || w2Rating(c, 'backgrounds', 'Totem') > 0 || c.totem) && <details className="classic-group">
          <summary>Fetiches e totem de matilha</summary>
          {!c.complete && availableFetishes > 0 && choice('Escolher fetiche', '', equipmentReferences.filter(name => fetishLevel(name, edition) > 0 && fetishLevel(name, edition) <= availableFetishes)
            .map(name => ({ value: name, label: `${name.slice(10)} · nível ${fetishLevel(name, edition)}` })),
            name => { if (name) update({ fetishes: [...c.fetishes, name] }); })}
          {c.fetishes.map((name, index) => <div key={index}>{name} {help(name)} {!c.complete && <button type="button" className={button}
            onClick={() => update({ fetishes: c.fetishes.filter((_, i) => i !== index) })}>Remover fetiche</button>}</div>)}
          {!c.complete && w2Rating(c, 'backgrounds', 'Totem') > 0 && choice('Totem da matilha', c.totem,
            equipmentReferences.filter(name => name.startsWith('Totem · ')).map(name => ({ value: name, label: name.slice(8) })),
            name => update({ totem: name }))}
          <p>Some as contribuições de toda a matilha para pagar o custo do totem. {help('Totem')}</p>
          {c.complete && c.totem && <p>{c.totem} {help(c.totem)}</p>}
        </details>}
      </>}
      {(c.complete || c.step === review) && <>
        <SheetIdentity fields={[
          ['Conceito', c.concept], ['Raça', c.race, help(c.race)], ['Augúrio', c.auspice, help(c.auspice)], ['Tribo', c.tribe, help(c.tribe)],
          ['Gênero', c.gender], ['Matilha', c.pack], ['Aparência', c.appearance], ['Posto', '1 · Cliath', help('Posto')],
        ]} />
        {(Object.keys(traitGroups) as (keyof typeof traitGroups)[]).map(key => <SheetTraitColumns key={key} title={labels[key]}
          groups={traitGroups[key]} render={name => {
            const value = w2Rating(c, key, name);
            return value > 0 && <li key={name}>{name} · {value} <ClassicMarkers value={value} maximum={5} />{help(name)}
              {value >= 4 && c.specialties[name] && <small><em>{c.specialties[name]}</em></small>}</li>;
          }} />)}
        {!c.complete && specialtyTraits.length > 0 && <fieldset className="classic-group grid gap-2 sm:grid-cols-2">
          <legend>Especializações · 4 ou mais pontos</legend>
          {specialtyTraits.map(({ name }) => <ClassicSpecialtyField key={name} trait={name}
            bookText={w2Reference(name, edition)?.text} value={c.specialties[name] ?? ''}
            onChange={value => update({ specialties: { ...c.specialties, [name]: value } })} />)}
        </fieldset>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <section className="classic-summary-card"><h3>Valores da ficha</h3>
            {stats.map(name => <p key={name}>{name} · {w2Rating(c, name, name)} {help(name)}</p>)}
            {renownNames.map((name, i) => <p key={name}>{name} · {renown[i]} {help(name)}</p>)}
          </section>
          <section className="classic-summary-card"><h3>Antecedentes</h3>
            {backgrounds.filter(name => w2Rating(c, 'backgrounds', name)).map(name => <p key={name}>{name} · {w2Rating(c, 'backgrounds', name)} {help(name)}</p>)}
          </section>
          <section className="classic-summary-card"><h3>Dons e deformidades</h3>
            {currentGifts.map(id => <p key={id}>{gifts.find(gift => gift.id === id)?.name} {help(id)}</p>)}
            {c.deformities.map(name => <p key={name}>{name} {help(name)}</p>)}{c.customDeformity && <p>{c.customDeformity}</p>}
          </section>
        </div>
        <details className="classic-group"><summary>Formas e Vitalidade</summary>
          {choice('Forma', form, Object.keys(formModifiers), value => { if (value) setForm(value); })}
          <p>{Object.values(attributes).flat().map(name => `${name} ${formRating(c, form, name)}`).join(' · ')}</p>
          <p>Vitalidade {help('Vitalidade')} · {garouVitalities(c).join(' · ')}</p>
        </details>
        <details className="classic-group"><summary>Referências da edição</summary>
          {help('Tabela de Experiência')} {help('Experiência')} {help('Tabela de Renome')}
          <details><summary>Catálogo de Dons</summary>
            {Object.keys({ ...races, ...auspices, ...tribes }).map(group => <details key={group}>
              <summary>{group}</summary>
              {gifts.filter(gift => gift.group === group).map(gift => <p key={gift.id}>{gift.name} · nível {gift.level} {help(gift.id)}</p>)}
            </details>)}
          </details>
          <details><summary>Catálogo de Rituais</summary>
            {rituals.map(ritual => <p key={ritual.name}>{ritual.name} · {ritual.level || 'Pequeno'} {help(ritual.name)}</p>)}
          </details>
        </details>
        {c.complete ? c.notes && <p>{c.notes}</p> : identityInput('História, equipamento e notas', 'notes')}
        {!c.complete && pending.length > 0 && <ul className="list-disc pl-5">{pending.map((issue, i) => <li key={i}>{issue}</li>)}</ul>}
        <button type="button" className={button} disabled={!c.complete && pending.length > 0} onClick={() => update({ complete: !c.complete })}>
          {c.complete ? 'Editar criação' : 'Finalizar ficha'}
        </button>
      </>}
    </section>
    <footer className="classic-footer">
      {!c.complete && c.step > 0 && <button type="button" className={button} onClick={() => update({ step: c.step - 1 })}>Etapa anterior</button>}
      {!c.complete && c.step < review && <button type="button" className={`${button} classic-primary`} onClick={() => update({ step: c.step + 1 })}>Próxima etapa</button>}
      <button type="button" className={button} onClick={downloadJson}>Exportar ficha JSON</button>
      {c.complete && <PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />}
      {c.complete && <button type="button" className={button} disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        try {
          const { exportW2Pdf } = await import('../lib/characterPdf');
          await exportW2Pdf(c, pdfFormat, themeId);
        } catch { setStatus('Não foi possível salvar o PDF.'); }
        finally { setPdfBusy(false); }
      }}>Salvar PDF</button>}
    </footer>
    {status && <p role="status">{status}</p>}
    {entry && <ReferenceDialog entry={entry} onClose={() => setEntry(null)} />}
  </main>;
}
