import React, { useState } from 'react';
import { Input } from './ui/Input';
import { nextChoice } from '../lib/randomChoice';
import { fnGenerateName } from '../lib/generators';
import { ClassicSpecialtyField } from './ClassicSpecialtyField';
import { ClassicChoice } from './ClassicChoice';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { ClassicHeader, ClassicMarkers, ClassicRating, SheetIdentity, SheetTraitColumns, classicButton as button, classicField as field } from './ClassicSheetUI';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import {
  anxietyLabel, arcLabel, bondTotal, bonusCost, bonusRemaining, bonusStep, canChooseInitiated, creationLimit, initialLimit,
  newWraith, parseWraith, shadowRemaining, splitStatus, wraithBooks, wraithBudgets, wraithGroups, wraithIssues, wraithKnownArts,
  wraithLabels, wraithNames, wraithPathos, wraithReference, wraithSum, wraithTrait, wraithWillpower, wraithXp,
  type Wraith, type WraithBonus,
} from '../lib/wraith';
import { wraithTitles, type WraithEdition } from '../lib/wraithEditions';

const steps = ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Pontos de Bônus', 'Sombra', 'Ficha'];
const concepts = [
  'Arquivista que encontrou o próprio nome no livro dos mortos',
  'Mensageira que atravessa a Tempestade para proteger um Grilhão',
  'Músico que quer terminar a partitura que deixou em vida',
  'Investigadora que desconfia das circunstâncias da própria morte',
  'Mecânico que se recusa a abandonar a oficina da família',
  'Professora que tenta orientar uma antiga aluna nas Terras da Pele',
];
const priorityNames = ['Primária', 'Secundária', 'Terciária'];
const traitGroups = ['attributes', 'skills', 'arcs', 'backgrounds'] as const;
const bonusGroups = [...traitGroups, 'passions', 'fetters', 'willpower', 'pathos', 'basic'] as const;
type TraitGroup = typeof traitGroups[number];
type Bond = Wraith['passions'][number];
type XpPurchase = Extract<Wraith['xp'][number], { group: string }>;

function setRating(ratings: Record<string, number>, name: string, value: number) {
  const next = { ...ratings };
  if (value) next[name] = value;
  else delete next[name];
  return next;
}

export function WraithCreation({ edition, storageKey, onBack }: { edition: WraithEdition; storageKey: string; onBack: () => void }) {
  const [c, setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = parseWraith(JSON.parse(saved));
        if (parsed.edition === edition) return parsed;
      }
    } catch { /* A corrupt save should not prevent opening the creator. */ }
    return newWraith(edition);
  });
  const [reference, setReference] = useState<ReferenceEntry>();
  const [bonusGroup, setBonusGroup] = useState<WraithBonus>('attributes');
  const [status, setStatus] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [shadowBonus, setShadowBonus] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [award, setAward] = useState(1);
  const [note, setNote] = useState('');
  const [referenceArc, setReferenceArc] = useState('');
  const [xpGroup, setXpGroup] = useState<XpPurchase['group']>('attributes');
  const [xpName, setXpName] = useState('');
  const [discount, setDiscount] = useState(0);
  const [xpInitiated, setXpInitiated] = useState('');
  const book = wraithBooks[edition];
  const groups = wraithGroups(edition);
  const progress = wraithXp(c);
  const knownArts = wraithKnownArts(c, progress);
  const remaining = bonusRemaining(c);
  const issues = wraithIssues(c);
  const shadow = c.shadow;
  const shadowBalance = shadowRemaining(c);
  const last = steps.length - 1;

  function update(patch: Partial<Wraith>) {
    const next = { ...c, ...patch };

    next.initiated = next.initiated.filter(ref => book.arcanoi.some(arc => arc.arts.some(art => art.ref === ref &&
      wraithTrait(next, 'arcs', arc.name) >= art.level && canChooseInitiated(next, arc.name, art.level))));
    setCharacter(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus('');
    } catch { setStatus('Não foi possível salvar no navegador. Exporte o JSON para guardar a ficha.'); }
  }
  function consult(name: string) {
    const entry = wraithReference(edition, name);
    return entry ? () => setReference(entry) : undefined;
  }
  function help(name: string) {
    const open = consult(name);
    return open && <ReferenceButton title={name.replace(/^Sombra · /, '')} open={open} />;
  }
  function label(group: WraithBonus) {
    return group === 'arcs' ? arcLabel(edition) : wraithLabels[group];
  }
  function textInput(title: string, key: 'name' | 'concept' | 'life' | 'death' | 'regret' | 'player' | 'chronicle' | 'circle') {
    if (key === 'name' || key === 'concept') return <Input label={title} className={field} value={c[key]} maxLength={4000}
      onChange={event => update({ [key]: event.target.value })}
      generateLabel={key === 'name' ? 'Gerar nome' : 'Gerar conceito'}
      onGenerate={() => update({ [key]: key === 'name' ? fnGenerateName('pt', undefined, undefined, c.name, false) : nextChoice('wraith:concept', concepts, c.concept) })} />;
    return <label key={key}>{title}<input className={field} maxLength={4000} value={c[key]}
      onChange={event => update({ [key]: event.target.value })} /></label>;
  }
  function initialRating(group: TraitGroup, name: string, capacity: number, spent: number) {
    const allocated = c[group][name] ?? 0;
    const value = wraithTrait(c, group, name);
    const bump = (delta: number) => update({ [group]: setRating(c[group], name, allocated + delta) });
    return <ClassicRating key={name} name={name} value={value} maximum={splitStatus(c, group, name) ? Math.max(value, 5) : 5} help={consult(name)}
      add={spent < capacity && allocated < initialLimit(group, splitStatus(c, group, name)) && value < creationLimit(group, splitStatus(c, group, name)) &&
        !(group === 'backgrounds' && name === 'Memoriam' && wraithPathos(c) === 10) ? () => bump(1) : undefined}
      remove={allocated ? () => bump(-1) : undefined} />;
  }
  function priorityAllocation(group: 'attributes' | 'skills') {
    const order = c.order[group];
    const catalog: Record<string, readonly string[]> = groups[group];
    return <>
      <div className="grid gap-3 sm:grid-cols-3">{order.map((name, index) => <label key={index}>{priorityNames[index]} · {wraithBudgets[group][index]} pontos
        <select className={field} value={name} onChange={event => {
          const next = [...order];
          const previous = next.indexOf(event.target.value);
          [next[previous], next[index]] = [next[index], next[previous]];
          update({ order: { ...c.order, [group]: next } });
        }}>{Object.keys(catalog).map(option => <option key={option}>{option}</option>)}</select>
      </label>)}</div>
      <div className="classic-sheet-columns">{order.map((name, index) => {
        const spent = catalog[name].reduce((total, trait) => total + (c[group][trait] ?? 0), 0);
        return <section key={name} className="classic-summary-card">
          <h3>{name} · {spent}/{wraithBudgets[group][index]}</h3>
          {catalog[name].map(trait => initialRating(group, trait, wraithBudgets[group][index], spent))}
        </section>;
      })}</div>
    </>;
  }
  function editBonds(group: 'passions' | 'fetters' | 'shadow', buy = false) {
    const entries = group === 'shadow' ? shadow.passions : c[group];
    const title = group === 'shadow' ? (edition === 'wr1' ? 'Paixões Negras' : 'Paixões Sombrias') : wraithLabels[group];
    const budget = group === 'shadow' ? 7 : 10;
    const exchange = group === 'shadow' ? shadowBalance : remaining;
    const cost = group === 'passions' ? 2 : 1;
    const paidLimit = group === 'shadow' ? (edition === 'wr1' ? 10 : bondTotal(c.passions, true)) : 25;
    const save = (next: Bond[]) => group === 'shadow' ? update({ shadow: { ...shadow, passions: next } }) : update({ [group]: next });
    return <section className="classic-summary-card">
      <h3>{title} · {bondTotal(entries)}/{budget} iniciais {buy && `· ${bondTotal(entries, true)} totais`} {help(group === 'shadow' ? 'Sombra' : title)}</h3>
      {entries.map((bond, index) => {
        const kind = buy ? 'bonus' : 'points';
        const patch = (values: Partial<Bond>) => save(entries.map((item, i) => i === index ? { ...item, ...values } : item));
        const canAdd = buy ? exchange >= cost && bondTotal(entries, true) < paidLimit : bondTotal(entries) < budget;
        return <div key={index} className="my-2 rounded border border-gray-700 p-2">
          <label>{`Descrição · ${title} ${index + 1}`}<input className={field} maxLength={4000} value={bond.text} onChange={event => patch({ text: event.target.value })} /></label>
          {group !== 'fetters' && <label>{`Emoção · ${title} ${index + 1}`}<input className={field} maxLength={4000} value={bond.emotion} onChange={event => patch({ emotion: event.target.value })} /></label>}
          <ClassicRating name={`${title} ${index + 1}`} value={bond.points + bond.bonus} maximum={5}
            add={canAdd && bond.points + bond.bonus < 5 ? () => patch({ [kind]: bond[kind] + 1 }) : undefined}
            remove={bond[kind] ? () => patch({ [kind]: bond[kind] - 1 }) : undefined} />
          <button className={button} type="button" onClick={() => save(entries.filter((_, i) => i !== index))}>Remover {title.toLowerCase()} {index + 1}</button>
        </div>;
      })}
      <button className={button} type="button" disabled={entries.length >= 25} onClick={() => save([...entries, { text: '', emotion: '', points: 0, bonus: 0 }])}>Adicionar {group === 'fetters' ? 'Grilhão' : group === 'shadow' ? 'Paixão da Sombra' : 'Paixão'}</button>
    </section>;
  }
  function bonusRating(group: Exclude<WraithBonus, 'passions' | 'fetters'>, name: string) {
    const bought = c.bonus[group]?.[name] ?? 0;
    const value = group === 'basic' ? bought : group === 'pathos' ? wraithPathos(c)
      : group === 'willpower' ? wraithWillpower(c) : wraithTrait(c, group, name);
    const maximum = group === 'basic' ? 1 : group === 'willpower' || group === 'pathos' ? 10 : creationLimit(group, splitStatus(c, group, name));
    const bump = (delta: number) => update({ bonus: { ...c.bonus, [group]: setRating(c.bonus[group] ?? {}, name, bought + delta) } });
    return <ClassicRating key={name} name={name} value={value} maximum={splitStatus(c, 'backgrounds', name) ? Math.max(5, value) : maximum} increment={bonusStep(group)}
      help={consult(group === 'basic' ? 'Habilidades básicas de Arcanos' : name)}
      add={remaining >= bonusCost(group) && value + bonusStep(group) <= maximum &&
        !(group === 'basic' && wraithTrait(c, 'arcs', name)) &&
        !(group === 'backgrounds' && name === 'Memoriam' && wraithPathos(c) >= 10) ? () => bump(1) : undefined}
      remove={bought ? () => bump(-1) : undefined} />;
  }
  function arts() {
    return <div className="space-y-3">
      {edition === 'wr20' && !c.complete && (wraithTrait(c, 'backgrounds', 'Status') > 0 || wraithSum(c.guildStatus) > 0) && <details className="classic-summary-card">
        <summary>Status nas Guildas · {wraithSum(c.guildStatus)}/{wraithTrait(c, 'backgrounds', 'Status')} {help('Artes iniciadas')}</summary>
        {book.arcanoi.map(arc => {
          const value = c.guildStatus[arc.guild] ?? 0;
          const bump = (delta: number) => update({ guildStatus: setRating(c.guildStatus, arc.guild, value + delta) });
          return <ClassicRating key={arc.guild} name={arc.guild} value={value} maximum={5} help={consult(arc.guild)}
            add={value < 5 && wraithSum(c.guildStatus) < wraithTrait(c, 'backgrounds', 'Status') ? () => bump(1) : undefined}
            remove={value > 0 ? () => bump(-1) : undefined} />;
        })}
      </details>}
      {book.arcanoi.map(arc => {
        const level = progress.rating.arcs[arc.name];
        if (!level && !progress.basic.has(arc.name)) return null;
        return <section key={arc.name} className="classic-summary-card">
          <h3>{arc.name} · {level || 'Habilidades básicas'} {help(arc.name)}</h3>
          {knownArts.filter(art => arc.arts.includes(art)).map(art => <p key={art.ref}>{'•'.repeat(art.level)} {art.name} {help(art.ref)}</p>)}
          {!c.complete && edition === 'wr20' && arc.arts.filter(art => art.initiated && art.level <= level).map(art => <div key={art.ref}>
            <label><input type="checkbox" checked={c.initiated.includes(art.ref)} disabled={!canChooseInitiated(c, arc.name, art.level)}
              onChange={event => update({ initiated: event.target.checked ? [...c.initiated, art.ref] : c.initiated.filter(ref => ref !== art.ref) })} />
              {' '}{art.name} · Arte iniciada {art.level}</label> {help(art.ref)}
          </div>)}
        </section>;
      })}
    </div>;
  }
  function arcCatalog() {
    const arc = book.arcanoi.find(item => item.name === referenceArc);
    return <details className="classic-summary-card">
      <summary>Consultar todas as artes</summary>
      <label>{arcLabel(edition)}<select className={field} value={referenceArc} onChange={event => setReferenceArc(event.target.value)}>
        <option value="">Escolha um poder</option>
        {book.arcanoi.map(item => <option key={item.name}>{item.name}</option>)}
      </select></label>
      {arc && <>
        <p>{arc.name} {help(arc.name)}</p>
        <ul>{arc.arts.map(art => <li key={art.ref}>
          {'•'.repeat(art.level)} {art.name}{edition === 'wr20' && (art.initiated ? ' · Iniciada' : ' · Comum')} {help(art.ref)}
        </li>)}</ul>
      </>}
    </details>;
  }
  function specialties() {
    const eligible = (['attributes', 'skills'] as const).flatMap(group =>
      wraithNames(edition, group).filter(name => progress.rating[group][name] >= 4));
    return eligible.length > 0 && <details className="classic-summary-card">
      <summary>Especializações</summary>
      <div className="grid gap-3 sm:grid-cols-2">
        {eligible.map(name => <ClassicSpecialtyField key={name} trait={name} locale="pt"
          bookText={wraithReference(edition, name)?.text} value={c.specialties[name] ?? ''}
          onChange={value => update({ specialties: { ...c.specialties, [name]: value } })} />)}
      </div>
    </details>;
  }
  function bonusStage() {
    return <>
      <p>{remaining} Pontos de Bônus disponíveis {help('Pontos de Bônus')}</p>
      <label>Categoria de bônus<select className={field} value={bonusGroup} onChange={event => setBonusGroup(event.target.value as WraithBonus)}>
        {bonusGroups.filter(group => group !== 'basic' || edition === 'wr2').map(group => <option key={group} value={group}>{label(group)}</option>)}
      </select></label>
      <p>Custo de {bonusCost(bonusGroup)} por {bonusStep(bonusGroup) === 2 ? '2 pontos' : 'ponto'}.</p>
      {bonusGroup === 'passions' || bonusGroup === 'fetters' ? editBonds(bonusGroup, true) :
        (bonusGroup === 'willpower' || bonusGroup === 'pathos' ? [wraithLabels[bonusGroup]] :
          wraithNames(edition, bonusGroup === 'basic' ? 'arcs' : bonusGroup)).map(name => bonusRating(bonusGroup, name))}
      {bonusGroup === 'backgrounds' && edition === 'wr20' && arts()}
      {specialties()}
    </>;
  }
  function shadowStage() {
    const anxiety = anxietyLabel(edition);
    const patch = (values: Partial<Wraith['shadow']>) => update({ shadow: { ...shadow, ...values } });
    return <div className="space-y-3">
      <p>Registro para o Guia da Sombra. A Sombra pode ser preenchida depois. {help('Sombra')}</p>
      <ClassicChoice label="Arquétipo da Sombra" value={shadow.archetype} options={[{ value: '', label: 'Deixar com o Guia da Sombra' },
        ...book.shadows.map(name => ({ value: name, label: name, reference: `Sombra · ${name}` }))]} help={help}
        onChange={archetype => patch({ archetype })} />
      {shadow.archetype && <>
        <label>Transferência entre a Psique e a Sombra<select className={field} value={c.shadowTrade} onChange={event => update({ shadowTrade: Number(event.target.value) })}>
          {Array.from({ length: 18 }, (_, i) => i - 10).map(value => <option key={value} value={value}>{value === 0 ? 'Sem transferência' :
            value > 0 ? `+${value} pontos para cada ficha` : `${value} pontos de cada ficha`}</option>)}
        </select></label>
        <p>{shadowBalance} Pontos de Bônus da Sombra disponíveis.</p>
        <label>{anxiety} inicial<select className={field} value={shadow.initial} onChange={event => patch({ initial: Number(event.target.value) })}>
          {Array.from({ length: wraithWillpower(c) + 1 }, (_, i) => <option key={i}>{i}</option>)}
        </select></label>
        <button className={button} type="button" onClick={() => {
          const dice = Array.from({ length: wraithWillpower(c) }, () => 1 + Math.floor(Math.random() * 10));
          const successes = dice.filter(value => value >= 6).length;
          patch({ initial: edition === 'wr1' ? Math.max(0, successes - dice.filter(value => value === 1).length) : Math.max(1, successes) });
          setStatus(`Dados de ${anxiety}: ${dice.join(', ')}.`);
        }}>Rolar {anxiety} inicial</button>
        <ClassicRating name={`${anxiety} permanente`} value={shadow.initial + shadow.permanent} maximum={10}
          add={shadowBalance >= 5 && shadow.initial + shadow.permanent < wraithWillpower(c) && shadow.permanent < 3 ? () => patch({ permanent: shadow.permanent + 1 }) : undefined}
          remove={shadow.permanent ? () => patch({ permanent: shadow.permanent - 1 }) : undefined} />
        <ClassicRating name={`${anxiety} temporária`} value={shadow.temporary} maximum={10}
          add={shadowBalance >= 2 && shadow.temporary < (edition === 'wr1' ? shadow.initial + shadow.permanent : 9) ? () => patch({ temporary: shadow.temporary + 1 }) : undefined}
          remove={shadow.temporary ? () => patch({ temporary: shadow.temporary - 1 }) : undefined} />
        <label><input type="checkbox" checked={shadowBonus} onChange={event => setShadowBonus(event.target.checked)} />
          {' '}Usar Pontos de Bônus nas Paixões da Sombra</label>
        {editBonds('shadow', shadowBonus)}
        <details><summary>Espinhos</summary>{book.thorns.map(thorn => {
          const value = shadow.thorns[thorn.name] ?? 0;
          const step = thorn.variable && value ? 1 : thorn.cost;
          return <div key={thorn.name}>
            <ClassicRating name={thorn.name} value={value ? thorn.variable ? value : thorn.cost : 0} maximum={thorn.max} increment={step}
              help={consult(thorn.name)}
              add={shadowBalance >= step && (thorn.variable ? value < thorn.max : !value) ?
                () => patch({ thorns: setRating(shadow.thorns, thorn.name, thorn.variable ? value + step : 1) }) : undefined}
              remove={value ? () => patch({ thorns: setRating(shadow.thorns, thorn.name, thorn.variable && value > thorn.cost ? value - 1 : 0) }) : undefined} />
          </div>;
        })}</details>
      </>}
    </div>;
  }
  function exportJson() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${c.name.trim() || 'aparicao'}-${edition}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function exportPdf() {
    setPdfBusy(true);
    try {
      const { exportWraithPdf } = await import('../lib/characterPdf');
      await exportWraithPdf(c, pdfFormat);
    } catch { setStatus('Não foi possível exportar o PDF.'); }
    finally { setPdfBusy(false); }
  }
  function appendXp(entry: Wraith['xp'][number]) {
    try {
      const next = [...c.xp, entry];
      if (next.length > 500) throw new Error('Limite de lançamentos atingido.');
      wraithXp({ ...c, xp: next });
      update({ xp: next });
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Não foi possível registrar XP.'); }
  }
  function xpPanel() {
    const options = xpGroup === 'willpower' ? ['Força de Vontade'] : xpGroup === 'arts'
      ? book.arcanoi.flatMap(arc => arc.arts.filter(art => art.level <= progress.rating.arcs[arc.name] &&
        !knownArts.includes(art) && (!art.initiated || canChooseInitiated(c, arc.name, art.level))).map(art => art.ref))
      : wraithNames(edition, xpGroup === 'basic' ? 'arcs' : xpGroup);
    const initiatedOption = edition === 'wr20' && xpGroup === 'arcs'
      ? book.arcanoi.find(arc => arc.name === xpName)?.arts.find(art => art.initiated &&
        art.level === progress.rating.arcs[xpName] + 1 && canChooseInitiated(c, xpName, art.level)) : undefined;
    const categorize = (value: string) => value === 'arts' ? 'Artes complementares' : label(value as WraithBonus);
    return <details className="classic-summary-card"><summary>Experiência · {progress.balance} XP disponíveis</summary>
      <div className="grid gap-3 sm:grid-cols-2">
        <label>XP recebido<input className={field} type="number" min={1} max={10000} value={award} onChange={event => setAward(Number(event.target.value))} /></label>
        <label>Origem do XP<input className={field} value={note} maxLength={4000} onChange={event => setNote(event.target.value)} /></label>
      </div>
      <button className={button} type="button" disabled={!Number.isSafeInteger(award) || award < 1 || award > 10000 || !note.trim()}
        onClick={() => appendXp({ award, note: note.trim() })}>Registrar XP</button> {help('Experiência')}
      <div className="grid gap-3 sm:grid-cols-2">
        <label>Categoria de XP<select className={field} value={xpGroup} onChange={event => { setXpGroup(event.target.value as XpPurchase['group']); setXpName(''); setXpInitiated(''); }}>
          {(['attributes', 'skills', 'arcs', 'willpower', ...(edition === 'wr2' ? ['basic'] : edition === 'wr20' ? ['arts'] : [])]).map(group =>
            <option key={group} value={group}>{categorize(group)}</option>)}
        </select></label>
        <label>Característica de XP<select className={field} value={xpName} onChange={event => { setXpName(event.target.value); setXpInitiated(''); }}>
          <option value="">Escolha</option>{options.map(name => <option key={name}>{name}</option>)}
        </select></label>
      </div>
      {initiatedOption && <label>Arte da nova graduação<select className={field} value={xpInitiated === initiatedOption.ref ? xpInitiated : ''}
        onChange={event => setXpInitiated(event.target.value)}>
        <option value="">Arte comum</option><option value={initiatedOption.ref}>{initiatedOption.name} (iniciada)</option>
      </select> {help(initiatedOption.ref)}</label>}
      {['arcs', 'arts', 'basic'].includes(xpGroup) && <label>Desconto de instrução autorizado pelo Narrador<input type="number" min={0} max={20}
        className={field} value={discount} onChange={event => setDiscount(Number(event.target.value))} /></label>}
      <button className={button} type="button" disabled={!options.includes(xpName) || !Number.isSafeInteger(discount) || discount < 0 || discount > 20}
        onClick={() => appendXp({ group: xpGroup, name: xpName, discount: ['arcs', 'arts', 'basic'].includes(xpGroup) ? discount : 0, initiated: xpInitiated === initiatedOption?.ref ? xpInitiated : '' })}>Comprar com XP</button>
      <ul>{progress.history.map((item, i) => <li key={i}>{item.label} · {item.delta > 0 ? '+' : ''}{item.delta} XP</li>)}</ul>
      {c.xp.length > 0 && <button className={button} type="button" onClick={() => update({ xp: c.xp.slice(0, -1) })}>Desfazer último lançamento</button>}
    </details>;
  }
  function sheet() {
    return <>
      <h2>{c.name || 'Ficha de Aparição'}</h2>
      <SheetIdentity fields={[
        ['Conceito', c.concept], ['Natureza', c.nature, help(c.nature)], ['Comportamento', c.demeanor, help(c.demeanor)],
        ['Vida', c.life], ['Morte', c.death], ['Arrependimento', c.regret], ['Círculo', c.circle], ['Jogador', c.player], ['Crônica', c.chronicle],
        ['Corpus', '10', help('Corpus')], ['Pathos inicial', String(wraithPathos(c)), help('Pathos')],
        ['Força de Vontade', String(progress.willpower), help('Força de Vontade')],
        ...Object.entries(c.guildStatus).map(([guild, value]) => [guild, value] as const),
      ]} />
      {(['attributes', 'skills'] as const).map(group => <SheetTraitColumns key={group} title={label(group)} groups={groups[group]}
        render={name => {
          const value = progress.rating[group][name];
          return value > 0 && <li key={name}>{name} · {value} <ClassicMarkers value={value} maximum={5} /> {value >= 4 && c.specialties[name] && <em>{c.specialties[name]}</em>} {help(name)}</li>;
        }} />)}
      <div className="classic-sheet-columns">
        <section className="classic-summary-card"><h3>Antecedentes</h3>
          {Object.entries(progress.rating.backgrounds).filter(([, value]) => value).map(([name, value]) => <p key={name}>{name} · {value} {help(name)}</p>)}
        </section>
        {(['passions', 'fetters'] as const).map(group => <section className="classic-summary-card" key={group}><h3>{label(group)} {help(label(group))}</h3>
          {c[group].map((bond, index) => <p key={index}>{bond.text}{group === 'passions' && ` (${bond.emotion})`} · {bond.points + bond.bonus}</p>)}
        </section>)}
      </div>
      <h3>{arcLabel(edition)}</h3>{arts()}{arcCatalog()}
      <details className="classic-summary-card"><summary>Habilidades inatas e regras</summary>
        {['Visão da Morte', 'Visão da Vida', 'Sentidos Aguçados', 'Insubstancialidade', 'Pontos de Bônus', 'Experiência'].map(name => <p key={name}>{name} {help(name)}</p>)}
      </details>
      {shadow.archetype && <details className="classic-summary-card"><summary>Ficha do Guia da Sombra</summary>
        <p>{shadow.archetype} {help(`Sombra · ${shadow.archetype}`)}</p>
        <p>{anxietyLabel(edition)} · permanente {shadow.initial + shadow.permanent} · temporária {shadow.temporary}</p>
        <ul>{shadow.passions.map((bond, index) => <li key={index}>{bond.text} ({bond.emotion}) · {bond.points + bond.bonus}</li>)}
          {Object.keys(shadow.thorns).map(name => <li key={name}>{name} {help(name)}</li>)}</ul>
      </details>}
      {c.notes && <p className="whitespace-pre-wrap">{c.notes}</p>}
      {c.complete && <>{specialties()}{xpPanel()}</>}
      {!c.complete && <>
        <label>Anotações<textarea className={field} maxLength={4000} value={c.notes} onChange={event => update({ notes: event.target.value })} /></label>
        {attempted && issues.length > 0 && <ul role="alert">{issues.map(issue => <li key={issue}>{issue}</li>)}</ul>}
        <button className={`${button} classic-primary`} type="button" onClick={() => {
          setAttempted(true);
          if (!issues.length) update({ complete: true });
        }}>Finalizar ficha</button>
      </>}
    </>;
  }

  return <main className="classic-creator" data-classic-game="wraith">
    <ClassicHeader game="mage" title={wraithTitles[edition]} steps={steps} step={c.step} navigationLabel="Etapas de criação"
      complete={c.complete} onBack={onBack} selectStep={step => update({ step })} />
    <section className="classic-panel space-y-4">
      {!c.complete && <h2 className="classic-section-title">{steps[c.step]}</h2>}
      {!c.complete && c.step === 0 && <>
        {help('Criação de personagem')}
        <div className="grid gap-3 sm:grid-cols-2">
          {textInput('Nome', 'name')}{textInput('Conceito', 'concept')}
          <ClassicChoice label="Natureza" value={c.nature} options={book.archetypes} onChange={nature => update({ nature })} help={help} fieldReference="Natureza" />
          <ClassicChoice label="Comportamento" value={c.demeanor} options={book.archetypes} onChange={demeanor => update({ demeanor })} help={help} fieldReference="Comportamento" />
          {textInput('Vida', 'life')}{textInput('Morte', 'death')}{textInput('Arrependimento', 'regret')}
          {textInput('Círculo', 'circle')}{textInput('Jogador', 'player')}{textInput('Crônica', 'chronicle')}
        </div>
      </>}
      {!c.complete && c.step === 1 && priorityAllocation('attributes')}
      {!c.complete && c.step === 2 && priorityAllocation('skills')}
      {!c.complete && c.step === 3 && <>
        {(['arcs', 'backgrounds'] as const).map(group => <details key={group} className="classic-summary-card" open>
          <summary>{label(group)} · {wraithSum(c[group])}/{group === 'arcs' ? 5 : 7}</summary>
          {wraithNames(edition, group).map(name => initialRating(group, name, group === 'arcs' ? 5 : 7, wraithSum(c[group])))}
        </details>)}
        {arts()}{arcCatalog()}{editBonds('passions')}{editBonds('fetters')}
      </>}
      {!c.complete && c.step === 4 && bonusStage()}
      {!c.complete && c.step === 5 && shadowStage()}
      {(c.complete || c.step === last) && sheet()}
    </section>
    <footer className="classic-footer">
      {!c.complete && c.step < last && <button className={`${button} classic-primary`} type="button" onClick={() => update({ step: c.step + 1 })}>Próxima etapa</button>}
      {c.complete && <button className={button} type="button" onClick={() => {
        if (!c.xp.length || window.confirm('Editar a criação remove os lançamentos de experiência. Continuar?')) update({ complete: false, step: 0, xp: [] });
      }}>Editar criação</button>}
      <button className={button} type="button" onClick={exportJson}>Exportar JSON</button>
      {c.complete && <>
        <PdfFormatSelect locale="pt" value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />
        <button className={button} type="button" disabled={pdfBusy} onClick={exportPdf}>{pdfBusy ? 'Gerando PDF…' : 'Salvar PDF'}</button>
      </>}
    </footer>
    {status && <p role="status">{status}</p>}
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(undefined)} />}
  </main>;
}
