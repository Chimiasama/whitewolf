import { useTheme } from '../lib/theme';
import type { IdentitySetting } from '../lib/classicIdentity';
import { ClassicIdentityField } from './ClassicIdentityField';
import { historicalReference } from '../data/historicalReferences';
import { v1Reference } from '../data/v1';
import { arcana, awakeningOrders, awakeningPaths } from '../data/awakening1';
import { huntedPsychics } from '../data/hunted1';
import { InfoModal } from './InfoModal';
import React, { useState } from 'react';
import { ClassicChoice } from './ClassicChoice';
import { ClassicHeader, ClassicRating, DerivedCombatValues, SheetIdentity, SheetTraitColumns, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { otherReference } from '../data/otherClassicReferences';
import { expansionTitles, type ExpansionEdition } from '../lib/expansionEditions';
import {
  advantageCost, affiliationOptions, bonusCost, chosenExpansionPowers, chronicleEdition, classicLimit, creationPoints,
  expansionAttributes, loadExpansionBook, expansionBonus, expansionBudgets, expansionDerived, expansionGroupLabels,
  expansionIssues, expansionLabel, expansionMerits, expansionSpecialties, expansionPowerName, expansionReserveNames, expansionSkills,
  expansionValue, faeFavored, faeTraits, geistKeys, prometheanBestowments, initialPowerBudget, isAffinity, lineageOptions, lostSeemings, natureOptions,
  newExpansion, parseExpansion, powerGroups, powerProblem, primaryPath, primaryVirtue, sumRatings, traitNames,
  awakeningRoteCost, awakeningRoteValid, huntedTraitOptions, roteLevel, type ExpansionCharacter, type ExpansionGroup, type ExpansionPower,
} from '../lib/expansions';

const steps = ['Conceito','Atributos','Habilidades','Vantagens','Toques finais','Ficha'];
const lineageLabels = { hunted1:'', awakening1:'Senda', hunter1:'Credo', daFae:'Origem', lost1:'Aparência feérica', promethean1:'Linhagem', geist1:'Limiar' };
const affiliationLabels = { hunted1:'', awakening1:'Ordem', hunter1:'', daFae:'Corte', lost1:'Corte', promethean1:'Refinamento', geist1:'Arquétipo' };
const identitySettings: Record<ExpansionEdition, IdentitySetting> = {
  hunted1:'hunted', hunter1:'hunter', awakening1:'awakening', daFae:'daFae',
  lost1:'lost', promethean1:'promethean', geist1:'geist',
};
const classicBonus = ['attributes','skills','advantages','powers','reserves'] as const;
const last = steps.length - 1;
const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
function changeRating(values: Record<string, number>, name: string, rating: number) {
  const next = { ...values };
  if (rating) next[name] = rating;
  else delete next[name];
  return next;
}

type CreationProps = { edition: ExpansionEdition; storageKey: string; onBack: () => void };

export function ExpansionCreation(props: CreationProps) {
  const [attempt,setAttempt] = useState(0);
  const [failure,setFailure] = useState(false);
  const [book,setBook] = useState<Awaited<ReturnType<typeof loadExpansionBook>>>();
  React.useEffect(() => {
    let active = true;
    loadExpansionBook(props.edition).then(
      value => { if (active) setBook(value); },
      () => { if (active) setFailure(true); },
    );
    return () => { active = false; };
  },[props.edition,attempt]);

  if (failure) return <section className="classic-panel">
    <p role="alert">Não foi possível abrir o catálogo desta edição.</p>
    <button type="button" className={button} onClick={() => {setFailure(false); setAttempt(value => value+1);}}>Tentar novamente</button>
    <button type="button" className={button} onClick={props.onBack}>Voltar à tela inicial</button>
  </section>;
  if (!book) return <p role="status">Carregando catálogo…</p>;
  return <ExpansionEditor {...props} book={book} />;
}

function ExpansionEditor({ edition, storageKey, onBack, book }: CreationProps & {book:Awaited<ReturnType<typeof loadExpansionBook>>}) {
  const { resolved: themeId } = useTheme();
  const [c,setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = parseExpansion(JSON.parse(saved));
        if (parsed.edition === edition) return parsed;
      }
    } catch { /* Leave invalid saves in storage for recovery. */ }
    return newExpansion(edition);
  });
  const [ref,setRef] = useState<ReferenceEntry>();
  const [status,setStatus] = useState('');
  const [unsaved,setUnsaved] = useState(false);
  const [confirmExit,setConfirmExit] = useState(false);
  React.useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload',warn);
    return () => window.removeEventListener('beforeunload',warn);
  },[unsaved]);
  const [attempted,setAttempted] = useState(false);
  const [pdfBusy,setPdfBusy] = useState(false);
  const [pdfFormat,setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [bonus,setBonus] = useState<ExpansionGroup>('attributes');
  const [catalogGroup,setCatalogGroup] = useState('');
  const [query,setQuery] = useState('');
  const [meritSearch,setMeritSearch] = useState('');
  const [traitName,setTraitName] = useState('');
  const [traitCost,setTraitCost] = useState(1);
  const hunted = edition === 'hunted1';
  const awakening = edition === 'awakening1';
  const [roteName,setRoteName] = useState('');
  const [roteRequirements,setRoteRequirements] = useState<Record<string,number>>({});
  const classic = !chronicleEdition(edition);
  const identitySetting = identitySettings[edition];
  const creationSteps = classic ? steps : steps.map((name, index) => index === 3 ? 'Modelo e Vantagens' : name);
  const merits = expansionMerits(c);
  const availableTraits = edition === 'daFae' ? faeTraits() : hunted ? huntedTraitOptions() : [];
  const traitOptions = availableTraits.find(item => item.name === traitName)?.values ?? [];
  const chosen = chosenExpansionPowers(c);
  const issues = expansionIssues(c);
  const lineage = lineageLabels[edition];
  const affiliation = affiliationLabels[edition];
  const powerLabel = expansionPowerName(edition);
  const display = (name: string) => expansionLabel(edition,name);
  const groupLabel = (group: ExpansionGroup) => group === 'powers' ? powerLabel : group === 'advantages' ? classic ? 'Antecedentes' : 'Méritos' : expansionGroupLabels[group];

  function update(patch: Partial<ExpansionCharacter>) {
    const next = { ...c,...patch };
    setCharacter(next);
    try {
      localStorage.setItem(storageKey,JSON.stringify(next));
      setUnsaved(false);
      setStatus('');
    } catch { setUnsaved(true); setStatus('Não foi possível salvar no navegador. Exporte o JSON para guardar a ficha.'); }
  }
  function reference(name: string): ReferenceEntry | undefined {
    const family = name.endsWith(' inicial') ? name.slice(0,-8)
      : name === 'Chave da Vida' ? 'Chaves'
      : name.startsWith('Benevolência da Corte · ') || name.startsWith('Vazio · ') ? name.split(' · ')[0] : name;
    if (family !== name) return reference(family);
    if (Object.hasOwn(book.refs,name)) {
      const item = book.refs[name];
      return { title:name, text:item.text, source:`${item.book} · linha ${item.line}`, language:'pt-BR' };
    }
    if (hunted) {
      const base = v1Reference(name,'pt');
      return base.source?.startsWith('Vampiro') ? base : historicalReference('guide',name);
    }
    const shared = otherReference(classic ? 'changeling2' : 'darkness1',name,'pt');
    return shared?.language === 'en' ? undefined : shared;
  }
  function consult(name: string) {
    const item = reference(name);
    return item ? () => setRef(item) : undefined;
  }
  function help(name: string) {
    const open = consult(name);
    return open && <ReferenceButton title={display(name)} open={open} />;
  }
  function text(name: string, key: 'name' | 'concept' | 'variant' | 'beastSpecialty' | 'motivation' | 'method' | 'residence' | 'player' | 'chronicle') {
    if (key !== 'player' && key !== 'beastSpecialty' && (key !== 'variant' || edition === 'geist1')) {
      return <ClassicIdentityField setting={identitySetting} kind={key === 'variant' ? 'geistBond' : key}
        label={name} value={c[key]} onChange={value => update({[key]:value})}
        help={key === 'motivation' || key === 'method' || key === 'residence' ? help(name) : undefined} />;
    }
    return <label>{name}<input className={field} maxLength={4000} value={c[key]} onChange={event => update({[key]:event.target.value})} /></label>;
  }
  function selectIdentity(label: string, key: 'lineage' | 'affiliation' | 'variant' | 'nature' | 'demeanor', options: string[]) {
    return <ClassicChoice label={label} value={c[key]} options={options} help={help} fieldReference={label} onChange={value => {
      if (c[key] === value) return;
      const patch = { [key]: value };
      if (key === 'affiliation' && awakening && awakeningOrders[value]?.length && c.advantages['Língua Sublime']) {
        update({...patch,advantages:changeRating(c.advantages,'Língua Sublime',0)});
        return;
      }
      if (key === 'lineage' && edition === 'lost1' && c.variant && !lostSeemings[value]?.includes(c.variant)) {
        update({...patch,variant:''});
        setStatus('Escolha um Kith da nova Aparência feérica.');
        return;
      }
      if (key === 'lineage' && edition === 'geist1' && c.keys.length === 2 && !c.keys.some(name => geistKeys[value]?.includes(name))) {
        update(patch);
        setStatus('Substitua uma das Chaves por uma do novo Limiar para finalizar a ficha.');
        return;
      }
      update(patch);
    }} />;
  }
  function identity() {
    return <>
      <p>{help('Criação')}</p>
      {edition === 'hunter1' && <label><input type="checkbox" checked={c.optional} onChange={event => {
        const optional = event.target.checked;
        const options = {...c,optional};
        const keep = (group: ExpansionGroup, ratings: Record<string, number>) =>
          Object.fromEntries(Object.entries(ratings).filter(([name]) => traitNames(options,group).includes(name)));
        update({optional, lineage:lineageOptions(edition,optional).includes(c.lineage) ? c.lineage : '', variant:optional ? c.variant : '',
          nature:natureOptions(edition,false,optional).includes(c.nature) ? c.nature : '',
          demeanor:natureOptions(edition,true,optional).includes(c.demeanor) ? c.demeanor : '',
          skills:keep('skills',c.skills), advantages:keep('advantages',c.advantages),
          specialties:c.specialties.filter(item => !item.skill || [...traitNames(options,'skills'), ...traitNames(options,'attributes')].includes(item.skill)),
          bonus:{...c.bonus,skills:keep('skills',c.bonus.skills ?? {}),advantages:keep('advantages',c.bonus.advantages ?? {})},
          selected:optional ? c.selected : chosen.filter(power => !power.optional).map(power => power.id)});
      }} /> Usar opções do Companheiro com autorização do Narrador {help('Opções do Companheiro')}</label>}
      <div className="grid gap-3 sm:grid-cols-2">
        {text('Nome','name')}{text('Conceito','concept')}
        {classic && !hunted && <>
          {selectIdentity(lineage,'lineage',lineageOptions(edition,c.optional))}
          {affiliation && selectIdentity(affiliation,'affiliation',affiliationOptions(edition))}
        </>}
        {edition === 'hunter1' && c.optional && <label>Modelo de criação<select className={field} value={c.variant} onChange={event => {
          const variant = event.target.value;
          if (variant === 'Kiswah') {
            update({variant, skills:changeRating(c.skills,'Armas de Fogo',Math.min(1,c.skills['Armas de Fogo'] ?? 0)),
              bonus:{...c.bonus,skills:changeRating(c.bonus.skills ?? {},'Armas de Fogo',0)}});
          } else update({variant, kiswahExceptions:false, selected:chosen.filter(power => !power.kiswah).map(power => power.id)});
        }}>
          <option value="">Imbuído</option><option>Kiswah</option>
        </select>{help('Kiswah')}</label>}
        {hunted && <>{text('Motivação','motivation')}{text('Método','method')}{text('Residência','residence')}</>}
        {(hunted || awakening) && <>{text('Jogador','player')}{text('Crônica','chronicle')}</>}
        {selectIdentity(classic ? 'Natureza' : 'Virtude','nature',natureOptions(edition,false,c.optional))}
        {selectIdentity(classic ? 'Comportamento' : 'Vício','demeanor',natureOptions(edition,true,c.optional))}
      </div>
      {edition === 'hunter1' && c.variant === 'Kiswah' && <label>
        <input type="checkbox" checked={c.kiswahExceptions} onChange={event => update({kiswahExceptions:event.target.checked})} />
        {' '}O Narrador autorizou exceções em Vigor, Expressão ou Arsenal {help('Kiswah')}
      </label>}
      {edition === 'hunter1' && c.lineage && <p>Virtude primária · {primaryVirtue(c)}. Caminho Primário · {primaryPath(c)}.</p>}
      {edition === 'daFae' && c.lineage && <p>Herança {help(`Herança · ${c.lineage}`)}{c.lineage === 'Inanimae' && ' · Dois Ecos e um Aspecto maior iniciais.'}</p>}
      {edition === 'daFae' && c.affiliation && <p>Domínio favorito · {faeFavored[c.affiliation] ?? 'Nenhum'}.</p>}
    </>;
  }
  function allocate(group: 'attributes' | 'skills') {
    const choices = group === 'attributes' ? expansionAttributes(edition) : expansionSkills(edition,c.optional);
    const budgets = expansionBudgets(edition)[group];
    const order = c.order[group];
    return <>
      <div className="grid gap-3 sm:grid-cols-3">
        {order.map((name,i) => <label key={i}>{['Primária','Secundária','Terciária'][i]} · {budgets[i]} pontos
          <select className={field} value={name} onChange={event => {
            const next = [...order];
            const duplicate = next.indexOf(event.target.value);
            [next[i],next[duplicate]] = [next[duplicate],next[i]];
            update({order:{...c.order,[group]:next}});
          }}>{Object.keys(choices).map(option => <option key={option}>{option}</option>)}</select>
        </label>)}
      </div>
      <div className="classic-sheet-columns">{order.map((name,i) => {
        const spent = creationPoints(c,group,choices[name]);
        return <section className="classic-summary-card" key={name}><h3>{name} · {spent}/{budgets[i]}</h3>
          {choices[name].map(trait => {
            const raw = c[group][trait] ?? 0;
            const value = awakening && group === 'attributes' ? 1 + raw : expansionValue(c,group,trait);
            const next = changeRating(c[group],trait,raw+1);
            const cost = creationPoints({...c,[group]:next},group,choices[name]);
            return <ClassicRating key={trait} name={display(trait)} value={value} maximum={5} help={consult(trait)}
              add={cost <= budgets[i] && value < (awakening && group === 'attributes' ? 5 : classicLimit(c,group,trait,false)) ? () => update({[group]:next}) : undefined}
              remove={raw ? () => update({[group]:changeRating(c[group],trait,raw-1)}) : undefined} />;
          })}
        </section>;
      })}</div>
    </>;
  }
  function advantageOptions() {
    return <details className="classic-summary-card"><summary>{groupLabel('advantages')} · {advantageCost(c)}/{classic ? 5 : 7}</summary>
      <label>Buscar {groupLabel('advantages').toLowerCase()}<input className={field} type="search" value={meritSearch} onChange={event => setMeritSearch(event.target.value)} /></label>
      {!classic && expansionReserveNames(edition).map(name => {
        const value = expansionValue(c,'reserves',name);
        const bump = (delta: number) => update({reserves:changeRating(c.reserves,name,value - 1 + delta)});
        return <ClassicRating key={name} name={name} maximum={3} value={value} increment={1} help={consult(name)}
          add={value < 3 && advantageCost(c)+3 <= 7 ? () => bump(1) : undefined} remove={value > 1 ? () => bump(-1) : undefined} />;
      })}
      {Object.entries(merits).filter(([name]) => normalize(display(name)).includes(normalize(meritSearch))).map(([name,dots]) => {
        const count = c.advantages[name] ?? 0;
        if (classic) return <ClassicRating key={name} name={name} value={expansionValue(c,'advantages',name)} maximum={5} help={consult(name)}
          add={advantageCost(c)<5 && expansionValue(c,'advantages',name)<5 ? () => update({advantages:changeRating(c.advantages,name,count+1)}) : undefined}
          remove={count ? () => update({advantages:changeRating(c.advantages,name,count-1)}) : undefined} />;
        return <div className="flex items-center gap-3" key={name}>
          <label className="grow">{display(name)}<select className={field} value={count} onChange={event => update({advantages:changeRating(c.advantages,name,Number(event.target.value))})}>
            {Array.from(new Set([0,...dots])).map(rating => <option key={rating} value={rating}
              disabled={rating !== count && advantageCost({...c,advantages:changeRating(c.advantages,name,rating)})>7}>{rating || 'Nenhum'}</option>)}
          </select></label>{help(name)}
        </div>;
      })}
    </details>;
  }
  function basePowers() {
    return powerGroups(edition).length > 0 && <details open={hunted || awakening || undefined} className="classic-summary-card">
      <summary>{powerLabel} · {sumRatings(c.powers)}/{initialPowerBudget(c)}</summary>{help(powerLabel)}
      {powerGroups(edition).map(name => {
        const count = c.powers[name] ?? 0;
        const maximum = classicLimit(c,'powers',name,false);
        return <ClassicRating key={name} name={name} value={expansionValue(c,'powers',name)} maximum={maximum} help={consult(name)}
          add={sumRatings(c.powers)<initialPowerBudget(c) && expansionValue(c,'powers',name)<maximum ? () => update({powers:changeRating(c.powers,name,count+1)}) : undefined}
          remove={count ? () => update({powers:changeRating(c.powers,name,count-1)}) : undefined} />;
      })}
    </details>;
  }
  function togglePower(power: ExpansionPower) {
    if (c.selected.includes(power.id)) {
      const rest = chosen.filter(item => item.id !== power.id);
      if (rest.some(item => powerProblem(c,item,rest.filter(other => other !== item)) && !powerProblem(c,item,chosen.filter(other => other !== item)))) {
        setStatus('Retire primeiro os poderes que dependem desta escolha.');
        return;
      }
      update({selected:rest.map(item => item.id)});
    } else if (!powerProblem(c,power,chosen)) update({selected:[...c.selected,power.id]});
  }
  function powerCatalog() {
    const groups = [...new Set(book.powers.map(power => power.group))];
    const current = groups.includes(catalogGroup) ? catalogGroup : groups[0];
    const title = hunted ? 'Feitiços de Taumaturgia' : awakening ? 'Clássicos' : edition === 'hunter1' ? 'Limiares' : edition === 'daFae' ? 'Truques' : edition === 'geist1' ? 'Cerimônias' : powerLabel;
    return <section className="classic-summary-card">
      <h3>{title} · {awakening ? `${awakeningRoteCost(c)}/6 pontos` : `${chosen.length} selecionados`} {help(title)}</h3>
      {awakening && c.customRotes.map((rote, index) => <p key={index}>
        {rote.name} · {Object.entries(rote.requirements).map(([name, rank]) => `${name} ${rank}`).join(', ')}
        {!c.complete && <button type="button" className={button} onClick={() =>
          update({customRotes:c.customRotes.filter((_, item) => item !== index)})}>Remover {rote.name}</button>}
      </p>)}
      {awakening && !c.complete && <details>
        <summary>Registrar clássico do livro</summary>
        <label>Nome do clássico<input className={field} value={roteName} maxLength={150} onChange={event => setRoteName(event.target.value)} /></label>
        <div className="grid gap-2 sm:grid-cols-3">{arcana.filter(name => (c.powers[name] ?? 0) > 0 || roteRequirements[name]).map(name =>
          <label key={name}>{name}<select className={field} value={roteRequirements[name] ?? 0} onChange={event =>
            setRoteRequirements(changeRating(roteRequirements,name,Number(event.target.value)))}>
            <option value={0}>Sem requisito</option>
            {Array.from({length:c.powers[name] ?? 0},(_,i) => <option key={i+1}>{i+1}</option>)}
          </select></label>)}</div>
        <button type="button" className={button} disabled={!awakeningRoteValid(c,{name:roteName,requirements:roteRequirements}) ||
          awakeningRoteCost(c) + roteLevel({name:roteName,requirements:roteRequirements}) > 6 ||
          [...chosen,...c.customRotes].some(item => normalize(item.name) === normalize(roteName.trim()))}
          onClick={() => {
            update({customRotes:[...c.customRotes,{name:roteName.trim(),requirements:roteRequirements}]});
            setRoteName(''); setRoteRequirements({});
          }}>Registrar clássico</button>
      </details>}
      {chosen.length > 0 && <ul>{chosen.map(power => <li key={power.id}>
        {power.group} · {power.name} ({hunted ? `${2*power.level} PB` : power.level}) {help(power.id)}
        {!c.complete && <button type="button" className={button} aria-label={`Remover ${power.name}`} onClick={() => togglePower(power)}>Remover</button>}
      </li>)}</ul>}
      <details open={!c.complete && c.step !== 3}>
        <summary>Consultar catálogo</summary>
        <div className="grid gap-3 sm:grid-cols-2">
          <label>Grupo de {title.toLowerCase()}<select className={field} value={current} onChange={event => setCatalogGroup(event.target.value)}>
            {groups.map(name => <option key={name}>{name}</option>)}
          </select></label>
          <label>Buscar poder<input className={field} type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
        </div>
        {isAffinity(c,current) && <p>Grupo de afinidade</p>}{help(current)}
        <ul className="space-y-2">{book.powers.filter(power => power.group === current && normalize(power.name).includes(normalize(query))).map(power => {
          const picked = c.selected.includes(power.id);
          const problem = !picked ? powerProblem(c,power,chosen) : '';
          return <li key={power.id} className="border-b border-gray-700 pb-1">
            <div className="flex flex-wrap items-center gap-2">
              <span>{power.name} · {hunted ? `nível ${power.level} · ${2*power.level} PB` : power.level}{power.optional && ' · Companheiro'}</span>{help(power.id)}
              {!c.complete && !picked && <button type="button" className={button} disabled={!!problem} onClick={() => togglePower(power)}
                aria-label={`Selecionar ${power.name}`}>Selecionar</button>}
            </div>
            {!c.complete && problem && <small>{problem}</small>}
          </li>;
        })}</ul>
      </details>
    </section>;
  }
  function keys() {
    const options = Object.values(geistKeys).flat();
    return <details className="classic-summary-card"><summary>Chaves · {c.keys.length}/2</summary>{help('Chaves')}
      {options.map(name => <label key={name} className="block"><input type="checkbox" checked={c.keys.includes(name)}
        disabled={!c.keys.includes(name) && c.keys.length === 2} onChange={event => update({
          keys:event.target.checked ? [...c.keys,name] : c.keys.filter(key => key !== name),
        })} /> {name}{geistKeys[c.lineage]?.includes(name) && ' · Chave do Limiar'}</label>)}
    </details>;
  }
  function bonusOptions() {
    const names = traitNames(c,bonus);
    return <>
      <p>{expansionBonus(c)} Pontos de Bônus disponíveis {help('Pontos de Bônus')}</p>
      <label>Categoria de bônus<select className={field} value={bonus} onChange={event => setBonus(event.target.value as ExpansionGroup)}>
        {classicBonus.filter(group => edition !== 'hunter1' || group !== 'powers').map(group => <option key={group} value={group}>{groupLabel(group)}</option>)}
      </select></label>
      {names.map(name => {
        const value = expansionValue(c,bonus,name);
        const paid = c.bonus[bonus]?.[name] ?? 0;
        const cost = bonusCost(edition,bonus,name) + (hunted && bonus === 'reserves' && huntedPsychics.includes(name) &&
          !paid && huntedPsychics.some(other => c.bonus.reserves?.[other]) ? 7 : 0);
        const max = classicLimit(c,bonus,name,true);
        const bump = (amount: number) => update({bonus:{...c.bonus,[bonus]:changeRating(c.bonus[bonus] ?? {},name,paid+amount)}});
        return <ClassicRating key={name} name={`${name} · ${cost} PB`} value={value} maximum={max} help={consult(name)}
          add={value<max && expansionBonus(c)>=cost ? () => bump(1) : undefined} remove={paid ? () => bump(-1) : undefined} />;
      })}
      {(edition === 'daFae' || hunted) && <details className="classic-summary-card"><summary>Qualidades e Defeitos</summary>
        {help('Qualidades e Defeitos')}
        <ClassicChoice label="Qualidade ou Defeito" value={traitName} options={availableTraits.map(item => item.name)} help={help}
          onChange={name => {setTraitName(name); setTraitCost(availableTraits.find(item => item.name === name)?.values[0] ?? 1);}} />
        {traitOptions.length > 0 && <label>Custo em Pontos de Bônus<select className={field} value={traitCost} onChange={event => setTraitCost(Number(event.target.value))}>
          {traitOptions.map(value => <option key={value} value={value}>{value}</option>)}
        </select></label>}
        <button className={button} type="button" disabled={!traitOptions.includes(traitCost) || c.traits.some(item => item.name === traitName) ||
          c.traits.length >= 15 || traitCost > expansionBonus(c) ||
          hunted && traitCost > 0 && c.traits.filter(item => item.value > 0).reduce((sum,item) => sum + item.value,0) + traitCost > 7 ||
          traitCost < 0 && c.traits.filter(item => item.value<0).reduce((sum,item) => sum-item.value,0)-traitCost > 7}
          onClick={() => {update({traits:[...c.traits,{name:traitName.trim(),value:traitCost}]}); setTraitName('');}}>Registrar</button>
        <ul>{c.traits.map((item,i) => <li key={i}>{item.name} · {item.value} {help(item.name)} <button type="button" className={button}
          onClick={() => update({traits:c.traits.filter((_,j) => i!==j)})}>Remover</button></li>)}</ul>
      </details>}
    </>;
  }
  function specialties() {
    const names = [...(!classic ? [] : traitNames(c,'attributes').filter(name => expansionValue(c,'attributes',name)>=4)),
      ...traitNames(c,'skills').filter(name => expansionValue(c,'skills',name)>=(classic && edition !== 'daFae' ? 4 : 1))];
    const count = classic ? c.specialties.length : 3;
    return <section className="classic-summary-card"><h3>Especializações</h3>{edition === 'daFae' && <p>Especializações de Habilidades custam 1 ponto de bônus cada.</p>}
      {Array.from({length:count},(_,i) => {
        const item=c.specialties[i] ?? { skill:'',name:'' };
        const patch = (values: Partial<typeof item>) => {
          const next=Array.from({length:count},(_,j) => c.specialties[j] ?? {skill:'',name:''});
          next[i]={...item,...values};
          update({specialties:next});
        };
        return <div key={i} className="grid gap-2 sm:grid-cols-2">
          <label>Característica {i+1}<select className={field} value={item.skill} onChange={event => patch({skill:event.target.value})}>
            <option value="">Escolha</option>{names.map(name => <option key={name} value={name}>{display(name)}</option>)}
          </select></label>
          {classic && <button type="button" className={button} onClick={() => update({specialties:c.specialties.filter((_,j) => j !== i)})}>Remover especialização {i+1}</button>}
          <label>Especialização {i+1}<input className={`${field} italic`} value={item.name} maxLength={4000} onChange={event => patch({name:event.target.value})} /></label>
        </div>;
      })}
      {classic && <button type="button" className={button} disabled={c.specialties.length>=30} onClick={() => update({specialties:[...c.specialties,{skill:'',name:''}]})}>Adicionar especialização</button>}
    </section>;
  }
  function listField(title: string, key: 'echoes'|'minorAspects'|'majorAspects') {
    return <section className="classic-summary-card"><h3>{title} {help(title)}</h3>
      {c[key].map((value,i) => <div className="flex gap-2" key={i}>
        <input className={field} aria-label={`${title} ${i+1}`} maxLength={4000} value={value}
          onChange={event => update({[key]:c[key].map((item,j) => i===j ? event.target.value : item)})} />
        <button className={button} type="button" onClick={() => update({[key]:c[key].filter((_,j) => i!==j)})}>Remover</button>
      </div>)}
      <button className={button} type="button" disabled={c[key].length>=25} onClick={() => update({[key]:[...c[key],'']})}>Adicionar</button>
    </section>;
  }
  function notes() {
    return <ClassicIdentityField setting={identitySetting} kind="notes" label="Anotações" value={c.notes}
      onChange={notes => update({notes})} multiline />;
  }
  function sheet() {
    const specialties = expansionSpecialties(c);
    return <>
      <h2>{c.name || 'Ficha de personagem'}</h2>
      <SheetIdentity fields={[
        ['Jogador',c.player],['Crônica',c.chronicle],['Motivação',c.motivation,help('Motivação')],
        ['Método',c.method,help('Método')],['Residência',c.residence,help('Residência')],
        ['Conceito',c.concept],[lineage,c.lineage,help(c.lineage)],[affiliation,c.affiliation,help(c.affiliation)],
        [edition==='geist1' ? 'Chave da Vida' : edition==='lost1' ? 'Kith' : 'Modelo',c.variant,help(edition==='geist1' ? 'Chave da Vida' : c.variant)],
        [classic?'Natureza':'Virtude',c.nature,help(c.nature)],[classic?'Comportamento':'Vício',c.demeanor,help(c.demeanor)],
        ...Object.entries(expansionDerived(c)).map(([name,value]) => [name,value,help(name)] as const),
        ['Melhoramento',edition==='promethean1' ? prometheanBestowments[c.lineage] : '',edition==='promethean1' && help(prometheanBestowments[c.lineage] ?? '')],
        ['Virtude primária',edition==='hunter1' ? primaryVirtue(c) : ''],['Domínio favorito',edition==='daFae' ? faeFavored[c.affiliation] || 'Nenhum' : ''],
        ['Chaves',c.keys.join(', '),help('Chaves')],['Ecos',c.echoes.filter(Boolean).join(' · '),help('Ecos')],
        ['Aspectos menores',c.minorAspects.filter(Boolean).join(' · '),help('Aspectos menores')],
        ['Aspectos maiores',c.majorAspects.filter(Boolean).join(' · '),help('Aspectos maiores')],
      ]} />
      {(['attributes','skills'] as const).map(group => <SheetTraitColumns key={group} title={groupLabel(group)}
        groups={group==='attributes'?expansionAttributes(edition):expansionSkills(edition,c.optional)} render={name => {
          const value=expansionValue(c,group,name);
          const specialty = [...new Set(specialties.filter(item => item.skill === name && item.name).map(item => item.name))].join(', ');
          return (value > 0 || specialty) && <li key={name}>{display(name)} · {value} {specialty && <em>{specialty}</em>} {help(name)}</li>;
        }} />)}
      <div className="classic-sheet-columns">{(['advantages','powers'] as const).map(group => <section key={group} className="classic-summary-card">
        <h3>{groupLabel(group)}</h3>
        {traitNames(c,group).filter(name=>expansionValue(c,group,name)>0).map(name => <p key={name}>{display(name)} · {expansionValue(c,group,name)} {help(name)}</p>)}
      </section>)}</div>
      {powerCatalog()}
      {Object.hasOwn(book.refs,'Experiência') && <p>Experiência {help('Experiência')}</p>}
      {edition === 'geist1' && <details className="classic-summary-card">
        <summary>Combinações de Chaves e Manifestações</summary>
        {powerGroups(edition).map(group => <details key={group}>
          <summary>{group}</summary>
          <ul>{Object.keys(book.refs).filter(name => name.startsWith(`${group} · linha `)).map(name =>
            <li key={name}>{name.split(' · ').at(-1)} {help(name)}</li>)}</ul>
        </details>)}
      </details>}
      {c.traits.length > 0 && <section className="classic-summary-card"><h3>Qualidades e Defeitos</h3>
        <ul>{c.traits.map(item => <li key={item.name}>{item.name} · {item.value} {help(item.name)}</li>)}</ul>
      </section>}
      {c.notes && <p className="whitespace-pre-wrap">{c.notes}</p>}
      {!c.complete && <>
        {attempted && issues.length>0 && <ul role="alert">{issues.map(issue=><li key={issue}>{issue}</li>)}</ul>}
        <button type="button" className={`${button} classic-primary`} onClick={() => {
          setAttempted(true);
          if (!issues.length) update({complete:true});
        }}>Finalizar ficha</button>
      </>}
    </>;
  }
  function download() {
    const file = URL.createObjectURL(new Blob([JSON.stringify(c,null,2)],{type:'application/json'}));
    const link = document.createElement('a');
    link.href=file;
    link.download=`${c.name.trim()||'personagem'}-${edition}.json`;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(file),1000);
  }
  async function pdf() {
    setPdfBusy(true);
    try {
      const { exportExpansionPdf } = await import('../lib/characterPdf');
      await exportExpansionPdf(c,pdfFormat,themeId);
    } catch { setStatus('Não foi possível exportar o PDF.'); }
    finally { setPdfBusy(false); }
  }

  return <main className="classic-creator classic-creator-compact" data-classic-game={edition === 'hunted1' ? 'vampire' : edition === 'hunter1' ? 'hunter' : edition === 'daFae' ? 'changeling' : 'chronicles'}>
    <ClassicHeader game={edition==='hunter1' || hunted ? 'vampire':'mage'} title={expansionTitles[edition]} step={c.step} steps={creationSteps}
      navigationLabel="Etapas de criação" complete={c.complete} onBack={() => unsaved ? setConfirmExit(true) : onBack()} selectStep={step=>update({step})} />
    <section className="classic-panel space-y-4">
      {!c.complete && <h2 className="classic-section-title">{creationSteps[c.step]}</h2>}
      {!c.complete && c.step===0 && identity()}
      {!c.complete && c.step===1 && allocate('attributes')}
      {!c.complete && c.step===2 && <>{allocate('skills')}{!classic && specialties()}</>}
      {!c.complete && c.step===3 && <>
        {!classic && <div className="grid gap-3 sm:grid-cols-2">
          {selectIdentity(lineage,'lineage',lineageOptions(edition,c.optional))}
          {affiliation && selectIdentity(affiliation,'affiliation',affiliationOptions(edition))}
          {awakening && c.lineage && <p>Resistência preferencial · {display(awakeningPaths[c.lineage].resistance)} +1</p>}
          {awakening && c.affiliation && awakeningOrders[c.affiliation]?.length > 0 && <p>Língua Sublime gratuita. Especializações Clássicas · {awakeningOrders[c.affiliation].join(', ')}. {help('Língua Sublime')}</p>}
          {edition === 'lost1' && c.lineage && selectIdentity('Kith','variant',lostSeemings[c.lineage] ?? [])}
          {edition === 'lost1' && c.lineage === 'Bestiais' && text('Especialização gratuita de Trato com Animais','beastSpecialty')}
          {edition === 'lost1' && c.lineage === 'Bestiais' && c.variant === 'Corredor Veloz' && <p>Deslocamento +2 {help(c.variant)}</p>}
          {edition === 'geist1' && text('Geist e Chave da Vida','variant')}
          {edition === 'promethean1' && c.lineage && <p>Melhoramento inicial · {prometheanBestowments[c.lineage]} {help(prometheanBestowments[c.lineage])}</p>}
        </div>}
        <p>{groupLabel('advantages')} restantes · {(classic ? 5 : 7) - advantageCost(c)}{chosen.length > 0 && ` · ${chosen.length} poderes escolhidos`}</p>
        {!classic && <DerivedCombatValues values={expansionDerived(c)} />}
        {advantageOptions()}{basePowers()}{edition==='geist1' && keys()}{!hunted && powerCatalog()}</>}
      {!c.complete && c.step===4 && <>
        {classic && <>{bonusOptions()}{hunted && powerCatalog()}{specialties()}</>}
        {edition==='daFae' && <>
          <p>Brumas · {expansionValue(c,'reserves','Brumas')} · Tecitura · {expansionValue(c,'reserves','Tecitura')}</p>
          {listField('Ecos','echoes')}{listField('Aspectos menores','minorAspects')}{listField('Aspectos maiores','majorAspects')}
          {powerCatalog()}
        </>}{notes()}
      </>}
      {(c.step===last || c.complete) && sheet()}
    </section>
    <footer className="classic-footer">
      {!c.complete && c.step<last && <button type="button" className={`${button} classic-primary`} onClick={()=>update({step:c.step+1})}>Próxima etapa</button>}
      {c.complete && <button type="button" className={button} onClick={()=>update({complete:false,step:0})}>Editar criação</button>}
      <button type="button" className={button} onClick={download}>Exportar JSON</button>
      {c.complete && <><PdfFormatSelect locale="pt" value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />
        <button type="button" className={button} disabled={pdfBusy} onClick={pdf}>{pdfBusy?'Gerando PDF…':'Salvar PDF'}</button></>}
    </footer>
    {status && <p role="status">{status}</p>}
    {confirmExit && <InfoModal title="Rascunho sem salvar" onClose={() => setConfirmExit(false)} showBookSources={false}>
      <p>O navegador não guardou as últimas alterações.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} onClick={() => setConfirmExit(false)}>Continuar editando</button>
        <button type="button" className={button} onClick={download}>Exportar JSON</button>
        <button type="button" className={button} onClick={onBack}>Sair sem salvar</button>
      </div>
    </InfoModal>}
    {ref && <ReferenceDialog entry={ref} onClose={()=>setRef(undefined)}/>}
  </main>;
}
