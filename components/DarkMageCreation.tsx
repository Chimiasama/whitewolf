import { useTheme } from '../lib/theme';
import { ClassicIdentityField } from './ClassicIdentityField';
import React, { useState } from 'react';
import { historicalReference } from '../data/historicalReferences';
import { historicTraits } from '../data/historicalVampire';
import { m20Reference } from '../data/m20References';
import { ClassicHeader, ClassicRating, SheetIdentity, SheetTraitColumns, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ClassicChoice } from './ClassicChoice';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import {
  darkMageAttributes, darkMageSkills, darkMageBackgrounds, darkMageTitle, darkMageAura, darkMageQuintessence,
  darkMageCosts, darkMagePriorities, darkMageRating, darkMageNames, darkMageMax, darkMageBonusLeft,
  darkMageIssues, newDarkMage, parseDarkMage, societies, type DarkMage, type DarkMageCategory,
} from '../lib/darkMage';

const steps = ['Conceito', 'Atributos', 'Habilidades', 'Fundação e Pilares', 'Pontos de bônus', 'Revisão'];
const labels: Record<DarkMageCategory, string> = {
  attributes: 'Atributos', skills: 'Habilidades', backgrounds: 'Antecedentes', foundation: 'Fundação', pillars: 'Pilares', willpower: 'Força de Vontade',
};

export function DarkMageCreation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const [c, setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return parseDarkMage(JSON.parse(saved));
    } catch { /* The stored copy remains available for recovery. */ }
    return newDarkMage();
  });
  const [reference, setReference] = useState<ReferenceEntry>();
  const [status, setStatus] = useState('');
  const [format, setFormat] = useState<PdfRatingFormat>('dots');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [bonusGroup, setBonusGroup] = useState<DarkMageCategory>('attributes');
  const [specialtySkill, setSpecialtySkill] = useState('');
  const [specialtyName, setSpecialtyName] = useState('');
  const [traitKind, setTraitKind] = useState<'quality' | 'flaw'>('quality');
  const [traitName, setTraitName] = useState('');
  const catalog = historicTraits('darkMage', traitKind);
  const [traitCost, setTraitCost] = useState(1);
  const availableCosts = catalog.find(([name]) => name === traitName)?.slice(1) as number[] | undefined;
  const bonusLeft = darkMageBonusLeft(c);
  const issues = darkMageIssues(c);

  function update(patch: Partial<DarkMage>) {
    const next = { ...c, ...patch };
    setCharacter(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStatus(''); }
    catch { setStatus('Não foi possível salvar no navegador. Exporte o JSON para guardar uma cópia.'); }
  }
  function consult(name: string) {
    const entry = historicalReference('darkMage', name) ?? m20Reference(name);
    return () => setReference(entry);
  }
  function help(name: string) { return <ReferenceButton title={name} open={consult(name)} />; }
  function fieldFor(key: 'name' | 'player' | 'concept' | 'nature' | 'demeanor' | 'age', name: string) {
    if (key === 'name' || key === 'concept') return <ClassicIdentityField setting="darkMage" kind={key}
      label={name} value={c[key]} onChange={value => update({[key]:value})} />;
    return <label>{name}<input className={field} maxLength={4000} value={c[key]} onChange={event => update({ [key]: event.target.value })} /></label>;
  }
  function allocate(group: 'attributes' | 'skills' | 'pillars' | 'backgrounds', names: readonly string[], budget: number) {
    const spent = names.reduce((sum, name) => sum + (c[group][name] ?? 0), 0);
    return <><p role="status">{spent} de {budget} gastos</p>{names.map(name => {
      const owned = c[group][name] ?? 0;
      const value = darkMageRating(c, group, name);
      const adjust = (delta: number) => update({ [group]: { ...c[group], [name]: owned + delta } });
      return <ClassicRating key={name} name={name} value={value} maximum={group === 'pillars' ? 3 : 5} help={consult(name)}
        add={spent < budget && value < darkMageMax(group) && (group !== 'skills' || owned < 3) ? () => adjust(1) : undefined}
        remove={owned > 0 ? () => adjust(-1) : undefined} />;
    })}</>;
  }
  function priorities(group: 'attributes' | 'skills') {
    const groups: Record<string, readonly string[]> = group === 'attributes' ? darkMageAttributes : darkMageSkills;
    return <div className="classic-sheet-columns">{c.order[group].map((name, index) => <section className="classic-group" key={name}>
      <label>{['Primário', 'Secundário', 'Terciário'][index]} · {darkMagePriorities[group][index]} pontos
        <select className={field} value={name} onChange={event => {
          const order = [...c.order[group]];
          const other = order.indexOf(event.target.value);
          [order[index], order[other]] = [order[other], order[index]];
          update({ order: { ...c.order, [group]: order } });
        }}>{Object.keys(groups).map(option => <option key={option}>{option}</option>)}</select>
      </label>
      {allocate(group, groups[name], darkMagePriorities[group][index])}
    </section>)}</div>;
  }

  function exportJson() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${c.name.trim() || 'personagem'}-darkMage.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="classic-creator" data-classic-game="mage">
    <ClassicHeader game="mage" title={darkMageTitle} navigationLabel="Etapas de Mago: Idade das Trevas" step={c.step} steps={steps}
      complete={c.complete} onBack={onBack} selectStep={step => update({ step })} />
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title">{c.complete ? c.name : steps[c.step]}</h2>
      {!c.complete && c.step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {fieldFor('name', 'Nome')}{fieldFor('player', 'Jogador')}{fieldFor('concept', 'Conceito')}
          <ClassicChoice label="Sociedade" value={c.society} options={Object.keys(societies)} help={help}
            onChange={society => { if (society !== c.society) update({ society, pillars: {}, naturalPillar: '', bonus: { ...c.bonus, pillars: {}, foundation: {} } }); }} />
          {fieldFor('nature', 'Natureza')}{fieldFor('demeanor', 'Comportamento')}{fieldFor('age', 'Idade')}
        </div>
        <ClassicIdentityField setting="darkMage" kind="notes" label="História e anotações" value={c.notes}
          onChange={notes => update({notes})} multiline />
      </>}
      {!c.complete && c.step === 1 && priorities('attributes')}
      {!c.complete && c.step === 2 && priorities('skills')}
      {!c.complete && c.step === 3 && <>
        <h3>Fundação {help('Fundação')}</h3>
        <p>{darkMageNames(c, 'foundation')[0] || 'Escolha a Sociedade'} · 1 ponto inicial</p>
        <h3>Pilares</h3>{allocate('pillars', darkMageNames(c, 'pillars'), 3)}
        <h3>Antecedentes</h3>{allocate('backgrounds', darkMageBackgrounds, 5)}
      </>}
      {!c.complete && c.step === 4 && <>
        <p role="status">Saldo de bônus · {bonusLeft} / 15</p>
        <label>Comprar pontos<select className={field} value={bonusGroup} onChange={event => setBonusGroup(event.target.value as DarkMageCategory)}>
          {(Object.keys(darkMageCosts) as DarkMageCategory[]).map(group => <option key={group} value={group}>{labels[group]} · {darkMageCosts[group]} por ponto</option>)}
        </select></label>
        {darkMageNames(c, bonusGroup).map(name => {
          const current = c.bonus[bonusGroup]?.[name] ?? 0;
          const value = darkMageRating(c, bonusGroup, name);
          const adjust = (delta: number) => update({ bonus: { ...c.bonus, [bonusGroup]: { ...c.bonus[bonusGroup], [name]: current + delta } } });
          return <ClassicRating key={name} name={name} value={value} maximum={darkMageMax(bonusGroup)} help={consult(name)}
            add={value < darkMageMax(bonusGroup) && bonusLeft >= darkMageCosts[bonusGroup] ? () => adjust(1) : undefined}
            remove={current > 0 ? () => adjust(-1) : undefined} />;
        })}
        <details className="classic-group"><summary>Especializações</summary>
          <label>Habilidade<select className={field} value={specialtySkill} onChange={event => setSpecialtySkill(event.target.value)}>
            <option value="">Escolha</option>{darkMageNames(c, 'skills').filter(name => darkMageRating(c, 'skills', name)).map(name => <option key={name}>{name}</option>)}
          </select></label>
          <label>Especialização<input className={field} maxLength={4000} value={specialtyName} onChange={event => setSpecialtyName(event.target.value)} /></label>
          <button type="button" className={button} disabled={bonusLeft < 1 || !specialtySkill || !specialtyName.trim() || !darkMageRating(c, 'skills', specialtySkill) || c.specialties.length >= 15 ||
            c.specialties.filter(item => item.skill === specialtySkill).length >= 3 || c.specialties.some(item => item.skill === specialtySkill && item.name.toLowerCase() === specialtyName.trim().toLowerCase())}
            onClick={() => { update({ specialties: [...c.specialties, { skill: specialtySkill, name: specialtyName.trim() }] }); setSpecialtyName(''); }}>Adicionar especialização · 1 bônus</button>
          {c.specialties.map((item, index) => <p key={index}>{item.skill} · <em>{item.name}</em> <button type="button" className={button}
            onClick={() => update({ specialties: c.specialties.filter((_, at) => at !== index) })}>Remover {item.name}</button></p>)}
        </details>
        <details className="classic-group"><summary>Qualidades e Defeitos</summary>
          <label>Tipo<select className={field} value={traitKind} onChange={event => { setTraitKind(event.target.value as typeof traitKind); setTraitName(''); }}>
            <option value="quality">Qualidade</option><option value="flaw">Defeito</option>
          </select></label>
          <ClassicChoice label="Característica" value={traitName} options={catalog.filter(([name]) => !c.traits.some(item => item.name === name)).map(([name]) => name)}
            onChange={name => { setTraitName(name); setTraitCost(catalog.find(([key]) => key === name)?.[1] ?? 1); }} help={help} />
          {!!availableCosts && <label>Custo<select className={field} value={traitCost} onChange={event => setTraitCost(Number(event.target.value))}>{availableCosts.map(n => <option key={n}>{n}</option>)}</select></label>}
          <button type="button" className={button} disabled={!availableCosts?.includes(traitCost) || c.traits.some(item => item.name === traitName) ||
            (traitKind === 'quality' ? bonusLeft < traitCost : c.traits.filter(t => t.kind === 'flaw').reduce((sum, t) => sum + t.cost, 0) + traitCost > 7)}
            onClick={() => { update({ traits: [...c.traits, { kind: traitKind, name: traitName, cost: traitCost }] }); setTraitName(''); }}>Adicionar</button>
          {c.traits.some(item => item.name === 'Pilar Natural') && <ClassicChoice label="Pilar Natural" value={c.naturalPillar}
            options={darkMageNames(c, 'pillars')} onChange={naturalPillar => update({ naturalPillar })} help={help} />}
          {c.traits.map((item, index) => <p key={item.name}>{item.name} · {item.cost} {help(item.name)} <button type="button" className={button}
            onClick={() => update({ traits: c.traits.filter((_, at) => at !== index) })}>Remover {item.name}</button></p>)}
        </details>
      </>}
      {(c.complete || c.step === 5) && <>
        <SheetIdentity fields={[
          ['Jogador', c.player], ['Conceito', c.concept], ['Sociedade', c.society, help(c.society)], ['Natureza', c.nature], ['Comportamento', c.demeanor],
          ['Fundação', darkMageNames(c, 'foundation').map(name => `${name} · ${darkMageRating(c, 'foundation', name)}`).join(''), help('Fundação')],
          ['Pilar Natural', c.traits.some(item => item.name === 'Pilar Natural') ? c.naturalPillar : ''],
          ['Aura', darkMageAura(c) ? `±${darkMageAura(c)}` : 0],
          ['Força de Vontade', darkMageRating(c, 'willpower', 'Força de Vontade')], ['Quintessência inicial', darkMageQuintessence(c), help('Quintessência')],
        ]} />
        {(['attributes', 'skills'] as const).map(group => <SheetTraitColumns key={group} title={labels[group]} groups={group === 'attributes' ? darkMageAttributes : darkMageSkills}
          render={name => (group === 'attributes' || darkMageRating(c, group, name) > 0) && <li key={name}>{name} · {darkMageRating(c, group, name)}
            {' '}<em>{c.specialties.filter(item => item.skill === name).map(item => item.name).join(', ')}</em> {help(name)}</li>} />)}
        {(['pillars', 'backgrounds'] as const).map(group => <section key={group} className="classic-summary-card"><h3>{labels[group]}</h3><ul>
          {darkMageNames(c, group).filter(name => darkMageRating(c, group, name)).map(name => <li key={name}>{name} · {darkMageRating(c, group, name)} {help(name)}</li>)}
        </ul></section>)}
        {c.traits.map(item => <p key={item.name}>{item.name} · {item.cost} {help(item.name)}</p>)}
        {c.notes && <p className="whitespace-pre-wrap">{c.notes}</p>}
        <details><summary>Tabela de experiência</summary>{help('Experiência')}{c.traits.some(item => item.name === 'Pilar Natural') && <p>{c.naturalPillar} · 8 XP para aprender, nível atual × 5 para evoluir.</p>}</details>
        {!c.complete && issues.length > 0 && <ul>{issues.map(issue => <li key={issue}>{issue}</li>)}</ul>}
        {c.complete ? <button type="button" className={button} onClick={() => update({ complete: false })}>Editar criação</button> :
          <button type="button" className={button} disabled={issues.length > 0} onClick={() => update({ complete: true })}>Finalizar ficha</button>}
      </>}
    </section>
    <footer className="classic-footer">
      {!c.complete && c.step > 0 && <button type="button" className={button} onClick={() => update({ step: c.step - 1 })}>Etapa anterior</button>}
      {!c.complete && c.step < 5 && <button type="button" className={button} onClick={() => update({ step: c.step + 1 })}>Próxima etapa</button>}
      <button type="button" className={button} onClick={exportJson}>Exportar ficha JSON</button>
      {c.complete && <><PdfFormatSelect value={format} onChange={setFormat} disabled={pdfBusy} />
        <button type="button" className={button} disabled={pdfBusy} onClick={async () => {
          setPdfBusy(true);
          try { const { exportDarkMagePdf } = await import('../lib/characterPdf'); await exportDarkMagePdf(c, format, themeId); }
          catch { setStatus('Não foi possível exportar o PDF.'); }
          finally { setPdfBusy(false); }
        }}>{pdfBusy ? 'Gerando PDF…' : 'Salvar PDF'}</button></>}
    </footer>
    {status && <p role="status">{status}</p>}
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(undefined)} />}
  </main>;
}
