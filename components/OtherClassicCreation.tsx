import { useTheme } from '../lib/theme';
import { chosenCoil, evolvedKrewe, requiem2Coils } from '../lib/otherClassic';
import { revisedMeritCatalog } from '../data/darkness2MeritRules';
import { kreweRows } from '../lib/geistKrewe';
import { GeistKrewe } from './GeistKrewe';
import { VigilAdvancement } from './VigilAdvancement';
import { ImmortalTemplate } from './ImmortalTemplate';
import { immortalSummary, isImmortalTemplate, isMummy } from '../lib/immortalTemplates';
import { RevisedTemplate } from './RevisedTemplate';
import { Lost2Template } from './Lost2Template';
import { lost2Summary } from '../lib/lost2';
import { Promethean2Template } from './Promethean2Template';
import { promethean2Summary } from '../lib/promethean2';
import { BeastTemplate } from './BeastTemplate';
import { beastSummary } from '../lib/beast';
import { DeviantTemplate } from './DeviantTemplate';
import { deviantSummary } from '../lib/deviant';
import { isRevisedTemplate, revisedSummary } from '../lib/revisedTemplates';
import { VigilTemplate } from './VigilTemplate';
import { usesExperienceLedger, isVigil, slasherTraits } from '../lib/vigil';
import { ForsakenTemplate } from './ForsakenTemplate';
import { forsakenPowerNames, isForsakenEdition } from '../lib/forsaken';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicSpecialtyField } from './ClassicSpecialtyField';
import { ClassicIdentityField } from './ClassicIdentityField';
import { darkness1Label } from '../data/darkness1Labels';
import { changeling2Traits } from '../data/changeling2Traits';
import React, { useState } from 'react';
import { ClassicChoice } from './ClassicChoice';
import { DerivedCombatValues, SheetIdentity, SheetTraitColumns, ClassicHeader, ClassicMarkers, ClassicRating, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { useI18n } from '../lib/i18n';
import { otherReference } from '../data/otherClassicReferences';
import {
  evolvedRevisedTraits, learnedExperienceTraits, vigilPurchasedRating, vigilEndowments, vigilSpecialties, allocationCost, allowedPowers, allocationLabels, attributeBudget, attributeGroups, baseDots, changelingBackgrounds, changelingCosts,
  covenants, creationIssues, customMeritAllowed, derived, effectiveMerits, dotSum, favoredAttributes, forsakenForms, hasChangelingTrait, houses, isChangeling, isMortal, isRequiem, kiths, meritBudget, meritRequirement, newOtherCharacter, usesDarkness1,
  otherTitles, parseOtherCharacter, purchasedCost, rating, realms, requiemArchetypes, requiemClans, requiemMerits, seelie,
  seemings, selectFavoredAttribute, skillBudget, skillGroups, spentBonus, spentMerits, unseelie, vices, virtues,
  type Allocation, type OtherCharacter, type OtherEdition,
} from '../lib/otherClassic';

const supernaturalSteps = ['Conceito', 'Atributos', 'Habilidades', 'Poderes', 'Vantagens', 'Revisão'];
const unselected = { value: '', label: 'Nenhuma' };

export function OtherClassicCreation({ edition, storageKey, onBack }: { edition: OtherEdition; storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const { locale } = useI18n();
  const [character, setCharacter] = useState<OtherCharacter>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = parseOtherCharacter(JSON.parse(saved));
        if (parsed.edition === edition) return parsed;
      }
    } catch { /* A new character can still be created if storage is unavailable. */ }
    return newOtherCharacter(edition);
  });
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const [status, setStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [bonusKey, setBonusKey] = useState<keyof typeof changelingCosts>('attributes');
  const [customName, setCustomName] = useState('');
  const [customDots, setCustomDots] = useState(1);
  const [traitKind, setTraitKind] = useState<'quality' | 'flaw'>('quality');
  const changeling = isChangeling(character);
  const mortal = isMortal(character);
  const requiem = isRequiem(character);
  const firstRequiem = usesDarkness1(character);
  const revisedModel = isRevisedTemplate(edition);
  const lost2Model = edition === 'lost2';
  const promethean2Model = edition === 'promethean2';
  const beastModel = edition === 'beast';
  const deviantModel = edition === 'deviant';
  const immortalModel = isImmortalTemplate(edition);
  const revisedMortal = edition === 'darkness2' || edition === 'vigil2' || revisedModel || lost2Model || promethean2Model || beastModel || deviantModel || (immortalModel && edition !== 'mummy1');
  const forsaken = isForsakenEdition(edition);
  const forsaken2 = edition === 'forsaken2';
  const identitySetting = edition === 'awakening2' ? 'awakening' : edition === 'geist2' ? 'geist' : forsaken ? 'forsaken' : changeling ? 'changeling' : mortal ? 'mortal' : 'requiem';
  const label = (name: string) => (firstRequiem || revisedMortal || forsaken2) && locale === 'pt' && (mortal || name !== 'Lacaios') ? darkness1Label(name) : name;
  const steps = mortal ? ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Revisão'] : requiem || forsaken ? supernaturalSteps.map((name, index) => index === 3 ? forsaken ? 'Modelo Uratha' : 'Modelo vampírico' : name) : supernaturalSteps;
  const reviewStep = steps.length - 1;
  const { step, complete } = character;
  const pending = creationIssues(character);
  const attr = attributeGroups(character);
  const skills = skillGroups(character);
  const allAttributes = Object.values(attr).flat();
  const allSkills = Object.values(skills).flat();
  const availableMerits = requiemMerits(edition);
  const meritLeft = meritBudget(character) - spentMerits(character);
  const bonusLeft = 15 - spentBonus(character);

  function update(patch: Partial<OtherCharacter>) {
    const next = { ...character, ...patch };
    if (edition === 'demon' && !next.merits['Múltiplas Agendas'] && next.immortal.secondAgenda) next.immortal = { ...next.immortal, secondAgenda: '' };
    if (requiem) next.favored = selectFavoredAttribute(next);
    setCharacter(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus('');
    } catch { setStatus('Não foi possível salvar neste navegador. Exporte a ficha para guardar uma cópia.'); }
  }

  const specialtyTraits = changeling ? [
    ...allAttributes.filter(name => rating(character, 'attributes', name) >= 4),
    ...allSkills.filter(name => rating(character, 'skills', name) >= 4),
  ] : [];

  function consult(name: string) {
    const entry = otherReference(edition, name, locale);
    return entry ? () => setReference(entry) : undefined;
  }
  function help(name: string) {
    const open = consult(name);
    return open && <ReferenceButton title={label(name)} open={open} />;
  }
  function choice(label: string, value: string, options: readonly (string | { value: string; label: string })[], onChange: (value: string) => void, custom = false) {
    return <ClassicChoice label={label} value={value} options={options} onChange={onChange} help={help} fieldReference={label} custom={custom} />;
  }
  function allocation(key: Allocation, names: readonly string[], budget: number) {
    const spent = names.reduce((sum, name) => sum + allocationCost(character, key, name), 0);
    return <>
      <p className="classic-budget" role="status"><strong>{spent} de {budget} gastos</strong><span>{budget - spent} disponíveis</span></p>
      {names.map(name => {
        const dots = character[key][name] ?? 0;
        const disfigured = key === 'attributes' && name === 'Aparência' && hasChangelingTrait(character, 'flaw', 'Desfigurado');
        const value = disfigured ? 0 : ((requiem || revisedModel || isMummy(edition)) && key === 'attributes' ? 1 : baseDots(character, key, name)) + dots;
        const max = changeling && key === 'skills' ? 3 : changeling && key === 'attributes' ? baseDots(character, key, name) + 4 : 5;
        const price = allocationCost(character, key, name, dots + 1) - allocationCost(character, key, name, dots);
        const adjust = (delta: number) => update({ [key]: { ...character[key], [name]: dots + delta } });
        const clan = requiemClans[character.lineage];
        const outside = key === 'powers' && !changeling && !clan?.disciplines.includes(name);
        const outsideSpent = outside ? Object.entries<number>(character.powers).filter(([power]) => !clan?.disciplines.includes(power)).reduce((sum, [, dots]) => sum + dots, 0) : 0;
        return <ClassicRating key={name} name={label(name)} value={value} maximum={max} marker={changeling && (key === 'powers' || key === 'realms') ? 'spark' : 'dot'}
          help={consult(name)} add={!disfigured && spent + price <= budget && value < max && outsideSpent < 1 ? () => adjust(1) : undefined}
          remove={dots > 0 ? () => adjust(-1) : undefined} />;
      })}
    </>;
  }
  function priorities(key: 'attributes' | 'skills') {
    const groups = key === 'attributes' ? attr : skills;
    const budgets = key === 'attributes' ? attributeBudget(character) : skillBudget(character);
    const orderKey = key === 'attributes' ? 'attributeOrder' : 'skillOrder';
    const order = character[orderKey];
    return <>
      <div className="grid gap-3 sm:grid-cols-3">
        {budgets.map((budget, index) => <label key={index}>{['Primário', 'Secundário', 'Terciário'][index]} · {budget} pontos
          <select className={field} value={order[index] ?? ''} disabled={index > order.length} onChange={event => {
            if (event.target.value === order[index]) return;
            const next = order.slice(0, index);
            if (event.target.value) next.push(event.target.value);
            update({ [orderKey]: next, [key]: {} });
          }}>
            <option value="">Escolha o grupo</option>
            {Object.keys(groups).filter(name => !order.slice(0, index).includes(name)).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>)}
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        {order.map((group, index) => groups[group] && <section key={group} className="classic-group">
          <h3>{group}</h3>{allocation(key, groups[group], budgets[index])}
        </section>)}
      </div>
    </>;
  }

  const backgroundPowers = allowedPowers(character).filter(name => complete || !requiem2Coils.includes(name) || name === chosenCoil(character));
  const ownedPowers = [...new Set([...backgroundPowers, ...Object.keys(character.powers).filter(name => character.powers[name])])];
  const purchasedNames = {
    attributes: allAttributes, skills: allSkills, powers: backgroundPowers, realms, backgrounds: changelingBackgrounds,
    glamour: ['Glamour'], willpower: ['Força de Vontade'],
  }[bonusKey];
  const maximumBonus = bonusKey === 'glamour' || bonusKey === 'willpower' ? 10 : 5;
  const cost = changelingCosts[bonusKey];
  const selectedTrait = Object.hasOwn(changeling2Traits, customName) ? changeling2Traits[customName] : undefined;
  const customDotOptions = changeling ? selectedTrait?.dots ?? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5];
  function addCustom() {
    const name = customName.trim();
    if (!name || !customDotOptions.includes(customDots)) return;
    if (changeling) {
      if (character.traits.some(trait => trait.name.toLowerCase() === name.toLowerCase())) return;
      if (traitKind === 'quality' && customDots > bonusLeft) return;
      if (traitKind === 'flaw' && customDots + character.traits.filter(trait => trait.kind === 'flaw').reduce((sum, trait) => sum + trait.dots, 0) > 7) return;
      const traits = [...character.traits, { kind: traitKind, name, dots: customDots }];
      if (traitKind === 'flaw' && name === 'Desfigurado') {
        if (character.lineage === 'Sidhe') return;
        update({
          traits,
          attributes: { ...character.attributes, Aparência: 0 },
          bonus: { ...character.bonus, attributes: { ...character.bonus.attributes, Aparência: 0 } },
        });
      } else update({ traits });
    } else {
      if (purchasedCost(character, customDots) > meritLeft || !customMeritAllowed(character, name) ||
          character.customMerits.some(item => item.name.toLowerCase() === name.toLowerCase())) return;
      update({ customMerits: [...character.customMerits, { name, dots: customDots }] });
    }
    setCustomName('');
  }
  function exportSheet() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${character.name.trim() || 'personagem'}-${edition}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <main className="classic-creator" data-classic-game={changeling ? 'changeling' : mortal || forsaken ? 'chronicles' : 'vampire'}>
    <ClassicHeader game={changeling ? 'mage' : 'vampire'} title={otherTitles[edition]} step={step} steps={steps} navigationLabel="Etapas de criação"
      complete={complete} onBack={onBack} selectStep={step => update({ step })} />
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title">{complete ? character.name : steps[step]}</h2>
      {!complete && step === 0 && <>
        {consult('Criação de personagem') && <p className="flex items-center gap-2">Criação de personagem {help('Criação de personagem')}</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          {([['name', 'Nome'], ['concept', 'Conceito']] as const).map(([key, label]) =>
            <ClassicIdentityField key={key} setting={identitySetting}
              kind={key} label={label} value={character[key]} onChange={value => update({ [key]: value })} />)}
          {changeling ? <>
            {choice('Kith', character.lineage, kiths.filter(name => name !== 'Sidhe' || !hasChangelingTrait(character, 'flaw', 'Desfigurado')), lineage => update({ lineage }))}
            {choice('Aparência', character.seeming, Object.keys(seemings), seeming => update({ seeming }))}
            {choice('Corte', character.faction, ['Seelie', 'Unseelie'], faction => update({ faction }))}
            {choice('Casa', character.house, [unselected, ...houses], house => update({ house }))}
            {choice('Legado Seelie', character.nature, seelie, nature => update({ nature }))}
            {choice('Legado Unseelie', character.demeanor, unseelie, demeanor => update({ demeanor }))}
          </> : <>
            {revisedMortal || forsaken2 ? <>{([
              ['nature', edition === 'mummy2' && !character.immortal.secondaryProfile ? 'Equilíbrio' : edition === 'geist2' ? 'Raiz' : forsaken2 ? 'Sangue' : 'Virtude'], ['demeanor', edition === 'mummy2' && !character.immortal.secondaryProfile ? 'Fardo' : edition === 'geist2' ? 'Florescimento' : forsaken2 ? 'Osso' : 'Vício'],
            ] as const).map(([key, name]) => <label key={key}>{name} {help(name)}
              <input aria-label={name} className={field} maxLength={4000} value={character[key]} onChange={event => update({[key]: event.target.value})} />
            </label>)}</> : <>
              {choice(firstRequiem ? 'Virtude' : 'Máscara', character.nature, firstRequiem ? virtues : requiemArchetypes, nature => update({ nature }), !firstRequiem)}
              {choice(firstRequiem ? 'Vício' : 'Réquiem', character.demeanor, firstRequiem ? vices : requiemArchetypes, demeanor => update({ demeanor }), !firstRequiem)}
            </>}
            {!firstRequiem && <>
              {character.aspirations.map((value, index) => <ClassicIdentityField key={index}
                setting={identitySetting} kind={requiem && index === 2 ? 'mortalAspiration' : 'aspiration'}
                label={`Aspiração ${index + 1}${requiem && index === 2 ? ' · ligação com o mundo mortal' : ''}`}
                value={value} help={index === 0 && help('Aspiração')}
                onChange={idea => update({aspirations:character.aspirations.map((item, at) => at === index ? idea : item)})} />)}

            </>}
          </>}
        </div>
        {edition === 'darkness2' && <details className="classic-group">
          <summary>Pontos de Ruptura {help('Pontos de Ruptura')}</summary>
          {[
            'Qual foi a pior coisa que seu personagem fez?',
            'Qual é a pior coisa que seu personagem se imagina fazendo?',
            'Qual é a pior coisa que seu personagem imagina alguém fazendo?',
            'O que seu personagem esqueceu?',
            'Qual foi a experiência mais traumática do personagem?',
          ].map((prompt, index) => <label key={prompt} className="block">
            {prompt}
            <textarea className={field} maxLength={4000} value={character.breakingPoints[index] ?? ''}
              onChange={event => update({breakingPoints: Array.from({length: 5},
                (_, at) => at === index ? event.target.value : character.breakingPoints[at] ?? '')})} />
          </label>)}
        </details>}
        <ClassicIdentityField setting={identitySetting} kind="notes"
          label="História e detalhes" value={character.notes} onChange={notes => update({notes})} multiline />
      </>}
      {!complete && step === 1 && <>
        {forsaken && <p>Distribua a base antes de aplicar o modelo Uratha.</p>}
        {requiem && <p>Distribua os pontos da base humana. O ponto do clã entra na etapa Modelo vampírico.</p>}
        {priorities('attributes')}
      </>}
      {!complete && step === 2 && <>
        {priorities('skills')}
        {!changeling && <fieldset className="classic-group grid gap-3 sm:grid-cols-3"><legend>{label('Especialidades')} {help('Especialidades')}</legend>
          {character.specialties.map((item, index) => <div key={index}>
            <label>Habilidade da especialidade {index + 1}<select className={field} value={item.skill} onChange={event => update({
              specialties: character.specialties.map((other, at) => at === index ? { ...item, skill: event.target.value } : other),
            })}><option value="">Escolha</option>{allSkills.filter(name => character.skills[name] > 0 || name === item.skill).map(name => <option key={name} value={name}>{label(name)}</option>)}</select></label>
            <label>Especialidade {index + 1}<input className={`${field} italic`} maxLength={4000} value={item.name} onChange={event => update({
              specialties: character.specialties.map((other, at) => at === index ? { ...item, name: event.target.value } : other),
            })} /></label>
          </div>)}
        </fieldset>}
      </>}
      {!complete && forsaken && step === 3 && <ForsakenTemplate character={character} update={update} field={field} label={label} help={help} meritLeft={meritLeft} />}
      {!complete && !mortal && !forsaken && step === 3 && <>
        {requiem && <div className="grid gap-3 sm:grid-cols-2">
          {choice('Clã', character.lineage, Object.keys(requiemClans), lineage => {
            if (lineage !== character.lineage) update({ lineage, favored: '', powers: {}, ritual: '' });
          })}
          {choice('Facção', character.faction, [unselected, ...covenants], faction => {
            if (faction !== character.faction) {
              const next = { ...character, faction };
              update({ faction, coilMystery: '', powers: Object.fromEntries(Object.entries<number>(character.powers).filter(([name]) => allowedPowers(next).includes(name))), ritual: '' });
            }
          })}
          {edition === 'requiem2' && character.faction === 'Ordo Dracul' && choice('Mistério do Ordo Dracul', chosenCoil(character), requiem2Coils, coilMystery =>
            update({ coilMystery, powers: Object.fromEntries(Object.entries<number>(character.powers).filter(([name]) => !requiem2Coils.includes(name) || name === coilMystery)) }))}
          {choice('Atributo favorecido', character.favored, favoredAttributes(character), favored => update({ favored }))}
          {character.favored && favoredAttributes(character).includes(character.favored) &&
            <p>{label(character.favored)} · {1 + (character.attributes[character.favored] ?? 0)} + 1 do clã = {rating(character, 'attributes', character.favored)}</p>}
          {character.lineage && !favoredAttributes(character).length &&
            <p>Reduza um dos Atributos favorecidos na etapa de Atributos para receber o ponto do clã.</p>}
          {!firstRequiem && <label>Pedra de Toque · Humanidade 6 {help('Pedra de Toque')}<input className={field} maxLength={4000} value={character.touchstone} onChange={event => update({ touchstone: event.target.value })} /></label>}
        </div>}
        <h3>{changeling ? 'Artes' : 'Disciplinas'} {help(changeling ? 'Artes' : 'Disciplinas')}</h3>
        {!changeling && <p>Dois pontos devem ir para Disciplinas do clã. Disponíveis no clã {requiemClans[character.lineage]?.disciplines.join(', ') || '—'}.</p>}
        {allocation('powers', ownedPowers, 3)}
        {changeling ? <><h3>Reinos {help('Reinos')}</h3>{allocation('realms', realms, 5)}</> :
          (character.powers.Crúac > 0 || character.powers['Feitiçaria Tebana'] > 0) &&
            <label>Ritual inicial<input className={field} maxLength={4000} value={character.ritual} onChange={event => update({ ritual: event.target.value })} /></label>}
      </>}
      {!complete && step === (mortal ? 3 : 4) && <>
        {immortalModel && <ImmortalTemplate character={character} update={update} field={field} label={label} help={help} meritLeft={meritLeft} />}
        {revisedModel && <RevisedTemplate character={character} update={update} field={field} label={label} help={help} meritLeft={meritLeft} />}
        {lost2Model && <Lost2Template character={character} update={update} field={field} help={help} meritLeft={meritLeft} />}
        {promethean2Model && <Promethean2Template character={character} update={update} field={field} help={help} />}
        {beastModel && <BeastTemplate character={character} update={update} field={field} help={help} meritLeft={meritLeft} />}
        {deviantModel && <DeviantTemplate character={character} update={update} field={field} help={help} />}
        {isVigil(edition) && <VigilTemplate character={character} update={update} field={field} label={label} help={help} />}
        {changeling ? <>
          <h3>Antecedentes</h3>{allocation('backgrounds', changelingBackgrounds, 5)}
          <p role="status">Saldo de bônus · {bonusLeft} / 15 {help('Pontos de Bônus')}</p>
          <label>Comprar pontos<select className={field} value={bonusKey} onChange={event => setBonusKey(event.target.value as typeof bonusKey)}>
            {(Object.keys(changelingCosts) as (keyof typeof changelingCosts)[]).map(key => <option key={key} value={key}>{allocationLabels[key]} · {changelingCosts[key]} por ponto</option>)}
          </select></label>
          {purchasedNames.map(name => {
            const extra = character.bonus[bonusKey]?.[name] ?? 0;
            const value = rating(character, bonusKey, name);
            const adjust = (delta: number) => update({ bonus: { ...character.bonus, [bonusKey]: { ...character.bonus[bonusKey], [name]: extra + delta } } });
            const disfigured = bonusKey === 'attributes' && name === 'Aparência' && hasChangelingTrait(character, 'flaw', 'Desfigurado');
            return <ClassicRating key={name} name={name} value={value} maximum={maximumBonus} help={consult(name)}
              add={!disfigured && value < maximumBonus && bonusLeft >= cost ? () => adjust(1) : undefined} remove={extra ? () => adjust(-1) : undefined} />;
          })}
        </> : <>
          <p role="status">Pontos de Méritos disponíveis · {meritLeft} / {meritBudget(character)}</p>
            <DerivedCombatValues values={derived(character)} />
          {!mortal && <ClassicRating name={forsaken ? "Instinto Primitivo" : "Potência do Sangue"} value={character.potency} maximum={3} marker={forsaken ? 'dot' : 'blood'} help={consult(forsaken ? 'Instinto Primitivo' : 'Potência do Sangue')}
            add={character.potency < 3 && meritLeft >= (firstRequiem ? 3 : 5) ? () => update({ potency: character.potency + 1 }) : undefined}
            remove={character.potency > 1 ? () => update({ potency: character.potency - 1 }) : undefined} />}
          {Object.entries(availableMerits).filter(([name]) => !(edition === 'slasher' && name === 'Senso de Direção' && ['Incomum','Mutante'].includes(character.vigil.undertaking))).map(([name, dots]) => {
            const value = character.merits[name] ?? 0;
            const levels = [0, ...dots];
            const index = levels.indexOf(value);
            const next = levels[index + 1];
            const requirement = meritRequirement(character, name);
            const allowed = name === 'Altar' ? character.faction === 'Círculo da Anciã' && !!character.merits['Status na facção']
              : name !== 'Status na facção' || !!character.faction;
            const adjust = (value: number) => update({ merits: { ...character.merits, [name]: value } });
            return <div key={name}><ClassicRating name={label(name)} value={value} maximum={dots.at(-1) ?? 0} help={consult(name)}
              add={!requirement && allowed && next !== undefined && purchasedCost(character, next) - purchasedCost(character, value) <= meritLeft ? () => adjust(next) : undefined}
              remove={index > ((edition === 'vigil2' && name === 'Treinamento Profissional') || (edition === 'mummy2' && !character.immortal.secondaryProfile && ['Culto','Tumba'].includes(name)) ? 1 : 0) ? () => adjust(levels[index - 1]) : undefined} />
              {requirement && <p className="text-xs text-gray-300">Exige {requirement}.</p>}
              {value > 0 && (revisedMortal || edition === 'requiem2') && revisedMeritCatalog[name]?.choice && <label className="block">{label(name)} · detalhe
                {name === 'Combate Defensivo' ? <select className={field} value={character.meritDetails[name] ?? ''} onChange={event =>
                  update({ meritDetails: { ...character.meritDetails, [name]: event.target.value } })}>
                  <option value="">Escolha</option><option>Briga</option><option>Armamento</option></select> :
                  <input className={field} maxLength={4000} value={character.meritDetails[name] ?? ''} onChange={event =>
                    update({ meritDetails: { ...character.meritDetails, [name]: event.target.value } })} />}
              </label>}</div>;
          })}
          {firstRequiem && <fieldset className="classic-group">
            <legend>{label('Idioma')} {help('Idioma')}</legend>
            {character.meritLanguages.map((language, index) => <div key={index} className="flex items-end gap-2">
              <label className="flex-1">Idioma adicional {index + 1}
                <input className={field} value={language} maxLength={4000} onChange={event => update({
                  meritLanguages: character.meritLanguages.map((value, at) => at === index ? event.target.value : value),
                })} />
              </label>
              <button type="button" className={button} onClick={() => update({
                meritLanguages: character.meritLanguages.filter((_, at) => at !== index),
              })}>Remover idioma {index + 1}</button>
            </div>)}
            <button type="button" className={button} disabled={meritLeft < 1} onClick={() => update({
              meritLanguages: [...character.meritLanguages, ''],
            })}>Adicionar idioma · 1 ponto</button>
          </fieldset>}
          {Array.from({ length: character.merits['Pedras de Toque adicionais'] ?? 0 }, (_, index) => (
            <label key={index}>Pedra de Toque em Humanidade {5 - index}
              <input className={field} maxLength={4000} value={character.extraTouchstones[index] ?? ''} onChange={event => {
                const extraTouchstones = Array.from({ length: 5 }, (_, i) => i === index ? event.target.value : character.extraTouchstones[i] ?? '');
                update({ extraTouchstones });
              }} />
            </label>
          ))}
        </>}
        <details className="classic-group"><summary>{changeling ? 'Qualidades e Defeitos' : 'Outros Méritos aprovados pelo Narrador'}</summary>
          <form className="grid gap-2 sm:grid-cols-4" onSubmit={event => { event.preventDefault(); addCustom(); }}>
            {changeling && <label>Tipo<select className={field} value={traitKind} onChange={event => { setTraitKind(event.target.value as typeof traitKind); setCustomName(''); setCustomDots(1); }}><option value="quality">Qualidade</option><option value="flaw">Defeito</option></select></label>}
            {changeling ? choice('Nome do traço', customName, Object.keys(changeling2Traits).filter(name =>
              changeling2Traits[name].kind === traitKind && (name !== 'Desfigurado' || character.lineage !== 'Sidhe') && !character.traits.some(trait => trait.name === name)), name => {
                const item = Object.hasOwn(changeling2Traits, name) ? changeling2Traits[name] : undefined;
                if (item && item.kind !== traitKind) return;
                setCustomName(name);
                setCustomDots(item?.dots[0] ?? 1);
              }, true) : <label>Nome do traço<input className={field} maxLength={4000} value={customName} onChange={event => setCustomName(event.target.value)} required /></label>}
            <label>Pontos<select aria-label="Pontos" className={field} value={customDots} onChange={event => setCustomDots(Number(event.target.value))}>
              {customDotOptions.map(value => <option key={value}>{value}</option>)}</select></label>
            <button className={`${button} self-end`}>Adicionar</button>
          </form>
          {(changeling ? character.traits : character.customMerits).map((item, index) => <p className="mt-2" key={item.name}>{item.name} · {item.dots}
            <button className={button} type="button" onClick={() => changeling
              ? update({ traits: character.traits.filter((_, at) => at !== index) })
              : update({ customMerits: character.customMerits.filter((_, at) => at !== index) })}>Remover {item.name}</button>
          </p>)}
        </details>
      </>}
      {(complete || step === reviewStep) && <>
        <SheetIdentity fields={[
          ['Conceito', character.concept], [changeling ? 'Kith' : forsaken ? forsaken2 ? 'Auspício' : 'Augúrio' : 'Clã', character.lineage, help(character.lineage)],
          ['Atributo favorecido', requiem && character.favored ? `${label(character.favored)} (+1)` : ''],
          [changeling ? 'Corte' : forsaken ? 'Tribo' : 'Facção', character.faction, help(character.faction)],
          ['Aparência', character.seeming, help(character.seeming)], ['Casa', character.house, help(character.house)],
          [changeling ? 'Legado Seelie' : edition === 'mummy2' && !character.immortal.secondaryProfile ? 'Equilíbrio' : edition === 'geist2' ? 'Raiz' : forsaken2 ? 'Sangue' : firstRequiem || revisedMortal ? 'Virtude' : 'Máscara', character.nature, help(revisedMortal ? 'Virtude' : character.nature)],
          [changeling ? 'Legado Unseelie' : edition === 'mummy2' && !character.immortal.secondaryProfile ? 'Fardo' : edition === 'geist2' ? 'Florescimento' : forsaken2 ? 'Osso' : firstRequiem || revisedMortal ? 'Vício' : 'Réquiem', character.demeanor, help(revisedMortal ? 'Vício' : character.demeanor)],
          [forsaken ? 'Pedra de Toque da Carne' : 'Pedra de Toque', character.touchstone],
          ...(forsaken2 ? [['Pedra de Toque da Sombra', character.forsaken.boneTouchstone], ['Gatilhos de Kuruth', character.forsaken.kuruth]] as const : []),
          ...character.extraTouchstones.slice(0, character.merits['Pedras de Toque adicionais'] ?? 0)
            .map((value, index) => [`Pedra de Toque · Humanidade ${5 - index}`, value] as const),
        ]} />
        {(['attributes', 'skills'] as const).map(key =>
          <SheetTraitColumns key={key} title={allocationLabels[key]} groups={key === 'attributes' ? attr : skills}
            render={name => (key === 'attributes' || rating(character, key, name) > 0) && <li className="flex items-center gap-2" key={name}>
              {label(name)} · {rating(character, key, name)}<ClassicMarkers value={rating(character, key, name)} maximum={5} />{help(name)}
            </li>} />)}
        {forsaken && <section className="classic-summary-card overflow-x-auto">
          <h3>Formas Uratha</h3>
          <table className="w-full text-left">
            <thead><tr>{['Forma', 'Tamanho', 'Vitalidade', 'Deslocamento', 'Iniciativa', 'Defesa'].map(name => <th key={name} className="pr-3">{name}</th>)}</tr></thead>
            <tbody>{forsakenForms(character).map(form => <tr key={form.name}>
              <th scope="row">{form.name}</th><td>{form.size}</td><td>{form.health}</td><td>{form.speed}</td><td>{form.initiative}</td><td>{form.defense}</td>
            </tr>)}</tbody>
          </table>
        </section>}
        {forsaken && <section className="classic-summary-card"><h3>Dons e Ritos</h3>
          <ul>{forsakenPowerNames(character).map((name, index) => <li key={index}>{name}</li>)}</ul>
          {character.forsaken.specialty && <p>{label(character.forsaken.bonusSkill)} · <em>{character.forsaken.specialty}</em></p>}
        </section>}
        {complete && character.vitae !== null && <p>Vitae inicial · {character.vitae} <ClassicMarkers value={character.vitae} maximum={derived(character)['Reserva de Vitae'] ?? 0} marker="blood" /></p>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <section className="classic-summary-card"><h3>Valores da ficha</h3><ul>{Object.entries(derived(character)).map(([name, value]) => <li key={name}>{changeling && name === 'Vitalidade' ? 'Vitalidade feérica' : name} · {value} {help(name)}</li>)}</ul></section>
          {([
            ...(!mortal ? [['powers', ownedPowers]] as const : []),
            ...(changeling ? [['realms', realms], ['backgrounds', changelingBackgrounds]] as const : []),
          ] as readonly (readonly [Allocation, readonly string[]])[]).map(([key, names]) => <section className="classic-summary-card" key={key}>
            <h3>{key === 'powers' && !changeling ? 'Disciplinas' : allocationLabels[key]}</h3>
            <ul>{names.filter(name => rating(character, key, name) > 0).map(name => <li key={name}>{name} · {rating(character, key, name)}
              <ClassicMarkers value={rating(character, key, name)} maximum={5} />{help(name)}
            </li>)}</ul>
          </section>)}
          {!changeling && <section className="classic-summary-card"><h3>{firstRequiem ? 'Vantagens' : 'Méritos'} e {label('Especialidades')}</h3>
            <ul>{Object.entries(effectiveMerits(character)).filter(([, dots]) => dots).map(([name, dots]) => <li key={name}>{label(name)} · {dots}{character.meritDetails[name] ? ` · ${character.meritDetails[name]}` : ''} {help(name)}</li>)}
              {character.meritLanguages.map((language, index) => <li key={index}>{language || 'Idioma a especificar'} · 1 {index === 0 && help('Idioma')}</li>)}
              {character.customMerits.map(item => <li key={item.name}>{item.name} · {item.dots}</li>)}
              {(usesExperienceLedger(edition) ? vigilSpecialties(character) : character.specialties).filter(item => item.name).map((item, index) => <li key={index}>{label(item.skill)} · <em>{item.name}</em></li>)}</ul>
          </section>}
        </div>
        {!complete && specialtyTraits.length > 0 && <fieldset className="classic-group grid gap-2 sm:grid-cols-2">
          <legend>Especialidades {help('Especialidades')}</legend>
          {specialtyTraits.map(name => <ClassicSpecialtyField key={name} trait={name} bookText={otherReference(edition, name, locale)?.text}
            value={character.changelingSpecialties[name] ?? ''}
            onChange={value => update({ changelingSpecialties: { ...character.changelingSpecialties, [name]: value } })} />)}
        </fieldset>}
        {complete && specialtyTraits.filter(name => character.changelingSpecialties[name]?.trim()).map(name =>
          <p key={name}>{name} · <em>{character.changelingSpecialties[name]}</em></p>)}
        {revisedMortal && character.breakingPoints.some(value => value.trim()) && <section className="classic-summary-card">
          <h3>Pontos de Ruptura</h3>
          <ul>{character.breakingPoints.filter(value => value.trim()).map((value, index) => <li key={index}>{value}</li>)}</ul>
        </section>}
        {character.aspirations.some(Boolean) && <ul>{character.aspirations.filter(Boolean).map((item, index) => <li key={index}>Aspiração · {item}</li>)}</ul>}
        {character.traits.map(item => <p key={item.name}>{item.kind === 'quality' ? 'Qualidade' : 'Defeito'} · {item.name} · {item.dots} {help(item.name)}</p>)}
        {isImmortalTemplate(edition) && <section className="classic-summary-card">
          <h3>{edition === 'demon' ? 'Modelo Demônio' : 'Modelo Ressurgido'}</h3>
          <SheetIdentity fields={immortalSummary(edition, character.immortal).map(([name, value]) => [name, value, help(value)])} />
        </section>}
        {deviantModel && <section className="classic-summary-card">
          <h3>Modelo Desviante</h3>
          {deviantSummary(character.deviant).map(([key, value]) => <p key={key}><strong>{key}:</strong> {value}</p>)}
        </section>}
        {beastModel && <section className="classic-summary-card">
          <h3>Modelo da Fera</h3>
          {beastSummary(character.beast).map(([key, value]) => <p key={key}><strong>{key}:</strong> {value}</p>)}
        </section>}
        {promethean2Model && <section className="classic-summary-card">
          <h3>Modelo dos Criados</h3>
          {promethean2Summary(character.promethean2).map(([key, value]) => <p key={key}><strong>{key}:</strong> {value}</p>)}
        </section>}
        {lost2Model && <section className="classic-summary-card">
          <h3>Modelo dos Perdidos</h3>
          {lost2Summary(character.lost2).map(([key, value]) => <p key={key}><strong>{key}:</strong> {value}</p>)}
        </section>}
        {isRevisedTemplate(edition) && <section className="classic-summary-card">
          <h3>{edition === 'awakening2' ? 'Modelo Desperto' : 'Modelo Devorador de Pecados'}</h3>
          <SheetIdentity fields={revisedSummary(edition, evolvedRevisedTraits(character)).map(([name, value]) => [name, value, help(value)])} />
        </section>}
        {edition === 'geist2' && (!character.vigil.experience.some(entry => entry.type === 'purchase' && (entry.group.startsWith('krewe') || entry.group === 'esotery')) ? <GeistKrewe krewe={character.revised.krewe}
          update={krewe => update({ revised: { ...character.revised, krewe } })} /> : character.revised.krewe.name && <details className="classic-group">
          <summary>Krewe · {character.revised.krewe.name}</summary>
          <dl>{kreweRows(evolvedKrewe(character)).filter(([, value]) => value).map(([title, value], index) =>
            <div key={index}><dt>{title}</dt><dd>{value}</dd></div>)}</dl>
        </details>)}
        {isVigil(edition) && <section className="classic-summary-card">
          <h3>{edition === 'slasher' ? 'Senda e papel na crônica' : 'Vigília'}</h3>
          <SheetIdentity fields={edition === 'slasher' ? [
            ['Papel', character.vigil.role], ['Senda', character.vigil.undertaking, help(character.vigil.undertaking)],
            ['Atributo característico', label(character.vigil.attribute)], ['Habilidades da Senda', character.vigil.skills.map(label).join(', ')],
            ['Profissão anterior', character.vigil.pastProfession], ['Sinal ou Perturbação', character.vigil.tell],
          ] : [
            ['Patamar', character.vigil.tier], ['Organização', character.vigil.organization], ['Status', character.vigil.status || ''],
            ['Profissão', character.vigil.profession], ['Especialidade da Profissão', character.vigil.specialty ? `${label(character.vigil.specialtySkill)} · ${character.vigil.specialty}` : ''],
            ['Habilidades profissionais', edition === 'vigil2' ? character.vigil.trainingSkills.slice(0, (effectiveMerits(character)['Treinamento Profissional'] ?? 0) >= 3 ? 3 : 2).filter(Boolean).map(label).join(', ') : ''],
            ['Especialidades profissionais', edition === 'vigil2' && (effectiveMerits(character)['Treinamento Profissional'] ?? 0) >= 3 ? character.vigil.trainingSpecialties.filter(item => item.name).map(item => `${label(item.skill)} · ${item.name}`).join('; ') : ''],
            ['Táticas', [...character.vigil.tactics.filter(Boolean), ...learnedExperienceTraits(character, 'tactic')].join(', ')], ['Dons', vigilEndowments(character).join(', ')],
          ]} />
          {edition === 'slasher' && <ul>{slasherTraits(character.vigil.undertaking).map(item => <li key={item}>{item}</li>)}</ul>}
        </section>}
        {complete && usesExperienceLedger(edition) && [...learnedExperienceTraits(character, 'praxis'), ...learnedExperienceTraits(character, 'freePraxis'), ...learnedExperienceTraits(character, 'ritual'), ...learnedExperienceTraits(character, 'freeRitual'), ...learnedExperienceTraits(character, 'classicGift'), ...learnedExperienceTraits(character, 'classicFreeGift'), ...learnedExperienceTraits(character, 'classicFreeRite'), ...learnedExperienceTraits(character, 'devotion'), ...learnedExperienceTraits(character, 'scale'), ...learnedExperienceTraits(character, 'facet'), ...learnedExperienceTraits(character, 'renownFacet'), ...learnedExperienceTraits(character, 'affinity'), ...learnedExperienceTraits(character, 'utterance'), ...learnedExperienceTraits(character, 'embed'), ...learnedExperienceTraits(character, 'legacy'), ...learnedExperienceTraits(character, 'attainment')].map(name =>
          <p key={name}>{name} {help(name)}</p>)}
        {complete && usesExperienceLedger(edition) && <VigilAdvancement character={character} update={update} label={label} />}
        {edition === 'demon' && <details className="classic-group">
          <summary>Vantagens por Cobertura</summary>
          {character.immortal.covers.filter(Boolean).map((name, index) => <p key={index}>{name} · Cobertura {vigilPurchasedRating(character, 'cover', name, 7)}</p>)}
          <label>Cobertura ativa<select className={field} value={character.immortal.activeCover} onChange={event =>
            update({ immortal: { ...character.immortal, activeCover: Number(event.target.value) } })}>
            <option value={0}>Identidade Desacorrentada</option>
            {character.immortal.covers.map((cover, index) => <option key={index} value={index + 1}>{cover || `Cobertura ${index + 1}`}</option>)}
          </select></label>
          {[...Object.keys(effectiveMerits(character)), ...character.customMerits.map(item => item.name)].map(name =>
            <label key={name}>{label(name)}<select className={field} value={character.immortal.coverMerits[name] ?? 0} onChange={event => {
              const next = { ...character.immortal.coverMerits };
              const selected = Number(event.target.value);
              if (selected) next[name] = selected;
              else delete next[name];
              update({ immortal: { ...character.immortal, coverMerits: next } });
            }}><option value={0}>Identidade Desacorrentada</option>
              {character.immortal.covers.map((cover, index) => <option key={index} value={index + 1}>{cover || `Cobertura ${index + 1}`}</option>)}
            </select></label>)}
        </details>}
        {character.ritual && <p>Ritual · {character.ritual}</p>}
        {character.notes && <p>{character.notes}</p>}
        <details className="classic-group">
          <summary>Tabela de experiência</summary>
          <p>{revisedMortal ? 'Cinco Atos equivalem a uma Experiência.' : edition === 'requiem2' ? 'Cinco Batidas equivalem a uma Experiência.' : 'Consulte o custo para aumentar as características nesta edição.'}</p>
          {help('Experiência')} {edition === 'requiem2' && help('Batidas')} {revisedMortal && help('Atos')}
        </details>
        {!complete && pending.length > 0 && <ul className="list-disc pl-5">{pending.map(issue => <li key={issue}>{issue}</li>)}</ul>}
        {complete ? <button type="button" className={button} disabled={usesExperienceLedger(edition) && character.vigil.experience.length > 0} onClick={() => update({ complete: false })}>Editar criação</button> :
          <button type="button" className={`${button} classic-primary`} disabled={pending.length > 0} onClick={() => {
            const roll = 1 + Math.floor(Math.random() * 10);
            const vitae = changeling || mortal || forsaken ? null : Math.min(derived(character)['Reserva de Vitae'] ?? 10, roll + (firstRequiem ? 0 : character.merits['Território de caça'] ?? 0));
            update({ complete: true, vitae: character.vitae ?? vitae });
          }}>Finalizar ficha</button>}
      </>}
    </section>
    <footer className="classic-footer">
      {!complete && step > 0 && <button className={button} type="button" onClick={() => update({ step: step - 1 })}>Etapa anterior</button>}
      {!complete && step < reviewStep && <button className={`${button} classic-primary`} type="button" onClick={() => update({ step: step + 1 })}>Próxima etapa</button>}
      <button className={button} type="button" onClick={exportSheet}>Exportar ficha JSON</button>
      {complete && <PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />}
      {complete && <button className={button} type="button" disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        try {
          const { exportOtherClassicPdf } = await import('../lib/characterPdf');
          await exportOtherClassicPdf(character, pdfFormat, themeId);
          setStatus('');
        } catch (error) {
          setStatus(error instanceof Error ? error.message : 'Não foi possível preparar o PDF.');
        } finally { setPdfBusy(false); }
      }}>{pdfBusy ? 'Preparando PDF…' : 'Salvar PDF'}</button>}
    </footer>
    {status && <p role="status">{status}</p>}
    {reference && <ReferenceDialog entry={reference} onClose={() => setReference(null)} />}
  </main>;
}
