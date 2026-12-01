import React, { useState } from 'react';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { m20Reference } from '../data/m20References';
import { mageArchetypes, mageFlaws, mageMerits } from '../data/m20';
import {
  advancement, affiliations, attributes, backgroundAllowed, backgroundCost, backgrounds, backgroundsWithXp, backgroundSpent,
  balance, bonusCosts, canUseVariant, Category, eligibleAffinity, essences, issues, labels, limit,
  Mage, namesFor, newMage, parseMage, primarySkills, secondarySkills, skills, sphereLabel, spheres, sphereSpent, total, XpEntry,
} from '../lib/m20';

const field = 'block w-full rounded border border-gray-600 bg-gray-950 p-2';
const button = 'rounded border border-gray-500 px-3 py-2 disabled:opacity-40';
const steps = ['Identidade', 'Atributos', 'Habilidades', 'Antecedentes e foco', 'Esferas e Arete', 'Pontos de bônus', 'Revisão'];
const identity = [['name', 'Nome'], ['concept', 'Conceito'], ['nature', 'Natureza'], ['demeanor', 'Comportamento']] as const;
const backgroundLabel = (mage: Mage, name: string) => name === 'Avatar' && mage.faction === 'União Tecnocrática' ? 'Gênio (Avatar)' : name;
const display = (mage: Mage, category: Category, name: string) => category === 'spheres' ? sphereLabel(mage, name) :
  category === 'backgrounds' ? backgroundLabel(mage, name) : category === 'quintessence' ? 'Quintessência' : category === name ? labels[category] : name;

function Rating({ name, value, add, remove, increment = 1, help }: { key?: string; name: string; value: number; add?: () => void; remove?: () => void; increment?: number; help?: () => void }) {
  return <div className="flex min-w-0 items-center justify-between gap-2 border-b border-gray-800 py-1">
    <span className="flex min-w-0 items-center gap-1 break-words">{name}{help && <ReferenceButton title={name} open={help} />}</span>
    <div className="flex shrink-0 items-center gap-2">
      <button className={button} type="button" aria-label={`Diminuir ${name}`} onClick={remove} disabled={!remove}>−{increment > 1 && increment}</button>
      <output aria-label={name}>{value}</output>
      <button className={button} type="button" aria-label={`Aumentar ${name}`} onClick={add} disabled={!add}>+{increment > 1 && increment}</button>
    </div>
  </div>;
}

export function M20Creation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const [mage, setMage] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? parseMage(JSON.parse(saved)) : newMage();
    } catch { return newMage(); }
  });
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const help = (name: string) => <ReferenceButton title={name} open={() => setReference(m20Reference(name))} />;
  const [bonusCategory, setBonusCategory] = useState<Category>('attributes');
  const [traitType, setTraitType] = useState<'merits' | 'flaws'>('merits');
  const [catalogTrait, setCatalogTrait] = useState('');
  const [traitName, setTraitName] = useState('');
  const [traitCost, setTraitCost] = useState(1);
  const [status, setStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [xpCategory, setXpCategory] = useState<Exclude<Category, 'quintessence'>>('spheres');
  const [xpName, setXpName] = useState('');
  const [award, setAward] = useState(1);
  const [note, setNote] = useState('');
  const [roll, setRoll] = useState('');
  const [effectLevel, setEffectLevel] = useState(1);
  const [effectType, setEffectType] = useState(3);
  const [modifier, setModifier] = useState(0);

  function update(patch: Partial<Mage>) {
    const next = { ...mage, ...patch };
    setMage(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStatus(''); }
    catch { setStatus('O navegador não salvou a ficha. Exporte o JSON para preservar as escolhas.'); }
  }

  const catalog = traitType === 'merits' ? mageMerits : mageFlaws;
  const traitCosts = catalog[catalogTrait] ?? [1, 2, 3, 4, 5, 6, 7];
  const pending = issues(mage);
  const remainingBonus = balance(mage);
  const evolution = mage.complete ? advancement(mage) : null;
  const rating = (category: Category, name: string) => evolution?.ratings[category][name] ?? total(mage, category, name);

  function baseRow(category: 'attributes' | 'skills' | 'backgrounds' | 'spheres', name: string, left: number, maximum: number) {
    const dots = mage[category][name] ?? 0;
    const base = category === 'attributes' || category === 'spheres' && name === mage.affinity ? 1 : 0;
    const value = dots + base;
    const cost = category === 'backgrounds' ? backgroundCost(name) : 1;
    const allowed = category !== 'backgrounds' || backgroundAllowed(mage, name);
    const set = (delta: number) => update({ [category]: { ...mage[category], [name]: dots + delta } });
    const nameShown = display(mage, category, name);
    return <Rating key={name} name={nameShown} value={value} help={() => setReference(m20Reference(nameShown))}
      add={allowed && left >= cost && value < maximum && total(mage, category, name) < limit(mage, category) ? () => set(1) : undefined}
      remove={dots > 0 ? () => set(-1) : undefined} />;
  }

  function priorities(category: 'attributes' | 'skills') {
    const orderKey = category === 'attributes' ? 'attributeOrder' : 'skillOrder';
    const order = mage[orderKey];
    const groups: Record<string, string[]> = category === 'attributes' ? attributes : skills;
    const budget = category === 'attributes' ? [7, 5, 3] : [13, 9, 5];
    return <>
      <div className="grid gap-2 sm:grid-cols-3">
        {['Primário', 'Secundário', 'Terciário'].map((rank, index) => <label key={rank}>{rank} · {budget[index]} pontos
          <select className={field} aria-label={`${rank} · ${budget[index]} pontos`} value={order[index] ?? ''} disabled={index > order.length} onChange={event => {
            const next = order.slice(0, index);
            if (event.target.value) next.push(event.target.value);
            update({ [orderKey]: next, [category]: {} });
          }}>
            <option value="">Escolha o grupo</option>
            {Object.keys(groups).filter(group => !order.slice(0, index).includes(group)).map(group => <option key={group}>{group}</option>)}
          </select>
        </label>)}
      </div>
      {order.length === 3 && order.every(group => Object.hasOwn(groups, group)) && <div className="grid gap-3 lg:grid-cols-3">
        {order.map((group, index) => {
          const left = budget[index] - groups[group].reduce((value, name) => value + (mage[category][name] ?? 0), 0);
          return <section className="min-w-0 rounded border border-gray-700 p-3" key={group}>
            <h3 className="font-semibold">{group} · {left} pontos restantes</h3>
            {(category === 'skills' ? primarySkills[group as keyof typeof primarySkills] : groups[group]).map(name => baseRow(category, name, left, category === 'attributes' ? 5 : 3))}
            {category === 'skills' && <details><summary>Habilidades secundárias</summary>
              {secondarySkills[group as keyof typeof secondarySkills].filter(name => name !== 'Do' || mage.group === 'Irmandade Akáshica' || mage.skills.Do).map(name => baseRow(category, name, left, name === 'Do' ? mage.group === 'Irmandade Akáshica' ? 2 : 0 : 3))}
            </details>}
          </section>;
        })}
      </div>}
    </>;
  }

  function bonusRows(category: Category) {
    return namesFor(category).filter(name => category !== 'backgrounds' || backgroundAllowed(mage, name) || Boolean(mage.bonus.backgrounds?.[name])).map(name => {
      const dots = mage.bonus[category]?.[name] ?? 0;
      const value = total(mage, category, name);
      const cost = category === 'backgrounds' ? backgroundCost(name) : bonusCosts[category];
      const maximum = category === 'skills' && name === 'Do' ? mage.group === 'Irmandade Akáshica' ? 2 : 0 : limit(mage, category);
      const increment = category === 'quintessence' ? 4 : 1;
      const set = (delta: number) => update({ bonus: { ...mage.bonus, [category]: { ...mage.bonus[category], [name]: dots + delta } } });
      return <Rating key={name} name={display(mage, category, name)} value={value} help={() => setReference(m20Reference(display(mage, category, name)))} increment={increment}
        add={remainingBonus >= cost && value + increment <= maximum && (category !== 'backgrounds' || backgroundAllowed(mage, name)) ? () => set(1) : undefined}
        remove={dots ? () => set(-1) : undefined} />;
    });
  }

  function post(entry: XpEntry) {
    if (mage.xp.length >= 2000) { setStatus('Limite de lançamentos atingido.'); return; }
    const xp = [...mage.xp, entry];
    try { advancement({ ...mage, xp }); update({ xp }); }
    catch (error) { setStatus((error as Error).message); }
  }

  function exportJson() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(mage, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${mage.name.trim() || 'personagem'}-m20.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 text-gray-100">
    <button type="button" className={button} onClick={onBack}>Voltar à tela inicial</button>
    <h1 className="font-cinzel text-2xl">Mago: A Ascensão — M20</h1>
    {!mage.complete && <nav aria-label="Etapas M20" className="flex flex-wrap gap-2">
      {steps.map((name, step) => <button className={`${button} ${mage.step === step ? 'bg-indigo-900' : 'bg-gray-900'}`} type="button" key={name} aria-current={mage.step === step ? 'step' : undefined} onClick={() => update({ step })}>{name}</button>)}
    </nav>}
    <section className="space-y-4 rounded-xl border border-gray-800 bg-gray-900 p-4 sm:p-6">
      <h2 className="text-xl font-semibold">{mage.complete ? mage.name : steps[mage.step]}</h2>
      {!mage.complete && mage.step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {identity.map(([key, label]) => <div key={key}><label>{label}<input list={key === "nature" || key === "demeanor" ? "m20-archetypes" : undefined} className={field} maxLength={4000} value={mage[key]} onChange={event => update({ [key]: event.target.value })} /></label>
            {(key === 'nature' || key === 'demeanor') && <div className="mt-1 flex items-center gap-2">{help(label)}{mage[key].trim() && help(mage[key].trim())}</div>}
          </div>)}
          <label>Essência<select className={field} aria-label="Essência" value={mage.essence} onChange={event => update({ essence: event.target.value })}>
            <option value="">Escolha</option>{essences.map(name => <option key={name}>{name}</option>)}
          </select></label>
          <label>Afiliação<select className={field} aria-label="Afiliação" value={mage.faction} onChange={event => {
            const faction = event.target.value;
            const next = { ...mage, faction, group: '', affinity: '', alternatives: [], spheres: {} };
            const filter = (values: Record<string, number> = {}) => Object.fromEntries(Object.entries(values).filter(([name]) => backgroundAllowed(next, name)));
            update({ faction, group: '', affinity: '', alternatives: [], spheres: {}, backgrounds: filter(mage.backgrounds), bonus: { ...mage.bonus, backgrounds: filter(mage.bonus.backgrounds) } });
          }}>
            <option value="">Escolha</option>{Object.keys(affiliations).map(name => <option key={name}>{name}</option>)}
          </select></label>
          <label>Grupo<select className={field} aria-label="Grupo" value={mage.group} disabled={!mage.faction} onChange={event => {
            const group = event.target.value;
            update({ group, affinity: '', alternatives: mage.alternatives.filter(sphere => canUseVariant({ ...mage, group }, sphere)) });
          }}>
            <option value="">Escolha</option>{Object.keys(affiliations[mage.faction] ?? {}).map(name => <option key={name}>{name}</option>)}
          </select></label>
          <label>Esfera de Afinidade<select className={field} aria-label="Esfera de Afinidade" disabled={!mage.group} value={mage.affinity} onChange={event => update({ affinity: event.target.value })}>
            <option value="">Escolha</option>{eligibleAffinity(mage).map(name => <option value={name} key={name}>{sphereLabel(mage, name)}</option>)}
          </select></label>
        </div>
        <div className="flex flex-wrap gap-3">{[mage.essence, mage.faction, mage.group, 'Esfera de Afinidade', mage.affinity && sphereLabel(mage, mage.affinity)].filter(Boolean).map((name, index) => <span key={index} className="flex items-center gap-1">{help(name)}{name}</span>)}</div>
        <details><summary>Consultar arquétipos</summary><ul className="grid gap-1 sm:grid-cols-2">
          {mageArchetypes.map(name => <li key={name} className="flex items-center gap-2">{help(name)}{name}</li>)}
        </ul></details>
        <datalist id="m20-archetypes">{mageArchetypes.map(name => <option key={name} value={name} />)}</datalist>
        <label className="block">História, Avatar e motivação<textarea className={field} maxLength={4000} value={mage.notes} onChange={event => update({ notes: event.target.value })} /></label>
      </>}
      {!mage.complete && mage.step === 1 && priorities('attributes')}
      {!mage.complete && mage.step === 2 && <>
        <p className="text-sm text-gray-300">Distribuição inicial até 3 por Habilidade. Use Pontos de bônus para comprar o 4º e o 5º pontos, respeitando as restrições da Habilidade.</p>
        {priorities('skills')}
      </>}
      {!mage.complete && mage.step === 3 && <>
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="font-semibold">Foco {help("Paradigma")} {help("Prática")} {help("Instrumentos")}</legend>
          <label>Paradigma<textarea className={field} maxLength={4000} value={mage.paradigm} onChange={event => update({ paradigm: event.target.value })} /></label>
          <label>Prática<textarea className={field} maxLength={4000} value={mage.practice} onChange={event => update({ practice: event.target.value })} /></label>
          {mage.instruments.map((instrument, index) => <label key={index}>Instrumento {index + 1}
            <input className={field} maxLength={4000} value={instrument} onChange={event => update({ instruments: mage.instruments.map((item, at) => at === index ? event.target.value : item) })} />
          </label>)}
        </fieldset>
        <button type="button" className={button} disabled={mage.instruments.length >= 40} onClick={() => update({ instruments: [...mage.instruments, ''] })}>Adicionar instrumento</button>
        <label className="block"><input type="checkbox" checked={mage.shamanic} onChange={event => update({ shamanic: event.target.checked })} /> Conceito xamânico com acesso a Totem</label>
        <p>Antecedentes · {7 - backgroundSpent(mage)} pontos restantes</p>
        <div className="grid gap-x-4 sm:grid-cols-2">
          {backgrounds.filter(name => backgroundAllowed(mage, name) || Boolean(mage.backgrounds[name])).map(name => baseRow('backgrounds', name, 7 - backgroundSpent(mage), 5))}
        </div>
        <p className="text-sm text-gray-300">Aprimoramento, Santuário / Laboratório e Totem custam 2 pontos por graduação.</p>
      </>}
      {!mage.complete && mage.step === 4 && <>
        <p>Arete começa em 1. Cada ponto adicional custa 4 bônus, até o máximo inicial de 3.</p>
        {bonusRows('arete')}
        <p>Esferas · {6 - sphereSpent(mage)} pontos restantes. Seu primeiro ponto vem da Afinidade.</p>
        <div className="grid gap-x-4 sm:grid-cols-2">
          {spheres.map(name => baseRow('spheres', name, mage.affinity ? 6 - sphereSpent(mage) : 0, limit(mage, 'spheres')))}
        </div>
        {spheres.filter(name => canUseVariant(mage, name)).map(name => <label className="block" key={name}>
          <input type="checkbox" checked={mage.alternatives.includes(name)} onChange={event => update({ alternatives: event.target.checked ? [...mage.alternatives, name] : mage.alternatives.filter(item => item !== name) })} /> Usar a versão alternativa de {name}
        </label>)}
      </>}
      {!mage.complete && mage.step === 5 && <>
        <p role="status">Saldo de bônus · {remainingBonus} {help("Pontos de bônus")}</p>
        <details>
          <summary>Qualidades e Defeitos</summary>
          <form className="my-3 grid items-end gap-2 sm:grid-cols-4" onSubmit={event => {
            event.preventDefault();
            if (mage[traitType].length >= 100 || !traitName.trim() || traitType === 'merits' && remainingBonus < traitCost) return;
            update({ [traitType]: [...mage[traitType], { name: traitName.trim(), cost: traitCost }] });
            setTraitName('');
            setCatalogTrait('');
            setTraitCost(1);
          }}>
            <label>Tipo<select aria-label="Tipo" className={field} value={traitType} onChange={event => { setTraitType(event.target.value as typeof traitType); setTraitName(''); setCatalogTrait(''); setTraitCost(1); }}><option value="merits">Qualidade</option><option value="flaws">Defeito</option></select></label>
            <label>Catálogo M20<select aria-label="Catálogo M20" className={field} value={catalogTrait} onChange={event => {
              const name = event.target.value;
              setCatalogTrait(name); setTraitName(name); setTraitCost(catalog[name]?.[0] ?? 1);
            }}><option value="">Entrada personalizada</option>
              {Object.keys(catalog).map(name => <option key={name}>{name}</option>)}
            </select></label>
            <label>Nome do traço<input readOnly={Boolean(catalogTrait)} required maxLength={4000} className={field} value={traitName} onChange={event => setTraitName(event.target.value)} /></label>
            <label>Valor<select aria-label="Valor" className={field} value={traitCost} onChange={event => setTraitCost(Number(event.target.value))}>{traitCosts.map(value => <option key={value}>{value}</option>)}</select></label>
            {catalogTrait && help(catalogTrait)}
            <button className={button}>Adicionar</button>
          </form>
          <p>Defeitos creditam até 7 pontos ao saldo, mesmo que seus valores somem mais.</p>
          {(['merits', 'flaws'] as const).flatMap(type => mage[type].map((trait, index) => <p key={`${type}-${index}`}>
            {trait.name} · {trait.cost} <button type="button" className={button} onClick={() => update({ [type]: mage[type].filter((_, at) => at !== index) })}>Remover {trait.name}</button>
          </p>))}
        </details>
        <label>Comprar pontos<select className={field} aria-label="Comprar pontos" value={bonusCategory} onChange={event => setBonusCategory(event.target.value as Category)}>
          {(Object.keys(labels) as Category[]).map(category => <option key={category} value={category}>{labels[category]} · {bonusCosts[category]} bônus{category === 'backgrounds' ? ' (alguns custam 2)' : ''}</option>)}
        </select></label>
        <div className="grid gap-x-4 sm:grid-cols-2">{bonusRows(bonusCategory)}</div>
      </>}
      {(mage.complete || mage.step === 6) && <>
        <p className="flex flex-wrap items-center gap-2">{[mage.concept, mage.group, mage.essence].filter(Boolean).join(' · ')}{mage.group && help(mage.group)}{mage.essence && help(mage.essence)}</p>
        <p className="flex flex-wrap items-center gap-2">Natureza · {mage.nature} {help(mage.nature || "Natureza")} / Comportamento · {mage.demeanor} {help(mage.demeanor || "Comportamento")}</p>
        <p className="flex flex-wrap items-center gap-2">Afinidade · {sphereLabel(mage, mage.affinity)} {help("Esfera de Afinidade")} · Paradoxo inicial 0 {help("Paradoxo")}</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(labels) as Category[]).map(category => <section key={category}>
            <h3 className="font-semibold">{category === 'quintessence' ? 'Quintessência' : labels[category]}</h3>
            <ul>{namesFor(category).filter(name => rating(category, name) > 0 || category === 'quintessence').map(name => <li className="flex items-center gap-2" key={name}>{display(mage, category, name)} · {rating(category, name)} {help(display(mage, category, name))}</li>)}</ul>
          </section>)}
        </div>
        <details><summary>Foco e identidade</summary><p>Paradigma · {mage.paradigm}</p><p>Prática · {mage.practice}</p>
          <ul>{mage.instruments.filter(item => item.trim()).map((item, index) => <li key={index}>{item}</li>)}</ul><p>{mage.notes}</p>
        </details>
        {(['merits','flaws'] as const).map(type => mage[type].length > 0 && <div key={type}><h3>{type === 'merits' ? 'Qualidades' : 'Defeitos'}</h3>
          <ul>{mage[type].map((item, index) => <li key={index}>{item.name} · {item.cost} {help(item.name)}</li>)}</ul></div>)}
        {(['attributes', 'skills'] as const).some(category => namesFor(category).some(name => rating(category, name) >= 4)) && <details>
          <summary>Especialidades</summary>
          <div className="grid gap-2 sm:grid-cols-2">{(['attributes', 'skills'] as const).flatMap(category => namesFor(category)
            .filter(name => rating(category, name) >= 4).map(name => <label key={name}>Especialidade em {name}
              <input className={field} maxLength={4000} value={mage.specialties[name] ?? ''} onChange={event => update({ specialties: { ...mage.specialties, [name]: event.target.value } })} />
            </label>))}</div>
        </details>}
        {!mage.complete && pending.length > 0 && <ul className="list-disc pl-5 text-amber-200">{pending.map(item => <li key={item}>{item}</li>)}</ul>}
        {!mage.complete && <button className={`${button} bg-indigo-900`} type="button" disabled={pending.length > 0} onClick={() => update({ complete: true })}>Finalizar ficha M20</button>}
        {mage.complete && evolution && <>
          <details><summary>Evolução com XP · {evolution.xp} disponíveis</summary>
            <form className="my-3 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => { event.preventDefault(); post({ award, note }); }}>
              <label>XP recebido<input type="number" className={field} min="1" max="10000" value={award} onChange={event => setAward(Number(event.target.value))} /></label>
              <label>Origem do XP<input required maxLength={4000} className={field} value={note} onChange={event => setNote(event.target.value)} /></label>
              <button className={button}>Registrar XP</button>
            </form>
            <label className="block"><input type="checkbox" checked={mage.backgroundXp} disabled={mage.xp.some(entry => 'category' in entry && entry.category === 'backgrounds')} onChange={event => update({ backgroundXp: event.target.checked })} /> A crônica permite Antecedentes com XP</label>
            {mage.group !== 'Irmandade Akáshica' && <label className="block"><input type="checkbox" checked={mage.doTraining} disabled={mage.xp.some(entry => 'category' in entry && entry.category === 'skills' && entry.name === 'Do')} onChange={event => update({ doTraining: event.target.checked })} /> Acesso a treinamento Akáshico em Do aprovado pela mesa</label>}
            <form className="my-3 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => { event.preventDefault(); if (xpName) post({ category: xpCategory, name: xpName }); }}>
              <label>Categoria de XP<select aria-label="Categoria de XP" className={field} value={xpCategory} onChange={event => { setXpCategory(event.target.value as typeof xpCategory); setXpName(''); }}>
                {(['spheres','arete','attributes','skills','willpower', ...(mage.backgroundXp ? ['backgrounds'] : [])] as (typeof xpCategory)[]).map(category => <option key={category} value={category}>{labels[category]}</option>)}
              </select></label>
              <label>Característica de XP<select aria-label="Característica de XP" className={field} value={xpName} onChange={event => setXpName(event.target.value)}>
                <option value="">Escolha</option>{namesFor(xpCategory).filter(name => xpCategory !== 'backgrounds' || backgroundsWithXp.includes(name) && backgroundAllowed(mage, name)).map(name => <option key={name} value={name}>{display(mage, xpCategory, name)} · {rating(xpCategory, name)}</option>)}
              </select></label>
              <button className={button} disabled={!xpName}>Comprar com XP</button>
            </form>
            <ul>{evolution.history.map((entry, index) => <li key={index}>{entry.name} · {entry.points > 0 ? '+' : ''}{entry.points} XP</li>)}</ul>
            {mage.xp.length > 0 && <button type="button" className={button} onClick={() => update({ xp: mage.xp.slice(0, -1) })}>Desfazer último lançamento</button>}
          </details>
          <details>
            <summary>Rolagem de Arete</summary>
            <div className="my-2 grid gap-2 sm:grid-cols-3">
              <label>Maior nível de Esfera usado<select aria-label="Maior nível de Esfera usado" className={field} value={effectLevel} onChange={event => setEffectLevel(Number(event.target.value))}>
                {Array.from({ length: Math.max(...Object.values(evolution.ratings.spheres)) }, (_, index) => <option key={index}>{index + 1}</option>)}
              </select></label>
              <label>Tipo de efeito<select aria-label="Tipo de efeito" className={field} value={effectType} onChange={event => setEffectType(Number(event.target.value))}>
                <option value={3}>Coincidente</option><option value={4}>Vulgar sem testemunhas</option><option value={5}>Vulgar com testemunhas</option>
              </select></label>
              <label>Modificador de dificuldade<select aria-label="Modificador de dificuldade" className={field} value={modifier} onChange={event => setModifier(Number(event.target.value))}>
                {[-3, -2, -1, 0, 1, 2, 3].map(value => <option key={value}>{value}</option>)}
              </select></label>
            </div>
            <button className={button} type="button" onClick={() => {
              const highestSphere = Math.min(effectLevel, Math.max(...Object.values(evolution.ratings.spheres)));
              const difficulty = Math.max(3, Math.min(10, highestSphere + effectType + modifier));
              const dice = Array.from({ length: rating('arete', 'arete') }, () => Math.floor(Math.random() * 10) + 1);
              const successes = dice.filter(value => value >= difficulty).length;
              const ones = dice.filter(value => value === 1).length;
              const result = successes === 0 && ones ? 'Falha crítica' : `${Math.max(0, successes - ones)} sucesso(s)`;
              setRoll(`Dificuldade ${difficulty} · Dados ${dice.join(', ')} · ${result}`);
            }}>Rolar Arete</button>
            {roll && <p role="status">{roll}</p>}
          </details>
          <button className={button} disabled={mage.xp.length > 0} type="button" onClick={() => update({ complete: false, step: 6 })}>Editar criação</button>
        </>}
      </>}
    </section>
    <footer className="flex flex-wrap gap-2">
      {!mage.complete && mage.step > 0 && <button className={button} type="button" onClick={() => update({ step: mage.step - 1 })}>Etapa anterior</button>}
      {!mage.complete && mage.step < 6 && <button className={button} type="button" onClick={() => update({ step: mage.step + 1 })}>Próxima etapa</button>}
      <button className={button} type="button" onClick={exportJson}>Exportar ficha M20</button>
      {mage.complete && <button className={button} type="button" disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        try {
          const { exportM20Pdf } = await import('../lib/characterPdf');
          await exportM20Pdf(mage);
          setStatus('PDF M20 gerado.');
        } catch (error) { setStatus((error as Error).message); }
        finally { setPdfBusy(false); }
      }}>Salvar PDF M20</button>}
    </footer>
    {status && <p role="status">{status}</p>}
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(null)} />}
  </main>;
}
