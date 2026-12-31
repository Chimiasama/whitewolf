import { useTheme } from '../lib/theme';
import React, { useState } from 'react';
import {
  c20Abilities,
  c20Arts,
  c20Attributes,
  c20Backgrounds,
  c20FindArt,
  c20FindHouse,
  c20FindKith,
  c20FreebieCosts,
  c20Houses,
  c20Kiths,
  c20Legacies,
  c20Merits,
  c20Realms,
  c20Reference,
  c20Seemings,
  c20Thresholds,
  c20XpCosts,
} from '../data/c20';
import {
  C20_TITLE,
  c20AbilityBudgets,
  c20AbilityDisplay,
  c20Advancement,
  c20AttributeBudgets,
  c20BaseValue,
  c20DicePoolLabel,
  c20FlawCredit,
  c20FreebieBalance,
  c20GroupSpent,
  c20HealthTrack,
  c20HouseAllowed,
  c20Issues,
  c20KithBonus,
  c20Labels,
  c20MaxFor,
  c20NamesFor,
  c20NeedsSpecialty,
  c20SeemingTempers,
  c20Sum,
  c20Total,
  c20XpCost,
  newC20,
  parseC20,
  type C20BonusCategory,
  type C20Character,
  type C20XpCategory,
} from '../lib/c20';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { ClassicChoice } from './ClassicChoice';
import { ClassicIdentityField } from './ClassicIdentityField';
import { ReferenceButton, ReferenceDialog, type ReferenceEntry } from './ClassicReference';
import {
  ClassicHeader,
  ClassicMarkers,
  ClassicRating,
  SheetIdentity,
  SheetTraitColumns,
  classicButton as button,
  classicField as field,
} from './ClassicSheetUI';
import { ClassicSpecialtyField } from './ClassicSpecialtyField';
import { PdfFormatSelect } from './PdfFormatSelect';

const steps = [
  'Identidade',
  'Atributos',
  'Habilidades',
  'Vantagens',
  'Temperamentos',
  'Pontos de bônus',
  'Ficha',
];

const priorityLabels = ['Primária', 'Secundária', 'Terciária'];

export function C20Creation({ storageKey, onBack }: { storageKey: string; onBack: () => void }) {
  const { resolved: themeId } = useTheme();
  const [c, setC] = useState<C20Character>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? parseC20(JSON.parse(saved)) : newC20();
    } catch {
      return newC20();
    }
  });
  const [reference, setReference] = useState<ReferenceEntry | null>(null);
  const [status, setStatus] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [bonusCategory, setBonusCategory] = useState<C20BonusCategory>('attributes');
  const [traitKind, setTraitKind] = useState<'merit' | 'flaw'>('merit');
  const [traitCategory, setTraitCategory] = useState('');
  const [selectedTraitId, setSelectedTraitId] = useState('');
  const [selectedTraitCost, setSelectedTraitCost] = useState(1);
  const [traitNote, setTraitNote] = useState('');
  const [xpAward, setXpAward] = useState(1);
  const [xpNote, setXpNote] = useState('');
  const [xpCategory, setXpCategory] = useState<C20XpCategory>('arts');
  const [xpName, setXpName] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFormat, setPdfFormat] = useState<PdfRatingFormat>('dots');
  const [rollArt, setRollArt] = useState('');
  const [rollRealms, setRollRealms] = useState<string[]>([]);
  const [bunkMod, setBunkMod] = useState(0);
  const [freeholdBonus, setFreeholdBonus] = useState(false);
  const [highBanality, setHighBanality] = useState(false);
  const [rollResult, setRollResult] = useState('');

  const lookup = (name: string) => c20Reference(name);
  const help = (name: string) => <ReferenceButton title={name} open={() => setReference(lookup(name))} />;

  function update(patch: Partial<C20Character>) {
    const next = { ...c, ...patch };
    setC(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus('');
    } catch {
      setStatus('Não foi possível salvar no navegador. Exporte o JSON para preservar a ficha.');
    }
  }

  const pending = c20Issues(c);
  const freebieLeft = c20FreebieBalance(c);
  const flawCredit = c20FlawCredit(c);
  const evolution = c.complete ? c20Advancement(c) : null;
  const rating = (cat: C20BonusCategory, name: string) =>
    evolution ? (evolution.ratings[cat][name] ?? 0) : c20Total(c, cat, name);

  const selectedKith = c20FindKith(c.kith);
  const selectedHouse = c20FindHouse(c.house);
  const selectedSeeming = c20Seemings.find(s => s.id === c.seeming);
  const tempers = c20SeemingTempers(c);
  const healthTrack = c20HealthTrack(c);

  const catalogTraits = c20Merits.filter(
    item => item.kind === traitKind && (!traitCategory || item.category === traitCategory),
  );
  const chosenTrait = c20Merits.find(item => item.id === selectedTraitId);

  function setRatingMap(
    key: 'attributes' | 'abilities' | 'backgrounds' | 'arts' | 'realms',
    name: string,
    value: number,
  ) {
    const next = { ...c[key] };
    if (value > 0) next[name] = value;
    else delete next[name];
    update({ [key]: next });
  }

  function setBonusDot(category: C20BonusCategory, name: string, delta: number) {
    const current = c.bonus[category]?.[name] ?? 0;
    const nextVal = current + delta;
    if (nextVal < 0) return;
    if (delta > 0) {
      if (freebieLeft < c20FreebieCosts[category]) return;
      if (c20Total(c, category, name) >= c20MaxFor(c, category, name)) return;
    }
    const nextCat = { ...(c.bonus[category] ?? {}) };
    if (nextVal > 0) nextCat[name] = nextVal;
    else delete nextCat[name];
    update({ bonus: { ...c.bonus, [category]: nextCat } });
  }

  function renderPriorityGroup(category: 'attributes' | 'abilities') {
    const orderKey = category === 'attributes' ? 'attributeOrder' : 'abilityOrder';
    const order = c[orderKey];
    const groups = category === 'attributes' ? c20Attributes : c20Abilities;
    const budgets = category === 'attributes' ? c20AttributeBudgets : c20AbilityBudgets;
    const baseMax = category === 'attributes' ? 5 : 3;

    return (
      <div className="space-y-4">
        {help('Criação de personagem')}
        <div className="grid gap-3 sm:grid-cols-3">
          {[0, 1, 2].map(index => (
            <label key={index}>
              {priorityLabels[index]} ({budgets[index]} pts)
              <select
                className={field}
                aria-label={`${priorityLabels[index]} de ${category === 'attributes' ? 'Atributos' : 'Habilidades'}`}
                value={order[index] ?? ''}
                onChange={event => {
                  const value = event.target.value;
                  const nextOrder = [...order];
                  while (nextOrder.length < 3) nextOrder.push('');
                  const prevIdx = nextOrder.indexOf(value);
                  if (prevIdx >= 0 && prevIdx !== index) nextOrder[prevIdx] = '';
                  nextOrder[index] = value;
                  update({ [orderKey]: nextOrder.filter(Boolean) });
                }}
              >
                <option value="">Escolha</option>
                {Object.keys(groups).map(group => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(groups).map(([group, names]) => {
            const pIdx = order.indexOf(group);
            const budget = pIdx >= 0 ? budgets[pIdx] : 0;
            const spent = c20GroupSpent(c, category, group);
            const left = budget - spent;
            return (
              <section key={group} className="classic-summary-card space-y-2">
                <h3>
                  {group} · {spent}/{budget || '—'}
                </h3>
                {names.map(name => {
                  const kithBonus = category === 'attributes' ? c20KithBonus(c, name) : 0;
                  const base = category === 'attributes' ? 1 + kithBonus : 0;
                  const allocated = c[category][name] ?? 0;
                  const val = base + allocated;
                  const max = category === 'attributes' ? baseMax + kithBonus : baseMax;
                  const display = category === 'abilities' ? c20AbilityDisplay(c, name) : name;
                  return (
                    <ClassicRating
                      key={name}
                      name={display}
                      value={val}
                      maximum={max}
                      help={() => setReference(lookup(name))}
                      add={
                        budget > 0 && left > 0 && val < max
                          ? () => setRatingMap(category, name, allocated + 1)
                          : undefined
                      }
                      remove={
                        allocated > 0
                          ? () => setRatingMap(category, name, allocated - 1)
                          : undefined
                      }
                    />
                  );
                })}
              </section>
            );
          })}
        </div>

        {category === 'abilities' && (
          <div className="grid gap-3 sm:grid-cols-3">
            <label>
              Especificar Talento de Passatempos
              <input
                className={field}
                maxLength={120}
                placeholder="Ex.: Origami, Culinária"
                value={c.hobbyTalentLabel}
                onChange={e => update({ hobbyTalentLabel: e.target.value })}
              />
            </label>
            <label>
              Especificar Ofício Profissional
              <input
                className={field}
                maxLength={120}
                placeholder="Ex.: Fotografia, Carpintaria"
                value={c.professionalSkillLabel}
                onChange={e => update({ professionalSkillLabel: e.target.value })}
              />
            </label>
            <label>
              Especificar Conhecimento Especializado
              <input
                className={field}
                maxLength={120}
                placeholder="Ex.: Finanças, Teologia"
                value={c.expertKnowledgeLabel}
                onChange={e => update({ expertKnowledgeLabel: e.target.value })}
              />
            </label>
          </div>
        )}
      </div>
    );
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(c.name || 'changeling-c20').toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('JSON exportado.');
  }

  async function exportPdf() {
    setPdfBusy(true);
    try {
      const { exportC20Pdf } = await import('../lib/characterPdf');
      await exportC20Pdf(c, pdfFormat, themeId);
      setStatus('PDF gerado.');
    } catch (error) {
      setStatus((error as Error).message);
    } finally {
      setPdfBusy(false);
    }
  }

  function postXp(entry: C20Character['xp'][number]) {
    if (!evolution) return;
    if ('award' in entry) {
      if (!Number.isInteger(entry.award) || entry.award < 1) return;
      update({ xp: [...c.xp, entry] });
      setXpNote('');
      return;
    }
    const current = evolution.ratings[entry.category][entry.name] ?? 0;
    const cost = c20XpCost(entry.category, current);
    const max = entry.category === 'glamour' || entry.category === 'willpower' ? 10 : 5 + (entry.category === 'attributes' ? c20KithBonus(c, entry.name) : 0);
    if (current >= max) {
      setStatus('Essa característica já está no máximo permitido.');
      return;
    }
    if (evolution.xp < cost) {
      setStatus(`XP insuficiente: necessário ${cost} XP.`);
      return;
    }
    update({ xp: [...c.xp, entry] });
  }

  function runCantripRoll() {
    if (!rollArt || !evolution) return;
    const { pool, difficulty, note } = c20DicePoolLabel(c, rollArt, rollRealms);
    const finalDiff = Math.max(3, Math.min(10, difficulty + bunkMod + (freeholdBonus ? -1 : 0) + (highBanality ? 1 : 0)));
    const diceCount = Math.max(1, pool);
    const dice = Array.from({ length: diceCount }, () => Math.floor(Math.random() * 10) + 1);
    const successes = dice.filter(d => d >= finalDiff).length;
    const ones = dice.filter(d => d === 1).length;
    const outcome = successes === 0 && ones > 0 ? 'Falha crítica' : `${Math.max(0, successes - ones)} sucesso(s)`;
    setRollResult(`Parada ${diceCount} dados · Dificuldade ${finalDiff} · Dados [${dice.join(', ')}] · ${outcome}${note ? ` · ${note}` : ''}`);
  }

  return (
    <main className="classic-creator" data-classic-game="c20">
      <ClassicHeader
        game="changeling"
        title={C20_TITLE}
        step={c.step}
        steps={steps}
        navigationLabel="Etapas de criação C20"
        complete={c.complete}
        onBack={onBack}
        selectStep={step => update({ step })}
      />

      <section className="classic-panel space-y-4">
        {!c.complete && <h2 className="classic-section-title">{steps[c.step]}</h2>}

        {!c.complete && c.step === 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-300">
              <span>Regras de criação C20</span>
              {help('Criação de personagem')}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <ClassicIdentityField setting="changeling" kind="name" label="Nome" value={c.name} onChange={name => update({ name })} />
              <ClassicIdentityField setting="changeling" kind="concept" label="Conceito" value={c.concept} onChange={concept => update({ concept })} />
              <label>
                Jogador
                <input className={field} maxLength={200} value={c.player} onChange={e => update({ player: e.target.value })} />
              </label>
              <label>
                Crônica
                <input className={field} maxLength={200} value={c.chronicle} onChange={e => update({ chronicle: e.target.value })} />
              </label>
              <label>
                Motley / Grupo
                <input className={field} maxLength={200} value={c.motley} onChange={e => update({ motley: e.target.value })} />
              </label>

              <ClassicChoice
                label="Kith"
                value={c.kith}
                options={c20Kiths.map(k => ({ value: k.id, label: k.name, reference: k.name }))}
                onChange={kith => update({ kith })}
                help={help}
              />

              <ClassicChoice
                label="Aspecto (Seeming)"
                value={c.seeming}
                options={c20Seemings.map(s => ({ value: s.id, label: s.name, reference: s.name }))}
                onChange={seeming => update({ seeming: seeming as C20Character['seeming'] })}
                help={help}
              />

              <ClassicChoice
                label="Corte"
                value={c.court}
                options={[
                  { value: 'Seelie', label: 'Corte Seelie', reference: 'Corte Seelie' },
                  { value: 'Unseelie', label: 'Corte Unseelie', reference: 'Corte Unseelie' },
                ]}
                onChange={court => update({ court: court as C20Character['court'] })}
                help={help}
              />

              <ClassicChoice
                label="Casa Nobre (opcional / Sidhe ou Título)"
                value={c.house}
                options={[
                  { value: '', label: 'Nenhuma Casa' },
                  ...c20Houses.map(h => ({ value: h.id, label: `${h.name} (${h.court})`, reference: h.name, group: h.court })),
                ]}
                onChange={house => update({ house })}
                help={help}
              />

              <ClassicChoice
                label="Legado Primário"
                value={c.primaryLegacy}
                options={c20Legacies.map(l => ({ value: l.id, label: `${l.name} (${l.court})`, reference: l.name, group: l.court }))}
                onChange={primaryLegacy => update({ primaryLegacy })}
                help={help}
              />

              <ClassicChoice
                label="Legado Secundário"
                value={c.secondaryLegacy}
                options={c20Legacies.map(l => ({ value: l.id, label: `${l.name} (${l.court})`, reference: l.name, group: l.court }))}
                onChange={secondaryLegacy => update({ secondaryLegacy })}
                help={help}
              />
            </div>

            {c.seeming === 'wilder' && (
              <fieldset className="classic-summary-card space-y-2">
                <legend>Bônus de Aspecto Jovem (Wilder)</legend>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="wilder-temper"
                      checked={c.wilderTemperChoice === 'glamour'}
                      onChange={() => update({ wilderTemperChoice: 'glamour' })}
                    />
                    +1 em Glamour (Glamour 5 / Força de Vontade 4)
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="wilder-temper"
                      checked={c.wilderTemperChoice === 'willpower'}
                      onChange={() => update({ wilderTemperChoice: 'willpower' })}
                    />
                    +1 em Força de Vontade (Glamour 4 / Força de Vontade 5)
                  </label>
                </div>
              </fieldset>
            )}

            <div className="grid gap-3 sm:grid-cols-3">
              <label>
                Tipo de Limiar {help('Limiar e Antítese')}
                <select
                  className={field}
                  value={c.thresholdType}
                  onChange={e => update({ thresholdType: e.target.value as C20Character['thresholdType'], threshold: '' })}
                >
                  <option value="">Opcional</option>
                  <option value="musing">Inspiração (Musing)</option>
                  <option value="ravaging">Pilhagem (Ravaging)</option>
                </select>
              </label>
              <label>
                Limiar
                <select
                  className={field}
                  value={c.threshold}
                  disabled={!c.thresholdType}
                  onChange={e => update({ threshold: e.target.value })}
                >
                  <option value="">Escolha</option>
                  {c.thresholdType &&
                    c20Thresholds[c.thresholdType].map(item => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Antítese pessoal
                <input
                  className={field}
                  maxLength={400}
                  placeholder="O que contraria sua essência"
                  value={c.antithesis}
                  onChange={e => update({ antithesis: e.target.value })}
                />
              </label>
            </div>

            {selectedKith && (
              <div className="classic-summary-card text-sm">
                <p>
                  <strong>{selectedKith.name}</strong> · Afinidade: <strong>{selectedKith.affinity}</strong> {help(selectedKith.name)}
                </p>
                <p className="text-gray-300">{selectedKith.summary}</p>
                {selectedKith.mechanics.notes && <p className="text-amber-200">{selectedKith.mechanics.notes}</p>}
              </div>
            )}

            {c.house && !c20HouseAllowed(c) && (
              <p className="text-sm text-amber-200">
                Aviso: na C20, Casas Nobres geralmente pertencem a Sidhe ou a plebeus com o Antecedente Título (sujeito à aprovação do Narrador).
              </p>
            )}
          </div>
        )}

        {!c.complete && c.step === 1 && renderPriorityGroup('attributes')}
        {!c.complete && c.step === 2 && renderPriorityGroup('abilities')}

        {!c.complete && c.step === 3 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-300">
              <span>Regras de Truques e Encenações {help('Truques e Encenações')}</span>
              <span>Desencadeamento {help('Desencadeamento')}</span>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <section className="classic-summary-card space-y-2">
                <h3>Antecedentes · {c20Sum(c.backgrounds)}/5</h3>
                {c20Backgrounds.map(bg => {
                  const val = c.backgrounds[bg.name] ?? 0;
                  return (
                    <ClassicRating
                      key={bg.id}
                      name={bg.name}
                      value={val}
                      maximum={5}
                      help={() => setReference(lookup(bg.name))}
                      add={c20Sum(c.backgrounds) < 5 && val < 5 ? () => setRatingMap('backgrounds', bg.name, val + 1) : undefined}
                      remove={val > 0 ? () => setRatingMap('backgrounds', bg.name, val - 1) : undefined}
                    />
                  );
                })}
              </section>

              <section className="classic-summary-card space-y-2">
                <h3>Artes · {c20Sum(c.arts)}/3</h3>
                {c20Arts.map(art => {
                  const val = c.arts[art.name] ?? 0;
                  return (
                    <ClassicRating
                      key={art.id}
                      name={art.name}
                      value={val}
                      maximum={5}
                      marker="spark"
                      help={() => setReference(lookup(art.name))}
                      add={c20Sum(c.arts) < 3 && val < 5 ? () => setRatingMap('arts', art.name, val + 1) : undefined}
                      remove={val > 0 ? () => setRatingMap('arts', art.name, val - 1) : undefined}
                    />
                  );
                })}
              </section>

              <section className="classic-summary-card space-y-2">
                <h3>Reinos · {c20Sum(c.realms)}/5</h3>
                {c20Realms.map(realm => {
                  const val = c.realms[realm.name] ?? 0;
                  const label = selectedKith?.affinity === realm.name ? `${realm.name} (Afinidade)` : realm.modifier ? `${realm.name} (Mod.)` : realm.name;
                  return (
                    <ClassicRating
                      key={realm.id}
                      name={label}
                      value={val}
                      maximum={5}
                      marker="spark"
                      help={() => setReference(lookup(realm.name))}
                      add={c20Sum(c.realms) < 5 && val < 5 ? () => setRatingMap('realms', realm.name, val + 1) : undefined}
                      remove={val > 0 ? () => setRatingMap('realms', realm.name, val - 1) : undefined}
                    />
                  );
                })}
              </section>
            </div>
          </div>
        )}

        {!c.complete && c.step === 4 && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <section className="classic-summary-card">
                <h3>Glamour {help('Glamour')}</h3>
                <p className="text-xl font-bold">{tempers.glamour}</p>
                <ClassicMarkers value={tempers.glamour} maximum={10} marker="spark" />
              </section>
              <section className="classic-summary-card">
                <h3>Força de Vontade {help('Força de Vontade')}</h3>
                <p className="text-xl font-bold">{tempers.willpower}</p>
                <ClassicMarkers value={tempers.willpower} maximum={10} marker="box" />
              </section>
              <section className="classic-summary-card">
                <h3>Banalidade {help('Banalidade')}</h3>
                <p className="text-xl font-bold">{tempers.banality}</p>
                <ClassicMarkers value={tempers.banality} maximum={10} marker="dot" />
              </section>
            </div>

            {selectedSeeming && (
              <section className="classic-summary-card space-y-1 text-sm">
                <h3>Aspecto: {selectedSeeming.name} {help(selectedSeeming.name)}</h3>
                <p>{selectedSeeming.temperNote}</p>
                <p><strong>Gatilho:</strong> {selectedSeeming.trigger}</p>
                <p><strong>Imunidade:</strong> {selectedSeeming.immunity}</p>
              </section>
            )}

            {selectedKith && (
              <section className="classic-summary-card space-y-2 text-sm">
                <h3>Heranças e Fraqueza de {selectedKith.name} {help(selectedKith.name)}</h3>
                {selectedKith.birthrights.map(b => (
                  <p key={b.name}><strong>Herança — {b.name}:</strong> {b.description}</p>
                ))}
                <p><strong>Fraqueza — {selectedKith.frailty.name}:</strong> {selectedKith.frailty.description}</p>
              </section>
            )}

            {selectedHouse && (
              <section className="classic-summary-card space-y-2 text-sm">
                <h3>Dádiva e Defeito da {selectedHouse.name} {help(selectedHouse.name)}</h3>
                <p><strong>Dádiva — {selectedHouse.boon.name}:</strong> {selectedHouse.boon.description}</p>
                <p><strong>Defeito — {selectedHouse.flaw.name}:</strong> {selectedHouse.flaw.description}</p>
              </section>
            )}

            <section className="classic-summary-card space-y-1 text-sm">
              <h3>Vitalidade (Mundana e Quimérica) {help('Vitalidade')}</h3>
              <p>{healthTrack.map(lvl => `${lvl.label}${lvl.penalty ? ` (${lvl.penalty})` : ''}`).join(' · ')}</p>
            </section>
          </div>
        )}

        {!c.complete && c.step === 5 && (
          <div className="space-y-4">
            <p className="classic-budget" role="status">
              Saldo de pontos de bônus · {freebieLeft} (15 base + {flawCredit}/7 de Defeitos) {help('Pontos de bônus')}
            </p>

            <details className="classic-summary-card space-y-3" open>
              <summary className="cursor-pointer font-semibold">Qualidades e Defeitos (Catálogo C20 · {c20Merits.length} opções)</summary>
              <form
                className="mt-3 grid items-end gap-2 sm:grid-cols-4"
                onSubmit={event => {
                  event.preventDefault();
                  if (!chosenTrait) return;
                  if (traitKind === 'merit' && freebieLeft < selectedTraitCost) {
                    setStatus('Pontos de bônus insuficientes para esta Qualidade.');
                    return;
                  }
                  const target = traitKind === 'merit' ? 'merits' : 'flaws';
                  update({
                    [target]: [
                      ...c[target],
                      { id: chosenTrait.id, name: chosenTrait.name, cost: selectedTraitCost, ...(traitNote.trim() ? { note: traitNote.trim() } : {}) },
                    ],
                  });
                  setSelectedTraitId('');
                  setTraitNote('');
                }}
              >
                <label>
                  Tipo
                  <select
                    className={field}
                    aria-label="Tipo de traço"
                    value={traitKind}
                    onChange={e => {
                      setTraitKind(e.target.value as 'merit' | 'flaw');
                      setSelectedTraitId('');
                    }}
                  >
                    <option value="merit">Qualidade</option>
                    <option value="flaw">Defeito</option>
                  </select>
                </label>

                <label>
                  Categoria
                  <select
                    className={field}
                    aria-label="Categoria de traço"
                    value={traitCategory}
                    onChange={e => {
                      setTraitCategory(e.target.value);
                      setSelectedTraitId('');
                    }}
                  >
                    <option value="">Todas</option>
                    <option value="Físico">Físico</option>
                    <option value="Mental">Mental</option>
                    <option value="Social">Social</option>
                    <option value="Sobrenatural">Sobrenatural</option>
                  </select>
                </label>

                <ClassicChoice
                  label="Qualidade / Defeito"
                  value={selectedTraitId}
                  options={catalogTraits.map(item => ({
                    value: item.id,
                    label: `${item.name} (${item.costs.join(', ')} pt)`,
                    reference: item.name,
                    group: item.category,
                  }))}
                  onChange={id => {
                    setSelectedTraitId(id);
                    const found = c20Merits.find(m => m.id === id);
                    setSelectedTraitCost(found?.costs[0] ?? 1);
                  }}
                  help={help}
                />

                <label>
                  Custo
                  <select
                    className={field}
                    aria-label="Custo do traço"
                    value={selectedTraitCost}
                    disabled={!chosenTrait}
                    onChange={e => setSelectedTraitCost(Number(e.target.value))}
                  >
                    {(chosenTrait?.costs ?? [1]).map(cost => (
                      <option key={cost} value={cost}>
                        {cost}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="sm:col-span-3">
                  Detalhe / observação (opcional)
                  <input className={field} maxLength={400} value={traitNote} onChange={e => setTraitNote(e.target.value)} />
                </label>

                <button className={button} disabled={!chosenTrait}>
                  Adicionar
                </button>
              </form>

              {(c.merits.length > 0 || c.flaws.length > 0) && (
                <div className="mt-3 space-y-1 text-sm">
                  {c.merits.map((item, idx) => (
                    <p key={`m-${idx}`} className="flex flex-wrap items-center gap-2">
                      <strong>Qualidade:</strong> {item.name} ({item.cost} pt){item.note ? ` · ${item.note}` : ''} {help(item.name)}
                      <button
                        type="button"
                        className={button}
                        onClick={() => update({ merits: c.merits.filter((_, i) => i !== idx) })}
                      >
                        Remover
                      </button>
                    </p>
                  ))}
                  {c.flaws.map((item, idx) => (
                    <p key={`f-${idx}`} className="flex flex-wrap items-center gap-2">
                      <strong>Defeito:</strong> {item.name} (+{item.cost} pt){item.note ? ` · ${item.note}` : ''} {help(item.name)}
                      <button
                        type="button"
                        className={button}
                        onClick={() => update({ flaws: c.flaws.filter((_, i) => i !== idx) })}
                      >
                        Remover
                      </button>
                    </p>
                  ))}
                </div>
              )}
            </details>

            <label>
              Comprar pontos com bônus
              <select
                className={field}
                aria-label="Categoria de pontos de bônus"
                value={bonusCategory}
                onChange={e => setBonusCategory(e.target.value as C20BonusCategory)}
              >
                {(Object.keys(c20FreebieCosts) as C20BonusCategory[]).map(cat => (
                  <option key={cat} value={cat}>
                    {c20Labels[cat]} · {c20FreebieCosts[cat]} ponto(s) por círculo
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
              {c20NamesFor(bonusCategory).map(name => {
                const label =
                  bonusCategory === 'glamour'
                    ? 'Glamour'
                    : bonusCategory === 'willpower'
                      ? 'Força de Vontade'
                      : bonusCategory === 'abilities'
                        ? c20AbilityDisplay(c, name)
                        : name;
                const val = c20Total(c, bonusCategory, name);
                const max = c20MaxFor(c, bonusCategory, name);
                const base = c20BaseValue(c, bonusCategory, name);
                return (
                  <ClassicRating
                    key={name}
                    name={label}
                    value={val}
                    maximum={max}
                    marker={bonusCategory === 'arts' || bonusCategory === 'realms' || bonusCategory === 'glamour' ? 'spark' : bonusCategory === 'willpower' ? 'box' : 'dot'}
                    help={() => setReference(lookup(bonusCategory === 'glamour' ? 'Glamour' : bonusCategory === 'willpower' ? 'Força de Vontade' : name))}
                    add={freebieLeft >= c20FreebieCosts[bonusCategory] && val < max ? () => setBonusDot(bonusCategory, name, 1) : undefined}
                    remove={val > base ? () => setBonusDot(bonusCategory, name, -1) : undefined}
                  />
                );
              })}
            </div>
          </div>
        )}

        {(c.complete || c.step === 6) && (
          <div className="space-y-4">
            <h2>{c.name || 'Ficha de Changeling (C20)'}</h2>

            <SheetIdentity
              fields={[
                ['Conceito', c.concept],
                ['Kith', selectedKith?.name ?? '', selectedKith && help(selectedKith.name)],
                ['Afinidade', selectedKith?.affinity ?? ''],
                ['Aspecto', selectedSeeming?.name ?? '', selectedSeeming && help(selectedSeeming.name)],
                ['Corte', c.court, c.court && help(`Corte ${c.court}`)],
                ['Casa Nobre', selectedHouse?.name ?? '', selectedHouse && help(selectedHouse.name)],
                ['Legado Primário', c20Legacies.find(l => l.id === c.primaryLegacy)?.name ?? '', c.primaryLegacy && help(c.primaryLegacy)],
                ['Legado Secundário', c20Legacies.find(l => l.id === c.secondaryLegacy)?.name ?? '', c.secondaryLegacy && help(c.secondaryLegacy)],
                ['Limiar', c.threshold ? `${c.thresholdType === 'musing' ? 'Inspiração' : 'Pilhagem'}: ${c.threshold}` : ''],
                ['Antítese', c.antithesis],
                ['Motley', c.motley],
                ['Jogador', c.player],
                ['Crônica', c.chronicle],
              ]}
            />

            <div className="grid gap-3 sm:grid-cols-3">
              <section className="classic-summary-card">
                <h3>Glamour · {rating('glamour', 'glamour')} {help('Glamour')}</h3>
                <ClassicMarkers value={rating('glamour', 'glamour')} maximum={10} marker="spark" />
              </section>
              <section className="classic-summary-card">
                <h3>Força de Vontade · {rating('willpower', 'willpower')} {help('Força de Vontade')}</h3>
                <ClassicMarkers value={rating('willpower', 'willpower')} maximum={10} marker="box" />
              </section>
              <section className="classic-summary-card">
                <h3>Banalidade · {tempers.banality} {help('Banalidade')}</h3>
                <ClassicMarkers value={tempers.banality} maximum={10} marker="dot" />
              </section>
            </div>

            <SheetTraitColumns
              title="Atributos"
              groups={c20Attributes}
              render={name => (
                <li key={name} className="flex items-center gap-2">
                  {name} · {rating('attributes', name)} <ClassicMarkers value={rating('attributes', name)} maximum={Math.max(5, c20MaxFor(c, 'attributes', name))} />
                  {c.specialties[name] && <em>({c.specialties[name]})</em>} {help(name)}
                </li>
              )}
            />

            <SheetTraitColumns
              title="Habilidades"
              groups={c20Abilities}
              render={name => {
                const val = rating('abilities', name);
                return (
                  val > 0 && (
                    <li key={name} className="flex items-center gap-2">
                      {c20AbilityDisplay(c, name)} · {val} <ClassicMarkers value={val} maximum={5} />
                      {c.specialties[name] && <em>({c.specialties[name]})</em>} {help(name)}
                    </li>
                  )
                );
              }}
            />

            <div className="grid gap-3 sm:grid-cols-3">
              <section className="classic-summary-card">
                <h3>Antecedentes</h3>
                <ul>
                  {c20Backgrounds.filter(bg => rating('backgrounds', bg.name) > 0).map(bg => (
                    <li key={bg.id} className="flex items-center gap-2">
                      {bg.name} · {rating('backgrounds', bg.name)} <ClassicMarkers value={rating('backgrounds', bg.name)} maximum={5} /> {help(bg.name)}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="classic-summary-card">
                <h3>Artes {help('Truques e Encenações')}</h3>
                <ul>
                  {c20Arts.filter(art => rating('arts', art.name) > 0).map(art => (
                    <li key={art.id} className="flex items-center gap-2">
                      {art.name} · {rating('arts', art.name)} <ClassicMarkers value={rating('arts', art.name)} maximum={5} marker="spark" /> {help(art.name)}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="classic-summary-card">
                <h3>Reinos</h3>
                <ul>
                  {c20Realms.filter(realm => rating('realms', realm.name) > 0).map(realm => (
                    <li key={realm.id} className="flex items-center gap-2">
                      {realm.name} · {rating('realms', realm.name)} <ClassicMarkers value={rating('realms', realm.name)} maximum={5} marker="spark" /> {help(realm.name)}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {(selectedKith || selectedHouse) && (
              <section className="classic-summary-card space-y-1 text-sm">
                <h3>Heranças, Fraquezas e Casa</h3>
                {selectedKith && (
                  <>
                    {selectedKith.birthrights.map(b => (
                      <p key={b.name}><strong>{b.name}:</strong> {b.description}</p>
                    ))}
                    <p><strong>Fraqueza ({selectedKith.frailty.name}):</strong> {selectedKith.frailty.description}</p>
                  </>
                )}
                {selectedHouse && (
                  <>
                    <p><strong>Dádiva ({selectedHouse.boon.name}):</strong> {selectedHouse.boon.description}</p>
                    <p><strong>Defeito ({selectedHouse.flaw.name}):</strong> {selectedHouse.flaw.description}</p>
                  </>
                )}
              </section>
            )}

            <section className="classic-summary-card text-sm">
              <h3>Vitalidade {help('Vitalidade')}</h3>
              <p>{healthTrack.map(lvl => `${lvl.label}${lvl.penalty ? ` (${lvl.penalty})` : ''}`).join(' · ')}</p>
            </section>

            {(c.merits.length > 0 || c.flaws.length > 0) && (
              <section className="classic-summary-card text-sm">
                <h3>Qualidades e Defeitos</h3>
                <ul>
                  {c.merits.map((m, i) => <li key={`rm-${i}`}>Qualidade: {m.name} ({m.cost} pt){m.note ? ` · ${m.note}` : ''} {help(m.name)}</li>)}
                  {c.flaws.map((f, i) => <li key={`rf-${i}`}>Defeito: {f.name} (+{f.cost} pt){f.note ? ` · ${f.note}` : ''} {help(f.name)}</li>)}
                </ul>
              </section>
            )}

            <details className="classic-summary-card" open={!c.complete}>
              <summary className="cursor-pointer font-semibold">Especialidades</summary>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {[...Object.values(c20Attributes).flat(), ...Object.values(c20Abilities).flat()]
                  .filter(name => {
                    const cat = name in Object.fromEntries(Object.values(c20Attributes).flat().map(n => [n, true])) ? 'attributes' : 'abilities';
                    return c20NeedsSpecialty(name, rating(cat, name));
                  })
                  .map(name => (
                    <ClassicSpecialtyField
                      key={name}
                      trait={name}
                      value={c.specialties[name] ?? ''}
                      bookText={lookup(name).text}
                      onChange={value => update({ specialties: { ...c.specialties, [name]: value } })}
                    />
                  ))}
              </div>
            </details>

            <label>
              Anotações da crônica
              <textarea className={field} maxLength={8000} value={c.notes} onChange={e => update({ notes: e.target.value })} />
            </label>

            {!c.complete && (attempted || pending.length > 0) && pending.length > 0 && (
              <ul className="list-disc pl-5 text-amber-200" role={attempted ? 'alert' : undefined}>
                {pending.map(item => <li key={item}>{item}</li>)}
              </ul>
            )}

            {!c.complete && (
              <button
                type="button"
                className={`${button} classic-primary`}
                onClick={() => {
                  setAttempted(true);
                  if (!pending.length) update({ complete: true });
                }}
              >
                Finalizar ficha C20
              </button>
            )}

            {c.complete && evolution && (
              <>
                <details className="classic-summary-card space-y-3">
                  <summary className="cursor-pointer font-semibold">
                    Evolução com XP · {evolution.xp} disponíveis {help('Experiência')}
                  </summary>
                  <form
                    className="mt-3 grid items-end gap-2 sm:grid-cols-3"
                    onSubmit={e => {
                      e.preventDefault();
                      postXp({ award: xpAward, note: xpNote.trim() || 'Sessão' });
                    }}
                  >
                    <label>
                      XP recebido
                      <input type="number" min={1} max={1000} className={field} value={xpAward} onChange={e => setXpAward(Number(e.target.value))} />
                    </label>
                    <label>
                      Origem
                      <input className={field} maxLength={200} value={xpNote} onChange={e => setXpNote(e.target.value)} />
                    </label>
                    <button className={button}>Registrar XP</button>
                  </form>

                  <form
                    className="grid items-end gap-2 sm:grid-cols-3"
                    onSubmit={e => {
                      e.preventDefault();
                      if (xpName) postXp({ category: xpCategory, name: xpName });
                    }}
                  >
                    <label>
                      Categoria
                      <select
                        className={field}
                        value={xpCategory}
                        onChange={e => {
                          setXpCategory(e.target.value as C20XpCategory);
                          setXpName('');
                        }}
                      >
                        {(Object.keys(c20XpCosts) as C20XpCategory[]).map(cat => (
                          <option key={cat} value={cat}>
                            {c20Labels[cat]}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Característica
                      <select className={field} value={xpName} onChange={e => setXpName(e.target.value)}>
                        <option value="">Escolha</option>
                        {c20NamesFor(xpCategory).map(name => {
                          const cur = evolution.ratings[xpCategory][name] ?? 0;
                          const cost = c20XpCost(xpCategory, cur);
                          const display = xpCategory === 'glamour' ? 'Glamour' : xpCategory === 'willpower' ? 'Força de Vontade' : name;
                          return (
                            <option key={name} value={name}>
                              {display} · {cur} ({cost} XP)
                            </option>
                          );
                        })}
                      </select>
                    </label>
                    <button className={button} disabled={!xpName}>
                      Comprar com XP
                    </button>
                  </form>

                  {evolution.history.length > 0 && (
                    <ul className="text-sm">
                      {evolution.history.map((entry, idx) => (
                        <li key={idx}>
                          {entry.name} · {entry.points > 0 ? `+${entry.points}` : entry.points} XP
                        </li>
                      ))}
                    </ul>
                  )}
                  {c.xp.length > 0 && (
                    <button type="button" className={button} onClick={() => update({ xp: c.xp.slice(0, -1) })}>
                      Desfazer último lançamento
                    </button>
                  )}
                </details>

                <details className="classic-summary-card space-y-3">
                  <summary className="cursor-pointer font-semibold">Rolagem de Truque (Cantrip) {help('Truques e Encenações')}</summary>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    <label>
                      Arte
                      <select className={field} value={rollArt} onChange={e => setRollArt(e.target.value)}>
                        <option value="">Escolha</option>
                        {c20Arts.filter(a => rating('arts', a.name) > 0).map(a => (
                          <option key={a.id} value={a.name}>
                            {a.name} ({rating('arts', a.name)})
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Encenação (Bunk)
                      <select className={field} value={bunkMod} onChange={e => setBunkMod(Number(e.target.value))}>
                        {[0, -1, -2, -3, -4, -5].map(v => (
                          <option key={v} value={v}>
                            {v === 0 ? 'Sem encenação' : `${v} na dificuldade`}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="flex flex-col justify-end gap-1 text-sm">
                      <label><input type="checkbox" checked={freeholdBonus} onChange={e => setFreeholdBonus(e.target.checked)} /> Em feudo (−1 dif.)</label>
                      <label><input type="checkbox" checked={highBanality} onChange={e => setHighBanality(e.target.checked)} /> Banalidade &gt; 7 (+1 dif.)</label>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm">
                    {c20Realms.map(realm => (
                      <label key={realm.id}>
                        <input
                          type="checkbox"
                          checked={rollRealms.includes(realm.name)}
                          onChange={e =>
                            setRollRealms(
                              e.target.checked ? [...rollRealms, realm.name] : rollRealms.filter(r => r !== realm.name),
                            )
                          }
                        />{' '}
                        {realm.name} ({rating('realms', realm.name)})
                      </label>
                    ))}
                  </div>
                  <button type="button" className={button} disabled={!rollArt} onClick={runCantripRoll}>
                    Rolar Truque
                  </button>
                  {rollResult && <p role="status">{rollResult}</p>}
                  {rollArt && c20FindArt(rollArt) && (
                    <p className="text-xs text-gray-300">
                      Desencadeamento de {rollArt}: {rating('glamour', 'glamour')} Glamour (+ Pesadelo), dif. 7. {help(rollArt)}
                    </p>
                  )}
                </details>
              </>
            )}
          </div>
        )}
      </section>

      <footer className="classic-footer">
        {!c.complete && c.step > 0 && (
          <button type="button" className={button} onClick={() => update({ step: c.step - 1 })}>
            Etapa anterior
          </button>
        )}
        {!c.complete && c.step < steps.length - 1 && (
          <button type="button" className={`${button} classic-primary`} onClick={() => update({ step: c.step + 1 })}>
            Próxima etapa
          </button>
        )}
        {c.complete && (
          <button
            type="button"
            className={button}
            disabled={c.xp.length > 0}
            onClick={() => update({ complete: false, step: 6 })}
          >
            Editar criação
          </button>
        )}
        <button type="button" className={button} onClick={exportJson}>
          Exportar JSON C20
        </button>
        {c.complete && (
          <>
            <PdfFormatSelect value={pdfFormat} onChange={setPdfFormat} disabled={pdfBusy} />
            <button type="button" className={button} disabled={pdfBusy} onClick={exportPdf}>
              {pdfBusy ? 'Gerando PDF…' : 'Salvar PDF C20'}
            </button>
          </>
        )}
      </footer>

      {status && <p role="status">{status}</p>}
      {reference && <ReferenceDialog entry={reference} onClose={() => setReference(null)} />}
    </main>
  );
}
