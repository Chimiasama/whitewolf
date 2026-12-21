import { camarillaCombinations } from '../data/camarillaCombinations';
import { medievalElderPowerNames, sabbatElderPowerNames } from '../data/sabbatElderPowers';
import { v1FirstRituals, v1Forms } from '../data/v1';
import { ClassicMarkers, classicButton as button, classicField as field } from './ClassicSheetUI';
import React, { useState } from 'react';
import { v2FirstRituals, v2Paths } from '../data/v2';
import { firstRituals, primaryPaths } from '../data/v20';
import { isEarlySabbat, revisedBloodUse, vampireDisciplineLabel, camarillaDisciplineAllowed, bonusGroups, BonusCategory, evaluateXp, generationRules, vampireHealthTrack, magicArts as v20MagicArts, rollStoryteller, rollRevisedEdition, rollSecondEdition, V20Character, V20XpEntry } from '../lib/v20';


export function V20Play({ character, update, help }: { character: V20Character; update: (patch: Partial<V20Character>) => void; help: (name: string) => React.ReactNode }) {
  const bookElderPowers = (name: string, level: number) => character.edition === 'medieval'
    ? medievalElderPowerNames(name, level) : isEarlySabbat(character) ? sabbatElderPowerNames(name, level) : [];
  const firstEdition = character.edition === 'v1';
  const secondEdition = character.edition === 'v1' || character.edition === 'v2';
  const magicArts = secondEdition ? ['Taumaturgia'] : v20MagicArts;
  const damageTypes = secondEdition ? ['Normal', 'Agravado'] : ['Contusão', 'Letal', 'Agravado'];
  const [category, setCategory] = useState<BonusCategory>('Habilidades');
  const [name, setName] = useState('');
  const [power, setPower] = useState('');
  const [otherDiscipline, setOtherDiscipline] = useState('');
  const [otherLevel, setOtherLevel] = useState(6);
  const [otherPower, setOtherPower] = useState('');
  const [award, setAward] = useState(1);
  const [note, setNote] = useState('');
  const [art, setArt] = useState('Taumaturgia');
  const [chosenRitualArt, setRitualArt] = useState('');
  const [path, setPath] = useState('');
  const [primary, setPrimary] = useState('');
  const [initialRitual, setInitialRitual] = useState('');
  const [ritual, setRitual] = useState('');
  const [ritualLevel, setRitualLevel] = useState(1);
  const [error, setError] = useState('');
  const [attribute, setAttribute] = useState('');
  const [ability, setAbility] = useState('');
  const [modifier, setModifier] = useState(0);
  const [difficulty, setDifficulty] = useState(6);
  const [specialty, setSpecialty] = useState(false);
  const [applyWounds, setApplyWounds] = useState(true);
  const [roll, setRoll] = useState('');
  const [damage, setDamage] = useState(secondEdition ? 'Normal' : 'Letal');

  const { balance, ratings, paths, powers, combinations, history } = evaluateXp(character);
  const { generation, bloodCapacity, bloodPerTurn } = generationRules(character);
  const bloodCost = revisedBloodUse(character)?.multiplier ?? 1;
  const blood = Math.min(character.play.blood ?? character.blood, bloodCapacity);
  const spent = Math.min(character.play.spentBlood, bloodPerTurn);
  const reservedBlood = generation === 15 ? 4 : generation === 14 ? 2 : 0;
  const maxWillpower = ratings['Força de Vontade']['Força de Vontade'];
  const willpower = Math.min(character.play.willpower ?? maxWillpower, maxWillpower);
  const healthTrack = vampireHealthTrack(character);
  const wounds = character.play.damage.length;
  const pool = Math.min(50, Math.max(0, (ratings.Atributos[attribute] ?? 0) + (ratings.Habilidades[ability] ?? 0) + modifier - (applyWounds ? (healthTrack[wounds - 1]?.penalty ?? 0) : 0)));
  const canSpecialize = (attribute && ratings.Atributos[attribute] >= 4 && character.specialties[attribute]) ||
    (ability && ratings.Habilidades[ability] >= 4 && character.specialties[ability]);
  const purchase: V20XpEntry = { type: 'trait', category, name, power };
  const traitChoices = (bonusGroups(character).find(group => group.category === category)?.names ?? [])
    .filter(name => category !== 'Disciplinas' || camarillaDisciplineAllowed(character, name));
  const artRating = ratings.Disciplinas[art] ?? 0;
  const knownArts = magicArts.filter(key => ratings.Disciplinas[key] > 0);
  const ritualArt = knownArts.includes(chosenRitualArt) ? chosenRitualArt : knownArts[0];
  const ritualArtRating = ratings.Disciplinas[ritualArt] ?? 0;
  const requiresPrimary = category === 'Disciplinas' && magicArts.includes(name) && ((!secondEdition && !character.magic[name]?.path.trim()) || !character.magic[name]?.ritual.trim());

  function setPlay(patch: Partial<V20Character['play']>) {
    update({ play: { ...character.play, ...patch } });
  }

  function purchaseState(entry: V20XpEntry, patch: Partial<V20Character> = {}) {
    const next = { ...character, ...patch, xp: [...character.xp, entry] };
    const result = evaluateXp(next);
    return { patch: { ...patch, xp: next.xp }, cost: -result.history.at(-1)!.points };
  }

  function post(entry: V20XpEntry, patch?: Partial<V20Character>) {
    try {
      update(purchaseState(entry, patch).patch);
      setError('');
      return true;
    } catch (failure) {
      setError((failure as Error).message);
      return false;
    }
  }

  const primaryChange = requiresPrimary && (secondEdition || primary.trim()) && initialRitual.trim()
    ? { magic: { ...character.magic, [name]: { path: primary.trim(), ritual: initialRitual.trim() } } } : undefined;
  const preview = (entry: V20XpEntry, patch?: Partial<V20Character>) => {
    try { return `${purchaseState(entry, patch).cost} XP`; }
    catch (failure) { return (failure as Error).message; }
  };
  const elderDisciplines = secondEdition && !isEarlySabbat(character) ? [] : Object.keys(ratings.Disciplinas).filter(key => key !== 'Voo' && ratings.Disciplinas[key] >= 6 && !magicArts.includes(key));
  const alternatePower: V20XpEntry = { type: 'power', discipline: otherDiscipline, level: otherLevel, name: otherPower.trim() };
  const pathEntry: V20XpEntry = { type: 'path', art, name: path.trim() };

  return <>
    <details className="rounded border border-gray-700 p-3">
      <summary className="cursor-pointer font-semibold">Em jogo</summary>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <section className="space-y-2">
          {character.edition !== 'ghoul' && !character.dhampir && <label>Geração em jogo<select aria-label="Geração em jogo" disabled={character.edition === 'ebony' && character.flaws.some(trait => trait.name === 'Geração Fixa')} className={field} value={character.play.generation ?? ''} onChange={event => {
            const next = { ...character.play, generation: event.target.value ? Number(event.target.value) : null };
            try {
              const rules = generationRules({ ...character, play: next });
              evaluateXp({ ...character, play: next });
              setPlay({ ...next, spentBlood: Math.min(spent, rules.bloodPerTurn), blood: Math.min(blood, rules.bloodCapacity) });
              setError('');
            } catch (failure) { setError((failure as Error).message); }
          }}>
            <option value="">Geração da criação</option>
            {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(value => <option key={value} value={value}>{value}ª geração</option>)}
          </select></label>}
          <p>{character.dhampir && !character.dhampirGhoul ? '' : `${character.edition === 'ghoul' || character.dhampirGhoul ? 'Fonte de vitae · ' : ''}${generation}ª geração · `}Sangue {blood}/{bloodCapacity} · Gasto neste turno {spent}/{bloodPerTurn}{help("Pontos de Sangue")}{help("Geração")}</p>
          <ClassicMarkers value={blood} maximum={bloodCapacity} marker="blood" />
          <div className="flex flex-wrap gap-2">
            <button className={button} disabled={blood - reservedBlood < bloodCost || spent >= bloodPerTurn} onClick={() => setPlay({ blood: blood - bloodCost, spentBlood: spent + 1 })}>Gastar sangue{bloodCost > 1 ? ` (${bloodCost} pontos)` : ''}</button>
            <button className={button} disabled={blood >= bloodCapacity} onClick={() => setPlay({ blood: blood + 1 })}>Recuperar sangue</button>
            <button className={button} onClick={() => setPlay({ spentBlood: 0 })}>Novo turno</button>
          </div>
          {reservedBlood > 0 && <div className="space-y-1">
            <p>{reservedBlood} últimos pontos reservados à manutenção. Disponíveis para poderes e cura {Math.max(blood - reservedBlood, 0)}.</p>
            {character.edition !== 'ghoul' && !character.dhampir && <button className={button} disabled={blood === 0} onClick={() => setPlay({ blood: blood - 1 })}>Gastar sangue para manutenção</button>}
          </div>}
          <p>Força de Vontade atual {willpower}/{maxWillpower}{help("Força de Vontade")}</p>
          <div className="flex flex-wrap gap-2">
            <button className={button} disabled={willpower === 0} onClick={() => setPlay({ willpower: willpower - 1 })}>Gastar Força de Vontade</button>
            <button className={button} disabled={willpower >= maxWillpower} onClick={() => setPlay({ willpower: willpower + 1 })}>Recuperar Força de Vontade</button>
          </div>
        </section>
        <section>
          <h3 className="font-semibold">Vitalidade {help("Vitalidade")}</h3>
          <label>Condição em jogo<select aria-label="Condição em jogo" className={field} value={character.play.condition} onChange={event => setPlay({ condition: event.target.value })}>
            {['Ativo', 'Torpor', 'Morte Final'].map(key => <option key={key}>{key}</option>)}
          </select></label>
          <ol className="mb-2">
            {healthTrack.map(({ label }, index) => <li key={index}>{label} · {character.play.damage[index] ?? 'Livre'}</li>)}
          </ol>
          <div className="flex flex-wrap gap-2">
            <select aria-label="Tipo de dano" className="rounded bg-gray-950 p-2" value={damage} onChange={event => setDamage(event.target.value)}>
              {damageTypes.map(type => <option key={type}>{type}</option>)}
            </select>
            <button className={button} disabled={wounds >= healthTrack.length} onClick={() => {
              const severity = [...damageTypes].reverse();
              setPlay({ damage: [...character.play.damage, damage].sort((a, b) => severity.indexOf(a) - severity.indexOf(b)) });
            }}>Marcar ferimento</button>
            <button className={button} disabled={!wounds} onClick={() => setPlay({ damage: character.play.damage.slice(0, -1) })}>Curar ferimento menos grave</button>
          </div>
        </section>
      </div>
    </details>
    <details className="rounded border border-gray-700 p-3">
      <summary className="cursor-pointer font-semibold">Rolagem Storyteller</summary>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label>Atributo<select aria-label="Atributo da rolagem" className={field} value={attribute} onChange={event => setAttribute(event.target.value)}>
          <option value="">Nenhum</option>{Object.entries(ratings.Atributos).map(([key, dots]) => <option key={key} value={key}>{key} · {dots}</option>)}
        </select></label>
        <label>Habilidade<select aria-label="Habilidade da rolagem" className={field} value={ability} onChange={event => setAbility(event.target.value)}>
          <option value="">Nenhuma</option>{Object.entries(ratings.Habilidades).map(([key, dots]) => <option key={key} value={key}>{key} · {dots}</option>)}
        </select></label>
        <label>Modificador de dados<input className={field} type="number" min="-50" max="50" value={modifier} onChange={event => setModifier(Math.max(-50, Math.min(50, Math.trunc(Number(event.target.value)))))} /></label>
        <label>Dificuldade<select aria-label="Dificuldade da rolagem" className={field} value={difficulty} onChange={event => setDifficulty(Number(event.target.value))}>
          {[2, 3, 4, 5, 6, 7, 8, 9, 10].map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label><input type="checkbox" checked={applyWounds} onChange={event => setApplyWounds(event.target.checked)} /> Aplicar penalidade de ferimentos</label>
        <label><input type="checkbox" disabled={!canSpecialize} checked={Boolean(canSpecialize && specialty)} onChange={event => setSpecialty(event.target.checked)} /> Aplicar Especialidade</label>
      </div>
      <button className={`${button} mt-2`} disabled={pool === 0 || character.play.condition !== 'Ativo' || wounds === healthTrack.length && applyWounds} onClick={() => {
        const rollDie = () => Math.floor(Math.random() * 10) + 1;
        const dice = Array.from({ length: pool }, rollDie);
        const useSpecialty = Boolean(canSpecialize && specialty);
        const result = secondEdition ? rollSecondEdition(dice, difficulty, useSpecialty, rollDie)
          : character.edition === 'v3' ? rollRevisedEdition(dice, difficulty, useSpecialty, rollDie)
          : rollStoryteller(dice, difficulty, useSpecialty);
        setRoll(`${dice.join(', ')} · ${result.botch ? 'Falha crítica' : `${result.successes} sucesso(s)`}`);
      }}>Rolar {pool}d10</button>
      {roll && <p role="status">{roll}</p>}
    </details>
    <details className="rounded border border-gray-700 p-3">
      <summary className="cursor-pointer font-semibold">Evolução com XP · {balance} disponíveis</summary>
      {secondEdition && <p className="mt-2 text-sm text-gray-300">Cada Característica pode subir um ponto por história, conforme o que o personagem teve oportunidade de aprender.</p>}
      <form className="my-3 grid items-end gap-2 sm:grid-cols-3" onSubmit={event => {
        event.preventDefault();
        if (post({ type: 'award', points: award, note: note.trim() })) setNote('');
      }}>
        <label>XP recebido<input type="number" min="1" max="10000" required className={field} value={award} onChange={event => setAward(Number(event.target.value))} /></label>
        <label>Origem do XP<input className={field} value={note} required onChange={event => setNote(event.target.value)} /></label>
        <button className={button}>Registrar XP</button>
      </form>
      <form className="space-y-2" onSubmit={event => {
        event.preventDefault();
        if (requiresPrimary && !primaryChange) { setError('Preencha os dados iniciais da Disciplina.'); return; }
        if (post(purchase, primaryChange)) setPower('');
      }}>
        <div className="grid gap-2 sm:grid-cols-2">
          <label>Categoria de XP<select aria-label="Categoria de XP" className={field} value={category} onChange={event => {
            setCategory(event.target.value as BonusCategory); setName(''); setPower(''); setPrimary(''); setInitialRitual('');
          }}>
            {bonusGroups(character).filter(group => group.category !== 'Antecedentes' && (!firstEdition || group.category !== 'Humanidade')).map(group => <option key={group.category} value={group.category}>{group.category === 'Humanidade' && character.morality ? character.morality : group.category}</option>)}
          </select></label>
          <label>Característica de XP<select aria-label="Característica de XP" className={field} value={name} onChange={event => { setName(event.target.value); setPower(''); setPrimary(''); setInitialRitual(''); }}>
            <option value="">Escolha</option>{traitChoices.map(key => <option key={key} value={key}>{key === 'Humanidade' && character.morality ? character.morality : vampireDisciplineLabel(character, key)} · {ratings[category][key]}</option>)}
          </select></label>
          {category === 'Disciplinas' && name !== 'Voo' && !(secondEdition && name === 'Bardo') && ratings.Disciplinas[name] >= 5 && (!secondEdition || generation < 8) && <label>{!secondEdition && name === 'Taumaturgia' ? 'Linha secundária para o ponto adicional' : 'Poder avançado aprovado'}<input list="sabbat-elder-next" className={field} value={power} required onChange={event => setPower(event.target.value)} /></label>}
          {<datalist id="sabbat-elder-next">{bookElderPowers(name, (ratings.Disciplinas[name] ?? 0) + 1)
            .map(value => <option key={value} value={value} />)}</datalist>}
          {firstEdition && category === 'Disciplinas' && name === 'Taumaturgia' && ratings.Disciplinas[name] > 0 && ratings.Disciplinas[name] < 5 &&
            <label>Nova Forma<select className={field} value={power} required onChange={event => setPower(event.target.value)}>
              <option value="">Escolha</option>{v1Forms.filter(form => !paths.Taumaturgia?.[form]).map(form => <option key={form}>{form}</option>)}
            </select></label>}
          {requiresPrimary && <>
            {!secondEdition && <label>Trilha primária da nova Disciplina<input list="v20-xp-primary-paths" className={field} value={primary} required onChange={event => setPrimary(event.target.value)} /></label>}
            <label>Ritual inicial da nova Disciplina<input list="v20-xp-first-rituals" className={field} value={initialRitual} required onChange={event => setInitialRitual(event.target.value)} /></label>
            <datalist id="v20-xp-primary-paths">{primaryPaths[name]?.map(key => <option key={key} value={key} />)}</datalist>
            <datalist id="v20-xp-first-rituals">{(firstEdition ? v1FirstRituals : secondEdition ? v2FirstRituals : firstRituals[name])?.map(key => <option key={key} value={key} />)}</datalist>
          </>}
        </div>
        <button className={button} disabled={!name}>Comprar com XP</button>
        {name && <p>{preview(purchase, primaryChange)}</p>}
      </form>
      {firstEdition && Object.keys(paths.Taumaturgia ?? {}).length > 0 && <form className="my-3 space-y-2" onSubmit={event => { event.preventDefault(); if (post(pathEntry)) setPath(''); }}>
        <h3 className="font-semibold">Formas de Taumaturgia</h3>
        {Object.entries(paths.Taumaturgia).map(([form, dots]) => <p key={form}>{form} · {dots} {help(form)}</p>)}
        <label>Forma a evoluir<select className={field} value={path} required onChange={event => setPath(event.target.value)}>
          <option value="">Escolha</option>{Object.keys(paths.Taumaturgia).filter(form => paths.Taumaturgia[form] < 5).map(form => <option key={form}>{form}</option>)}
        </select></label>
        <button className={button} disabled={!path}>Aprender o próximo poder</button>
        {path && <p>{preview(pathEntry)}</p>}
      </form>}
      {!firstEdition && <form className="my-3 space-y-2" onSubmit={event => { event.preventDefault(); if (post(pathEntry)) setPath(''); }}>
        <h3 className="font-semibold">{secondEdition ? "Trilhas de Taumaturgia" : "Trilhas secundárias"} {secondEdition && help("Trilhas de Taumaturgia")}</h3>
        {secondEdition && <p>Aprenda a trilha com um tutor ou texto durante a crônica antes de gastar XP.</p>}
        <div className="grid gap-2 sm:grid-cols-2">
          <label>Arte mágica<select aria-label="Arte mágica" className={field} value={art} onChange={event => { setArt(event.target.value); setPath(''); }}>
            {magicArts.map(key => <option key={key}>{key}</option>)}
          </select></label>
          {secondEdition ? <label>Trilha<select aria-label="Trilha" className={field} value={path} required onChange={event => setPath(event.target.value)}>
            <option value="">Escolha</option>{v2Paths.map(key => <option key={key}>{key}</option>)}
          </select></label> : <label>Trilha secundária<input list="v20-xp-secondary-paths" className={field} value={path} required onChange={event => setPath(event.target.value)} /></label>}
        </div>
        <datalist id="v20-xp-secondary-paths">{primaryPaths[art]?.filter(key => key !== character.magic[art]?.path).map(key => <option key={key} value={key} />)}</datalist>
        <button className={button} disabled={artRating < (secondEdition ? 1 : art === 'Necromancia' ? 3 : 2)}>Evoluir trilha</button>
        {path.trim() && <p>{preview(pathEntry)}</p>}
        {Object.entries(paths).flatMap(([key, values]) => Object.entries(values).map(([label, dots]) => <p key={`${key}-${label}`}>{key} · {label} {dots} {secondEdition && help(label)}</p>))}
      </form>}
      {elderDisciplines.length > 0 && <form className="my-3 space-y-2" onSubmit={event => { event.preventDefault(); if (post(alternatePower)) setOtherPower(''); }}>
        <h3 className="font-semibold">Outro poder de um nível já alcançado</h3>
        <div className="grid gap-2 sm:grid-cols-3">
          <label>Disciplina<select aria-label="Disciplina do poder alternativo" className={field} value={otherDiscipline} onChange={event => { setOtherDiscipline(event.target.value); setOtherLevel(6); }}>
            <option value="">Escolha</option>{elderDisciplines.map(key => <option key={key}>{key}</option>)}
          </select></label>
          <label>Nível<select aria-label="Nível do poder alternativo" className={field} disabled={!otherDiscipline} value={otherLevel} onChange={event => setOtherLevel(Number(event.target.value))}>
            {Array.from({ length: (ratings.Disciplinas[otherDiscipline] ?? 5) - 5 }, (_, i) => <option key={i}>{i + 6}</option>)}
          </select></label>
          <label>Poder aprovado<input list="sabbat-elder-alternatives" className={field} required value={otherPower} onChange={event => setOtherPower(event.target.value)} /></label>
        </div>
        {<datalist id="sabbat-elder-alternatives">{bookElderPowers(otherDiscipline, otherLevel)
          .map(value => <option key={value} value={value} />)}</datalist>}
        <button className={button} disabled={!otherDiscipline}>Comprar poder alternativo</button>
        {otherPower.trim() && <p>{preview(alternatePower)}</p>}
      </form>}
      {character.edition === 'v3' && !character.dhampir && <details className="classic-group">
        <summary>Poderes combinados</summary>
        {Object.entries(camarillaCombinations).map(([name, power]) => {
          const bought = combinations.includes(name);
          const ready = Object.entries(power.needs).every(([discipline, dots]) => (ratings.Disciplinas[discipline] ?? 0) >= dots);
          return <div key={name} className="space-y-1">
            <p>{name} {help(name)} · {Object.entries(power.needs).map(([discipline, dots]) => `${discipline} ${dots}`).join(', ')}</p>
            <button type="button" className={button} disabled={bought || !ready || balance < power.cost}
              onClick={() => post({ type: 'combination', name })}>{bought ? 'Adquirido' : `Comprar por ${power.cost} XP`}</button>
          </div>;
        })}
      </details>}
      {powers.map(power => <p key={`${power.discipline}-${power.level}-${power.name}`}>{power.discipline} {power.level} · {power.name}{help(power.name)}</p>)}
      <ol aria-label="Histórico de XP" className="list-disc space-y-1 pl-5">
        {history.map((item, index) => <li key={index}>{item.label} · {item.points > 0 ? '+' : ''}{item.points} XP</li>)}
      </ol>
      {history.length > 0 && <button className={`${button} mt-2`} onClick={() => {
        const xp = character.xp.slice(0, -1);
        const next = evaluateXp({ ...character, xp });
        if (character.learnedRituals.some(item => next.ratings.Disciplinas[item.art] < item.level)) {
          setError('Remova os rituais registrados para esta graduação antes de desfazer a compra.');
          return;
        }
        update({ xp });
        setError('');
      }}>Desfazer último lançamento de XP</button>}
    </details>
    {knownArts.length > 0 && <details className="rounded border border-gray-700 p-3">
      <summary className="cursor-pointer font-semibold">Rituais aprendidos</summary>
      <form className="my-3 grid items-end gap-2 sm:grid-cols-4" onSubmit={event => {
        event.preventDefault();
        const key = ritual.trim();
        if (!key || ritualLevel > ritualArtRating || character.learnedRituals.some(item => item.art === ritualArt && item.name.toLowerCase() === key.toLowerCase())) return;
        update({ learnedRituals: [...character.learnedRituals, { art: ritualArt, name: key, level: ritualLevel }] });
        setRitual('');
      }}>
        <label>Arte ritual<select aria-label="Arte ritual" className={field} value={ritualArt} onChange={event => { setRitualArt(event.target.value); setRitualLevel(1); }}>
          {knownArts.map(key => <option key={key}>{key}</option>)}
        </select></label>
        <label>Ritual<input className={field} value={ritual} required onChange={event => setRitual(event.target.value)} /></label>
        <label>Nível ritual<select aria-label="Nível ritual" className={field} value={ritualLevel} onChange={event => setRitualLevel(Number(event.target.value))}>
          {Array.from({ length: Math.min(5, ritualArtRating) }, (_, index) => <option key={index}>{index + 1}</option>)}
        </select></label>
        <button className={button}>Registrar ritual</button>
      </form>
      {character.learnedRituals.map((item, index) => <p key={`${item.art}-${item.name}`} className="flex items-center gap-2">
        {item.art} · {item.name} {item.level}{help(item.name)}
        <button className={button} onClick={() => update({ learnedRituals: character.learnedRituals.filter((_, i) => i !== index) })}>Remover ritual</button>
      </p>)}
    </details>}
    {error && <p role="alert" className="text-amber-200">{error}</p>}
  </>;
}
