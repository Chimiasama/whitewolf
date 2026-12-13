import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicIdentityField } from './ClassicIdentityField';
import React, { useEffect, useState } from 'react';
import { ClassicHeader, ClassicMarkers, ClassicRating, SheetIdentity, SheetTraitColumns } from './ClassicSheetUI';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { orientReference } from '../data/orientReferences';
import { changeOrientRating, demonFeatures, nativeTraits, newOrient, orientAttributes, orientBackgrounds, orientBalance, orientBonusLeft, orientCatalog, orientChoices, orientCost, orientFixedPools, orientHealthTrack, orientIssues, orientPool, orientPowers, orientRating, orientSkills, orientTitle, orientXp, parseOrient, type OrientCharacter, type OrientGroup, type OrientTrait } from '../lib/orient';

const steps = ['Identificação', 'Atributos', 'Habilidades', 'Vantagens', 'Pontos de bônus'];
const choiceLabels = { direction: 'Direção', dharma: 'Darma', nature: 'Natureza Hun', demeanor: 'Comportamento', poNature: 'Natureza P’o' };
const groupLabels: Record<OrientGroup, string> = { attributes: 'Atributos', skills: 'Habilidades', powers: 'Disciplinas', backgrounds: 'Antecedentes', chi: 'Virtudes do Chi', soul: 'Virtudes da Alma e Força de Vontade' };
const fixedTraits = Object.entries(nativeTraits).flatMap(([kind, entries]) =>
  Object.entries(entries).map(([name, cost]) => ({ kind: kind as OrientTrait['kind'], name, cost })));

export function OrientCreation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const [c, setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? parseOrient(JSON.parse(saved)) : newOrient();
    } catch { return newOrient(); }
  });
  const [reference, setReference] = useState<ReferenceEntry>();
  const [pdfState, setPdfState] = useState<'idle' | 'exporting' | 'error'>('idle');
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  async function exportPdf() {
    setPdfState('exporting');
    try {
      const { exportOrientPdf } = await import('../lib/characterPdf');
      await exportOrientPdf(c, pdfFormat);
      setPdfState('idle');
    } catch {
      setPdfState('error');
    }
  }

  const [attempted, setAttempted] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [trait, setTrait] = useState<OrientTrait>({ name: '', cost: 1, kind: 'quality' });
  const [rite, setRite] = useState({ name: '', level: 1 });
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(c)); }
    catch { setStorageError(true); }
  }, [c, storageKey]);

  const update = (patch: Partial<OrientCharacter>) => setCharacter(previous => ({ ...previous, ...patch }));
  function help(name: string) {
    const entry = orientReference(name);
    return entry ? () => setReference(entry) : undefined;
  }
  function referenceButton(name: string) {
    const open = help(name);
    return open && <ReferenceButton title={name} open={open} />;
  }
  function textField(key: 'name' | 'concept' | 'court' | 'wu', label: string) {
    if (key === 'name' || key === 'concept') return <ClassicIdentityField setting="orient" kind={key}
      label={label} value={c[key]} maxLength={120} onChange={value => update({ [key]: value })} />;
    return <label className="grid gap-1">{label}<input className="classic-field" maxLength={120} value={c[key]} onChange={event => update({ [key]: event.target.value })} /></label>;
  }
  function choice(key: keyof typeof orientChoices) {
    return <details key={key} className="classic-summary-card">
      <summary className="cursor-pointer">{choiceLabels[key]} · {c[key] || 'Escolher'}</summary>
      <div role="group" aria-label={choiceLabels[key]} className="mt-3 grid gap-2">
        {orientChoices[key].map(name => <div key={name} className="flex items-center gap-2">
          <button type="button" className="classic-button flex-1 text-left" aria-pressed={c[key] === name} onClick={event => {
            update({ [key]: name });
            event.currentTarget.closest('details')?.removeAttribute('open');
          }}>{name}</button>{referenceButton(name)}
        </div>)}
      </div>
    </details>;
  }
  function row(group: OrientGroup, name: string, pool: 'base' | 'bonus') {
    const add = changeOrientRating(c, pool, group, name, 1);
    const remove = changeOrientRating(c, pool, group, name, -1);
    return <ClassicRating key={name} name={name} value={orientRating(c, group, name)} maximum={group === 'chi' || group === 'soul' ? 10 : 5}
      marker={group === 'chi' ? 'blood' : 'dot'} help={help(name)} add={add ? () => setCharacter(add) : undefined} remove={remove ? () => setCharacter(remove) : undefined} />;
  }
  function groupedAllocation(group: 'attributes' | 'skills') {
    const key = group === 'attributes' ? 'attributeOrder' : 'skillOrder';
    const entries = Object.entries(group === 'attributes' ? orientAttributes : orientSkills);
    return <>
      <div className="grid gap-3 sm:grid-cols-3">{['Primário', 'Secundário', 'Terciário'].map((label, index) =>
        <label key={label} className="grid gap-1">{label}<select className="classic-field" disabled={index > c[key].length || Object.values(c.base[group]).some(Boolean)}
          value={c[key][index] ?? ''} onChange={event => update({ [key]: [...c[key].slice(0, index), ...(event.target.value ? [event.target.value] : [])] })}>
          <option value="">Escolher</option>{entries.filter(([name]) => !c[key].slice(0, index).includes(name)).map(([name]) => <option key={name}>{name}</option>)}
        </select></label>)}</div>
      {Object.values(c.base[group]).some(Boolean) && <button type="button" className="classic-button" onClick={() => {
        const next = { ...c, [key]: [], base: { ...c.base, [group]: {} } };
        if (!orientIssues(next).length) setCharacter(next);
      }}>Redistribuir {groupLabels[group].toLowerCase()}</button>}
      <div className="grid gap-3 md:grid-cols-3">{entries.map(([label, names]) => {
        const { used, limit } = orientPool(c, group, label, names);
        return <section key={label} className="classic-summary-card"><h3>{label}</h3><p className="classic-budget" role="status"><strong>{used} de {limit} gastos</strong><span>{limit - used} disponíveis</span></p>{names.map(name => row(group, name, 'base'))}</section>;
      })}</div>
      {group === 'skills' && orientRating(c, 'skills', 'Artes Marciais') > 0 && martialStyle()}
    </>;
  }
  function martialStyle() {
    return <label className="grid gap-1">Estilo de Artes Marciais<select className="classic-field" value={c.martialStyle} onChange={event => update({ martialStyle: event.target.value })}>
      <option value="">Escolher</option><option>Duro</option><option>Suave</option>
    </select></label>;
  }
  function demonForm() {
    const limit = orientRating(c, 'powers', 'Shintai Demoníaco');
    if (!limit) return null;
    return <section className="classic-summary-card grid gap-2">
      <h3>Forma demoníaca · {c.demonForm.length}/{limit}</h3>
      <div className="flex flex-wrap gap-2">{Object.entries(demonFeatures).map(([name, maximum]) => {
        const count = c.demonForm.filter(feature => feature === name).length;
        return <div key={name} className="flex items-center gap-1">
          <button className="classic-button" disabled={count >= maximum || c.demonForm.length >= limit || (name === 'Ferrão de Escorpião' && !c.demonForm.includes('Cauda'))} onClick={() => update({ demonForm: [...c.demonForm, name] })}>{name}{count > 0 && ` · ${count}`}</button>
          {referenceButton(name)}
          {count > 0 && <button className="classic-button" aria-label={`Remover ${name}`} disabled={name === 'Cauda' && c.demonForm.includes('Ferrão de Escorpião')} onClick={() => update({ demonForm: c.demonForm.filter((_, index) => index !== c.demonForm.indexOf(name)) })}>−</button>}
        </div>;
      })}</div>
    </section>;
  }
  function changeTraits(traits: OrientTrait[]) {
    const next = { ...c, traits };
    if (!orientIssues(next).length) setCharacter(next);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${c.name.trim() || 'personagem'}-oriente.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const issues = attempted ? orientIssues(c, true) : [];
  const sheetRow = (group: OrientGroup) => (name: string) => {
    const value = orientRating(c, group, name);
    return value > 0 ? <li key={name} className="flex flex-wrap items-center gap-2"><span>{name}</span>{referenceButton(name)}<ClassicMarkers value={value} maximum={group === 'chi' || group === 'soul' ? 10 : 5} /><span>{value}</span></li> : null;
  };
  return <main className="classic-creator" data-classic-game="vampire">
    <ClassicHeader game="vampire" title={orientTitle} navigationLabel="Etapas de Vampiros do Oriente" steps={steps} step={c.step} complete={c.complete} onBack={onBack} selectStep={step => update({ step })} />
    {storageError && <p role="alert">Não foi possível salvar no dispositivo. Exporte a ficha em JSON.</p>}
    <div className="classic-panel grid gap-4">
      {c.complete ? <>
        <h2 className="text-2xl">{c.name}</h2>
        <SheetIdentity fields={[
          ['Conceito', c.concept], ['Corte', c.court], ['Wu', c.wu], ['Equilíbrio do Chi', orientBalance(c)],
          ...Object.entries(choiceLabels).map(([key, label]) => {
            const value = c[key as keyof typeof choiceLabels];
            return [label, value, referenceButton(value)] as const;
          }),
          ['Nível de Darma', 1], ['Estilo de Artes Marciais', orientRating(c, 'skills', 'Artes Marciais') ? c.martialStyle : ''],
        ]} />
        <SheetTraitColumns title="Atributos" groups={orientAttributes} render={sheetRow('attributes')} />
        <SheetTraitColumns title="Habilidades" groups={orientSkills} render={sheetRow('skills')} />
        <SheetTraitColumns title="Disciplinas" groups={orientPowers} render={sheetRow('powers')} />
        <section className="classic-summary-card"><h3>Vantagens</h3>
          <ul>{orientBackgrounds.map(sheetRow('backgrounds'))}{orientCatalog.chi.map(sheetRow('chi'))}{orientCatalog.soul.map(sheetRow('soul'))}</ul>
          <p>Chi inicial · Yin {orientRating(c, 'chi', 'Yin')} · Yang {orientRating(c, 'chi', 'Yang')}</p>
          <p>Vitalidade · {orientHealthTrack(c).length}</p>
          {orientHealthTrack(c, true).length > orientHealthTrack(c).length &&
            <p>Vitalidade na forma demoníaca · {orientHealthTrack(c, true).length} (três níveis Escoriado adicionais)</p>}
          {c.demonForm.length > 0 && <><h4>Forma demoníaca</h4><ul>{c.demonForm.map((name, index) => <li key={index}>{name} {referenceButton(name)}</li>)}</ul></>}
          {c.rites.length > 0 && <ul>{c.rites.map((item, i) => <li key={i}>{item.name} · Nível {item.level}{referenceButton(item.name)}</li>)}</ul>}
          {c.traits.length > 0 && <ul>{c.traits.map(item => <li key={item.name}>{item.kind === 'quality' ? 'Qualidade' : 'Defeito'} · {item.name} ({item.cost}) {referenceButton(item.name)}</li>)}</ul>}
        </section>
        <details className="classic-summary-card"><summary>Custos de experiência</summary>
          <dl className="grid gap-2 sm:grid-cols-2">{orientXp.map(([label, cost]) => <div key={label}><dt>{label}</dt><dd>{cost}</dd></div>)}</dl>
          <p>O Darma avança por acontecimentos e testes da crônica.</p>
        </details>
        {c.notes && <section className="classic-summary-card whitespace-pre-wrap"><h3>Anotações</h3>{c.notes}</section>}
        <div className="flex flex-wrap gap-2"><button className="classic-button" onClick={() => update({ complete: false })}>Editar criação</button><button className="classic-button" onClick={download}>Exportar JSON</button><PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfState === 'exporting'} /><button className="classic-button classic-primary" onClick={exportPdf} disabled={pdfState === 'exporting'}>{pdfState === 'exporting' ? 'Gerando PDF…' : 'Exportar PDF'}</button></div>
        {pdfState === 'error' && <p role="alert">Não foi possível gerar o PDF. Tente novamente.</p>}
      </> : <>
        <h2 className="text-xl">{steps[c.step]}</h2>
        {c.step === 0 && <>
          <div className="grid gap-3 sm:grid-cols-2">{textField('name', 'Nome')}{textField('concept', 'Conceito')}{textField('court', 'Corte')}{textField('wu', 'Wu')}</div>
          {Object.keys(choiceLabels).map(key => choice(key as keyof typeof choiceLabels))}
          <label className="grid gap-1">Anotações<textarea className="classic-field" maxLength={4000} value={c.notes} onChange={event => update({ notes: event.target.value })} /></label>
        </>}
        {c.step === 1 && groupedAllocation('attributes')}
        {c.step === 2 && groupedAllocation('skills')}
        {c.step === 3 && <>
          <p>Reserve um ponto inicial de Disciplina para uma Arte Demoníaca. Darma inicial 1.</p>
          {orientFixedPools.filter(([group]) => group !== 'soul').map(([group, limit, label]) => <section key={group} className="classic-summary-card">
            <h3>{label} · {Object.values(c.base[group] as Record<string, number>).reduce((total, value) => total + value, 0)}/{limit}</h3>
            {group === 'powers' ? Object.entries(orientPowers).map(([family, names]) => <details key={family}><summary>{family}</summary>{names.map(n => row(group, n, 'base'))}</details>) :
              orientCatalog[group].map(name => row(group, name, 'base'))}
          </section>)}
          {demonForm()}
          <p>Equilíbrio atual · {orientBalance(c)}</p>
          {orientRating(c, 'backgrounds', 'Ritos') > 0 && <section className="classic-summary-card grid gap-2"><h3>Ritos iniciais {referenceButton('Ritos')}</h3>
            {c.rites.map((item, index) => <div key={index}>{item.name} · Nível {item.level} <button className="classic-button" onClick={() => update({ rites: c.rites.filter((_, i) => i !== index) })}>Remover</button></div>)}
            <label>Nome do rito <input className="classic-field" maxLength={120} value={rite.name} onChange={event => setRite({ ...rite, name: event.target.value })} /></label>
            <label>Nível do rito <select className="classic-field" value={rite.level} onChange={event => setRite({ ...rite, level: +event.target.value })}>{[1, 2, 3].map(level => <option key={level}>{level}</option>)}</select></label>
            <button className="classic-button" disabled={!rite.name.trim() || orientIssues({ ...c, rites: [...c.rites, rite] }).length > 0} onClick={() => { update({ rites: [...c.rites, rite] }); setRite({ name: '', level: 1 }); }}>Adicionar rito</button>
          </section>}
        </>}
        {c.step === 4 && <>
          <p aria-live="polite">Pontos de bônus disponíveis · {orientBonusLeft(c)}</p>
          <p>Força de Vontade inicial · {orientRating(c, 'soul', 'Força de Vontade')} (mínimo 5)</p>
          {(['soul', 'chi', 'attributes', 'skills', 'powers', 'backgrounds'] as const).map(group =>
            <details key={group} className="classic-summary-card" open={group === 'soul' ? true : undefined}>
              <summary>{groupLabels[group]}</summary>
              {orientCatalog[group].map(name => <div key={name}><small>{orientCost(group, name)} de bônus por ponto</small>{row(group, name, 'bonus')}</div>)}
            </details>)}
          {orientRating(c, 'skills', 'Artes Marciais') > 0 && martialStyle()}
          {demonForm()}
          <details className="classic-summary-card"><summary>Qualidades e Defeitos</summary>
            {fixedTraits.map(item => <div key={item.name} className="flex items-center gap-2"><button className="classic-button" disabled={!c.traits.some(t => t.name === item.name) && orientIssues({ ...c, traits: [...c.traits, item] }).length > 0}
              aria-pressed={c.traits.some(t => t.name === item.name)} onClick={() => changeTraits(c.traits.some(t => t.name === item.name) ? c.traits.filter(t => t.name !== item.name) : [...c.traits, item])}>
              {item.name} ({item.kind === 'quality' ? '−' : '+'}{item.cost})</button>{referenceButton(item.name)}</div>)}
            {c.traits.map(item => <p key={item.name}>{item.name} <button className="classic-button" disabled={orientIssues({ ...c, traits: c.traits.filter(t => t.name !== item.name) }).length > 0} onClick={() => changeTraits(c.traits.filter(t => t.name !== item.name))}>Remover</button></p>)}
            <div className="grid gap-2 sm:grid-cols-3">
              <label>Tipo <select className="classic-field" value={trait.kind} onChange={event => setTrait({ ...trait, kind: event.target.value as OrientTrait['kind'] })}><option value="quality">Qualidade</option><option value="flaw">Defeito</option></select></label>
              <label>Nome <input className="classic-field" maxLength={120} value={trait.name} onChange={event => setTrait({ ...trait, name: event.target.value })} /></label>
              <label>Valor <select className="classic-field" value={trait.cost} onChange={event => setTrait({ ...trait, cost: +event.target.value })}>{[1,2,3,4,5,6,7].map(cost => <option key={cost}>{cost}</option>)}</select></label>
            </div>
            <button className="classic-button" disabled={!trait.name.trim() || c.traits.length >= 22 || [...fixedTraits, ...c.traits].some(t => t.name.toLowerCase() === trait.name.trim().toLowerCase()) || orientIssues({ ...c, traits: [...c.traits, trait] }).length > 0}
              onClick={() => { changeTraits([...c.traits, { ...trait, name: trait.name.trim() }]); setTrait({ ...trait, name: '' }); }}>Adicionar traço da crônica</button>
          </details>
        </>}
        {issues.length > 0 && <ul role="alert" className="classic-summary-card">{issues.map(issue => <li key={issue}>{issue}</li>)}</ul>}
        <div className="flex flex-wrap gap-2">
          {c.step > 0 && <button className="classic-button" onClick={() => update({ step: c.step - 1 })}>Anterior</button>}
          {c.step < steps.length - 1 ? <button className="classic-button" onClick={() => update({ step: c.step + 1 })}>Próximo</button> :
            <button className="classic-button" onClick={() => { setAttempted(true); if (!orientIssues(c, true).length) update({ complete: true }); }}>Finalizar personagem</button>}
          <button className="classic-button" onClick={download}>Exportar JSON</button>
        </div>
      </>}
    </div>
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(undefined)} />}
  </main>;
}
