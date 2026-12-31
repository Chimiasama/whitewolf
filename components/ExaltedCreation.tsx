import { useTheme } from '../lib/theme';
import { solarSorcerySpells, solarSorcerySpells2e } from '../data/exaltedSorcery';
import React, { useState } from 'react';
import { ClassicHeader, ClassicRating, SheetIdentity, SheetTraitColumns, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ClassicIdentityField } from './ClassicIdentityField';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { solarCharms, solarMasterHorseman, solarHorsemanTechniques, solarOxBody } from '../data/exaltedCharms';
import { exaltedReference, solarMerits } from '../data/exaltedReferences';
import {
  casteOptions, exaltedAttributes, exaltedBackgrounds, exaltedBudget, exaltedSkills, exaltedTitles,
  exaltedVirtues, isSolar2, newExalted, parseExalted, solarBonus, solarCastes, solarCasteSkills, solarCharmKinds,
  solarInitiatedCircles, solarSkillNames, solarTrackFamily, solarDiscount, solarExcellencies, solarPowerIssue, solarWoundChoices, solarWounds, solarIntimacyKinds, solarIntimacyMoods, solarIntimacyStrengths, solarIssues, solarRating, solarSecondary,
  sumRatings, type ExaltedCharacter, type ExaltedEdition, type ExaltedGroup, type SolarCharm,
} from '../lib/exalted';

const steps = ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Encantos e Intimidades', 'Revisão'];

export function ExaltedCreation({ edition, storageKey, onBack }: { edition: ExaltedEdition; storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const [c, setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return parseExalted(JSON.parse(saved), edition);
    } catch { /* Keep the stored copy for recovery. */ }
    return newExalted(edition);
  });
  const [bonus, setBonus] = useState(false);
  const [reference, setReference] = useState<ReferenceEntry>();
  const [status, setStatus] = useState('');
  const [format, setFormat] = useState<PdfRatingFormat>('dots');
  const [busy, setBusy] = useState(false);
  const [specialty, setSpecialty] = useState({ name: '', skill: '' });
  const [charm, setCharm] = useState<SolarCharm>({ name: '', skill: '', kind: 'Encanto', bonus: false });
  const [intimacy, setIntimacy] = useState({ text: '', kind: 'Vínculo', strength: 'Menor', mood: 'Positiva' });
  const [customMerit, setCustomMerit] = useState('');
  const second = isSolar2(c);
  const ratings = bonus ? c.bonus : c.initial;
  const plane = bonus ? 'bonus' : 'initial';
  const skills = solarSkillNames(c);
  const [trackFamily, setTrackFamily] = useState('Ofícios');
  const [trackName, setTrackName] = useState('');
  const caste = solarCasteSkills(c);
  const issues = solarIssues(c);
  const stats = solarSecondary(c);
  const health = solarWounds(c);
  const pendingCharm = { ...charm, name: charm.name.trim(), bonus };
  const withCharm = { ...c, charms: [...c.charms, pendingCharm] };
  const powerIssue = solarPowerIssue(withCharm, pendingCharm);
  const listedCharm = solarCharms[edition].find(item => item.name === charm.name);
  const charmGroups = [...new Set(solarCharms[edition].map(item => item.style ? `Artes Marciais · ${item.style}` : item.skill))]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const martialStyles = [...new Set(solarCharms[edition].flatMap(entry => entry.style ? [entry.style] : []))];
  const advantages = second ? exaltedBackgrounds : [...new Set([...Object.keys(solarMerits), ...Object.keys(c.initial.advantages), ...Object.keys(c.bonus.advantages)])];
  const advantageTitle = second ? 'Antecedentes' : 'Méritos';

  function update(patch: Partial<ExaltedCharacter>) {
    const next = { ...c, ...patch };
    if (solarIssues(next).length) next.complete = false;
    setCharacter(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStatus(''); }
    catch { setStatus('Falha ao salvar no navegador. Exporte o JSON para guardar a ficha.'); }
  }
  function consult(name: string) {
    const entry = exaltedReference(c, name) ?? exaltedReference(c, solarTrackFamily(name));
    return entry ? () => setReference(entry) : undefined;
  }
  function help(name: string) {
    const open = consult(name);
    return open && <ReferenceButton title={name} open={open} />;
  }
  function textField(key: 'player' | 'motivation' | 'flaw' | 'limit' | 'notes', label: string) {
    return <label>{label}{key === 'notes'
      ? <textarea className={field} value={c[key]} onChange={event => update({ [key]: event.target.value })} />
      : <input className={field} maxLength={4000} value={c[key]} onChange={event => update({ [key]: event.target.value })} />}</label>;
  }
  const options = (names: string[]) => names.map(name => <option key={name}>{name}</option>);
  function rating(group: ExaltedGroup, name: string, maximum: number, initialMax: number, budget: number, names?: string[], allowed?: number[], readOnly = false) {
    const own = ratings[group][name] ?? 0;
    const value = solarRating(c, group, name);
    const spent = names ? names.reduce((sum, item) => sum + (ratings[group][item] ?? 0), 0) : sumRatings(ratings[group]);
    const up = allowed?.find(level => level > value) ?? value + 1;
    const down = allowed ? [...allowed].reverse().find(level => level < value) ?? 0 : value - 1;
    const adjust = (delta: number): ExaltedCharacter => {
      const pool = { ...ratings[group] };
      if (own + delta > 0) pool[name] = own + delta;
      else delete pool[name];
      return { ...c, [plane]: { ...ratings, [group]: pool } };
    };
    const plus = up - value;
    const totalValue = group === 'secondary' && name === 'Força de Vontade' ? stats.willpower : group === 'secondary' && name === 'Essência' ? stats.essence : value;
    const canAdd = up <= maximum && totalValue + plus <= (group === 'secondary' && name === 'Força de Vontade' ? stats.willpowerMax : maximum)
      && (bonus ? solarBonus(adjust(plus)) <= 15 : up <= initialMax && spent + plus <= budget);
    return <ClassicRating key={name} name={name} value={totalValue} maximum={group === 'secondary' && name === 'Força de Vontade' ? stats.willpowerMax : maximum}
      help={consult(name)} add={!readOnly && canAdd ? () => update(adjust(plus)) : undefined}
      remove={!readOnly && own >= value - down && own > 0 ? () => update(adjust(down - value)) : undefined} />;
  }
  function chooseSkills(names: string[], selected: string[], change: (next: string[]) => void) {
    return <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">{names.map(name => <div key={name} className="flex items-center gap-1">
      <label className="flex items-center gap-2 min-w-0"><input type="checkbox" checked={selected.includes(name)}
        disabled={selected.length >= 5 && !selected.includes(name)} onChange={event => change(event.target.checked ? [...selected, name] : selected.filter(item => item !== name))} />{name}</label>{help(name)}
    </div>)}</div>;
  }
  function exportJson() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.download = `${c.name.trim() || 'personagem'}-${edition}.json`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function exportPdf() {
    setBusy(true);
    try {
      const { exportExaltedPdf } = await import('../lib/characterPdf');
      await exportExaltedPdf(c, format, themeId);
    } catch { setStatus('Não foi possível exportar o PDF.'); }
    finally { setBusy(false); }
  }

  return <main className="classic-creator" data-classic-game="mage">
    <ClassicHeader game="mage" title={exaltedTitles[edition]} navigationLabel="Etapas de Exalted" step={c.step} steps={steps}
      complete={c.complete} onBack={onBack} selectStep={step => update({ step })} />
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title">{steps[c.step]}</h2>
      {c.step > 0 && c.step < 5 && <label className="flex items-center gap-2"><input type="checkbox" checked={bonus}
        onChange={event => setBonus(event.target.checked)} /> Comprar com pontos de bônus · {solarBonus(c)} de 15 gastos</label>}
      {c.step === 0 && <>
        <ClassicIdentityField setting="exalted" kind="name" label="Nome do personagem" value={c.name} onChange={name => update({ name })} />
        {textField('player', 'Jogador')}
        <ClassicIdentityField setting="exalted" kind="concept" label="Conceito" value={c.concept} onChange={concept => update({ concept })} />
        <label>Casta Solar<select className={field} value={c.caste} onChange={event => {
          const next = event.target.value;
          update({ caste: next, casteSkills: [], supernal: '', favored: second ? c.favored.filter(name => !casteOptions(edition, next).includes(name)) : c.favored });
        }}><option value="">Selecione</option>{options(solarCastes)}</select></label>{help(c.caste)}
        {second && textField('motivation', 'Motivação')}
      </>}
      {c.step === 1 && <div className="classic-sheet-columns">{c.order.map((name, index) => {
        const names = exaltedAttributes[name as keyof typeof exaltedAttributes];
        return <section className="classic-group" key={name}><label>{['Primário', 'Secundário', 'Terciário'][index]} · {exaltedBudget[index]} pontos
          <select className={field} value={name} onChange={event => {
            const order = [...c.order], target = order.indexOf(event.target.value);
            [order[index], order[target]] = [order[target], order[index]];
            update({ order });
          }}>{options(Object.keys(exaltedAttributes))}</select></label>
          <p>{names.reduce((sum, item) => sum + (c.initial.attributes[item] ?? 0), 0)} de {exaltedBudget[index]} gastos</p>
          {names.map(attr => rating('attributes', attr, 5, 5, exaltedBudget[index], names))}
        </section>;
      })}</div>}
      {c.step === 2 && <>
        <section className="classic-group"><h3>Habilidades de Casta · {caste.length}/5</h3>
          {second ? <p>{caste.join(', ')}</p> : chooseSkills(casteOptions(edition, c.caste), c.casteSkills, casteSkills =>
            update({ casteSkills, favored: c.favored.filter(name => !casteSkills.includes(name)),
              supernal: casteSkills.includes(c.supernal === 'Artes Marciais' ? 'Briga' : c.supernal) ? c.supernal : '' }))}
        </section>
        <section className="classic-group"><h3>Habilidades Favorecidas · {c.favored.length}/5</h3>
          {chooseSkills(exaltedSkills(edition).filter(name => !caste.includes(name) && (second || name !== 'Artes Marciais')), c.favored, favored => update({ favored }))}
        </section>
        {!second && <label>Habilidade Superna<select className={field} value={c.supernal} onChange={event => update({ supernal: event.target.value })}>
          <option value="">Selecione</option>{options(caste.includes('Briga') ? [...caste, 'Artes Marciais'] : caste)}
        </select></label>}
        {!second && <form className="classic-group grid gap-2 sm:grid-cols-3" onSubmit={event => {
          event.preventDefault();
          const label = `${trackFamily} · ${trackName.trim()}`;
          if (!trackName.trim() || c.skillTracks.length >= 30 || c.skillTracks.some(name => name.toLocaleLowerCase('pt-BR') === label.toLocaleLowerCase('pt-BR'))) return;
          update({ skillTracks: [...c.skillTracks, label] });
          setTrackName('');
        }}>
          <label>Tipo de Habilidade<select className={field} value={trackFamily} onChange={event => setTrackFamily(event.target.value)}>
            <option>Ofícios</option><option>Artes Marciais</option></select></label>
          <label>{trackFamily === 'Ofícios' ? 'Área de ofício' : 'Estilo marcial'}<input required className={field} maxLength={120}
            value={trackName} list={trackFamily === 'Artes Marciais' ? 'solar-martial-styles' : undefined}
            onChange={event => setTrackName(event.target.value)} />
            {trackFamily === 'Artes Marciais' && <datalist id="solar-martial-styles">{martialStyles.map(style => <option key={style} value={style} />)}</datalist>}
          </label>
          <button className={button}>Adicionar Habilidade</button>
        </form>}
        <p>{sumRatings(c.initial.skills)} de 28 gastos</p>
        <div className="grid gap-2 md:grid-cols-2">{skills.map(name => rating('skills', name, 5, 3, 28))}</div>
        <section className="classic-group space-y-2"><h3>Especializações</h3>
          {c.specialties.map((item, index) => <div key={index} className="flex justify-between gap-2"><span>{item.skill} <em>{item.name}</em></span>
            <button className={button} onClick={() => update({ specialties: c.specialties.filter((_, i) => i !== index) })}>Remover</button></div>)}
          <label>Habilidade da especialização<select className={field} value={specialty.skill} onChange={event => setSpecialty({ ...specialty, skill: event.target.value })}>
            <option value="">Selecione</option>{options(skills.filter(name => solarRating(c, 'skills', name) > 0))}
          </select></label>
          <label>Especialização<input className={field} value={specialty.name} onChange={event => setSpecialty({ ...specialty, name: event.target.value })} /></label>
          <button className={button} disabled={!specialty.skill || !specialty.name.trim() || (bonus || second
            ? solarBonus({ ...c, specialties: [...c.specialties, { ...specialty, bonus: true }] }) > 15
            : c.specialties.filter(item => !item.bonus).length >= 4)} onClick={() => {
            update({ specialties: [...c.specialties, { ...specialty, name: specialty.name.trim(), bonus: bonus || second }] });
            setSpecialty({ name: '', skill: '' });
          }}>Adicionar especialização</button>
        </section>
      </>}
      {c.step === 3 && <>
        <section className="classic-group"><h3>{advantageTitle} · {sumRatings(c.initial.advantages)} de {second ? 7 : 10} gastos</h3>
          {!second && <p>Cura Exaltada {help('Cura Exaltada')}</p>}
          {advantages.map(name => rating('advantages', name, solarMerits[name] && !second ? Math.max(...solarMerits[name].dots) : 5,
            second ? 3 : 5, second ? 7 : 10, undefined, second ? undefined : solarMerits[name]?.dots))}
          {!second && <label>Outro Mérito aprovado pelo Narrador<input className={field} value={customMerit} onChange={event => setCustomMerit(event.target.value)} /></label>}
          {!second && customMerit.trim() && !advantages.includes(customMerit.trim()) && !Object.hasOwn(Object.prototype, customMerit.trim())
            && rating('advantages', customMerit.trim(), 5, 5, 10)}
        </section>
        {second && <section className="classic-group space-y-2"><h3>Virtudes · {sumRatings(c.initial.virtues)} de 5 gastos</h3>
          {exaltedVirtues.map(name => rating('virtues', name, 5, 4, 5))}
          <label>Virtude do Defeito<select className={field} value={c.flawVirtue} onChange={event => update({ flawVirtue: event.target.value })}>
            <option value="">Selecione</option>{options(exaltedVirtues)}</select></label>
          {textField('flaw', 'Defeito de Virtude')}
        </section>}
        {bonus && <section className="classic-group"><h3>Características secundárias</h3>
          {rating('secondary', 'Força de Vontade', 10, 0, 0)}
          {second && rating('secondary', 'Essência', 5, 0, 0)}
          {second && rating('secondary', 'Intimidades adicionais', 1, 0, 0)}
        </section>}
      </>}
      {c.step === 4 && <>
        <section className="classic-group space-y-2"><h3>Poderes · {c.charms.filter(item => !item.bonus).length} de {second ? 10 : 15} iniciais</h3>
          <p>O catálogo verifica os pré-requisitos dos Encantos listados. Para outros poderes, confira os requisitos no livro com o Narrador.</p>
          {c.charms.map((item, index) => <div key={index} className="flex justify-between gap-2">
            <span>{item.name} {help(item.name)} · {item.kind}{item.skill && ` · ${item.skill}`}{item.bonus && ' · Bônus'}</span>
            <button className={button} onClick={() => update({ charms: c.charms.filter((_, i) => i !== index) })}>Remover</button>
          </div>)}
          <label>Tipo de poder<select className={field} value={charm.kind} onChange={event => setCharm({ ...charm, kind: event.target.value as SolarCharm['kind'], skill: '' })}>
            {options(second ? solarCharmKinds.slice(0, 2) : solarCharmKinds)}</select></label>
          {charm.kind === 'Encanto' && <label>Encantos em consulta<select className={field} value={listedCharm?.name ?? ''} onChange={event => {
            const entry = solarCharms[edition].find(item => item.name === event.target.value);
            const requiredStyle = !second && entry?.style ? `Artes Marciais · ${entry.style}` : '';
            const craft = entry?.skill === 'Ofícios' ? skills.filter(name => solarTrackFamily(name) === 'Ofícios')
              .sort((a, b) => solarRating(c, 'skills', b) - solarRating(c, 'skills', a))[0] : undefined;
            const skill = !entry ? '' : requiredStyle
              ? skills.find(name => name.toLocaleLowerCase('pt-BR') === requiredStyle.toLocaleLowerCase('pt-BR')) ?? requiredStyle
              : craft ?? skills.find(name => solarTrackFamily(name) === entry.skill && solarRating(c, 'skills', name) > 0) ?? entry.skill;
            setCharm({ ...charm, name: entry?.name ?? '', skill, health: '' });
          }}><option value="">Informar pelo nome</option>{charmGroups.map(group => <optgroup label={group} key={group}>
            {options(solarCharms[edition].filter(item => (item.style ? `Artes Marciais · ${item.style}` : item.skill) === group).map(item => item.name))}
          </optgroup>)}</select></label>}
          {charm.kind === 'Feitiço' && (() => {
            const spellCatalog = second ? solarSorcerySpells2e : solarSorcerySpells;
            const selectedSpell = spellCatalog.find(item => item.name === charm.name);
            const selectedRef = !second && selectedSpell ? exaltedReference(c, selectedSpell.name) : undefined;
            return <>
              <label>Feitiços em consulta<select className={field}
                value={selectedSpell ? charm.name : ''}
                onChange={event => setCharm({ ...charm, name: event.target.value, skill: 'Ocultismo' })}>
                <option value="">Informar pelo nome</option>
                {spellCatalog.map(item => <option key={item.name} value={item.name}>{item.circle} · {item.name}</option>)}
              </select></label>
              {second && selectedSpell && 'text' in selectedSpell && <p className="text-sm text-gray-300"><strong>Círculo {selectedSpell.circle} · {selectedSpell.cost}:</strong> {selectedSpell.text}</p>}
              {!second && selectedSpell && selectedRef && <p className="whitespace-pre-line text-sm text-gray-300"><strong>Círculo {selectedSpell.circle} · {selectedSpell.cost}</strong>{'\n\n'}{selectedRef.text.split('\n\n').slice(1).join('\n\n')}</p>}
            </>;
          })()}
          {second && charm.kind === 'Encanto' && <details className="rounded border border-white/15 bg-black/20 p-3 text-sm">
            <summary className="cursor-pointer font-semibold">Excelências, Maestria Infinita e Fluxo de Essência (2ª edição)</summary>
            <div className="mt-2 space-y-1 text-gray-300">
              <p>Primeira Excelência (Essência Avassaladora): 1m/dado · Habilidade 1, Essência 1.</p>
              <p>Segunda Excelência (Essência Triunfante): 2m/sucesso · Habilidade 1, Essência 1.</p>
              <p>Terceira Excelência (Essência Ressurgente): 4m (rolar novamente) · Habilidade 1, Essência 1.</p>
              <p>Maestria Infinita: 2m+, 1 FV · Habilidade 4, Essência 3.</p>
              <p>Fluxo de Essência: Permanente (Excelências inatas) · Habilidade 5, Essência 4.</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Primeira Excelência', 'Segunda Excelência', 'Terceira Excelência', 'Maestria Infinita', 'Fluxo de Essência'].map(prefix => (
                  <button key={prefix} type="button" className={button}
                    onClick={() => setCharm({ ...charm, name: `${prefix}${charm.skill ? ` (${charm.skill})` : ''}` })}>
                    Usar {prefix}
                  </button>
                ))}
              </div>
            </div>
          </details>}
          <label>Nome do poder<input className={field} value={charm.name} onChange={event => setCharm({ ...charm, name: event.target.value })} /></label>
          {charm.name && help(charm.name)}
          {second && listedCharm?.name === solarOxBody && <label>Níveis de Vitalidade<select className={field} value={charm.health ?? ''} onChange={event => setCharm({ ...charm, health: event.target.value })}>
            <option value="">Selecione</option>{options(Object.keys(solarWoundChoices))}</select></label>}
          {!second && charm.name === solarMasterHorseman && <fieldset className="classic-group">
            <legend>Escolha três técnicas gratuitas. Cada técnica adicional custa um ponto de bônus.</legend>
            {solarHorsemanTechniques.map(name => <label key={name}>
              <input type="checkbox" checked={charm.techniques?.includes(name) ?? false} onChange={event =>
                setCharm({ ...charm, techniques: event.target.checked ? [...(charm.techniques ?? []), name] : charm.techniques?.filter(item => item !== name) })} /> {name}
            </label>)}
          </fieldset>}
          {charm.kind === 'Encanto' && <label>Habilidade do Encanto<select className={field} value={charm.skill} onChange={event => setCharm({ ...charm, skill: event.target.value })}>
            <option value="">Selecione</option>{options(skills.filter(name => solarRating(c, 'skills', name) > 0))}</select></label>}
          {charm.name && powerIssue && <p role="status">{powerIssue}</p>}
          <button className={button} disabled={!charm.name.trim() || !!powerIssue || (charm.kind === 'Encanto' && !charm.skill) || solarBonus(withCharm) > 15 || (!bonus && c.charms.filter(item => !item.bonus).length >= (second ? 10 : 15))}
            onClick={() => {
              update({ charms: withCharm.charms });
              setCharm({ ...charm, name: '', techniques: undefined });
            }}>Adicionar poder</button>
        </section>
        {solarInitiatedCircles(c).map(circle => {
          const initiation = c.sorcery[circle] ?? { spell: '', ritual: '' };
          const save = (patch: Partial<typeof initiation>) => update({ sorcery: { ...c.sorcery, [circle]: { ...initiation, ...patch } } });
          return <fieldset className="classic-group" key={circle}>
            <legend>Iniciação · Círculo {circle}</legend>
            <label>Feitiço de controle gratuito<input className={field} list={`solar-spells-${circle}`} value={initiation.spell}
              onChange={event => save({ spell: event.target.value })} /></label>
            {help(initiation.spell)}
            <datalist id={`solar-spells-${circle}`}>{solarSorcerySpells.filter(item => item.circle === circle)
              .map(item => <option key={item.name} value={item.name} />)}</datalist>
            <label>Ritual de moldagem<input className={field} value={initiation.ritual} onChange={event => save({ ritual: event.target.value })} /></label>
          </fieldset>;
        })}
        <section className="classic-group space-y-2"><h3>Intimidades</h3>
          {c.intimacies.map((item, index) => <div key={index} className="flex justify-between gap-2"><span>{item.text}{!second && ` · ${item.kind}, ${item.strength}, ${item.mood}`}</span>
            <button className={button} onClick={() => update({ intimacies: c.intimacies.filter((_, i) => i !== index) })}>Remover</button></div>)}
          <label>Intimidade<input className={field} value={intimacy.text} onChange={event => setIntimacy({ ...intimacy, text: event.target.value })} /></label>
          {!second && <div className="classic-sheet-columns">{([
            ['kind', 'Tipo', solarIntimacyKinds], ['strength', 'Intensidade', solarIntimacyStrengths], ['mood', 'Sentido', solarIntimacyMoods],
          ] as const).map(([key, label, names]) => <label key={key}>{label}<select className={field} value={intimacy[key]} onChange={event => setIntimacy({ ...intimacy, [key]: event.target.value })}>
            {options(names)}</select></label>)}</div>}
          <button className={button} disabled={!intimacy.text.trim()} onClick={() => {
            update({ intimacies: [...c.intimacies, { ...intimacy, text: intimacy.text.trim() }] });
            setIntimacy({ ...intimacy, text: '' });
          }}>Adicionar intimidade</button>
          {!second && textField('limit', 'Gatilho de Limite')}
        </section>
      </>}
      {c.step === 5 && <>
        <SheetIdentity fields={[["Nome", c.name], ["Jogador", c.player], ["Casta", c.caste, help(c.caste)], ["Conceito", c.concept], ["Motivação", c.motivation], ["Superna", c.supernal]]} />
        <SheetTraitColumns title="Atributos" groups={exaltedAttributes} render={name => <li key={name}>{rating('attributes', name, 5, 5, 0, undefined, undefined, true)}</li>} />
        <SheetTraitColumns title="Habilidades" groups={{ 'De Casta ou Favorecidas': skills.filter(name => solarDiscount(c, name)), Outras: skills.filter(name => !solarDiscount(c, name) && solarRating(c, 'skills', name)) }}
          render={name => <li key={name}>{rating('skills', name, 5, 5, 0, undefined, undefined, true)}
            <em>{c.specialties.filter(item => item.skill === name).map(item => item.name).join(', ')}</em></li>} />
        <SheetIdentity fields={[["Essência", stats.essence], ["Essência Pessoal", stats.personal], ["Essência Periférica", stats.peripheral], ["Força de Vontade", stats.willpower], ["Vitalidade", health.join(' · ')]]} />
        <SheetTraitColumns title="Vantagens" groups={{ [advantageTitle]: advantages.filter(name => solarRating(c, 'advantages', name)), ...(second ? { Virtudes: exaltedVirtues } : {}) }}
          render={name => <li key={name}>{rating(exaltedVirtues.includes(name) ? 'virtues' : 'advantages', name, 5, 5, 0, undefined, undefined, true)}</li>} />
        <h3>Poderes e Intimidades {help('Experiência')}</h3>
        {!second && solarExcellencies(c).length > 0 && <p>Excelências automáticas: {solarExcellencies(c).join(', ')}.</p>}
        <ul>{c.charms.map((item, index) => <li key={index}>{item.name} · {item.kind}{item.techniques?.length ? ` · ${item.techniques.join(', ')}` : ''}</li>)}</ul>
        {solarInitiatedCircles(c).map(circle => {
          const initiation = c.sorcery[circle];
          return initiation && <p key={circle}>Círculo {circle} · {initiation.spell} {help(initiation.spell)} · {initiation.ritual}</p>;
        })}
        <ul>{c.intimacies.map((item, index) => <li key={index}>{item.text}{!second && ` · ${item.strength}`}</li>)}</ul>
        {second ? <p>{c.flawVirtue} · {c.flaw}</p> : <p>{c.limit}</p>}
        {textField('notes', 'Anotações')}
        {issues.length > 0 && <ul className="list-disc pl-6">{issues.map(issue => <li key={issue}>{issue}</li>)}</ul>}
        <div className="flex flex-wrap gap-2">
          <button className={button} disabled={issues.length > 0 || c.complete} onClick={() => update({ complete: true })}>{c.complete ? 'Ficha concluída' : 'Concluir ficha'}</button>
          <button className={button} onClick={exportJson}>Exportar JSON</button>
          <PdfFormatSelect value={format} onChange={setFormat} />
          <button className={button} disabled={busy} onClick={exportPdf}>Exportar PDF</button>
        </div>
      </>}
      {status && <p role="status">{status}</p>}
    </section>
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(undefined)} />}
  </main>;
}
