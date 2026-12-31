import { useTheme } from '../lib/theme';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicIdentityField } from './ClassicIdentityField';
import React, { useState } from 'react';
import { sfPortuguese } from '../data/sf20Portuguese';
import { useI18n } from '../lib/i18n';
import { ClassicChoice } from './ClassicChoice';
import { SheetIdentity, SheetTraitColumns, ClassicHeader, ClassicMarkers, ClassicRating, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { sfMove as moveReference, sfStyle as styleReference, sfTrait as traitReference } from '../data/sf20References';
import {
  advancement, Allocated, allowedBackground, attributes, availableBasics, bonusCosts, bonusLeft, budget, byId,
  cards, Category, Combo, comboCost, changeOrigin, creation, creationMax, cyberParts, elementalAbsorption, elements, Fighter, grant, hybridLimit, hybridOptions,
  labels, Maneuver, maneuverLabel, maneuverRemovalBlockers, maneuvers, namesFor, naturalPowers, newFighter, origins, parseFighter, powerCost, prerequisiteManeuvers, reconcileOriginTraits, skills, startingHonor, styles, sum, techniques, total, unmet, weapons, weaponTechniques, XpEntry,
} from '../lib/sf20';

const steps = ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Bônus e Renome', 'Manobras e Combos', 'Revisão'];

export function SF20Creation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const { locale } = useI18n();
  const localText = (text: string) => sfPortuguese(text, locale);
  const moveLabel = (move: Maneuver) => localText(maneuverLabel(move));
  const sfMove = (id: string, title: string, page: number) => moveReference(id, title, page, locale);
  const sfStyle = (name: string) => styleReference(name, locale);
  const sfTrait = (name: string, category?: Category) => traitReference(name, category, locale);
  const [fighter, setFighter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? parseFighter(JSON.parse(saved)) : newFighter();
    } catch { return newFighter(); }
  });
  const [bonusCategory, setBonusCategory] = useState<Category>('attributes');
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const help = (entry: ReferenceEntry) => <ReferenceButton title={entry.title} open={() => setReference(entry)} />;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(true);
  const [combo, setCombo] = useState<Combo>({ moves: ['', ''], dizzy: false });
  const [status, setStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [xpAmount, setXpAmount] = useState(1);
  const [xpNote, setXpNote] = useState('');
  const [xpCategory, setXpCategory] = useState<Exclude<Category,'power'|'renown'>>('techniques');
  const [xpName, setXpName] = useState('');
  const [catalogOpen, setCatalogOpen] = useState(false);

  const summary = creation(fighter);
  const xp = fighter.complete ? advancement(fighter) : null;
  const owned = xp?.acquired ?? summary.acquired;
  const read = (category: Category, name: string) => xp?.ratings[category][name] ?? total(fighter, category, name);
  const display = (category: Category, name: string) => category === name ? labels[category] : name;
  const balance = bonusLeft(fighter);
  const absorption = elementalAbsorption(fighter);
  const availableStyles = styles.filter(name => fighter.origin !== 'Elemental' || name !== 'Ler Drit');

  function update(patch: Partial<Fighter>) {
    const updated = { ...fighter, ...patch };
    const next = patch.backgrounds || patch.bonus?.backgrounds ? reconcileOriginTraits(updated) : updated;
    setFighter(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStatus(''); }
    catch { setStatus('O navegador não salvou a ficha. Exporte o JSON para preservar as escolhas.'); }
  }
  function post(entry: XpEntry) {
    if (fighter.xp.length >= 2000) return setStatus('Limite de lançamentos atingido.');
    const xp = [...fighter.xp, entry];
    try { advancement({ ...fighter, xp }); update({ xp }); }
    catch (error) { setStatus((error as Error).message); }
  }
  function allocatedRow(category: Allocated, name: string, left: number) {
    const dots = fighter[category][name] ?? 0;
    const shown = dots + grant(fighter, category, name);
    const available = (category !== 'backgrounds' || allowedBackground(fighter, name)) && left > 0 &&
      shown < creationMax(fighter, category, name, true) && read(category, name) < creationMax(fighter, category, name);
    const change = (delta: number) => update({ [category]: { ...fighter[category], [name]: dots + delta } });
    return <ClassicRating key={name} name={name} help={() => setReference(sfTrait(name, category))} value={shown} maximum={creationMax(fighter, category, name, true)} add={available ? () => change(1) : undefined} remove={dots ? () => change(-1) : undefined} />;
  }
  function priorities(category: 'attributes' | 'skills') {
    const orderKey = category === 'attributes' ? 'attributeOrder' : 'skillOrder';
    const fixed = category === 'attributes' && fighter.origin === 'Híbrido Animal';
    const groups: Record<string, string[]> = category === 'attributes' ? attributes : skills;
    const order = fixed ? Object.keys(attributes) : fighter[orderKey];
    return <>
      {fixed ? <p>Híbridos distribuem 9 em Físicos, 2 em Sociais e 4 em Mentais.</p> : <div className="grid gap-2 sm:grid-cols-3">
        {['Primário', 'Secundário', 'Terciário'].map((rank, index) => <label key={rank}>{rank} · {(category === 'attributes' ? [7, 5, 3] : [9, 7, 4])[index]} pontos
          <select className={field} aria-label={`Grupo ${rank.toLowerCase()}`} value={order[index] ?? ''} disabled={index > order.length} onChange={event => {
            const selected = order.slice(0, index);
            if (event.target.value) selected.push(event.target.value);
            update({ [orderKey]: selected, [category]: {} });
          }}>
            <option value="">Escolha</option>
            {Object.keys(groups).filter(key => !order.slice(0, index).includes(key)).map(key => <option key={key}>{key}</option>)}
          </select>
        </label>)}
      </div>}
      {order.length === 3 && <div className="grid gap-3 lg:grid-cols-3">
        {order.map((key, index) => {
          const available = budget(fighter, category, key, index);
          const left = available - groups[key].reduce((value, name) => value + (fighter[category][name] ?? 0), 0);
          return <section className="classic-group" key={key}>
            <h3>{key}</h3><p className="classic-budget" role="status"><strong>{available - left} de {available} gastos</strong><span>{left} disponíveis</span></p>{groups[key].map(name => allocatedRow(category, name, left))}
          </section>;
        })}
      </div>}
    </>;
  }
  function bonusRows(category: Category) {
    return namesFor(category).filter(name => category !== 'backgrounds' || allowedBackground(fighter, name)).map(name => {
      const dots = fighter.bonus[category]?.[name] ?? 0;
      const value = read(category, name);
      const change = (delta: number) => update({ bonus: { ...fighter.bonus, [category]: { ...fighter.bonus[category], [name]: dots + delta } } });
      return <ClassicRating key={name} name={display(category, name)} help={() => setReference(sfTrait(name, category))} value={value} maximum={creationMax(fighter, category, name)} marker={category === "health" ? "box" : "dot"}
        add={balance >= bonusCosts[category] && value < creationMax(fighter, category, name) ? () => change(1) : undefined}
        remove={dots ? () => change(-1) : undefined} />;
    });
  }

  const ownedOptions = [...availableBasics(fighter), ...owned.map(id => byId[id])];
  const title = (id: string) => byId[id] ? moveLabel(byId[id]) : ownedOptions.find(move => move.id === id)?.name ?? 'Manobra indisponível';
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

  function purchase(move: Maneuver) {
    const cost = fighter.style ? powerCost(fighter, move, read) : undefined;
    const missing = unmet(fighter, move, owned, read);
    const price = cost === undefined ? undefined : cost * (fighter.complete ? 4 : 1);
    const purchased = owned.includes(move.id) || fighter.maneuvers.includes(move.id);
    const currency = fighter.complete ? 'XP' : 'PP';
    const funds = fighter.complete ? xp?.xp ?? 0 : summary.powerLeft;
    return { price, missing, purchased, currency, affordable: price !== undefined && price <= funds };
  }

  function buyManeuver(move: Maneuver) {
    const { missing, purchased, affordable } = purchase(move);
    if (missing.length || purchased || !affordable) return;
    if (fighter.complete) post({ maneuver: move.id });
    else update({ maneuvers: [...fighter.maneuvers, move.id] });
  }

  function requirements(move: Maneuver, branch: string[]) {
    const { missing } = purchase(move);
    if (!missing.length) return null;
    return <ul className="space-y-1 border-l border-gray-700 pl-3 text-sm">
      {missing.map(requirement => {
        const choices = prerequisiteManeuvers(requirement).filter(candidate => !branch.includes(candidate.id));
        return <li key={requirement} className="space-y-1">
          {choices.length === 0 ? <span className="text-amber-200">Falta {localText(requirement)}.</span> : choices.map(candidate => {
            const state = purchase(candidate);
            return <div className="rounded border border-gray-800 p-2" key={candidate.id}>
              <div className="flex flex-wrap items-center gap-2">
                <strong>{moveLabel(candidate)}</strong>
                <ReferenceButton title={`${moveLabel(candidate)} para ${moveLabel(move)}`} open={() => setReference(sfMove(candidate.id, moveLabel(candidate), candidate.page))} />
                <span>{state.price === undefined ? 'Indisponível para o estilo.' : `${state.price} ${state.currency}`}</span>
                <button type="button" className={button} aria-label={`Comprar ${moveLabel(candidate)} para ${moveLabel(move)}`}
                  disabled={state.purchased || state.missing.length > 0 || !state.affordable}
                  onClick={() => buyManeuver(candidate)}>Comprar {moveLabel(candidate)}</button>
              </div>
              {state.purchased && <p>Já selecionada. Revise os requisitos abaixo.</p>}
              {state.price !== undefined && !state.affordable && <p className="text-amber-200">Saldo insuficiente.</p>}
              {requirements(candidate, [...branch, candidate.id])}
            </div>;
          })}
        </li>;
      })}
    </ul>;
  }

  function arsenal() {
    const comboPrice = comboCost(combo) * (fighter.complete ? 4 : 1);
    const comboList = xp?.combos ?? fighter.combos;
    const canBuildCombo = combo.moves.every(id => ownedOptions.some(move => move.id === id)) &&
      (fighter.complete ? (xp?.xp ?? 0) >= comboPrice : summary.powerLeft >= comboPrice && fighter.combos.length < 20);
    return <>
      <p className="classic-budget" role="status">{fighter.complete ? `${xp?.xp} XP disponíveis` : `${summary.powerLeft} Pontos de Poder disponíveis`}</p>
      <ul className="grid gap-1 sm:grid-cols-2">
        {[...new Set([...owned, ...fighter.maneuvers])].map(id => {
          const removable = !fighter.complete && fighter.maneuvers.includes(id);
          const blockers = removable ? maneuverRemovalBlockers(fighter, id) : [];
          return <li className="space-y-1" key={id}>
            <div className="flex flex-wrap items-center gap-2">
              {title(id)}{byId[id] && help(sfMove(id, title(id), byId[id].page))}{!owned.includes(id) && ' · revisar pré-requisitos'}
              {removable && <button type="button" className={button} disabled={blockers.length > 0} onClick={() => {
                if (maneuverRemovalBlockers(fighter, id).length) return;
                update({ maneuvers: fighter.maneuvers.filter(move => move !== id) });
              }}>Remover {title(id)}</button>}
            </div>
            {blockers.length > 0 && <p className="text-sm text-amber-200">Necessária para {localText(blockers.join(', '))}.</p>}
          </li>;
        })}
      </ul>
      <label>Buscar manobra<input className={field} value={query} onChange={event => setQuery(event.target.value)} /></label>
      <label><input type="checkbox" checked={filter} onChange={event => setFilter(event.target.checked)} /> Mostrar apenas manobras disponíveis para o estilo</label>
      <div className="space-y-2">
        {techniques.map(technique => {
          const matches = maneuvers.filter(move => move.category === technique &&
            [move.name, moveLabel(move)].some(name => normalize(name).includes(normalize(query.trim()))) && (!filter || purchase(move).price !== undefined));
          if (query.trim() && matches.length === 0) return null;
          return <details className="rounded border border-gray-700" key={`${technique}-${query.trim()}`} open={Boolean(query.trim())}>
            <summary className="cursor-pointer px-3 py-2 font-semibold">{technique} · {matches.length}</summary>
            <div className="space-y-2 p-2">
              {matches.length === 0 && <p className="px-2 text-sm text-gray-300">Nenhuma manobra para este filtro.</p>}
              {matches.map(move => {
                const { missing, price, purchased, currency, affordable } = purchase(move);
                return <article aria-label={moveLabel(move)} className="space-y-2 border-b border-gray-800 p-2" key={move.id}>
                  <div className="flex items-center gap-2"><h3 className="font-semibold">{moveLabel(move)} · p. {move.page}</h3>{help(sfMove(move.id, moveLabel(move), move.page))}</div>
                  <ul className="classic-requirements" aria-label="Requisitos">
                    {move.requirements.split(',').map(part => part.trim()).filter(Boolean).map(requirement => {
                      const pending = missing.includes(requirement);
                      return <li key={requirement} data-pending={pending}>
                        <span>{localText(requirement)}</span><strong>{pending ? 'Falta cumprir' : 'Cumprido'}</strong>
                      </li>;
                    })}
                  </ul>
                  <p className="text-sm">{price === undefined ? 'Indisponível para o estilo.' : `${price} ${currency}`}
                    {purchased && ' · Já selecionada'}{price !== undefined && !affordable && !purchased && ' · Saldo insuficiente'}
                  </p>
                  {price !== undefined && requirements(move, [move.id])}
                  <details className="text-sm"><summary>Dados da carta</summary>
                    <p>Velocidade {move.Velocidade} · Dano {move.Dano} · Movimento {move.Movimento} · Custo em jogo {move.Custo}</p>
                    <p>{Object.entries(move.costs).map(([style, value]) => `${localText(style)} ${value}`).join(' · ')}</p>
                  </details>
                  <button type="button" className={button} disabled={missing.length > 0 || purchased || !affordable}
                    onClick={() => buyManeuver(move)}>Comprar {moveLabel(move)}</button>
                </article>;
              })}
            </div>
          </details>;
        })}
      </div>
      <fieldset className="space-y-2 rounded border border-gray-700 p-3">
        <legend className="font-semibold">Combos {help(sfTrait("Combos"))}</legend>
        <p className="text-sm">A segunda e a terceira manobras recebem +2 de Velocidade quando executadas na sequência.</p>
        <label><input type="checkbox" checked={combo.moves.length === 3} onChange={event => setCombo({ ...combo, moves: event.target.checked ? [...combo.moves, ''] : combo.moves.slice(0, 2) })} /> Três manobras</label>
        <div className="grid gap-2 sm:grid-cols-3">{combo.moves.map((id, index) =>
          <ClassicChoice key={index} label={`Manobra ${index + 1}`} value={id}
            options={[{ value: '', label: 'Escolha' }, ...ownedOptions.map(move => ({ value: move.id, label: title(move.id) }))]}
            onChange={selected => setCombo({ ...combo, moves: combo.moves.map((value, i) => i === index ? selected : value) })}
            help={id => help(sfMove(id, title(id), byId[id]?.page ?? 0))} />)}</div>
        <label className="block"><input type="checkbox" checked={combo.dizzy} onChange={event => setCombo({ ...combo, dizzy: event.target.checked })} /> Atordoante</label>
        <button className={button} type="button" disabled={!canBuildCombo} onClick={() => {
          if (fighter.complete) post({ combo });
          else update({ combos: [...fighter.combos, combo] });
          setCombo({ moves: ['', ''], dizzy: false });
        }}>Comprar combo · {comboPrice} {fighter.complete ? 'XP' : 'PP'}</button>
        <ul>{comboList.map((item, index) => <li key={index} className="my-2">
          {item.moves.map(title).join(' → ')}{item.dizzy && ' · Atordoante'}
          {!fighter.complete && <button type="button" className={button} onClick={() => update({ combos: fighter.combos.filter((_, at) => at !== index) })}>Remover combo</button>}
        </li>)}</ul>
      </fieldset>
    </>;
  }

  return <main className="classic-creator" data-classic-game="fighter">
    <ClassicHeader game="fighter" title="Street Fighter RPG — 20 Anos" step={fighter.step} steps={steps} navigationLabel="Etapas SF20"
      statuses={['', '', '', '', `${balance} bônus disponíveis`, `${summary.powerLeft} PP disponíveis`, summary.issues.length ? `${summary.issues.length} a revisar` : 'Pronta para finalizar']} complete={fighter.complete} onBack={onBack} selectStep={next => update({step: next})} />
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title">{fighter.complete ? fighter.name : steps[fighter.step]}</h2>
      {!fighter.complete && fighter.step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {([['name', 'Nome'], ['concept', 'Conceito'], ['player', 'Jogador'], ['school', 'Escola'], ['team', 'Equipe']] as const).map(([key, label]) => key !== 'player'
            ? <ClassicIdentityField key={key} setting="sf20" kind={key} label={label} value={fighter[key]} onChange={value => update({ [key]: value })} />
            : <label key={key}>{label}<input className={field} maxLength={4000} value={fighter[key]} onChange={event => update({ [key]: event.target.value })} /></label>)}
          <ClassicChoice label="Estilo" value={fighter.style} options={availableStyles.map(name => ({ value: name, label: localText(name) }))}
            onChange={style => { if (style !== fighter.style) update({ style, formerStyle: '' }); }}
            help={name => help(sfStyle(name))} />
          {fighter.style === 'Jeet Kune Dô' && <ClassicChoice label="Estilo anterior (opcional)" value={fighter.formerStyle}
            options={[{ value: '', label: 'Sem estilo anterior' }, ...availableStyles.filter(style => style !== fighter.style).map(name => ({ value: name, label: localText(name) }))]}
            onChange={formerStyle => update({ formerStyle })} help={name => help(sfStyle(name))} />}
          <ClassicChoice label="Origem" value={fighter.origin} options={origins} onChange={origin => update(changeOrigin(fighter, origin))} help={name => name === 'Humano' ? null : help(sfTrait(name, "backgrounds"))} />
          {fighter.origin === 'Elemental' && <label>Elemento<select aria-label="Elemento" className={field} value={fighter.element} onChange={event => update({ element: event.target.value })}>
            <option value="">Escolha</option>{elements.map(element => <option key={element}>{element}</option>)}
          </select></label>}
          {fighter.origin === 'Cibernético' && <label>Ponto adicional de Atributo<select aria-label="Ponto adicional de Atributo" className={field} value={fighter.cyborgGroup} onChange={event => update(changeOrigin(fighter, fighter.origin, event.target.value))}><option>Físicos</option><option>Mentais</option></select></label>}
        </div>
        <ClassicIdentityField setting="sf20" kind="notes" label="História, equipamentos e detalhes da origem"
          value={fighter.notes} onChange={notes => update({notes})} multiline />
      </>}
      {!fighter.complete && fighter.step === 1 && priorities('attributes')}
      {!fighter.complete && fighter.step === 2 && <>
        <p className="text-sm text-gray-300">Distribuição inicial até 3 por Habilidade. Use Bônus e Renome para comprar o 4º e o 5º pontos.</p>
        {priorities('skills')}
      </>}
      {!fighter.complete && fighter.step === 3 && <>
        {(['backgrounds', 'techniques'] as const).map(category => {
          const left = (category === 'backgrounds' ? 5 : 8) - sum(fighter[category]);
          return <section className="classic-summary-card" key={category}><h3 className="font-semibold">{labels[category]} · {left} pontos restantes</h3>
            <div className="grid gap-x-4 sm:grid-cols-2">{(category === 'techniques' ? techniques : namesFor(category).filter(name => allowedBackground(fighter, name))).map(name => allocatedRow(category, name, left))}</div>
          </section>;
        })}
        <details><summary>Técnicas de armas (opcional)</summary>
          <div className="grid gap-x-4 sm:grid-cols-2">{weaponTechniques.map(name => allocatedRow('techniques', name, 8 - sum(fighter.techniques)))}</div>
          <label>Equipamento para as cartas<select aria-label="Equipamento para as cartas" className={field} value={fighter.equipment} onChange={event => update({ equipment: event.target.value })}>
            <option value="">Sem equipamento</option>{Object.keys(weapons).map(name => <option key={name}>{name}</option>)}
          </select></label>
          {fighter.equipment && <p>Técnica usada · {weapons[fighter.equipment][0]}. A ficha gera as cartas se houver graduação nessa Técnica.</p>}
        </details>
        {fighter.style === 'Jiu Jitsu' && <p>Jiu Jitsu exige Apresamento 2 e Esportes 2 e concede {localText('Throw')} e {localText('Breakfall')}.</p>}
        {fighter.origin === 'Híbrido Animal' && <fieldset>
          <legend>Manobras básicas do híbrido · escolha {hybridLimit(fighter)}</legend>
          {hybridOptions.map(move => <label className="block" key={move.id}><input type="checkbox" checked={fighter.hybridMoves.includes(move.id)}
            disabled={!fighter.hybridMoves.includes(move.id) && fighter.hybridMoves.length >= hybridLimit(fighter)}
            onChange={event => update({ hybridMoves: event.target.checked ? [...fighter.hybridMoves, move.id] : fighter.hybridMoves.filter(id => id !== move.id) })} /> {move.name}</label>)}
        </fieldset>}
        {fighter.origin === 'Híbrido Animal' && (read('backgrounds', 'Híbrido Animal') >= 4 || fighter.natural.length > 0) && <fieldset>
          <legend>Habilidades naturais aprovadas pela mesa</legend>
          {naturalPowers.map(name => <label className="block" key={name}><input type="checkbox" checked={fighter.natural.includes(name)}
            disabled={read('backgrounds', 'Híbrido Animal') < 4 && !fighter.natural.includes(name)}
            onChange={event => update({ natural: event.target.checked ? [...fighter.natural, name] : fighter.natural.filter(item => item !== name) })} /> {name}</label>)}
        </fieldset>}
        {fighter.origin === 'Cibernético' && <fieldset>
          <legend>Áreas aprimoradas</legend>
          {cyberParts.map(name => <label className="block" key={name}><input type="checkbox" checked={fighter.implants.includes(name)}
            disabled={read('backgrounds', 'Cibernético') === 5 || (!fighter.implants.includes(name) && fighter.implants.length >= read('backgrounds', 'Cibernético'))}
            onChange={event => update({ implants: event.target.checked ? [...fighter.implants, name] : fighter.implants.filter(item => item !== name) })} /> {name}</label>)}
          <label><input type="checkbox" checked={fighter.cyberFocusPhysical} onChange={event => update({ cyberFocusPhysical: event.target.checked })} /> Usar Atributos Físicos nas cartas de Foco cibernético</label>
        </fieldset>}
      </>}
      {!fighter.complete && fighter.step === 4 && <>
        <p>Glória e Honra permanentes · {3 - fighter.honor - fighter.glory} pontos restantes</p>
        {(['honor', 'glory'] as const).map(key => <ClassicRating key={key} name={key === 'honor' ? 'Honra permanente' : 'Glória permanente'} help={() => setReference(sfTrait(key === 'honor' ? 'Honra permanente' : 'Glória permanente'))} value={key === 'honor' ? startingHonor(fighter) : fighter.glory} maximum={3}
          add={fighter.honor + fighter.glory < 3 ? () => update({ [key]: fighter[key] + 1 }) : undefined}
          remove={fighter[key] > 0 ? () => update({ [key]: fighter[key] - 1 }) : undefined} />)}
        <p className="classic-budget" role="status">Saldo de bônus · {balance} {help(sfTrait("Pontos de bônus"))}</p>
        <label>Comprar pontos<select aria-label="Comprar pontos" className={field} value={bonusCategory} onChange={event => setBonusCategory(event.target.value as Category)}>
          {(Object.keys(labels) as Category[]).map(category => <option key={category} value={category}>{labels[category]} · {bonusCosts[category]} bônus por ponto</option>)}
        </select></label>
        <div className="grid gap-x-4 sm:grid-cols-2">{bonusRows(bonusCategory)}</div>
      </>}
      {!fighter.complete && fighter.step === 5 && arsenal()}
      {(fighter.complete || fighter.step === 6) && <>
        <SheetIdentity fields={[
          ['Conceito', fighter.concept], ['Estilo', localText(fighter.style), fighter.style && help(sfStyle(fighter.style))],
          ['Origem', fighter.origin, fighter.origin !== 'Humano' && help(sfTrait(fighter.origin, 'backgrounds'))],
          ['Elemento', fighter.element], ['Jogador', fighter.player], ['Escola', fighter.school], ['Equipe', fighter.team],
        ]} />
        {absorption && <p>Absorção elemental · +1 contra {absorption[0]} · −1 contra {absorption[1]}</p>}
        <p>Honra permanente {startingHonor(fighter)} · Glória permanente {fighter.glory}</p>
        {(['attributes', 'skills'] as const).map(category =>
          <SheetTraitColumns key={category} title={labels[category]} groups={category === 'attributes' ? attributes : skills}
            render={name => (category === 'attributes' || read(category, name) > 0) && <li className="flex items-center gap-2" key={name}>
              {name} · {read(category, name)}<ClassicMarkers value={read(category, name)} maximum={xp ? 0 : creationMax(fighter, category, name)} />{help(sfTrait(name, category))}
            </li>} />)}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{(Object.keys(labels) as Category[]).filter(category => !['power', 'attributes', 'skills'].includes(category)).map(category =>
          <section className="classic-summary-card" key={category}><h3 className="font-semibold">{labels[category]}</h3><ul>
            {namesFor(category).filter(name => read(category, name) > 0).map(name => <li className="flex items-center gap-2" key={name}>{display(category, name)} · {read(category, name)}<ClassicMarkers value={read(category, name)} maximum={xp ? 0 : creationMax(fighter, category, name)} marker={category === "health" ? "box" : "dot"} />{help(sfTrait(name, category))}</li>)}
          </ul></section>)}</div>
        <details><summary>Cartas de combate</summary>
          <div className="grid gap-2 sm:grid-cols-2">{cards(fighter).map(card => <article className="classic-combat-card" key={card.id}>
            <div className="flex items-center gap-2"><h3 className="font-semibold">{localText(card.name)} · p. {card.page}</h3>{help(sfMove(card.id, card.name, card.page))}</div>
            <dl className="classic-combat-stats">
              <div><dt>Velocidade</dt><dd>{card.speed}</dd></div>
              <div><dt>Dano</dt><dd>{card.damage}</dd></div>
              <div><dt>Movimento</dt><dd>{card.movement}</dd></div>
            </dl><p>Custo · {card.cost}</p>
          </article>)}</div>
        </details>
        {fighter.natural.length > 0 && <p>Habilidades naturais · {fighter.natural.join(', ')}</p>}
        {fighter.implants.length > 0 && <p>Áreas cibernéticas · {fighter.implants.join(', ')}</p>}
        {fighter.notes && <p>{fighter.notes}</p>}
        {!fighter.complete && summary.issues.length > 0 && <ul className="list-disc pl-5 text-amber-200">{summary.issues.map(issue => <li key={issue}>{localText(issue)}</li>)}</ul>}
        {!fighter.complete && <button className={`${button} classic-primary`} type="button" disabled={summary.issues.length > 0} onClick={() => update({ complete: true })}>Finalizar ficha SF20</button>}
        {fighter.complete && xp && <>
          <details><summary>Evolução com XP · {xp.xp} disponíveis</summary>
            <form className="my-2 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => { event.preventDefault(); post({ award: xpAmount, note: xpNote }); }}>
              <label>XP recebido<input className={field} type="number" min="1" max="10000" value={xpAmount} onChange={event => setXpAmount(Number(event.target.value))} /></label>
              <label>Origem do XP<input className={field} maxLength={4000} required value={xpNote} onChange={event => setXpNote(event.target.value)} /></label>
              <button className={button}>Registrar XP</button>
            </form>
            <form className="my-2 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => { event.preventDefault(); if (xpName) post({ category: xpCategory, name: xpName }); }}>
              <label>Categoria de XP<select aria-label="Categoria de XP" className={field} value={xpCategory} onChange={event => { setXpCategory(event.target.value as typeof xpCategory); setXpName(''); }}>
                {(Object.keys(labels).filter(key => !['power','renown'].includes(key)) as (typeof xpCategory)[]).map(key => <option key={key} value={key}>{labels[key]}</option>)}
              </select></label>
              <label>Característica de XP<select aria-label="Característica de XP" className={field} value={xpName} onChange={event => setXpName(event.target.value)}>
                <option value="">Escolha</option>{namesFor(xpCategory).filter(name => xpCategory !== 'backgrounds' || allowedBackground(fighter, name)).map(name => <option key={name} value={name}>{display(xpCategory, name)} · {read(xpCategory, name)}</option>)}
              </select></label>
              <button className={button} disabled={!xpName}>Comprar com XP</button>
            </form>
            <ul>{xp.history.map((item, index) => <li key={index}>{localText(item.name)} · {item.points > 0 ? '+' : ''}{item.points} XP</li>)}</ul>
            {fighter.xp.length > 0 && <button type="button" className={button} onClick={() => update({ xp: fighter.xp.slice(0, -1) })}>Desfazer último lançamento</button>}
          </details>
          <button className={button} type="button" onClick={() => setCatalogOpen(!catalogOpen)}>{catalogOpen ? 'Fechar arsenal' : 'Abrir arsenal e combos'}</button>
          {catalogOpen && arsenal()}
          <button className={button} type="button" disabled={fighter.xp.length > 0} onClick={() => update({ complete: false })}>Editar criação</button>
        </>}
      </>}
    </section>
    <footer className="classic-footer">
      {!fighter.complete && fighter.step > 0 && <button className={button} type="button" onClick={() => update({ step: fighter.step - 1 })}>Etapa anterior</button>}
      {!fighter.complete && fighter.step < 6 && <button className={`${button} classic-primary`} type="button" onClick={() => update({ step: fighter.step + 1 })}>Próxima etapa</button>}
      <button className={button} type="button" onClick={() => {
        const url = URL.createObjectURL(new Blob([JSON.stringify(fighter, null, 2)], { type: 'application/json' }));
        const link = document.createElement('a'); link.href = url; link.download = `${fighter.name.trim() || 'lutador'}-sf20.json`; link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }}>Exportar ficha SF20</button>
      {fighter.complete && <PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />}
      {fighter.complete && <button className={button} type="button" disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        try { const { exportSF20Pdf } = await import('../lib/characterPdf'); await exportSF20Pdf(fighter, locale, pdfFormat, themeId); setStatus('PDF SF20 gerado.'); }
        catch (error) { setStatus((error as Error).message); }
        finally { setPdfBusy(false); }
      }}>Salvar PDF SF20</button>}
    </footer>
    {status && <p role="status">{status}</p>}
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(null)} />}
  </main>;
}
