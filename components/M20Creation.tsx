import { useTheme } from '../lib/theme';
import { ascensionTitles, mageResonanceTypes, revisedMageArchetypes, secondMageArchetypes } from '../data/ascensionClassic';
import { revisedTraitCatalog } from '../data/ascensionRevisedTraits';
import { ascensionReference } from '../data/ascensionClassicReferences';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicSpecialtyField } from './ClassicSpecialtyField';
import { ClassicIdentityField } from './ClassicIdentityField';
import React, { useState } from 'react';
import { ClassicChoice } from './ClassicChoice';
import { SheetIdentity, SheetTraitColumns, ClassicHeader, ClassicMarkers, ClassicRating, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { mageArchetypes, mageFlaws, mageMerits } from '../data/m20';
import {
  advancement, backgroundAllowed, backgroundSpent, mageAffiliations, mageAttributeGroups, mageBackgroundCost, mageBackgrounds,
  mageBonusAllowed, mageCanStartDo, mageSkillLabel, mageEditionFromKey, mageEssences, mageFreeSphere, magePrimarySkills, mageSkillGroups, mageXpBackgroundAllowed,
  balance, bonusCosts, canUseVariant, Category, eligibleAffinity, issues, labels, limit,
  Mage, namesFor, newMage, parseMage, secondarySkills, sphereLabel, spheres, sphereSpent, total, XpEntry,
  mageMeritEffects, mageExtraWound, mageTraitNeedsSphere, mageSkillBudget, mageStartingLimit, mageAttributeBudget, mageGeasSpent, mageGeasTargets, mageTraitLabel, geasName, reducedAttributesName,
} from '../lib/m20';

const steps = ['Identidade', 'Atributos', 'Habilidades', 'Antecedentes e foco', 'Esferas e Arete', 'Pontos de bônus', 'Revisão'];
const identity = [['name', 'Nome'], ['concept', 'Conceito'], ['nature', 'Natureza'], ['demeanor', 'Comportamento']] as const;
const backgroundLabel = (mage: Mage, name: string) => name === 'Avatar' && mage.faction === 'União Tecnocrática' ? 'Gênio (Avatar)' : name;
const display = (mage: Mage, category: Category, name: string) => category === 'spheres' ? sphereLabel(mage, name) :
  category === 'backgrounds' ? backgroundLabel(mage, name) : category === 'quintessence' ? 'Quintessência' : category === name ? labels[category] : category === 'skills' ? mageSkillLabel(mage, name) : name;

export function M20Creation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const [mage, setMage] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? parseMage(JSON.parse(saved)) : newMage(mageEditionFromKey(storageKey));
    } catch { return newMage(mageEditionFromKey(storageKey)); }
  });
  const classic = mage.edition !== 'm20';
  const title = ascensionTitles[mage.edition];
  const affiliations = mageAffiliations(mage);
  const attributes = mageAttributeGroups(mage);
  const backgrounds = mageBackgrounds(mage);
  const primarySkills = magePrimarySkills(mage);
  const skills = mageSkillGroups(mage);
  const lookup = (name: string) => ascensionReference(mage.edition, name);
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const help = (name: string) => <ReferenceButton title={name} open={() => setReference(lookup(name))} />;
  const [bonusCategory, setBonusCategory] = useState<Category>('attributes');
  const [traitType, setTraitType] = useState<'merits' | 'flaws'>('merits');
  const [catalogTrait, setCatalogTrait] = useState('');
  const [traitName, setTraitName] = useState('');
  const [traitCost, setTraitCost] = useState(1);
  const [traitSphere, setTraitSphere] = useState('');
  const [traitSkillGroup, setTraitSkillGroup] = useState('');
  const [traitAttributeGroup, setTraitAttributeGroup] = useState('');
  const [geasTarget, setGeasTarget] = useState('');
  const [geasCondition, setGeasCondition] = useState('');
  const [status, setStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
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

  const catalog: Record<string, number[]> = mage.edition === 'mage3' ? revisedTraitCatalog[traitType] :
    mage.edition === 'mage2' ? {} : traitType === 'merits' ? mageMerits : mageFlaws;
  const isGeas = mage.edition === 'mage3' && traitType === 'flaws' && catalogTrait === geasName;
  const isReduced = mage.edition === 'mage3' && traitType === 'flaws' && catalogTrait === reducedAttributesName;
  const duplicateCatalogTrait = mage.edition === 'mage3' && Boolean(catalogTrait) && !isGeas &&
    mage[traitType].some(trait => trait.name === catalogTrait);
  const geasTargets = isGeas ? mageGeasTargets(mage).map(target => ({
    ...target, key: JSON.stringify([target.category, target.name]),
    available: target.value - 1 - mageGeasSpent(mage, target.category, target.name),
  })).filter(target => target.available > 0) : [];
  const target = geasTargets.find(option => option.key === geasTarget);
  const attributeBudget = mage.attributeOrder.includes(traitAttributeGroup)
    ? mageAttributeBudget(mage, traitAttributeGroup, mage.attributeOrder.indexOf(traitAttributeGroup)) : 0;
  const traitCosts = (catalog[catalogTrait] ?? [1, 2, 3, 4, 5, 6, 7]).filter(cost =>
    (!isReduced || cost <= attributeBudget * 3) && (!isGeas || cost <= (target?.available ?? 0)));
  const needsTraitSkillGroup = mage.edition === 'mage3' && traitType === 'flaws' && catalogTrait === 'Déficit de Habilidade';
  const needsTraitSphere = mageTraitNeedsSphere(mage, catalogTrait);
  const traitSphereOptions = spheres.filter(name =>
    ![...mage.merits, ...mage.flaws].some(trait => trait.sphere === name));
  const pending = issues(mage);
  const remainingBonus = balance(mage);
  const evolution = mage.complete ? advancement(mage) : null;
  const rating = (category: Category, name: string) => evolution?.ratings[category][name] ?? total(mage, category, name);

  function baseRow(category: 'attributes' | 'skills' | 'backgrounds' | 'spheres', name: string, left: number, maximum: number) {
    if (mage.edition === 'mage3' && (category === 'attributes' || category === 'skills')) {
      maximum = Math.min(maximum, mageStartingLimit(mage, category, name));
    }
    if (category === 'skills' && name === 'Do') maximum = mageCanStartDo(mage) ? 2 : 0;
    const dots = mage[category][name] ?? 0;
    const base = category === 'attributes' || category === 'spheres' && name === mage.affinity ? 1 : 0;
    const value = dots + base;
    const cost = category === 'backgrounds' ? mageBackgroundCost(mage, name) : 1;
    const allowed = category !== 'backgrounds' || backgroundAllowed(mage, name);
    const set = (delta: number) => update({ [category]: { ...mage[category], [name]: dots + delta } });
    const nameShown = display(mage, category, name);
    return <ClassicRating key={name} name={nameShown} value={value} maximum={maximum} marker={category === "spheres" ? "spark" : "dot"} help={() => setReference(lookup(nameShown))}
      add={allowed && left >= cost && value < maximum && total(mage, category, name) < limit(mage, category) ? () => set(1) : undefined}
      remove={dots > 0 && (category !== 'backgrounds' || !mageGeasSpent(mage, 'backgrounds', name) || total(mage, category, name) - 1 > mageGeasSpent(mage, 'backgrounds', name)) ? () => set(-1) : undefined} />;
  }

  function priorities(category: 'attributes' | 'skills') {
    const orderKey = category === 'attributes' ? 'attributeOrder' : 'skillOrder';
    const order = mage[orderKey];
    const groups: Record<string, string[]> = category === 'attributes' ? attributes : skills;
    const budget = [0, 1, 2].map(index => category === 'attributes' ? mageAttributeBudget(mage, order[index], index) : mageSkillBudget(mage, order[index], index));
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
          return <section className="classic-group" key={group}>
            <h3 className="font-semibold">{group}</h3><p className="classic-budget" role="status"><strong>{budget[index] - left} de {budget[index]} gastos</strong><span>{left} disponíveis</span></p>
            {(category === 'skills' ? primarySkills[group as keyof typeof primarySkills] : groups[group]).map(name => baseRow(category, name, left, category === 'attributes' ? 5 : 3))}
            {category === 'skills' && !classic && <details><summary>Habilidades secundárias</summary>
              {secondarySkills[group as keyof typeof secondarySkills].filter(name => name !== 'Do' || mageCanStartDo(mage) || mage.skills.Do).map(name => baseRow(category, name, left, name === 'Do' ? mageCanStartDo(mage) ? 2 : 0 : 3))}
            </details>}
          </section>;
        })}
      </div>}
    </>;
  }

  function bonusRows(category: Category) {
    return namesFor(category, mage).filter(name => category !== 'backgrounds' || backgroundAllowed(mage, name) || Boolean(mage.bonus.backgrounds?.[name])).map(name => {
      const dots = mage.bonus[category]?.[name] ?? 0;
      const value = total(mage, category, name);
      const cost = category === 'backgrounds' ? mageBackgroundCost(mage, name) : bonusCosts[category];
      const maximum = category === 'skills' && name === 'Do' ? mageCanStartDo(mage) ? 2 : 0 : mageStartingLimit(mage, category, name);
      const increment = category === 'quintessence' ? 4 : 1;
      const set = (delta: number) => update({ bonus: { ...mage.bonus, [category]: { ...mage.bonus[category], [name]: dots + delta } } });
      return <ClassicRating key={name} name={display(mage, category, name)} value={value} maximum={maximum} marker={category === "spheres" || category === "arete" || category === "quintessence" ? "spark" : "dot"} help={() => setReference(lookup(display(mage, category, name)))} increment={increment}
        add={remainingBonus >= cost && mageBonusAllowed(mage, category, name) && value + increment <= maximum && (category !== 'backgrounds' || backgroundAllowed(mage, name)) ? () => set(1) : undefined}
        remove={dots && (category !== 'backgrounds' || !mageGeasSpent(mage, 'backgrounds', name) || value - 1 > mageGeasSpent(mage, 'backgrounds', name)) ? () => set(-1) : undefined} />;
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
    link.download = `${mage.name.trim() || 'personagem'}-${mage.edition}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="classic-creator" data-classic-game="mage">
    <ClassicHeader game="mage" title={title} step={mage.step} steps={steps} navigationLabel={classic ? `Etapas de ${title}` : 'Etapas M20'}
      statuses={['', '', '', '', '', `${remainingBonus} bônus disponíveis`, pending.length ? `${pending.length} a revisar` : 'Pronta para finalizar']} complete={mage.complete} onBack={onBack} selectStep={next => update({step: next})} />
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title">{mage.complete ? mage.name : steps[mage.step]}</h2>
      {!mage.complete && mage.step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {identity.map(([key, label]) => key === 'nature' || key === 'demeanor'
            ? <ClassicChoice key={key} label={label} fieldReference={label} value={mage[key]} options={mage.edition === 'mage2' ? secondMageArchetypes : mage.edition === 'mage3' ? revisedMageArchetypes : mageArchetypes}
              onChange={value => update({ [key]: value })} help={help} custom />
            : <ClassicIdentityField key={key} setting="m20" kind={key} label={label} value={mage[key]} onChange={value => update({ [key]: value })} />)}
          <ClassicChoice label="Essência" value={mage.essence} options={mageEssences(mage)} onChange={essence => update({ essence })} help={help} />
          <ClassicChoice label="Afiliação" value={mage.faction} options={Object.keys(affiliations)} onChange={faction => {
            if (faction === mage.faction) return;
            const next = { ...mage, faction, group: '', affinity: '', alternatives: [], spheres: {} };
            const filter = (values: Record<string, number> = {}) => Object.fromEntries(Object.entries(values).filter(([name]) => backgroundAllowed(next, name)));
            const backgrounds = filter(mage.backgrounds);
            const bonusBackgrounds = filter(mage.bonus.backgrounds);
            const removed = [
              mage.group && `grupo ${mage.group}`, mage.affinity && `afinidade ${mage.affinity}`,
              ...Object.entries<number>(mage.spheres).filter(([, dots]) => dots > 0).map(([name, dots]) => `${name} (${dots} pontos iniciais)`),
              ...mage.alternatives.map(name => `variante de ${name}`),
              ...new Set([...Object.keys(mage.backgrounds).filter(name => mage.backgrounds[name] && !Object.hasOwn(backgrounds, name)),
                ...Object.keys(mage.bonus.backgrounds ?? {}).filter(name => mage.bonus.backgrounds?.[name] && !Object.hasOwn(bonusBackgrounds, name))]),
            ].filter(Boolean);
            if (removed.length && !window.confirm(`Trocar a afiliação para ${faction} remove estas escolhas: ${removed.join(', ')}. Confirmar troca?`)) return;
            update({ faction, group: '', affinity: '', alternatives: [], spheres: {}, backgrounds, bonus: { ...mage.bonus, backgrounds: bonusBackgrounds } });
          }} help={help} />
          <ClassicChoice label="Grupo" value={mage.group} disabled={!mage.faction} options={Object.keys(affiliations[mage.faction] ?? {})} onChange={group => {
            if (group === mage.group) return;
            update({ group, affinity: '', alternatives: mage.alternatives.filter(sphere => canUseVariant({ ...mage, group }, sphere)) });
          }} help={help} />
          {mageFreeSphere(mage) && <ClassicChoice label="Esfera de Afinidade" fieldReference="Esfera de Afinidade" value={mage.affinity} disabled={!mage.group}
            options={eligibleAffinity(mage).map(value => ({ value, label: sphereLabel(mage, value), reference: sphereLabel(mage, value) }))}
            onChange={affinity => update({ affinity })} help={help} />}
        </div>
        <ClassicIdentityField setting="m20" kind="notes" label="História, Avatar e motivação"
          value={mage.notes} onChange={notes => update({notes})} multiline />
      </>}
      {!mage.complete && mage.step === 1 && priorities('attributes')}
      {!mage.complete && mage.step === 2 && <>
        <p className="text-sm text-gray-300">Distribuição inicial até 3 por Habilidade. Use Pontos de bônus para comprar o 4º e o 5º pontos, respeitando as restrições da Habilidade.</p>
        {priorities('skills')}
      </>}
      {!mage.complete && mage.step === 3 && <>
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="font-semibold">Foco {help("Paradigma")} {help("Prática")} {help("Instrumentos")}</legend>
          <ClassicIdentityField setting="m20" kind="paradigm" label="Paradigma" value={mage.paradigm}
            onChange={paradigm => update({paradigm})} multiline />
          {!classic && <ClassicIdentityField setting="m20" kind="practice" label="Prática" value={mage.practice}
            onChange={practice => update({practice})} multiline />}
          {!classic && mage.instruments.map((instrument, index) => <ClassicIdentityField key={index} setting="m20"
            kind="instrument" label={`Instrumento ${index + 1}`} value={instrument}
            onChange={value => update({instruments:mage.instruments.map((item, at) => at === index ? value : item)})} />)}

        </fieldset>
        {!classic && <><button type="button" className={button} disabled={mage.instruments.length >= 40} onClick={() => update({ instruments: [...mage.instruments, ''] })}>Adicionar instrumento</button>
        <label className="block"><input type="checkbox" checked={mage.shamanic} onChange={event => update({ shamanic: event.target.checked })} /> Conceito xamânico com acesso a Totem</label></>}
        <p>Antecedentes · {7 - backgroundSpent(mage)} pontos restantes</p>
        <div className="grid gap-x-4 sm:grid-cols-2">
          {backgrounds.filter(name => backgroundAllowed(mage, name) || Boolean(mage.backgrounds[name])).map(name => baseRow('backgrounds', name, 7 - backgroundSpent(mage), 5))}
        </div>
        {!classic && <p className="text-sm text-gray-300">Aprimoramento, Santuário / Laboratório e Totem custam 2 pontos por graduação.</p>}
      </>}
      {!mage.complete && mage.step === 4 && <>
        <p>Arete começa em 1. Cada ponto adicional custa 4 bônus, até o máximo inicial de 3.</p>
        {bonusRows('arete')}
        <p>Esferas · {6 - sphereSpent(mage)} pontos restantes. {mageFreeSphere(mage) ? 'Seu primeiro ponto vem da Afinidade.' : 'Distribua os seis pontos livremente.'}</p>
        <div className="grid gap-x-4 sm:grid-cols-2">
          {spheres.map(name => baseRow('spheres', name, mage.affinity || !mageFreeSphere(mage) ? 6 - sphereSpent(mage) : 0, limit(mage, 'spheres')))}
        </div>
        {classic && <fieldset className="classic-group space-y-2">
          <legend>Focos por Esfera</legend>
          {spheres.filter(name => total(mage, 'spheres', name) > 0).map(name => <ClassicIdentityField key={name} setting="m20" kind="instrument"
            label={`Foco de ${name}`} value={mage.focusBySphere[name] ?? ''} onChange={value => update({ focusBySphere: { ...mage.focusBySphere, [name]: value } })} />)}
        </fieldset>}
        {mage.edition === 'mage3' && <fieldset className="classic-group space-y-2">
          <legend>Ressonância {help('Ressonância')}</legend>
          <ClassicChoice label="Tipo de Ressonância" value={mage.resonance.type} options={mageResonanceTypes} help={help}
            onChange={type => update({ resonance: { ...mage.resonance, type } })} />
          <label>Traço de Ressonância · 1 círculo<input className={field} value={mage.resonance.trait} maxLength={4000}
            onChange={event => update({ resonance: { ...mage.resonance, trait: event.target.value } })} /></label>
        </fieldset>}
        {spheres.filter(name => canUseVariant(mage, name)).map(name => <div className="flex items-center gap-2" key={name}>
          <label><input type="checkbox" checked={mage.alternatives.includes(name)} onChange={event => update({ alternatives: event.target.checked ? [...mage.alternatives, name] : mage.alternatives.filter(item => item !== name) })} /> Usar a versão alternativa de {name}</label>
          {help(sphereLabel({ ...mage, alternatives: [name] }, name))}
        </div>)}
      </>}
      {!mage.complete && mage.step === 5 && <>
        <p className="classic-budget" role="status">Saldo de bônus · {remainingBonus} {help("Pontos de bônus")}</p>
        <details>
          <summary>Qualidades e Defeitos</summary>
          <form className="my-3 grid items-end gap-2 sm:grid-cols-4" onSubmit={event => {
            event.preventDefault();
            if (mage[traitType].length >= 100 || !traitName.trim() || traitType === 'merits' && remainingBonus < traitCost) return;
            if (duplicateCatalogTrait || !traitCosts.includes(traitCost)) return;
            if (isGeas && (!target || !geasCondition.trim())) return;
            if (needsTraitSphere && !traitSphereOptions.includes(traitSphere)) return;
            if (needsTraitSkillGroup && !Object.hasOwn(skills, traitSkillGroup)) return;
            update({ [traitType]: [...mage[traitType], {
              name: traitName.trim(), cost: traitCost, ...(needsTraitSphere ? { sphere: traitSphere } : {}), ...(needsTraitSkillGroup ? { skillGroup: traitSkillGroup } : {}),
              ...(isReduced ? { attributeGroup: traitAttributeGroup } : {}),
              ...(isGeas && target ? { geas: { category: target.category, name: target.name, condition: geasCondition.trim() } } : {}),
            }] });
            setTraitName('');
            setCatalogTrait('');
            setTraitCost(1);
            setTraitSphere('');
            setTraitSkillGroup('');
            setTraitAttributeGroup('');
            setGeasTarget('');
            setGeasCondition('');
          }}>
            <label>Tipo<select aria-label="Tipo" className={field} value={traitType} onChange={event => { setTraitType(event.target.value as typeof traitType); setTraitName(''); setCatalogTrait(''); setTraitCost(1); }}><option value="merits">Qualidade</option><option value="flaws">Defeito</option></select></label>
            {mage.edition !== 'mage2' && <ClassicChoice label={classic ? 'Catálogo da Revisada' : 'Catálogo M20'} value={catalogTrait} options={[{ value: '', label: 'Entrada personalizada' }, ...Object.keys(catalog)]}
              onChange={name => { setCatalogTrait(name); setTraitName(name); setTraitCost(catalog[name]?.[0] ?? 1); setTraitSphere(''); setTraitSkillGroup(''); setTraitAttributeGroup(''); setGeasTarget(''); setGeasCondition(''); }} help={help} />}
            <label>Nome do traço<input readOnly={Boolean(catalogTrait)} required maxLength={4000} className={field} value={traitName} onChange={event => setTraitName(event.target.value)} /></label>
            {isReduced && <label>Grupo de Atributos<select className={field} aria-label="Grupo de Atributos" value={traitAttributeGroup} required onChange={event => { setTraitAttributeGroup(event.target.value); setTraitCost(3); }}>
              <option value="">Escolha o grupo</option>{mage.attributeOrder.map(name => <option key={name}>{name}</option>)}
            </select></label>}
            {isGeas && <>
              <label>Traço vinculado<select className={field} aria-label="Traço vinculado" value={geasTarget} required onChange={event => { setGeasTarget(event.target.value); setTraitCost(1); }}>
                <option value="">Escolha o traço</option>{geasTargets.map(option => <option key={option.key} value={option.key}>
                  {option.category === 'backgrounds' ? 'Antecedente' : option.category === 'merits' ? 'Qualidade' : 'Defeito'} · {option.name}
                </option>)}
              </select></label>
              <label>Condição do Geas<input className={field} value={geasCondition} maxLength={4000} required onChange={event => setGeasCondition(event.target.value)} /></label>
              {geasTargets.length === 0 && <p>Adicione um traço com pelo menos dois pontos disponíveis para vincular.</p>}
            </>}
            <label>Valor<select aria-label="Valor" className={field} value={traitCost} onChange={event => setTraitCost(Number(event.target.value))}>{traitCosts.map(value => <option key={value}>{value}</option>)}</select></label>
            {needsTraitSphere && <label>Esfera do traço<select aria-label="Esfera do traço" className={field} value={traitSphere} required onChange={event => setTraitSphere(event.target.value)}>
              <option value="">Escolha a Esfera</option>{traitSphereOptions.map(name => <option key={name}>{name}</option>)}
            </select></label>}
            {needsTraitSkillGroup && <label>Grupo afetado<select aria-label="Grupo afetado" className={field} value={traitSkillGroup} required onChange={event => setTraitSkillGroup(event.target.value)}>
              <option value="">Escolha o grupo</option>{Object.keys(skills).map(name => <option key={name}>{name}</option>)}
            </select></label>}
            <button className={button} disabled={duplicateCatalogTrait || !traitCosts.includes(traitCost)}>Adicionar</button>
          </form>
          {mage.edition === 'mage3' && mage.flaws.find(trait => trait.skillGroup)?.skillGroup && <p>
            Déficit de Habilidade reduz o orçamento do grupo em cinco pontos. Volte à etapa Habilidades para ajustar a distribuição.
          </p>}
          {mage.flaws.some(trait => trait.attributeGroup) && <p>Volte a Atributos para ajustar a distribuição do grupo reduzido.</p>}
          <p>{mage.edition === 'mage3' ? 'Defeitos comuns dão até sete pontos de bônus. Atributos Reduzidos concede crédito fora desse limite e permite um Defeito adicional.' : 'Defeitos creditam até sete pontos ao saldo.'}</p>
          {(['merits', 'flaws'] as const).flatMap(type => mage[type].map((trait, index) => <p key={`${type}-${index}`}>
            {mageTraitLabel(trait)} · {trait.cost} {help(trait.name)} <button type="button" className={button} disabled={mageGeasSpent(mage, type, trait.name) > 0} onClick={() => update({ [type]: mage[type].filter((_, at) => at !== index) })}>Remover {trait.name}</button>
          </p>))}
        </details>
        <label>Comprar pontos<select className={field} aria-label="Comprar pontos" value={bonusCategory} onChange={event => setBonusCategory(event.target.value as Category)}>
          {(Object.keys(labels) as Category[]).map(category => <option key={category} value={category}>{labels[category]} · {bonusCosts[category]} bônus{category === 'backgrounds' && !classic ? ' (alguns custam 2)' : ''}</option>)}
        </select></label>
        <div className="grid gap-x-4 sm:grid-cols-2">{bonusRows(bonusCategory)}</div>
      </>}
      {(mage.complete || mage.step === 6) && <>
        <SheetIdentity fields={[
          ['Conceito', mage.concept], ['Facção', mage.faction], ['Afiliação', mage.group, help(mage.group)],
          ['Essência', mage.essence, help(mage.essence)], ['Natureza', mage.nature, help(mage.nature || 'Natureza')],
          ['Comportamento', mage.demeanor, help(mage.demeanor || 'Comportamento')],
          ['Afinidade', sphereLabel(mage, mage.affinity), help('Esfera de Afinidade')],
          ['Paradoxo inicial', 0, help('Paradoxo')],
          ...(mageExtraWound(mage) ? [['Vitalidade', '8 níveis', help('Corpo Grande')] as const] : []),
          ...mageMeritEffects(mage),
        ]} />
        {(['attributes', 'skills'] as const).map(category =>
          <SheetTraitColumns key={category} title={labels[category]} groups={category === 'attributes' ? attributes : skills}
            render={name => (category === 'attributes' || rating(category, name) > 0) && <li className="flex items-center gap-2" key={name}>
              {display(mage, category, name)} · {rating(category, name)} <ClassicMarkers value={rating(category, name)} maximum={evolution ? 0 : limit(mage, category)} /> {help(display(mage, category, name))}
            </li>} />)}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(labels) as Category[]).filter(category => category !== 'attributes' && category !== 'skills').map(category => <section className="classic-summary-card" key={category}>
            <h3 className="font-semibold">{category === 'quintessence' ? 'Quintessência' : labels[category]}</h3>
            <ul>{namesFor(category, mage).filter(name => rating(category, name) > 0 || category === 'quintessence').map(name => <li className="flex items-center gap-2" key={name}>{display(mage, category, name)} · {rating(category, name)} <ClassicMarkers value={rating(category, name)} maximum={evolution ? 0 : limit(mage, category)} marker={category === "spheres" || category === "arete" || category === "quintessence" ? "spark" : "dot"} /> {help(display(mage, category, name))}</li>)}</ul>
          </section>)}
        </div>
        <details><summary>Foco e identidade</summary><p>Paradigma · {mage.paradigm}</p>{!classic && <p>Prática · {mage.practice}</p>}
          <ul>{mage.instruments.filter(item => item.trim()).map((item, index) => <li key={index}>{item}</li>)}</ul><p>{mage.notes}</p>
        </details>
        {(['merits','flaws'] as const).map(type => mage[type].length > 0 && <div key={type}><h3>{type === 'merits' ? 'Qualidades' : 'Defeitos'}</h3>
          <ul>{mage[type].map((item, index) => <li key={index}>{mageTraitLabel(item)} · {item.cost} {help(item.name)}</li>)}</ul></div>)}
        {(['attributes', 'skills'] as const).some(category => namesFor(category, mage).some(name => rating(category, name) >= 4)) && <details>
          <summary>Especialidades</summary>
          <div className="grid gap-2 sm:grid-cols-2">{(['attributes', 'skills'] as const).flatMap(category => namesFor(category, mage)
            .filter(name => rating(category, name) >= 4).map(name => <ClassicSpecialtyField key={name}
              trait={name} value={mage.specialties[name] ?? ''} bookText={lookup(name).text}
              onChange={value => update({ specialties: { ...mage.specialties, [name]: value } })} />))}</div>
        </details>}
        {!mage.complete && pending.length > 0 && <ul className="list-disc pl-5 text-amber-200">{pending.map(item => <li key={item}>{item}</li>)}</ul>}
        {classic && <SheetIdentity fields={[
          ...(mage.edition === 'mage3' ? [['Ressonância', mage.resonance.type && `${mage.resonance.type} · ${mage.resonance.trait} · 1`, help('Ressonância')] as const] : []),
          ...spheres.filter(name => rating('spheres',name) > 0).map(name => [`Foco de ${name}`, mage.focusBySphere[name] ?? ''] as const),
        ]} />}
        {!mage.complete && <button className={`${button} classic-primary`} type="button" disabled={pending.length > 0} onClick={() => update({ complete: true })}>{classic ? 'Finalizar ficha' : 'Finalizar ficha M20'}</button>}
        {mage.complete && evolution && <>
          <details><summary>Evolução com XP · {evolution.xp} disponíveis</summary>
            <form className="my-3 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => { event.preventDefault(); post({ award, note }); }}>
              <label>XP recebido<input type="number" className={field} min="1" max="10000" value={award} onChange={event => setAward(Number(event.target.value))} /></label>
              <label>Origem do XP<input required maxLength={4000} className={field} value={note} onChange={event => setNote(event.target.value)} /></label>
              <button className={button}>Registrar XP</button>
            </form>
            {!classic && <label className="block"><input type="checkbox" checked={mage.backgroundXp} disabled={mage.xp.some(entry => 'category' in entry && entry.category === 'backgrounds')} onChange={event => update({ backgroundXp: event.target.checked })} /> A crônica permite Antecedentes com XP</label>}
            {mage.edition !== 'mage3' && !mageCanStartDo(mage) && <label className="block"><input type="checkbox" checked={mage.doTraining} disabled={mage.xp.some(entry => 'category' in entry && entry.category === 'skills' && entry.name === 'Do')} onChange={event => update({ doTraining: event.target.checked })} /> Acesso a treinamento Akáshico em {mageSkillLabel(mage, 'Do')} aprovado pela mesa</label>}
            <form className="my-3 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => { event.preventDefault(); if (xpName) post({ category: xpCategory, name: xpName }); }}>
              <label>Categoria de XP<select aria-label="Categoria de XP" className={field} value={xpCategory} onChange={event => { setXpCategory(event.target.value as typeof xpCategory); setXpName(''); }}>
                {(['spheres','arete','attributes','skills','willpower', ...(mage.edition === 'mage3' || mage.backgroundXp ? ['backgrounds'] : [])] as (typeof xpCategory)[]).map(category => <option key={category} value={category}>{labels[category]}</option>)}
              </select></label>
              <label>Característica de XP<select aria-label="Característica de XP" className={field} value={xpName} onChange={event => setXpName(event.target.value)}>
                <option value="">Escolha</option>{namesFor(xpCategory, mage).filter(name => xpCategory !== 'backgrounds' || mageXpBackgroundAllowed(mage, name)).map(name => <option key={name} value={name}>{display(mage, xpCategory, name)} · {rating(xpCategory, name)}</option>)}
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
    <footer className="classic-footer">
      {!mage.complete && mage.step > 0 && <button className={button} type="button" onClick={() => update({ step: mage.step - 1 })}>Etapa anterior</button>}
      {!mage.complete && mage.step < 6 && <button className={`${button} classic-primary`} type="button" onClick={() => update({ step: mage.step + 1 })}>Próxima etapa</button>}
      <button className={button} type="button" onClick={exportJson}>{classic ? 'Exportar ficha JSON' : 'Exportar ficha M20'}</button>
      {mage.complete && <PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />}
      {mage.complete && <button className={button} type="button" disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        try {
          const { exportM20Pdf } = await import('../lib/characterPdf');
          await exportM20Pdf(mage, pdfFormat, themeId);
          setStatus('PDF gerado.');
        } catch (error) { setStatus((error as Error).message); }
        finally { setPdfBusy(false); }
      }}>{classic ? 'Salvar PDF' : 'Salvar PDF M20'}</button>}
    </footer>
    {status && <p role="status">{status}</p>}
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(null)} />}
  </main>;
}
