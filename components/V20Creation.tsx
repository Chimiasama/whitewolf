import { useTheme } from '../lib/theme';
import { camarillaCombinations } from '../data/camarillaCombinations';
import { dhampirFlaws, dhampirQualities, revisedThinBloodArchetypes, revisedThinBloodFlaws, revisedThinBloodQualities, revisedThinBloodReference } from '../data/revisedThinBlood';
import { earlySabbatClans, earlySabbatTraits } from '../data/earlySabbat';
import { medievalArchetypes, medievalFirstRituals, medievalThaumaturgyPaths } from '../data/medievalVampire';
import { earlySabbatReference, medievalVampireReference } from '../data/earlyVampireReferences';
import { osiris } from '../data/hunted1';
import { osirisReference } from '../data/osirisReferences';
import { camarillaClans, camarillaArchetypes, camarillaFlaws, camarillaQualities } from '../data/camarilla';
import { camarillaReference } from '../data/camarillaReferences';
import { historicalReference } from '../data/historicalReferences';
import { guideArchetypes, historicTraits } from '../data/historicalVampire';
import { PdfFormatSelect } from './PdfFormatSelect';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicSpecialtyField } from './ClassicSpecialtyField';
import { ClassicIdentityField } from './ClassicIdentityField';
import { revisedEbonyReference } from '../data/revisedEbonyReferences';
import { ebonyFlaws, ebonyPaths, ebonyQualities } from '../data/ebony';
import { v3Archetypes, v3FirstRituals, v3Flaws, v3PrimaryPaths, v3Qualities } from '../data/v3';
import React, { useState } from 'react';
import { ClassicChoice } from './ClassicChoice';
import { SheetIdentity, SheetTraitColumns, ClassicHeader, ClassicMarkers, ClassicRating, classicButton as button, classicField as field } from './ClassicSheetUI';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import { v20Reference } from '../data/v20References';
import { v1Archetypes, v1FirstRituals, v1Forms, v1Reference } from '../data/v1';
import { v2Archetypes, v2Derangements, v2FirstRituals, v2Reference } from '../data/v2';
import { useI18n } from '../lib/i18n';
import { V20Play } from './V20Play';
import { archetypes as v20Archetypes, firstRituals, flaws, primaryPaths, qualities, traitNotes, weaknesses as v20Weaknesses } from '../data/v20';
import {
  camarillaDisciplineAllowed, vampireClanWeakness, vampireBackgroundAllowed, vampireDisciplineBase, attributeBase, attributeLimit, attributes, bonusBalance, bonusGroups,
  clanDisciplines, creationGeneration, creationIssueDetails, backgroundBudgetFor, disciplineBudgetFor, disciplineLimitFor, evaluateXp, flawCredit, generationRules, hasQuality, vampireHealthTrack, vampireInitialFaith, vampireMovementEffect, magicArts, newV20Character,
  personalDisciplineKey, vampireDisciplineLabel, revisedThinBlood, revisedThinBloodGenerationFlaw, revisedBloodUse, vampireXpCosts, parseV20Character, ratingTotal, moralPathOptions, selectMoralPath, V20Character, virtueBase, virtueLimit, virtueNames, vampireRules, vampireEditionLabel, vampireSaveEdition, vampireBudgets, vampireVirtueBudget, ghoulTraitAllowed, ghoulPathAllowed, initialAbilityPrice, isEarlySabbat, vampireBonusPrice, guideSalubri, hasFlaw,
} from '../lib/v20';

const identityFields = [['player', 'Jogador'], ['chronicle', 'Crônica'], ['sire', 'Senhor'], ['sect', 'Seita'], ['haven', 'Refúgio']] as const;
const steps = ['Conceito', 'Atributos', 'Habilidades', 'Vantagens', 'Pontos de bônus', 'Revisão'];

export function V20Creation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const { locale } = useI18n();
  const edition = vampireSaveEdition(storageKey);
  const label = vampireEditionLabel(edition);
  const firstEdition = edition === 'v1';
  const secondEdition = edition === 'v1' || edition === 'v2';
  const ebony = edition === 'ebony';
  const ghoul = edition === 'ghoul';
  const victorian = edition === 'victorian';
  const medieval = edition === 'medieval';
  const revised = medieval || edition === 'v3' || ebony || victorian || ghoul;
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
  const { abilities, backgrounds, bonusCosts: baseBonusCosts, clans, coreClans, disciplines } = vampireRules(edition);
  const thinBlood = revisedThinBlood(character);
  const generationFlaw = revisedThinBloodGenerationFlaw(character);
  const bloodUse = revisedBloodUse(character);
  const bonusCosts = thinBlood || character.dhampir ? { ...baseBonusCosts, Disciplinas: 10 } : baseBonusCosts;
  const xpCosts = vampireXpCosts(character);
  const budgets = vampireBudgets(edition, character.thinGeneration, character.dhampir);
  const sabbat = isEarlySabbat(character);
  const archetypes = medieval ? medievalArchetypes : secondEdition ? [...new Set([...(firstEdition ? v1Archetypes : v2Archetypes), ...guideArchetypes])] : victorian ? [...new Set([...v3Archetypes, 'Artista', 'Explorador', 'Fatalista', 'Futurista', 'Forasteiro', 'Buscador'])] : edition === 'v3' ? [...v3Archetypes, ...camarillaArchetypes] : revised ? v3Archetypes : v20Archetypes;
  const step = character.lastStep;
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const referenceFor = (name: string) => {
    if (secondEdition) {
      const sectEntry = earlySabbatReference(name, sabbat);
      if (sectEntry) return sectEntry;
      const osirisEntry = osirisReference(name);
      if (osirisEntry) return osirisEntry;
      const core = firstEdition ? v1Reference(name, locale) : v2Reference(name, locale);
      return core.source?.startsWith('Vampir') ? core : historicalReference('guide', name) ?? core;
    }
    if (edition === 'v3' && Object.hasOwn(camarillaCombinations, name)) {
      const power = camarillaCombinations[name];
      return { title: name, text: power.text, source: 'Guia da Camarilla · p. 118', language: 'pt-BR' as const };
    }
    const supplement = medieval ? medievalVampireReference(name) : edition === 'v3' ? (thinBlood || !['Décima Quarta Geração', 'Décima Quinta Geração'].includes(name) ? revisedThinBloodReference(name) : undefined) ?? camarillaReference(name)
      : ghoul ? historicalReference('ghoul', name) ?? historicalReference('guide', name)
      : victorian ? historicalReference('victorian', name) : undefined;
    return supplement ?? (revised ? revisedEbonyReference(ebony ? 'ebony' : 'v3', name) : v20Reference(name));
  };
  const consult = (name: string) => {
    const entry = referenceFor(name);
    return entry ? () => setReference(entry) : undefined;
  };
  const help = (name: string) => {
    const open = consult(name);
    return open ? <ReferenceButton title={name} open={open} /> : null;
  };
  const [storageError, setStorageError] = useState(false);
  const [traitType, setTraitType] = useState<'qualities' | 'flaws'>('qualities');
  const [traitName, setTraitName] = useState('');
  const [catalogTrait, setCatalogTrait] = useState('');
  const [pdfStatus, setPdfStatus] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [traitCost, setTraitCost] = useState(1);
  const [bonusCategory, setBonusCategory] = useState<keyof typeof bonusCosts>('Atributos');

  function update(patch: Partial<V20Character>) {
    let next = { ...character, ...patch };
    if (ghoul && patch.clan !== undefined && patch.clan !== character.clan) {
      const allowedBackgrounds = (ratings: Record<string, number>) => Object.fromEntries(
        Object.entries(ratings).filter(([name]) => ghoulTraitAllowed(next, 'Antecedentes', name)),
      );
      next = {
        ...next, masterClan: '', masterDiscipline: '', magic: {},
        backgrounds: allowedBackgrounds(next.backgrounds),
        bonus: { ...next.bonus, Antecedentes: allowedBackgrounds(next.bonus.Antecedentes ?? {}), Disciplinas: {} },
      };
      if (!ghoulPathAllowed(next)) next = { ...next, ...selectMoralPath(next, '') };
    }
    setCharacter(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch { setStorageError(true); }
  }

  const blockedBackground = (name: string) => !vampireBackgroundAllowed(character, name) || !ghoulTraitAllowed(character, 'Antecedentes', name) || (revised && !medieval && character.clan === 'Caitiff' && name === 'Status') ||
    (victorian && name === 'Geração' && (hasFlaw(character, '13ª Geração') || hasFlaw(character, 'Precursor da Gehenna')));

  function distribution(
    key: 'attributes' | 'abilities' | 'disciplines' | 'backgrounds' | 'virtues',
    names: readonly string[], budget: number, max: number, base = (name: string) => 0,
  ) {
    const ratings = character[key];
    const price = (name: string) => key === 'abilities' ? initialAbilityPrice(character, name) : 1;
    const remaining = budget - names.reduce((total, name) => total + (ratings[name] ?? 0) * price(name), 0);
    return <>
      <p className="classic-budget" role="status"><strong>{budget - remaining} de {budget} gastos</strong><span>{remaining} disponíveis</span></p>
      {names.map(name => {
        const dots = ratings[name] ?? 0;
        const value = dots + base(name);
        const change = (delta: number) => update({ [key]: { ...ratings, [name]: dots + delta } });
        const limit = key === 'attributes' ? attributeLimit(character, name, max) : max;
        return <ClassicRating key={name} name={vampireDisciplineLabel(character, name)} value={value} maximum={limit} help={consult(name)}
          add={!(key === 'backgrounds' && blockedBackground(name)) && remaining >= price(name) && value < limit ? () => change(1) : undefined}
          remove={dots > 0 && !(key === 'backgrounds' && name === 'Geração' && guideSalubri(character)) ? () => change(-1) : undefined} />;
      })}
    </>;
  }

  function priorities(kind: 'attributes' | 'abilities') {
    const isAttributes = kind === 'attributes';
    const groups: Record<string, readonly string[]> = isAttributes ? attributes : abilities;
    const order = isAttributes ? character.attributeOrder : character.abilityOrder;
    const orderKey = isAttributes ? 'attributeOrder' : 'abilityOrder';
    const priorityBudget = budgets[kind];
    return <>
      {(secondEdition || revised) && help(isAttributes ? "Atributos" : "Habilidades")}
      <p data-issue-target="priorities" className="text-gray-300">Escolha a prioridade dos três grupos antes de distribuir os pontos.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {['Primário', 'Secundário', 'Terciário'].map((label, index) =>
          <label key={label}>{label} · {priorityBudget[index]} pontos
            <select aria-label={`${label} · ${priorityBudget[index]} pontos`} className={field} value={order[index] ?? ''} onChange={event => {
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
        {order.map((group, index) => <section key={group} className="classic-group">
          <h3 className="text-lg font-semibold">{group} {(secondEdition || revised) && help(group)}</h3>
          {distribution(kind, groups[group], priorityBudget[index], isAttributes ? 5 : 3, isAttributes ? name => attributeBase(character, name) : undefined)}
        </section>)}
      </div>}
    </>;
  }

  const balance = bonusBalance(character);
  const issues = creationIssueDetails(character);
  const allocationStatus = (order: readonly string[], ratings: Record<string, number>, budget: number) => {
    if (order.length < 3) return 'Defina as prioridades';
    const remaining = budget - Object.values(ratings).reduce((total, value) => total + value, 0);
    return remaining > 0 ? `Faltam ${remaining} pontos` : remaining < 0 ? 'Revise os pontos' : 'Distribuição completa';
  };
  const stepStatuses = [
    issues.some(issue => issue.step === 0) ? 'Há escolhas pendentes' : 'Concluída',
    allocationStatus(character.attributeOrder, character.attributes, budgets.attributes.reduce((sum, number) => sum + number, 0)),
    allocationStatus(character.abilityOrder, character.abilities, budgets.abilities.reduce((sum, number) => sum + number, 0)),
    issues.some(issue => issue.step === 3) ? 'Há pontos pendentes' : 'Concluída',
    balance > 0 ? `${balance} disponíveis` : issues.some(issue => issue.step === 4) ? 'Revise as escolhas' : 'Concluída',
    issues.length ? `${issues.length} a revisar` : 'Pronta para finalizar',
  ];
  function goToIssue(issue: (typeof issues)[number]) {
    update({ lastStep: issue.step });
    requestAnimationFrame(() => {
      const target = (issue.target && document.querySelector<HTMLElement>(`[data-issue-target="${issue.target}"]`))
        || document.querySelector<HTMLElement>('.classic-section-title');
      if (!target) return;
      if (target.closest('details')) target.closest('details')!.open = true;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    });
  }
  const group = bonusGroups(character).find(item => item.category === bonusCategory)!;
  const identitySetting = medieval ? 'darkMage' : ebony ? 'ebony' : victorian ? 'victorian' : ghoul ? 'ghoul' : 'masquerade';
  const originClan = character.clan === osiris ? character.osirisOrigin : character.clan;
  const initialDisciplines = clanDisciplines(character).filter(Boolean);
  const kind = traitType === 'qualities' ? 'quality' : 'flaw';
  const coreTraits = traitType === 'qualities' ? v3Qualities : v3Flaws;
  const sectTraits = traitType === 'qualities' ? camarillaQualities : camarillaFlaws;
  const sabbatTraits = earlySabbatTraits[kind];
  const earlyCatalog = [...historicTraits('guide', kind).filter(([name]) => !sabbatTraits.some(([extra]) => extra === name)), ...sabbatTraits];
  const thinTraits: readonly (readonly [string, ...number[]])[] = character.dhampir
    ? [...(traitType === 'qualities' ? revisedThinBloodQualities : revisedThinBloodFlaws), ...(traitType === 'qualities' ? dhampirQualities : dhampirFlaws)]
    : traitType === 'qualities' ? revisedThinBloodQualities : revisedThinBloodFlaws;
  const revisedTraits = [...coreTraits.filter(([name]) => !sectTraits.some(([option]) => option === name)), ...sectTraits]
    .filter(([name]) => !thinTraits.some(([option]) => option === name) &&
      !['Décima Quarta Geração', 'Décima Quinta Geração'].includes(name) &&
      !(character.thinGeneration === 15 && name === 'Sangue Fraco'));
  const catalog = medieval ? [] : edition === 'v3' ? [...revisedTraits, ...thinTraits.filter(([name]) => name !== 'Fraqueza de Clã' || (!character.dhampir && character.clan === 'Caitiff'))] : secondEdition ? earlyCatalog : ghoul ? [
    ...historicTraits('ghoul', kind),
    ...historicTraits('guide', kind).filter(([name]) => [
      'Selvageria', 'Natureza Dupla', 'Compulsão', 'Cabeça Quente', 'Talento Matemático', 'Memória Eidética', 'Temerário',
      'Aptidão para Informática', 'Digno de Pena', 'Lingüista Nato', 'Amor Verdadeiro', 'Médium', 'Inimigo', 'Educação Deturpada',
      'Articulações Ultraflexíveis', 'Digestão Eficiente', 'Corpo Grande', 'Alérgico', 'Estatura Baixa', 'Desfigurado', 'Criança', 'Monstruoso',
    ].includes(name)),
  ] : victorian ? [
    ...historicTraits('victorian', kind),
    ...(traitType === 'qualities' ? v3Qualities : v3Flaws).filter(([name]) => !historicTraits('victorian', kind).some(([local]) => local === name)),
  ] : ebony ? traitType === 'qualities'
    ? [...ebonyQualities, ...v3Qualities.filter(([name]) => name !== 'Fé Verdadeira')]
    : [...ebonyFlaws, ...v3Flaws.filter(([name]) => name !== 'Décima Quarta Geração').map(trait =>
      trait[0] === 'Sangue Fraco' && creationGeneration(character) === 14 ? [trait[0], 2] as const : trait)]
    : traitType === 'qualities' ? (revised ? v3Qualities : qualities) : (revised ? v3Flaws : flaws);
  const currentTrait = catalog.find(([name]) => name === catalogTrait);
  const costChoices = currentTrait ? currentTrait.slice(1) : [1, 2, 3, 4, 5, 6, 7];
  const evolution = character.complete ? evaluateXp(character) : null;
  const displayedRating = (item: ReturnType<typeof bonusGroups>[number], name: string) =>
    evolution?.ratings[item.category][name] ?? ratingTotal(character, item, name);
  const specialtyTraits = bonusGroups(character)
    .filter(item => item.category === 'Atributos' || item.category === 'Habilidades')
    .flatMap(item => item.names.filter(name => displayedRating(item, name) >= 4));
  const disciplineRatings = bonusGroups(character).find(item => item.category === 'Disciplinas')!;
  const selectedDisciplines = disciplines.filter(name => displayedRating(disciplineRatings, name) > 0);
  const { generation, bloodCapacity } = generationRules(character);
  const movementEffect = vampireMovementEffect(character, displayedRating(bonusGroups(character)[0], 'Destreza'));

  function exportSheet() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${character.name.trim() || 'personagem'}-${edition}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="classic-creator" data-classic-game="vampire">
    <ClassicHeader game="vampire" title={medieval ? 'Vampiro: A Idade das Trevas' : ebony ? 'Vampiros do Reino de Ébano' : ghoul ? 'Carniçais: Vício Fatal — 3ª edição' : `Vampiro: A Máscara — ${label}`} step={step} steps={steps} navigationLabel={`Etapas ${label}`}
      statuses={stepStatuses} complete={character.complete} onBack={onBack} selectStep={next => update({lastStep: next})} />
    {storageError && <p role="alert">O navegador não salvou este rascunho. Exporte a ficha para preservar os dados.</p>}
    <section className="classic-panel space-y-4">
      <h2 className="classic-section-title" data-issue-target={step === 0 ? 'identity' : undefined}>{character.complete ? character.name : steps[step]}</h2>
      {!character.complete && step === 0 && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {([['name', 'Nome'], ['concept', 'Conceito']] as const).map(([key, label]) =>
            <ClassicIdentityField key={key} setting={identitySetting} kind={key} label={label} value={character[key]} onChange={value => update({ [key]: value })} />)}
          {([['nature', 'Natureza'], ['demeanor', 'Comportamento']] as const).map(([key, label]) =>
            <ClassicChoice key={key} label={label} fieldReference={label} value={character[key]} options={firstEdition ? [{ value: '', label: 'Sem arquétipo' }, ...archetypes] : archetypes}
              onChange={value => update({ [key]: value })} help={help} custom />)}
          {edition === 'v3' && <label>Perfil de criação<select aria-label="Perfil de criação" className={field} value={character.dhampir ? 'dhampir' : character.thinGeneration} onChange={event => {
            const dhampir = event.target.value === 'dhampir';
            const thinGeneration = (dhampir ? 0 : Number(event.target.value)) as V20Character['thinGeneration'];
            const selected = { ...character, thinGeneration, dhampir };
            const permittedBackgrounds = (ratings: Record<string, number>) => Object.fromEntries(Object.entries(ratings)
              .filter(([name]) => vampireBackgroundAllowed(selected, name)));
            update({
              thinGeneration, dhampir, dhampirGhoul: dhampir && character.dhampirGhoul,
              ...(dhampir ? { ...selectMoralPath(character, ''), clan: 'Caitiff', weakness: '', disciplines: {}, extraDiscipline: '' } : {}),
              ...(thinGeneration === 15 && character.clan !== 'Caitiff' ? { clan: 'Caitiff', weakness: '', disciplines: {} } : {}),
              backgrounds: permittedBackgrounds(character.backgrounds),
              bonus: { ...character.bonus, ...(dhampir ? { Virtudes: {}, Humanidade: {}, Disciplinas: {} } : !thinGeneration
                ? { Disciplinas: Object.fromEntries(Object.entries(character.bonus.Disciplinas ?? {}).filter(([name]) => name !== personalDisciplineKey)) } : {}), Antecedentes: permittedBackgrounds(character.bonus.Antecedentes ?? {}) },
              ...(thinGeneration || dhampir ? { flaws: character.flaws.filter(trait => !['Décima Quarta Geração', 'Décima Quinta Geração'].includes(trait.name) &&
                !((thinGeneration === 15 || dhampir) && trait.name === 'Sangue Fraco') && !(dhampir && trait.name === 'Fraqueza de Clã')) } : {}),
            });
          }}><option value={0}>Livro básico</option><option value={14}>Tempo do Sangue Fraco · 14ª geração</option>
            <option value={15}>Tempo do Sangue Fraco · 15ª geração</option>
            <option value="dhampir">Tempo do Sangue Fraco · Dhampir</option></select></label>}
          {character.dhampir && <div className="space-y-2">
            <p>Dhampir {help('Dhampir')}</p>
            <label><input type="checkbox" checked={character.dhampirGhoul} onChange={event => update({ dhampirGhoul: event.target.checked })} /> Vínculo de carniçal</label>
            {character.dhampirGhoul && <label className="block">Geração da fonte de vitae<select aria-label="Geração da fonte de vitae" className={field} value={character.masterGeneration}
              onChange={event => update({ masterGeneration: Number(event.target.value) })}>
              {[13, 12, 11, 10, 9, 8, 7, 6, 5, 4].map(value => <option key={value} value={value}>{value}ª geração</option>)}
            </select></label>}
            {character.dhampirGhoul && <label><input type="checkbox" checked={character.ghoulAlternateScale} onChange={event => update({ ghoulAlternateScale: event.target.checked })} /> Escala opcional de Disciplinas</label>}
          </div>}
          {(thinBlood || character.dhampir) && <details className="space-y-2">
            <summary className="cursor-pointer text-sm">Referências de Tempo do Sangue Fraco</summary>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <span>Quadro Sinótico {help('Quadro Sinótico de Sangue Fraco')}</span>
              <span>Disciplinas Pessoais {help('Disciplinas Pessoais')}</span>
              {thinBlood && <span>Visão Interior {help('Visão Interior')}</span>}
              {thinBlood && <span>Sangue Fraco {help('Sangue Fraco')}</span>}
              {revisedThinBloodArchetypes.map(name => <span key={name}>{name} {help(name)}</span>)}
            </div>
          </details>}
          {!character.dhampir && <ClassicChoice label={ghoul ? "Tipo de carniçal ou família" : ebony ? "Legado" : "Clã"} fieldReference={ebony ? "Legado" : undefined} value={character.clan} options={[
            { value: '', label: ebony ? 'Escolha o legado' : 'Escolha o clã' },
            ...Object.keys(clans).filter(name => character.thinGeneration !== 15 || name === 'Caitiff').map(name => ({ value: name, label: name, group: secondEdition && Object.hasOwn(earlySabbatClans, name) ? 'Guia do Sabá' : ghoul ? (['Servo', 'Independente'].includes(name) ? 'Carniçais' : 'Famílias revenantes') : edition === 'v3' && Object.hasOwn(camarillaClans, name) ? 'Guia da Camarilla' : coreClans.includes(name) ? (ebony ? 'Legados principais' : 'Clãs principais') : (ebony ? 'Opções do apêndice' : 'Linhagens e variantes') })),
          ]} onChange={clan => {
            if (clan === character.clan) return;
            const startsSabbat = secondEdition && !sabbat && Object.hasOwn(earlySabbatClans, clan);
            update({ clan, disciplines: {}, osirisOrigin:'',
              ...(startsSabbat ? { sect: 'Sabá', useEarlySabbat: true, backgrounds: {}, virtues: {} } : {}),
              ...(guideSalubri({ ...character, clan }) ? { backgrounds: { Geração: 5 }, bonus: { ...character.bonus, Antecedentes: { ...character.bonus.Antecedentes, Geração: 0 } } } : {}),
              customLineage: { name: "", disciplines: [] }, weakness: '', attributes: { ...character.attributes, 'Aparência': ['Nosferatu', 'Nosferatu antitribu', 'Samedi', 'Gárgulas'].includes(clan) ? 0 : character.attributes['Aparência'] ?? 0 } });
          }} help={help} />}
          {secondEdition && character.clan === osiris && <ClassicChoice label="Clã de origem" value={character.osirisOrigin}
            options={Object.keys(clans).filter(name => name !== osiris)} help={help}
            onChange={osirisOrigin => update({ osirisOrigin, disciplines:{}, weakness:'',
              attributes:{...character.attributes, Aparência:['Nosferatu','Samedi'].includes(osirisOrigin) ? 0 : character.attributes.Aparência ?? 0} })} />}
          {ghoul && <>
            {character.clan === 'Servo' && <ClassicChoice label="Clã do Dominador" value={character.masterClan}
              options={Object.keys(vampireRules('v3').clans).filter(name => name !== 'Caitiff')}
              onChange={masterClan => update({ masterClan, masterDiscipline: '', disciplines: {}, magic: {}, bonus: { ...character.bonus, Disciplinas: {} } })} help={help} />}
            {character.clan === 'Servo' && character.masterClan && <ClassicChoice label="Outra Disciplina conhecida pelo Dominador" value={character.masterDiscipline}
              options={[{ value: '', label: 'Nenhuma' }, ...disciplines.filter(name => !['Potência', 'Metamorfose', 'Taumaturgia'].includes(name))]}
              onChange={masterDiscipline => update({ masterDiscipline, disciplines: {} })} help={help} />}
            <label>Geração da fonte de vitae<select className={field} value={character.masterGeneration}
              onChange={event => update({ masterGeneration: Number(event.target.value) })}>
              {[13, 12, 11, 10, 9, 8, 7, 6, 5, 4].map(value => <option key={value} value={value}>{value}ª geração</option>)}
            </select></label>
            <label><input type="checkbox" checked={character.ghoulAlternateScale} onChange={event => update({ ghoulAlternateScale: event.target.checked })} />
              {' '}Usar escala opcional de Disciplinas de Vício Fatal</label>
          </>}
          {secondEdition && <ClassicChoice label="Seita" value={character.sect} custom
            options={['Camarilla', 'Sabá', 'Independente']} onChange={sect => {
              const useEarlySabbat = sect === 'Sabá';
              if (useEarlySabbat === sabbat) return update({ sect });
              const path = selectMoralPath(character, '');
              const next = { ...character, useEarlySabbat };
              const salubri = guideSalubri(next);
              update({ ...path, sect, useEarlySabbat, backgrounds: salubri ? { Geração: 5 } : {}, virtues: {}, disciplines: {},
                bonus: { ...path.bonus, Virtudes: {}, Humanidade: {}, Antecedentes: salubri ? { ...path.bonus?.Antecedentes, Geração: 0 } : path.bonus?.Antecedentes ?? {} },
                ...(useEarlySabbat || !Object.hasOwn(earlySabbatClans, character.clan) ? {} : { clan: '' }) });
            }} help={help} />}
          {(ghoul || victorian) && <ClassicChoice label="Seita" value={character.sect} options={['Camarilla', 'Sabá', 'Independente']}
            onChange={sect => update({ ...selectMoralPath(character, ''), sect, disciplines: {}, ...(ghoul ? { virtues: {} } : {}) })} help={help} />}
          <div data-issue-target="weakness">{(secondEdition && originClan === 'Malkaviano' || ghoul && character.clan === 'Obertus')
            ? <ClassicChoice label="Perturbação permanente" fieldReference="Perturbações" value={character.weakness}
              options={v2Derangements} onChange={weakness => update({ weakness })} help={help} custom />
            : character.clan && !character.dhampir && <label>{({ Ventrue: 'Restrição alimentar', Malkaviano: 'Perturbação permanente', Ravnos: 'Vício', Tzimisce: 'Terra natal' } as Record<string, string>)[character.clan] ?? 'Notas da fraqueza do clã'}
              <input className={field} value={character.weakness} onChange={event => update({ weakness: event.target.value })} />
            </label>}</div>
        </div>
        <details className="space-y-2">
          <summary className="cursor-pointer font-semibold">Dados da ficha</summary>
          <div className="grid gap-2 sm:grid-cols-2">
            {identityFields.filter(([key]) => key !== 'sect' || !(ghoul || victorian || secondEdition)).map(([key, label]) =>
              key === 'player' || key === 'sect' ? <label key={key}>{label}
                <input className={field} value={character[key]} onChange={event => update({ [key]: event.target.value })} />
              </label> : <ClassicIdentityField key={key} setting={identitySetting} kind={key}
                label={ghoul && key === 'sire' ? 'Dominador' : label} value={character[key]} onChange={value => update({[key]:value})} />)}
          </div>
        </details>
        <ClassicIdentityField setting={identitySetting} kind="notes" label="História e anotações" value={character.notes}
          onChange={notes => update({notes})} multiline />
        {edition === 'v20' && v20Weaknesses[character.clan] && <p>{v20Weaknesses[character.clan]}</p>}
        {(!secondEdition || sabbat) && !character.dhampir && !ebony && (!ghoul || ghoulPathAllowed(character)) && <details className="space-y-2">
          <summary className="cursor-pointer font-semibold">Opções de crônica</summary>
          <span data-issue-target="morality" />
          <ClassicChoice label={medieval ? "Caminho" : "Moralidade"} fieldReference={medieval ? "Caminho" : "Trilha da Sabedoria"} placeholder={medieval ? 'Caminho da Humanidade' : 'Humanidade'}
            value={character.morality} options={[{ value: '', label: medieval ? 'Caminho da Humanidade' : 'Humanidade' }, ...Object.keys(moralPathOptions(edition)).filter(name =>
              !sabbat || name !== 'Trilha das Revelações Malignas' || character.morality === name)]}
            onChange={morality => update(selectMoralPath(character, morality))} help={help} />
          <p className="text-sm text-gray-300">Virtudes · {virtueNames(character).join(', ')}</p>
          {!revised && <><label className="block"><input type="checkbox" checked={character.disciplineFocus} onChange={event => update({ disciplineFocus: event.target.checked, disciplines: {}, backgrounds: {} })} /> 4 Disciplinas e 0 Antecedentes iniciais</label>
          <label className="block" data-issue-target="lineage">Linhagem da crônica<input className={field} value={character.customLineage.name} onChange={event => update({
            customLineage: { ...character.customLineage, name: event.target.value },
            ...(Boolean(character.customLineage.name.trim()) !== Boolean(event.target.value.trim()) ? { disciplines: {} } : {}),
          })} /></label>
          {character.customLineage.name.trim() && <div className="grid gap-2 sm:grid-cols-3">
            {[0, 1, 2].map(index => <ClassicChoice key={index} label={`Disciplina da linhagem ${index + 1}`}
              value={character.customLineage.disciplines[index] ?? ''} disabled={index > character.customLineage.disciplines.length}
              options={[{ value: '', label: 'Escolha' }, ...disciplines.filter(name => !character.customLineage.disciplines.slice(0, index).includes(name))]}
              onChange={name => {
                if (name === (character.customLineage.disciplines[index] ?? '')) return;
                const selected = character.customLineage.disciplines.slice(0, index);
                if (name) selected.push(name);
                update({ customLineage: { ...character.customLineage, disciplines: selected }, disciplines: {} });
              }} help={help} />)}
          </div>}</>}
        </details>}
      </>}
      {!character.complete && step === 1 && priorities('attributes')}
      {!character.complete && step === 2 && <>
        {(secondEdition || edition === 'v3') && <label><input type="checkbox" checked={character.guideDiscount} onChange={event => update({ guideDiscount: event.target.checked })} />
          {' '}Usar o custo reduzido de Habilidades Secundárias</label>}
        <p className="text-sm text-gray-300">Distribuição inicial até 3 por Habilidade. Use Pontos de bônus para comprar o 4º e o 5º pontos.</p>
        {priorities('abilities')}
      </>}
      {!character.complete && step === 3 && <>
        <h3 className="font-semibold" data-issue-target="disciplines">Disciplinas {(secondEdition || revised) && help("Disciplinas")}</h3>
        <p className="text-sm text-gray-300">{secondEdition ? "Cada graduação concede o efeito correspondente da Disciplina. O primeiro ponto em Taumaturgia também concede um ritual de nível 1." : medieval ? "Distribua quatro pontos nas Disciplinas do clã. Cada graduação concede o efeito correspondente." : "Cada graduação até 5 concede o efeito correspondente da Disciplina. Taumaturgia e Necromancia têm trilhas próprias."}</p>
        {character.clan ? <>
          {ghoul && <p>Potência 1 gratuita. Escolha um ponto em outra Disciplina. {help('Criação')}</p>}
          {character.clan === 'Gárgulas' && <p>Voo 1 gratuito, além dos três pontos iniciais. {help('Voo')}</p>}
          {character.clan === 'Caitiff' && <p>Use as Disciplinas aprovadas pelo Narrador.</p>}
          {character.dhampir && <p>Potência 1 recebida pelo perfil. Escolha mais um círculo em uma Disciplina comum.</p>}
          {distribution('disciplines', initialDisciplines, disciplineBudgetFor(character), character.dhampir ? 1 : disciplineLimitFor(character), name => vampireDisciplineBase(character, name))}
        </> : <p>{ebony ? 'Escolha o legado na etapa Conceito.' : 'Escolha o clã na etapa Conceito.'}</p>}
        <h3 className="font-semibold" data-issue-target="backgrounds">Antecedentes {(secondEdition || revised) && help("Antecedentes")}</h3>
        {character.clan === 'Gárgulas' && <p>Gárgulas não podem comprar Mentor.</p>}
        {guideSalubri(character) && <p>A linhagem Salubri investe os cinco pontos iniciais em Geração (8ª geração).</p>}
        {distribution('backgrounds', backgrounds.filter(name => !blockedBackground(name) || (character.backgrounds[name] ?? 0) > 0), backgroundBudgetFor(character), 5)}
        <h3 className="font-semibold" data-issue-target="virtues">Virtudes {(secondEdition || revised) && help("Virtudes")}</h3>
        {ebony
          ? <><p>Coragem inicial 3. Orun limita a quantidade de dados usados em testes de Disciplina.</p>
            {distribution('virtues', ['Orun', 'Aye'], 10, 9)}</>
          : distribution('virtues', virtueNames(character), vampireVirtueBudget(character), 5, name => virtueBase(name, character))}
      </>}
      {!character.complete && step === 4 && <>
        {help("Pontos de bônus")}
        <p className="classic-budget" role="status">Saldo de bônus <strong>{balance}</strong> · Defeitos renderam {Math.min(7, flawCredit(character))} / 7</p>
        {!medieval && <details>
          <summary className="cursor-pointer font-semibold">Qualidades e Defeitos{secondEdition && ' · Guias do Jogador e do Sabá'}</summary>
          {!revised && currentTrait && traitNotes[currentTrait[0]] && <p className="my-2 text-sm text-gray-300">{traitNotes[currentTrait[0]]}</p>}
          <form className="flex flex-wrap items-end gap-3" onSubmit={event => {
            event.preventDefault();
            if (!costChoices.includes(traitCost) || !traitName.trim() || character[traitType].some(trait => trait.name.toLowerCase() === traitName.trim().toLowerCase())) return;
            if (!thinBlood && traitType === 'flaws' && flawCredit(character) + traitCost > 7) return;
            if (traitType === 'qualities' && balance < traitCost) return;
            update({ [traitType]: [...character[traitType], { name: traitName.trim(), cost: traitCost }] });
            setTraitName(''); setCatalogTrait(''); setTraitCost(1);
          }}>
            <label>Tipo<select aria-label="Tipo" className={field} value={traitType} onChange={event => { setTraitType(event.target.value as typeof traitType); setCatalogTrait(''); setTraitName(''); setTraitCost(1); }}><option value="qualities">Qualidade</option><option value="flaws">Defeito</option></select></label>
            <ClassicChoice label={secondEdition ? "Guias do Jogador e do Sabá" : ghoul ? "Catálogo de Vício Fatal" : ebony ? "Catálogo de Ébano" : revised ? "Catálogo da 3ª edição" : "Catálogo V20"} value={catalogTrait} options={[
              { value: '', label: 'Entrada personalizada' },
              ...catalog.map(([name, ...costs]) => ({
                value: name, label: `${name} · ${costs.join('/')}`,
                group: edition === 'v3' ? (thinTraits.some(([trait]) => trait === name) ? 'Tempo do Sangue Fraco' : sectTraits.some(([trait]) => trait === name) ? 'Guia da Camarilla' : 'Livro básico') : secondEdition ? (sabbatTraits.some(([trait]) => trait === name) ? 'Guia do Sabá' : 'Guia dos Jogadores') : undefined,
              })),
            ]} onChange={value => {
              const selected = catalog.find(([name]) => name === value);
              setCatalogTrait(value);
              setTraitName(selected?.[0] ?? '');
              setTraitCost(selected?.[1] ?? 1);
            }} help={help} />
            <label>Nome<input className={field} readOnly={Boolean(catalogTrait)} value={traitName} onChange={event => setTraitName(event.target.value)} required /></label>
            <label>Pontos<select aria-label="Pontos" className={field} value={traitCost} onChange={event => setTraitCost(Number(event.target.value))}>{costChoices.map(value => <option key={value}>{value}</option>)}</select></label>
            <button className={button} disabled={traitType === 'flaws' ? !thinBlood && flawCredit(character) + traitCost > 7 : balance < traitCost}>Adicionar</button>
          </form>
          {generationFlaw && <p>{generationFlaw.name} (+{generationFlaw.cost} bônus) {help(generationFlaw.name)} · aplicado pelo perfil. O crédito de Defeitos fica limitado a sete pontos.</p>}
          {(['qualities', 'flaws'] as const).flatMap(key => character[key].map((trait, index) =>
            <div key={`${key}-${trait.name}`} className="mt-2 flex items-center justify-between">
              <span>{trait.name} ({key === 'qualities' ? '−' : '+'}{trait.cost} bônus)</span>
              <button type="button" className={button} disabled={key === 'qualities' && trait.name === 'Corpo Grande' && character.play.damage.length >= vampireHealthTrack(character).length}
                onClick={() => update({ [key]: character[key].filter((_, i) => i !== index), ...(trait.name === 'Disciplina Adicional' && key === 'qualities' ? { extraDiscipline: '' } : {}) })}>Remover {trait.name}</button>
            </div>))}
        </details>}
        {hasQuality(character, 'Disciplina Adicional') && <ClassicChoice label="Disciplina Adicional"
          value={character.extraDiscipline} options={[{ value: '', label: 'Escolha' },
            ...disciplines.filter(name => camarillaDisciplineAllowed(character, name) && !clanDisciplines({ ...character, extraDiscipline: '' }).includes(name))]}
          onChange={extraDiscipline => update({ extraDiscipline })} help={help} />}
        <label className="block">Comprar pontos<select aria-label="Comprar pontos" className={field} value={bonusCategory} onChange={event => setBonusCategory(event.target.value as typeof bonusCategory)}>
          {Object.entries(bonusCosts).filter(([category]) => !ebony || category !== 'Humanidade').map(([category, cost]) => <option key={category} value={category}>{category === 'Humanidade' && character.morality ? character.morality : category} · {cost} por ponto</option>)}
        </select></label>
        <p className="classic-budget"><strong>Custo por ponto</strong><span>{bonusCosts[bonusCategory]} bônus{character.guideDiscount && bonusCategory === 'Habilidades' ? ' · Secundárias: 1 bônus' : ''}</span></p>
        {bonusCategory === 'Disciplinas' && <p>Compras de fora do clã estão sujeitas à aprovação do Narrador.</p>}
        {thinBlood && bonusCategory === 'Disciplinas' && <details>
          <summary>Disciplina pessoal</summary>
          <p className="text-sm">Regras e tabelas-padrão de criação {help('Disciplinas Pessoais')}</p>
          <label className="block">Nome da Disciplina pessoal<input className={field} maxLength={4000} value={character.personalDiscipline.name}
            onChange={event => update({ personalDiscipline: { ...character.personalDiscipline, name: event.target.value } })} /></label>
          <label className="block">Primeiro poder e origem da Disciplina<textarea className={field} maxLength={4000} value={character.personalDiscipline.notes}
            onChange={event => update({ personalDiscipline: { ...character.personalDiscipline, notes: event.target.value } })} /></label>
        </details>}
        {group.names.filter(name => (!ebony || !['Orun', 'Aye'].includes(name)) && (bonusCategory !== 'Disciplinas' || ((name !== 'Bardo' || !secondEdition || character.clan === osiris) && camarillaDisciplineAllowed(character, name)) || (character.bonus.Disciplinas?.[name] ?? 0) > 0)).map(name => {
          const extra = character.bonus[bonusCategory]?.[name] ?? 0;
          const total = ratingTotal(character, group, name);
          const cost = vampireBonusPrice(character, bonusCategory, name);
          const change = (delta: number) => update({ bonus: { ...character.bonus, [bonusCategory]: { ...character.bonus[bonusCategory], [name]: extra + delta } } });
          const limit = bonusCategory === 'Atributos' ? attributeLimit(character, name)
            : bonusCategory === 'Disciplinas' ? character.dhampir || name === personalDisciplineKey ? 1 : disciplineLimitFor(character) : bonusCategory === 'Virtudes' ? virtueLimit(name, character) : group.max;
          return <ClassicRating key={name} name={name === 'Humanidade' && character.morality ? character.morality : vampireDisciplineLabel(character, name)} value={total} maximum={limit} help={consult(name === "Humanidade" && character.morality ? character.morality : name)} add={!(bonusCategory === 'Antecedentes' && blockedBackground(name)) && (bonusCategory !== 'Disciplinas' || camarillaDisciplineAllowed(character, name)) && ghoulTraitAllowed(character, bonusCategory, name) && total < limit && balance >= cost ? () => change(1) : undefined} remove={extra > 0 ? () => change(-1) : undefined} />;
        })}
      </>}
      {(character.complete || step === 5) && <>
        {(secondEdition || revised) && help("Valores iniciais")}
        <SheetIdentity fields={[
          ['Conceito', character.concept], ['Clã de origem', character.osirisOrigin, character.osirisOrigin && help(character.osirisOrigin)], [ghoul || character.dhampir ? 'Tipo ou família' : ebony ? 'Legado' : 'Clã', character.dhampir ? 'Dhampir' : character.customLineage.name.trim() || character.clan, character.dhampir ? help('Dhampir') : character.clan && help(character.clan)],
          ['Fé Verdadeira', vampireInitialFaith(character) || '', help('Fé Verdadeira')],
          ...(!character.dhampir || character.dhampirGhoul ? [[ghoul || character.dhampir ? 'Geração da fonte de vitae' : 'Geração', `${generation}ª`, <>{help('Geração')}{help('Geração · Tabela')}</>] as const] : []),
          ...(character.dhampir ? [['Recuperação de sangue', '1 ponto por dia', help('Dhampir')] as const] : []),
          ...(bloodUse ? [['Vitae para poderes e cura', `${bloodUse.usable} de 10 · custo ×${bloodUse.multiplier}`, help(generationFlaw?.name ?? 'Geração')] as const] : []),
          ['Natureza', character.nature, help(character.nature || 'Natureza')],
          ['Comportamento', character.demeanor, help(character.demeanor || 'Comportamento')],
          ['Moralidade', character.morality || (ebony ? 'Orun e Aye' : 'Humanidade'), character.morality && help(character.morality)],
          ...identityFields.map(([key, label]) => [ghoul && key === 'sire' ? 'Dominador' : label, character[key]] as const), ['Fraqueza', vampireClanWeakness(character)],
        ]} />
        {character.complete && <p className="flex items-center gap-2">Sangue inicial {character.blood} / {bloodCapacity}<ClassicMarkers value={character.blood} maximum={bloodCapacity} marker="blood" />{help("Pontos de Sangue")}</p>}
        {(['Atributos', 'Habilidades'] as const).map(category => {
          const item = bonusGroups(character).find(group => group.category === category)!;
          return <SheetTraitColumns key={category} title={category} groups={category === 'Atributos' ? attributes : abilities}
            render={name => (category === 'Atributos' || displayedRating(item, name) > 0) && <li className="flex items-center gap-2" key={name}>
              {vampireDisciplineLabel(character, name)} · {displayedRating(item, name)}<ClassicMarkers value={displayedRating(item, name)} maximum={item.max} />{help(name)}
            </li>} />;
        })}
        <section className="classic-summary-card">
          <h3>Vitalidade {help('Vitalidade')}</h3>
          <ul className="flex flex-wrap gap-3">{vampireHealthTrack(character).map(({ label, penalty }, index) =>
            <li key={index}>{label}{penalty ? ` (−${penalty})` : ''}</li>)}</ul>
          {movementEffect && <p>{movementEffect}</p>}
        </section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bonusGroups(character).filter(item => item.category !== 'Atributos' && item.category !== 'Habilidades').map(item => <section className="classic-summary-card" key={item.category}>
            <h3 className="font-semibold">{item.category === "Humanidade" && character.morality ? character.morality : item.category}</h3>
            <ul>{item.names.filter(name => displayedRating(item, name) > 0).map(name => <li className="flex items-center gap-2" key={name}>{name === 'Humanidade' && character.morality ? character.morality : vampireDisciplineLabel(character, name)} · {displayedRating(item, name)}<ClassicMarkers value={displayedRating(item, name)} maximum={item.max} />{help(name === 'Humanidade' && character.morality ? character.morality : name)}</li>)}</ul>
          </section>)}
          {(!secondEdition || character.qualities.length > 0 || character.flaws.length > 0) && <section><h3 className="font-semibold">Qualidades e Defeitos</h3><ul>
            {character.qualities.map(trait => <li key={trait.name}>{trait.name} · qualidade ({trait.cost}) {help(trait.name)}</li>)}
            {generationFlaw && <li>{generationFlaw.name} · defeito ({generationFlaw.cost}) {help(generationFlaw.name)}</li>}
            {character.flaws.map(trait => <li key={trait.name}>{trait.name} · defeito ({trait.cost}) {help(trait.name)}</li>)}
          </ul></section>}
        </div>
        {specialtyTraits.length > 0 && <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="font-semibold">Especialidades {help("Especialidades")}</legend>
          {specialtyTraits.map(name => <ClassicSpecialtyField key={name} trait={name}
            bookText={referenceFor(name)?.text || (ebony ? revisedEbonyReference('v3', name)?.text : '')}
            value={character.specialties?.[name] ?? ''}
            onChange={value => update({ specialties: { ...character.specialties, [name]: value } })} />)}
        </fieldset>}
        <span data-issue-target="magic" />
        {selectedDisciplines.filter(name => magicArts.includes(name) && (!secondEdition || name === 'Taumaturgia')).map(name => {
          const magic = character.magic[name] ?? { path: '', ritual: '' };
          const forms = magic.path.split('|').filter(Boolean);
          const dots = (character.disciplines[name] ?? 0) + (character.bonus.Disciplinas?.[name] ?? 0);
          return <fieldset key={name} className="grid gap-3 sm:grid-cols-2">
            <legend>{name} {help(name)}</legend>
            {!secondEdition && <ClassicChoice label="Trilha primária" fieldReference="Trilha primária"
              value={magic.path} options={medieval ? medievalThaumaturgyPaths : revised ? v3PrimaryPaths[name] : primaryPaths[name]} onChange={path => update({ magic: { ...character.magic, [name]: { ...magic, path } } })}
              help={help} custom={!revised} disabled={character.complete} />}
            {firstEdition && Array.from({ length: Math.max(0, dots - 1) }, (_, index) => <ClassicChoice key={index}
              label={`Forma de Taumaturgia · ${index + 2}º ponto`} fieldReference="Formas da Taumaturgia"
              value={forms[index] ?? ''} options={v1Forms.filter(form => !forms.slice(0, index).includes(form))}
              disabled={character.complete || index > forms.length} help={help} onChange={form => {
                if (form === forms[index]) return;
                update({ magic: { ...character.magic, [name]: { ...magic, path: [...forms.slice(0, index), form].join('|') } } });
              }} />)}
            <ClassicChoice label="Ritual inicial" fieldReference="Ritual inicial" value={magic.ritual}
              options={medieval ? medievalFirstRituals : firstEdition ? v1FirstRituals : secondEdition ? v2FirstRituals : revised ? v3FirstRituals[name] : firstRituals[name]} onChange={ritual => update({ magic: { ...character.magic, [name]: { ...magic, ritual } } })}
              help={help} custom={!revised} disabled={character.complete} />
          </fieldset>;
        })}
        {ebony && selectedDisciplines.includes('Dur-An-Ki') && <ClassicChoice label="Linha primária de Dur-An-Ki"
          value={character.magic['Dur-An-Ki']?.path ?? ''} options={ebonyPaths} help={help} disabled={character.complete}
          onChange={path => update({ magic: { ...character.magic, 'Dur-An-Ki': { path, ritual: '' } } })} />}
        {thinBlood && character.personalDiscipline.name && <details className="classic-summary-card">
          <summary>{character.personalDiscipline.name}</summary>
          <p className="whitespace-pre-wrap">{character.personalDiscipline.notes}</p>
        </details>}
        {character.notes && <details className="classic-summary-card">
          <summary>História e anotações</summary>
          <p className="whitespace-pre-wrap">{character.notes}</p>
        </details>}
        {character.complete && <V20Play character={character} update={update} help={help} />}
        {help("Experiência")}
        <details><summary className="cursor-pointer font-semibold">Custos de experiência {label}</summary>
          <table className="mt-2 w-full text-left"><thead><tr><th>Característica</th><th>XP</th></tr></thead>
            <tbody>{xpCosts.map(([name, cost]) => <tr key={name} className="border-b border-gray-800"><td className="py-1">{name}</td><td>{cost}</td></tr>)}</tbody>
          </table>
        </details>
        {!character.complete && issues.length > 0 && <ul className="classic-issues space-y-1 text-amber-200">{issues.map(issue => <li key={issue.message}><button type="button" onClick={() => goToIssue(issue)}>{issue.message} →</button></li>)}</ul>}
        {character.complete
          ? <button type="button" className={button} disabled={character.xp.length > 0 || character.learnedRituals.length > 0} onClick={() => update({ complete: false, lastStep: 5 })}>Editar criação</button>
          : <button type="button" className={`${button} classic-primary`} disabled={issues.length > 0} onClick={() => update({ complete: true, blood: character.dhampir ? 10 : character.blood || Math.floor(Math.random() * (ghoul && character.clan === 'Independente' ? 5 : 10)) + 1 })}>Finalizar ficha</button>}
      </>}
    </section>
    <footer className="classic-footer">
      {!character.complete && step > 0 && <button type="button" className={button} onClick={() => update({ lastStep: step - 1 })}>Etapa anterior</button>}
      {!character.complete && step < steps.length - 1 && <button type="button" className={`${button} classic-primary`} onClick={() => update({ lastStep: step + 1 })}>Próxima etapa</button>}
      {character.complete && <PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />}
      {character.complete && <button type="button" className={button} disabled={pdfBusy} onClick={async () => {
        setPdfBusy(true);
        setPdfStatus('');
        try {
          const { exportV20Pdf } = await import('../lib/characterPdf');
          await exportV20Pdf(character, pdfFormat, themeId);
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
