import { demonCatalogEntry, demonPowerSuggestions } from '../data/demonCatalog';
import { firstMummySoulPowers, mummySoulAffinities, mummyUtterances } from '../data/mummyPowers';
import { awakeningLegacies, eleventhQuestionAttainments } from '../data/awakeningLegacies';
import { vigilCatalogEndowments, vigilTactics } from '../data/vigilCatalog';
import { mageArcana } from '../lib/revisedTemplates';
import { useState } from 'react';
import { learnedDemonEmbeds, rating, skillGroups, vigilAdvancement, vigilPurchaseOptions, vigilPurchaseTargets, type OtherCharacter } from '../lib/otherClassic';
import { hasRevisedExperience, vigilPurchaseGroups, type VigilExperienceEntry, type VigilPurchaseGroup } from '../lib/vigil';
import { classicButton as button, classicField as field } from './ClassicSheetUI';

export function VigilAdvancement({ character, update, label }: {
  character: OtherCharacter;
  update: (patch: Partial<OtherCharacter>) => void;
  label: (name: string) => string;
}) {
  const [points, setPoints] = useState(1);
  const [note, setNote] = useState('');
  const [awardBeats, setAwardBeats] = useState(false);
  const [awardPractical, setAwardPractical] = useState(false);
  const [purchasePractical, setPurchasePractical] = useState(false);
  const [group, setGroup] = useState<VigilPurchaseGroup>('attributes');
  const [name, setName] = useState('');
  const [detail, setDetail] = useState('');
  const [error, setError] = useState('');
  const first = character.edition === 'vigil1';
  const revised = hasRevisedExperience(character.edition);
  const mage = character.edition === 'awakening2';
  const geist = character.edition === 'geist2';
  const [players, setPlayers] = useState(1);
  const [awardKrewe, setAwardKrewe] = useState(false);
  const [kreweShare, setKreweShare] = useState(0);
  const [synergy, setSynergy] = useState(0);
  const specialLabel = character.edition === 'demon' ? 'Cobertura' : character.edition === 'mummy2' ? 'Reminiscência' : geist ? 'Sinergia' : '';
  const [awardSpecial, setAwardSpecial] = useState(false);
  const [awardArcane, setAwardArcane] = useState(false);
  const [approvedCost, setApprovedCost] = useState(10);
  const [method, setMethod] = useState('Tutela');
  const [affinity, setAffinity] = useState('');
  const [arcaneShare, setArcaneShare] = useState(0);
  const canonicalMummyAffinity = group === 'affinity' && character.edition === 'mummy1' && Object.hasOwn(firstMummySoulPowers, detail.trim());
  const experience = character.vigil.experience;
  const balances = vigilAdvancement(character);
  const targets = name ? vigilPurchaseTargets(character, group, name) : [];
  const needsDetail = group === 'specialty' || group === 'endowment' || group === 'affinity' || group === 'utterance' || group === 'embed' || group === 'legacy' || group === 'attainment' || group === 'tactic';
  const usesArcane = mage && ['power', 'potency', 'praxis', 'morality', 'legacy', 'attainment'].includes(group);
  const canUsePractical = first && ['skills', 'merits', 'endowment'].includes(group);
  const purchase: VigilExperienceEntry | undefined = targets.length ? {
    type: 'purchase', group, name, target: targets[0], detail: detail.trim(), practical: group === 'tactic' || canUsePractical && purchasePractical,
    ...(group === 'esotery' ? { kreweShare: 5 } : ['kreweAttribute', 'kreweMerit', 'kreweRitual'].includes(group) ? { kreweShare } : {}),
    ...(geist && group === 'potency' ? { synergy } : {}),
    ...(group === 'tactic' ? { approvedCost } : {}),
    ...(['cover', 'memory'].includes(group) ? { special: true } : {}),
    ...(['legacy', 'attainment', 'affinity'].includes(group) ? { method: canonicalMummyAffinity && method.startsWith('Favorecida') ? method.includes('Destino') ? 'Pelo Destino' : '' : method, affinity } : {}),
    ...(group === 'embed' && name === 'Exploração' ? { affinity } : {}),
    ...(usesArcane ? { arcane: group === 'praxis' || ['legacy', 'attainment'].includes(group) && method !== 'Tutela' ? 1 : group === 'morality' ? 2 : arcaneShare } : {}),
  } : undefined;
  let purchaseHint = '';
  if (purchase && (!needsDetail || detail.trim())) {
    try {
      const result = vigilAdvancement({ ...character, vigil: { ...character.vigil, experience: [...experience, purchase] } });
      purchaseHint = `Custo · ${-result.history.at(-1)!.points} ${revised ? 'Experiências' : purchase.practical ? 'XP prática' : 'XP'}`;
    } catch (failure) {
      purchaseHint = (failure as Error).message;
    }
  }
  const groups = (Object.keys(vigilPurchaseGroups) as VigilPurchaseGroup[]).filter(key => vigilPurchaseOptions(character, key).length > 0);
  const write = (entries: VigilExperienceEntry[]) => {
    const vigil = { ...character.vigil, experience: entries };
    try {
      if (entries.length > 1000) throw new Error('O histórico chegou ao limite de lançamentos.');
      vigilAdvancement({ ...character, vigil });
      update({ vigil });
      setError('');
      return true;
    } catch (failure) {
      setError((failure as Error).message);
      return false;
    }
  };
  return <details className="classic-group space-y-3">
    <summary>Evolução · {balances.regular} {revised ? balances.regular === 1 ? 'Experiência' : 'Experiências' : 'XP'}{first && ` · ${balances.practical} XP prática`}{mage && ` · ${balances.arcane} arcanas`}{specialLabel && ` · ${balances.special} de ${specialLabel}`}{geist && ` · ${balances.krewe} da Krewe`}</summary>
    {revised && <p>Atos acumulados · {balances.beats}/{geist ? players * 5 : 5}{mage && ` · Atos Arcanos ${balances.arcaneBeats}/5`}{specialLabel && ` · Atos de ${specialLabel} ${balances.specialBeats}/${geist ? players * 5 : 5}`}{geist && ` · Atos da Krewe ${balances.kreweBeats}/${players * 5}`}</p>}
    <form className="grid gap-2 sm:grid-cols-3" onSubmit={event => {
      event.preventDefault();
      if (write([...experience, { type: 'award', points, note: note.trim(), practical: first && awardPractical, ...(revised && awardBeats ? { beats: true, ...(geist ? { players } : {}) } : {}), ...(mage && awardArcane ? { arcane: true } : {}), ...(specialLabel && awardSpecial && !awardKrewe ? { special: true } : {}), ...(geist && awardKrewe ? { krewe: true } : {}) }])) {
        setPoints(1);
        setNote('');
      }
    }}>
      <label>{revised ? awardBeats ? 'Atos recebidos' : 'Experiências recebidas' : 'XP recebido'}<input className={field} type="number" min={1} max={10000} value={points} onChange={event => setPoints(Number(event.target.value))} required /></label>
      <label>Origem da experiência<input className={field} maxLength={4000} value={note} onChange={event => setNote(event.target.value)} required /></label>
      {revised && <label><input type="checkbox" checked={awardBeats} onChange={event => setAwardBeats(event.target.checked)} /> Registrar Atos</label>}
      {geist && awardBeats && <label>Jogadores na reserva coletiva<input className={field} type="number" min={1} max={20}
        value={players} onChange={event => setPlayers(Number(event.target.value))} required /></label>}
      {geist && character.revised.krewe.name.trim() && <label><input type="checkbox" checked={awardKrewe}
        onChange={event => { setAwardKrewe(event.target.checked); if (event.target.checked) setAwardSpecial(false); }} /> Reserva da Krewe</label>}
      {specialLabel && <label><input type="checkbox" checked={awardSpecial} onChange={event => { setAwardSpecial(event.target.checked); if (event.target.checked) setAwardKrewe(false); }} /> Reserva de {specialLabel}</label>}
      {mage && <label><input type="checkbox" checked={awardArcane} onChange={event => setAwardArcane(event.target.checked)} /> Reserva arcana</label>}
      {first && <label><input type="checkbox" checked={awardPractical} onChange={event => setAwardPractical(event.target.checked)} /> Crédito de Experiência Prática</label>}
      <button className={button}>Registrar experiência</button>
    </form>
    <form className="grid gap-2 sm:grid-cols-3" onSubmit={event => {
      event.preventDefault();
      if (purchase && write([...experience, purchase])) {
        setName('');
        setDetail('');
      }
    }}>
      <label>Categoria de experiência<select className={field} value={group} onChange={event => {
        setGroup(event.target.value as VigilPurchaseGroup);
        setName('');
        setDetail('');
        setArcaneShare(0);
        setKreweShare(0);
        setMethod('Tutela');
      }}>
        {groups.map(key => <option key={key} value={key}>{key === 'morality' ? vigilPurchaseOptions(character, key)[0] : vigilPurchaseGroups[key]}</option>)}
      </select></label>
      <label>Característica de experiência<select className={field} value={name} onChange={event => { setName(event.target.value); if (group === 'embed') { setDetail(''); setAffinity(''); } }} required>
        <option value="">Escolha</option>
        {vigilPurchaseOptions(character, group).filter(option => vigilPurchaseTargets(character, group, option).length > 0)
          .map(option => <option key={option} value={option}>{label(option)}</option>)}
      </select></label>
      {(group === 'endowment' || group === 'tactic') && <datalist id="vigil-advancement-options">
        {(group === 'tactic' ? vigilTactics.vigil1 : vigilCatalogEndowments(first ? 'vigil1' : 'vigil2', character.vigil.organization))
          .map(option => <option key={option} value={option} />)}
      </datalist>}
      {(group === 'legacy' || group === 'attainment') && <datalist id="awakening-legacy-options">
        {(group === 'legacy' ? Object.keys(awakeningLegacies) : eleventhQuestionAttainments.slice(1)).map(option => <option key={option} value={option} />)}
      </datalist>}
      {group === 'embed' && <datalist id="demon-advancement-options">
        {(name === 'Exploração' ? demonPowerSuggestions.Exploração : ['Cacofônico', 'Instrumental', 'Vocal', 'Mundano']
          .flatMap(kind => demonPowerSuggestions[kind] ?? [])).map(option => <option key={option} value={option} />)}
      </datalist>}
      {group === 'embed' && name === 'Exploração' && <>
        {!!demonCatalogEntry(detail)?.prerequisites?.length && <p>Embutidos sugeridos · {demonCatalogEntry(detail)!.prerequisites!.join(', ')}</p>}
        <label>Embutido pré-requisito<select className={field} value={affinity} required onChange={event => setAffinity(event.target.value)}>
          <option value="">Escolha</option>{[...new Set(learnedDemonEmbeds(character))].map(option => <option key={option}>{option}</option>)}
        </select></label>
      </>}
      {(group === 'utterance' || group === 'affinity' && ['mummy1', 'mummy2'].includes(character.edition)) && <datalist id="mummy-advancement-options">
        {(group === 'utterance' ? mummyUtterances[character.edition === 'mummy1' ? 'mummy1' : 'mummy2'].map(entry => entry.name)
          : character.edition === 'mummy1' ? Object.keys(firstMummySoulPowers) : Object.values(mummySoulAffinities).flat()).map(option => <option key={option} value={option} />)}
      </datalist>}
      {needsDetail && <label>{group === 'specialty' ? 'Nome da Especialidade' : group === 'tactic' ? 'Nome da Tática' : 'Nome do poder aprovado'}<input className={field} maxLength={4000}
        value={detail} list={group === 'endowment' || group === 'tactic' ? 'vigil-advancement-options' : group === 'legacy' || group === 'attainment' ? 'awakening-legacy-options' : group === 'embed' ? 'demon-advancement-options' : group === 'utterance' || group === 'affinity' && ['mummy1', 'mummy2'].includes(character.edition) ? 'mummy-advancement-options' : undefined} onChange={event => {
          const value = event.target.value;
          setDetail(value);
          if (group === 'legacy' && Object.hasOwn(awakeningLegacies, value)) setAffinity(awakeningLegacies[value]);
        }} required /></label>}
      {(mage || character.edition === 'requiem2') && group === 'power' && <label>{mage ? 'Tutor para exceder o limite sem treinamento' : 'Tutor e vitae, quando exigidos'}<input className={field} maxLength={4000}
        value={detail} onChange={event => setDetail(event.target.value)} /></label>}
      {['kreweAttribute', 'kreweMerit', 'kreweRitual'].includes(group) && <label>Parcela em Experiências da Krewe<input className={field}
        type="number" min={0} max={10} value={kreweShare} onChange={event => setKreweShare(Number(event.target.value))} /></label>}
      {geist && group === 'potency' && <label>Parcela em Experiências de Sinergia<input className={field}
        type="number" min={0} max={5} value={synergy} onChange={event => setSynergy(Number(event.target.value))} /></label>}
      {usesArcane && (group === 'power' || group === 'potency' || ['legacy', 'attainment'].includes(group) && method === 'Tutela') && <label>Parcela em Experiências Arcanas<input className={field}
        type="number" min="0" max={group === 'potency' ? 5 : group === 'power' ? 4 : 1} value={arcaneShare} onChange={event => setArcaneShare(Number(event.target.value))} /></label>}
      {['legacy', 'attainment'].includes(group) && <label>Método<select className={field} value={method} onChange={event => setMethod(event.target.value)}>
        {(group === 'legacy' ? ['Tutela', 'Fundação', 'Demonomicom', 'Estudo de alma'] : ['Tutela', 'Desenvolvimento próprio']).map(name => <option key={name}>{name}</option>)}
      </select></label>}
      {group === 'affinity' && character.edition === 'mummy1' && <label>Condição da Afinidade<select className={field} value={method === 'Tutela' ? '' : method} onChange={event => setMethod(event.target.value)}>
        <option value="">Escolha comum</option>{!canonicalMummyAffinity && <option>Favorecida</option>}<option>Pelo Destino</option>{!canonicalMummyAffinity && <option>Favorecida, pelo Destino</option>}
      </select></label>}
      {group === 'legacy' && <label>Arcano Regente do Legado<select className={field} value={affinity} required onChange={event => setAffinity(event.target.value)}>
        <option value="">Escolha</option>{mageArcana.map(name => <option key={name}>{name}</option>)}
      </select></label>}
      {character.edition === 'vigil2' && name === 'Treinamento Profissional' && targets[0] === 3 && <>
        <label>Terceira Habilidade profissional<select className={field} value={character.vigil.trainingSkills[2]} onChange={event =>
          update({ vigil: { ...character.vigil, trainingSkills: [...character.vigil.trainingSkills.slice(0, 2), event.target.value] } })}>
          <option value="">Escolha</option>{Object.values(skillGroups(character)).flat().filter(item => !character.vigil.trainingSkills.slice(0, 2).includes(item))
            .map(item => <option key={item} value={item}>{label(item)}</option>)}
        </select></label>
        {character.vigil.trainingSpecialties.map((specialty, index) => <div key={index}>
          <label>Habilidade da Especialidade {index + 1}<select className={field} value={specialty.skill} onChange={event =>
            update({ vigil: { ...character.vigil, trainingSpecialties: character.vigil.trainingSpecialties.map((record, at) =>
              at === index ? { ...record, skill: event.target.value } : record) } })}>
            <option value="">Escolha</option>{character.vigil.trainingSkills.filter(skill => skill && rating(character, 'skills', skill) > 0)
              .map(skill => <option key={skill} value={skill}>{label(skill)}</option>)}
          </select></label>
          <label>Especialidade profissional {index + 1}<input className={field} maxLength={4000} value={specialty.name} onChange={event =>
            update({ vigil: { ...character.vigil, trainingSpecialties: character.vigil.trainingSpecialties.map((record, at) =>
              at === index ? { ...record, name: event.target.value } : record) } })} /></label>
        </div>)}
      </>}
      {character.edition === 'vigil2' && name === 'Treinamento Profissional' && targets[0] === 4 &&
        <label>Habilidade que recebe o círculo gratuito<select className={field} value={character.vigil.trainingDot}
          onChange={event => update({ vigil: { ...character.vigil, trainingDot: event.target.value } })}>
          <option value="">Escolha</option>{character.vigil.trainingSkills.filter(skill => skill && rating(character, 'skills', skill) < 5)
            .map(skill => <option key={skill} value={skill}>{label(skill)}</option>)}
        </select></label>}
      {group === 'tactic' && <label>Custo aprovado em Experiência Prática<input className={field} type="number" min="1" max="100"
        value={approvedCost} onChange={event => setApprovedCost(Number(event.target.value))} required /></label>}
      {canUsePractical && <label><input type="checkbox" checked={purchasePractical} onChange={event => setPurchasePractical(event.target.checked)} /> Usar Experiência Prática</label>}
      {purchaseHint && <p>{purchaseHint}</p>}
      <button className={button} disabled={!purchase}>Comprar característica</button>
    </form>
    {error && <p role="alert">{error}</p>}
    {balances.history.length > 0 && <>
      <ol aria-label="Histórico de experiência">{balances.history.map((entry, index) =>
        <li key={index}>{entry.label} · {entry.points > 0 ? '+' : ''}{entry.points}{entry.beats ? entry.arcane ? ' Atos Arcanos' : entry.krewe ? ' Atos da Krewe' : entry.special && specialLabel ? ` Atos de ${specialLabel}` : ' Atos' : entry.arcane ? ` (${entry.arcane} arcanas)` : entry.practical ? ' prática' : ''}{!entry.beats && entry.krewe ? ` (${entry.krewe} da Krewe)` : ''}{entry.synergy ? ` (${entry.synergy} de Sinergia)` : ''}</li>)}</ol>
      <button type="button" className={button} onClick={() => write(experience.slice(0, -1))}>Desfazer último lançamento</button>
    </>}
  </details>;
}
