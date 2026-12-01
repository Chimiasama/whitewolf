import React, { useState } from 'react';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { v20Reference } from '../data/v20References';
import { v2Archetypes, v2Derangements, v2FirstRituals, v2Reference } from '../data/v2';
import { useI18n } from '../lib/i18n';
import { V20Play } from './V20Play';
import { archetypes as v20Archetypes, firstRituals, flaws, moralPaths, primaryPaths, qualities, traitNotes, weaknesses as v20Weaknesses } from '../data/v20';
import {
  attributeBase, attributeLimit, attributes, bonusBalance, bonusGroups,
  clanDisciplines, creationGeneration, creationIssues, disciplineLimit, evaluateXp, flawCredit, generationRules, hasQuality, magicArts, newV20Character,
  parseV20Character, ratingTotal, V20Character, virtueBase, virtueNames, vampireRules, vampireEditionLabel, vampireSaveEdition,
} from '../lib/v20';

const identityFields = [['player', 'Jogador'], ['chronicle', 'Crônica'], ['sire', 'Senhor'], ['sect', 'Seita'], ['haven', 'Refúgio']] as const;
const steps = ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Pontos de bônus', 'Revisão'];
const field = 'w-full rounded border border-gray-600 bg-gray-950 p-2';
const button = 'rounded border border-gray-500 px-3 py-2 disabled:opacity-40';

function Dots({ name, value, add, remove, help }: { key?: string; name: string; value: number; add?: () => void; remove?: () => void; help?: () => void }) {
  return <div className="flex items-center justify-between gap-2 border-b border-gray-800 py-2">
    <span className="flex items-center gap-1">{name}{help && <ReferenceButton title={name} open={help} />}</span>
    <div className="flex items-center gap-2">
      <button type="button" className={button} aria-label={`Diminuir ${name}`} onClick={remove} disabled={!remove}>−</button>
      <output aria-label={name} className="min-w-5 text-center">{value}</output>
      <button type="button" className={button} aria-label={`Aumentar ${name}`} onClick={add} disabled={!add}>+</button>
    </div>
  </div>;
}

export function V20Creation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const { locale } = useI18n();
  const edition = vampireSaveEdition(storageKey);
  const label = vampireEditionLabel(edition);
  const secondEdition = edition === 'v2';
  const { abilities, backgrounds, bonusCosts, clans, coreClans, disciplines, xpCosts } = vampireRules(edition);
  const archetypes = secondEdition ? v2Archetypes : v20Archetypes;
  const [character, setCharacter] = useState<V20Character>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (saved) {
        const parsed = parseV20Character(saved);
        if (parsed.edition === edition) return parsed;
      }
    } catch { /* Start with a fresh character if the draft is unavailable. */ }
    return newV20Character(edition);
  });
  const step = character.lastStep;
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const referenceFor = (name: string) => secondEdition ? v2Reference(name, locale) : v20Reference(name);
  const help = (name: string) => <ReferenceButton title={name} open={() => setReference(referenceFor(name))} />;
  const [storageError, setStorageError] = useState(false);
  const [traitType, setTraitType] = useState<'qualities' | 'flaws'>('qualities');
  const [traitName, setTraitName] = useState('');
  const [catalogTrait, setCatalogTrait] = useState('');
  const [pdfStatus, setPdfStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [traitCost, setTraitCost] = useState(1);
  const [bonusCategory, setBonusCategory] = useState<keyof typeof bonusCosts>('Atributos');

  function update(patch: Partial<V20Character>) {
    const next = { ...character, ...patch };
    setCharacter(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch { setStorageError(true); }
  }

  function distribution(
    key: 'attributes' | 'abilities' | 'disciplines' | 'backgrounds' | 'virtues',
    names: readonly string[], budget: number, max: number, base = (name: string) => 0,
  ) {
    const ratings = character[key];
    const remaining = budget - names.reduce((total, name) => total + (ratings[name] ?? 0), 0);
    return <>
      <p className="text-sm text-gray-300">Pontos disponíveis {remaining} / {budget}</p>
      {names.map(name => {
        const dots = ratings[name] ?? 0;
        const value = dots + base(name);
        const change = (delta: number) => update({ [key]: { ...ratings, [name]: dots + delta } });
        const limit = key === 'attributes' ? attributeLimit(character, name, max) : max;
        return <Dots key={name} name={name} value={value} help={() => setReference(referenceFor(name))}
          add={remaining > 0 && value < limit ? () => change(1) : undefined}
          remove={dots > 0 ? () => change(-1) : undefined} />;
      })}
    </>;
  }

  function priorities(kind: 'attributes' | 'abilities') {
    const isAttributes = kind === 'attributes';
    const groups: Record<string, readonly string[]> = isAttributes ? attributes : abilities;
    const order = isAttributes ? character.attributeOrder : character.abilityOrder;
    const orderKey = isAttributes ? 'attributeOrder' : 'abilityOrder';
    const budgets = isAttributes ? [7, 5, 3] : [13, 9, 5];
    return <>
      {secondEdition && help(isAttributes ? "Atributos" : "Habilidades")}
      <p className="text-gray-300">Escolha a prioridade dos três grupos antes de distribuir os pontos.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {['Primário', 'Secundário', 'Terciário'].map((label, index) =>
          <label key={label}>{label} · {budgets[index]} pontos
            <select aria-label={`${label} · ${budgets[index]} pontos`} className={field} value={order[index] ?? ''} onChange={event => {
              const next = order.slice(0, index);
              if (event.target.value) next.push(event.target.value);
              update({ [orderKey]: next, [kind]: {} });
            }} disabled={index > order.length}>
              <option value="">Escolha o grupo</option>
              {Object.keys(groups).filter(name => !order.slice(0, index).includes(name)).map(name => <option key={name}>{name}</option>)}
            </select>
          </label>)}
      </div>
      {order.length === 3 && <div className="grid gap-4 lg:grid-cols-3">
        {order.map((group, index) => <section key={group} className="rounded border border-gray-700 p-3">
          <h3 className="text-lg font-semibold">{group} {secondEdition && help(group)}</h3>
          {distribution(kind, groups[group], budgets[index], isAttributes ? 5 : 3, isAttributes ? name => attributeBase(character, name) : undefined)}
        </section>)}
      </div>}
    </>;
  }

  const issues = creationIssues(character);
  const balance = bonusBalance(character);
  const group = bonusGroups(character).find(item => item.category === bonusCategory)!;
  const initialDisciplines = clanDisciplines(character).filter(Boolean);
  const catalog = traitType === 'qualities' ? qualities : flaws;
  const currentTrait = catalog.find(([name]) => name === catalogTrait);
  const costChoices = currentTrait ? currentTrait.slice(1) : [1, 2, 3, 4, 5, 6, 7];
  const evolution = character.complete ? evaluateXp(character) : null;
  const displayedRating = (item: ReturnType<typeof bonusGroups>[number], name: string) =>
    evolution?.ratings[item.category][name] ?? ratingTotal(character, item, name);
  const specialtyTraits = bonusGroups(character)
    .filter(item => item.category === 'Atributos' || item.category === 'Habilidades')
    .flatMap(item => item.names.filter(name => displayedRating(item, name) >= 4));
  const selectedDisciplines = disciplines.filter(name => (evolution?.ratings.Disciplinas[name] ?? ((character.disciplines[name] ?? 0) + (character.bonus.Disciplinas?.[name] ?? 0))) > 0);
  const { generation, bloodCapacity } = generationRules(character);

  function exportSheet() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${character.name.trim() || 'personagem'}-${edition}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 text-gray-100">
    <button type="button" className={button} onClick={onBack}>Voltar à tela inicial</button>
    <h1 className="font-cinzel text-2xl">Vampiro: A Máscara — {label}</h1>
    {storageError && <p role="alert">O navegador não salvou este rascunho. Exporte a ficha para preservar os dados.</p>}
    {!character.complete && <nav aria-label={`Etapas ${label}`} className="flex flex-wrap gap-2">
      {steps.map((label, index) => <button key={label} type="button" className={`${button} ${step === index ? 'bg-red-900' : 'bg-gray-900'}`} aria-current={step === index ? 'step' : undefined} onClick={() => update({ lastStep: index })}>{label}</button>)}
    </nav>}
    <section className="space-y-4 rounded-xl border border-gray-800 bg-gray-900 p-4 sm:p-6">
      <h2 className="text-xl font-semibold">{character.complete ? character.name : steps[step]}</h2>
      {!character.complete && step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {([['name', 'Nome'], ['concept', 'Conceito'], ['nature', 'Natureza'], ['demeanor', 'Comportamento']] as const).map(([key, label]) =>
            <div key={key}><label>{label}<input list={key === "nature" || key === "demeanor" ? "v20-archetypes" : undefined} className={field} value={character[key]} onChange={event => update({ [key]: event.target.value })} /></label>
              {(key === 'nature' || key === 'demeanor') && <div className="mt-1 flex items-center gap-2">{help(label)}{character[key].trim() && help(character[key].trim())}</div>}
            </div>)}
          <label>Clã<select aria-label="Clã" className={field} value={character.clan} onChange={event => {
            const clan = event.target.value;
            update({ clan, disciplines: {}, customLineage: { name: "", disciplines: [] }, weakness: '', attributes: { ...character.attributes, 'Aparência': ['Nosferatu', 'Samedi'].includes(clan) ? 0 : character.attributes['Aparência'] ?? 0 } });
          }}>
            <option value="">Escolha o clã</option>
            <optgroup label="Clãs principais">
              {coreClans.map(name => <option key={name}>{name}</option>)}
            </optgroup>
            {!secondEdition && <optgroup label="Linhagens e variantes">
              {Object.keys(clans).filter(name => !coreClans.includes(name)).map(name => <option key={name}>{name}</option>)}
            </optgroup>}
          </select></label>
          {character.clan && <div className="flex items-center gap-2">{help(character.clan)}<span>Consultar {character.clan}</span></div>}
          {character.clan && <label>{({ Ventrue: 'Restrição alimentar', Malkaviano: 'Perturbação permanente', Ravnos: 'Vício', Tzimisce: 'Terra natal' } as Record<string, string>)[character.clan] ?? 'Notas da fraqueza do clã'}<input list={secondEdition && character.clan === "Malkaviano" ? "v2-derangements" : undefined} className={field} value={character.weakness} onChange={event => update({ weakness: event.target.value })} /></label>}
          {secondEdition && character.clan === 'Malkaviano' && <>
            <datalist id="v2-derangements">{v2Derangements.map(name => <option key={name} value={name} />)}</datalist>
            <div className="flex items-center gap-2">
              {help("Perturbações")}
              {v2Derangements.includes(character.weakness) && help(character.weakness)}
            </div>
          </>}
        </div>
        <details className="space-y-2">
          <summary className="cursor-pointer font-semibold">Dados da ficha</summary>
          <div className="grid gap-2 sm:grid-cols-2">
            {identityFields.map(([key, label]) => <label key={key}>{label}
              <input className={field} value={character[key]} onChange={event => update({ [key]: event.target.value })} />
            </label>)}
          </div>
        </details>
        <details><summary>{secondEdition ? "Consultar clãs" : "Consultar clãs e linhagens"}</summary>
          <ul className="grid gap-1 sm:grid-cols-2">{Object.keys(clans).map(name => <li key={name} className="flex items-center gap-2">{help(name)}{name}</li>)}</ul>
        </details>
        <details><summary>Consultar arquétipos</summary>
          <ul className="grid gap-1 sm:grid-cols-2">{archetypes.map(name => <li key={name} className="flex items-center gap-2">{help(name)}{name}</li>)}</ul>
        </details>
        <datalist id="v20-archetypes">{archetypes.map(name => <option key={name} value={name} />)}</datalist>
        {!secondEdition && v20Weaknesses[character.clan] && <p>{v20Weaknesses[character.clan]}</p>}
        {!secondEdition && <details className="space-y-2">
          <summary className="cursor-pointer font-semibold">Opções de crônica</summary>
          <label className="block">Moralidade<input className={field} list="v20-moral-paths" placeholder="Humanidade" value={character.morality} onChange={event => {
            const morality = event.target.value;
            const patch: Partial<V20Character> = { morality, bonus: { ...character.bonus, Humanidade: {} } };
            if (!morality && (character.conviction || character.instinct)) Object.assign(patch, { conviction: false, instinct: false, virtues: {}, bonus: { ...patch.bonus, Virtudes: {} } });
            update(patch);
          }} /></label>
          {help(character.morality || "Trilha da Sabedoria")}
          <datalist id="v20-moral-paths">{moralPaths.map(name => <option key={name} value={name} />)}</datalist>
          {character.morality && <fieldset className="flex flex-wrap gap-3">
            <legend>Virtudes exigidas pela Trilha</legend>
            <label><input type="checkbox" checked={character.conviction} onChange={event => update({ conviction: event.target.checked, virtues: {}, bonus: { ...character.bonus, Virtudes: {}, Humanidade: {} } })} /> Convicção</label>
            <label><input type="checkbox" checked={character.instinct} onChange={event => update({ instinct: event.target.checked, virtues: {}, bonus: { ...character.bonus, Virtudes: {}, Humanidade: {} } })} /> Instinto</label>
          </fieldset>}
          <label className="block"><input type="checkbox" checked={character.disciplineFocus} onChange={event => update({ disciplineFocus: event.target.checked, disciplines: {}, backgrounds: {} })} /> 4 Disciplinas e 0 Antecedentes iniciais</label>
          <label className="block">Linhagem da crônica<input className={field} value={character.customLineage.name} onChange={event => update({
            customLineage: { ...character.customLineage, name: event.target.value },
            ...(Boolean(character.customLineage.name.trim()) !== Boolean(event.target.value.trim()) ? { disciplines: {} } : {}),
          })} /></label>
          {character.customLineage.name.trim() && <div className="grid gap-2 sm:grid-cols-3">
            {[0, 1, 2].map(index => <label key={index}>Disciplina da linhagem {index + 1}
              <select aria-label={`Disciplina da linhagem ${index + 1}`} className={field} value={character.customLineage.disciplines[index] ?? ''} disabled={index > character.customLineage.disciplines.length} onChange={event => {
                const selected = character.customLineage.disciplines.slice(0, index);
                if (event.target.value) selected.push(event.target.value);
                update({ customLineage: { ...character.customLineage, disciplines: selected }, disciplines: {} });
              }}>
                <option value="">Escolha</option>
                {disciplines.filter(name => !character.customLineage.disciplines.slice(0, index).includes(name)).map(name => <option key={name}>{name}</option>)}
              </select>
            </label>)}
          </div>}
        </details>}
      </>}
      {!character.complete && step === 1 && priorities('attributes')}
      {!character.complete && step === 2 && <>
        <p className="text-sm text-gray-300">Distribuição inicial até 3 por Habilidade. Use Pontos de bônus para comprar o 4º e o 5º pontos.</p>
        {priorities('abilities')}
      </>}
      {!character.complete && step === 3 && <>
        <h3 className="font-semibold">Disciplinas {secondEdition && help("Disciplinas")}</h3>
        <p className="text-sm text-gray-300">{secondEdition ? "Cada graduação concede o efeito correspondente da Disciplina. O primeiro ponto em Taumaturgia também concede um ritual de nível 1." : "Cada graduação até 5 concede o efeito correspondente da Disciplina. Taumaturgia e Necromancia têm trilhas próprias."}</p>
        {character.clan ? <>
          {character.clan === 'Caitiff' && <p>Use as Disciplinas aprovadas pelo Narrador.</p>}
          {distribution('disciplines', initialDisciplines, character.disciplineFocus ? 4 : 3, disciplineLimit(creationGeneration(character)))}
        </> : <p>Escolha o clã na etapa Conceito.</p>}
        <h3 className="font-semibold">Antecedentes {secondEdition && help("Antecedentes")}</h3>
        {distribution('backgrounds', backgrounds, character.disciplineFocus ? 0 : 5, 5)}
        <h3 className="font-semibold">Virtudes {secondEdition && help("Virtudes")}</h3>
        {distribution('virtues', virtueNames(character), 7, 5, virtueBase)}
      </>}
      {!character.complete && step === 4 && <>
        {help("Pontos de bônus")}
        <p role="status">Saldo de bônus <strong>{balance}</strong>{!secondEdition && ` · Defeitos renderam ${Math.min(7, flawCredit(character))} / 7`}</p>
        {!secondEdition && <details>
          <summary className="cursor-pointer font-semibold">Qualidades e Defeitos</summary>
          {currentTrait && traitNotes[currentTrait[0]] && <p className="my-2 text-sm text-gray-300">{traitNotes[currentTrait[0]]}</p>}
          <form className="flex flex-wrap items-end gap-3" onSubmit={event => {
            event.preventDefault();
            if (!traitName.trim() || character[traitType].some(trait => trait.name.toLowerCase() === traitName.trim().toLowerCase())) return;
            if (traitType === 'flaws' && flawCredit(character) + traitCost > 7) return;
            if (traitType === 'qualities' && balance < traitCost) return;
            update({ [traitType]: [...character[traitType], { name: traitName.trim(), cost: traitCost }] });
            setTraitName(''); setCatalogTrait(''); setTraitCost(1);
          }}>
            <label>Tipo<select aria-label="Tipo" className={field} value={traitType} onChange={event => { setTraitType(event.target.value as typeof traitType); setCatalogTrait(''); setTraitName(''); setTraitCost(1); }}><option value="qualities">Qualidade</option><option value="flaws">Defeito</option></select></label>
            <label>Catálogo V20<select aria-label="Catálogo V20" className={field} value={catalogTrait} onChange={event => {
              const selected = catalog.find(([name]) => name === event.target.value);
              setCatalogTrait(event.target.value);
              setTraitName(selected?.[0] ?? '');
              setTraitCost(selected?.[1] ?? 1);
            }}>
              <option value="">Entrada personalizada</option>
              {catalog.map(([name, ...costs]) => <option key={name} value={name}>{name} · {costs.join('/')}</option>)}
            </select></label>
            <label>Nome<input className={field} readOnly={Boolean(catalogTrait)} value={traitName} onChange={event => setTraitName(event.target.value)} required /></label>
            <label>Pontos<select aria-label="Pontos" className={field} value={traitCost} onChange={event => setTraitCost(Number(event.target.value))}>{costChoices.map(value => <option key={value}>{value}</option>)}</select></label>
            {currentTrait && help(currentTrait[0])}
            <button className={button} disabled={traitType === 'flaws' ? flawCredit(character) + traitCost > 7 : balance < traitCost}>Adicionar</button>
          </form>
          {(['qualities', 'flaws'] as const).flatMap(key => character[key].map((trait, index) =>
            <div key={`${key}-${trait.name}`} className="mt-2 flex items-center justify-between">
              <span>{trait.name} ({key === 'qualities' ? '−' : '+'}{trait.cost} bônus)</span>
              <button type="button" className={button} onClick={() => update({ [key]: character[key].filter((_, i) => i !== index) })}>Remover {trait.name}</button>
            </div>))}
        </details>}
        {hasQuality(character, 'Disciplina Adicional') && <label className="block">Disciplina Adicional
          <select aria-label="Disciplina Adicional" className={field} value={character.extraDiscipline} onChange={event => update({ extraDiscipline: event.target.value })}>
            <option value="">Escolha</option>
            {disciplines.filter(name => !clanDisciplines({ ...character, extraDiscipline: '' }).includes(name)).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>}
        <label className="block">Comprar pontos<select aria-label="Comprar pontos" className={field} value={bonusCategory} onChange={event => setBonusCategory(event.target.value as typeof bonusCategory)}>
          {Object.entries(bonusCosts).map(([category, cost]) => <option key={category} value={category}>{category === 'Humanidade' && character.morality ? character.morality : category} · {cost} por ponto</option>)}
        </select></label>
        {bonusCategory === 'Disciplinas' && <p>Compras de fora do clã estão sujeitas à aprovação do Narrador.</p>}
        {group.names.map(name => {
          const extra = character.bonus[bonusCategory]?.[name] ?? 0;
          const total = ratingTotal(character, group, name);
          const cost = bonusCosts[bonusCategory];
          const change = (delta: number) => update({ bonus: { ...character.bonus, [bonusCategory]: { ...character.bonus[bonusCategory], [name]: extra + delta } } });
          const limit = bonusCategory === 'Atributos' ? attributeLimit(character, name)
            : bonusCategory === 'Disciplinas' ? disciplineLimit(creationGeneration(character)) : group.max;
          return <Dots key={name} name={name === 'Humanidade' && character.morality ? character.morality : name} value={total} help={() => setReference(referenceFor(name === "Humanidade" && character.morality ? character.morality : name))} add={total < limit && balance >= cost ? () => change(1) : undefined} remove={extra > 0 ? () => change(-1) : undefined} />;
        })}
      </>}
      {(character.complete || step === 5) && <>
        {secondEdition && help("Valores iniciais")}
        <p className="flex flex-wrap items-center gap-2">{[character.customLineage.name.trim() || character.clan, character.concept, `${generation}ª geração`].filter(Boolean).join(' · ')}{character.clan && help(character.clan)}{help('Geração')}{help('Geração · Tabela')}</p>
        {character.complete && <p className="flex items-center gap-2">Sangue inicial {character.blood} / {bloodCapacity}{help("Pontos de Sangue")}</p>}
        <p className="flex flex-wrap items-center gap-2">Natureza · {character.nature || "—"} {help(character.nature || "Natureza")} / Comportamento · {character.demeanor || "—"} {help(character.demeanor || "Comportamento")}</p>
        {identityFields.some(([key]) => character[key]) && <dl className="flex flex-wrap gap-3">
          {identityFields.filter(([key]) => character[key]).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{character[key]}</dd></div>)}
        </dl>}
        {character.weakness && <p>Fraqueza · {character.weakness}</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bonusGroups(character).map(item => <section key={item.category}>
            <h3 className="font-semibold">{item.category === "Humanidade" && character.morality ? character.morality : item.category}</h3>
            <ul>{item.names.filter(name => item.category === 'Atributos' || displayedRating(item, name) > 0).map(name => <li className="flex items-center gap-2" key={name}>{name === 'Humanidade' && character.morality ? character.morality : name} · {displayedRating(item, name)}{help(name === 'Humanidade' && character.morality ? character.morality : name)}</li>)}</ul>
          </section>)}
          {!secondEdition && <section><h3 className="font-semibold">Qualidades e Defeitos</h3><ul>
            {character.qualities.map(trait => <li key={trait.name}>{trait.name} · qualidade ({trait.cost}) {help(trait.name)}</li>)}
            {character.flaws.map(trait => <li key={trait.name}>{trait.name} · defeito ({trait.cost}) {help(trait.name)}</li>)}
          </ul></section>}
        </div>
        {specialtyTraits.length > 0 && <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="font-semibold">Especialidades {help("Especialidades")}</legend>
          {specialtyTraits.map(name => <label key={name}>{name}
            <input className={field} value={character.specialties?.[name] ?? ''}
              onChange={event => update({ specialties: { ...character.specialties, [name]: event.target.value } })} />
          </label>)}
        </fieldset>}
        {selectedDisciplines.filter(name => magicArts.includes(name)).map(name => {
          const magic = character.magic[name] ?? { path: '', ritual: '' };
          return <fieldset key={name} className="grid gap-3 sm:grid-cols-2">
            <legend>{name} {help(name)} {!secondEdition && help("Trilha primária")} {help("Ritual inicial")}</legend>
            {!secondEdition && <label>Trilha primária<input list={`v20-paths-${name}`} className={field} readOnly={character.complete} value={magic.path} onChange={event => update({ magic: { ...character.magic, [name]: { ...magic, path: event.target.value } } })} /></label>}
            <label>Ritual inicial<input list={`v20-rituals-${name}`} className={field} readOnly={character.complete} value={magic.ritual} onChange={event => update({ magic: { ...character.magic, [name]: { ...magic, ritual: event.target.value } } })} /></label>
            {!secondEdition && <datalist id={`v20-paths-${name}`}>{primaryPaths[name].map(path => <option key={path} value={path} />)}</datalist>}
            {magic.ritual && help(magic.ritual)}
            {!secondEdition && magic.path && help(magic.path)}
            <datalist id={`v20-rituals-${name}`}>{(secondEdition ? v2FirstRituals : firstRituals[name]).map(ritual => <option key={ritual} value={ritual} />)}</datalist>
          </fieldset>;
        })}
        {character.complete && <V20Play character={character} update={update} help={help} />}
        {help("Experiência")}
        <details><summary className="cursor-pointer font-semibold">Custos de experiência {label}</summary>
          <table className="mt-2 w-full text-left"><thead><tr><th>Característica</th><th>XP</th></tr></thead>
            <tbody>{xpCosts.map(([name, cost]) => <tr key={name} className="border-b border-gray-800"><td className="py-1">{name}</td><td>{cost}</td></tr>)}</tbody>
          </table>
        </details>
        {!character.complete && issues.length > 0 && <ul className="list-disc pl-5 text-amber-200">{issues.map(issue => <li key={issue}>{issue}</li>)}</ul>}
        {character.complete
          ? <button type="button" className={button} disabled={character.xp.length > 0 || character.learnedRituals.length > 0} onClick={() => update({ complete: false, lastStep: 5 })}>Editar criação</button>
          : <button type="button" className={`${button} bg-red-900`} disabled={issues.length > 0} onClick={() => update({ complete: true, blood: character.blood || Math.floor(Math.random() * 10) + 1 })}>Finalizar ficha</button>}
      </>}
    </section>
    <footer className="flex flex-wrap gap-2">
      {!character.complete && step > 0 && <button type="button" className={button} onClick={() => update({ lastStep: step - 1 })}>Etapa anterior</button>}
      {!character.complete && step < steps.length - 1 && <button type="button" className={`${button} bg-red-900`} onClick={() => update({ lastStep: step + 1 })}>Próxima etapa</button>}
      {character.complete && <button type="button" className={button} disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        setPdfStatus('');
        try {
          const { exportV20Pdf } = await import('../lib/characterPdf');
          await exportV20Pdf(character);
          setPdfStatus(`PDF ${label} gerado.`);
        } catch (failure) {
          setPdfStatus((failure as Error).message);
        } finally { setPdfBusy(false); }
      }}>{pdfBusy ? 'Gerando PDF…' : `Salvar PDF ${label}`}</button>}
      {pdfStatus && <p role="status">{pdfStatus}</p>}
      <button type="button" className={button} onClick={exportSheet}>Exportar ficha {label}</button>
    </footer>
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(null)} />}
  </main>;
}
