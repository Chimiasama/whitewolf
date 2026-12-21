import { firstMummyJudge, firstMummyJudges } from '../data/mummyJudges';
import { firstMummySoulPowers, mummySoulAffinities, mummyUtterances } from '../data/mummyPowers';
import { demonCatalogEntry } from '../data/demonCatalog';
import React from 'react';
import { ClassicRating, classicButton } from './ClassicSheetUI';
import { attributeGroups, meritRequirement, mummyExperienceBase, mummyExperienceSpent, requiemMerits, skillGroups, type OtherCharacter } from '../lib/otherClassic';
import {
  firstMummyJudgeGrant, selectFirstMummyJudge, demonAgendas, demonExamples, demonFormGroups, demonFormSlots, demonIncarnations, demonPowerKinds, mummyDecree, mummyDecrees,
  mummyGuild, mummyGuildAffinity1, mummySecondaryProfiles, mummyGuilds, mummyJudges, mummyUtteranceCount, mummyExperienceBudget, mummyExperienceGroups, mummyExperiencePrice, pillarCost, pillars, type ImmortalTraits, type MummyExperienceGroup,
} from '../lib/immortalTemplates';

export function ImmortalTemplate({ character, update, field, label, help, meritLeft }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  label: (name: string) => string; help: (name: string) => React.ReactNode; meritLeft: number;
}) {
  const { edition, immortal: t } = character;
  const [experienceGroup, setExperienceGroup] = React.useState<MummyExperienceGroup>('attributes');
  const change = (patch: Partial<ImmortalTraits>) => update({ immortal: { ...t, ...patch } });
  const input = (name: string, value: string, set: (value: string) => void, suggestions?: string[]) => <label className="block">
    {name}<input aria-label={name} className={field} maxLength={4000} value={value} list={suggestions ? 'immortal-' + name.replace(/\s/g,'-') : undefined}
      onChange={event => set(event.target.value)} />
    {suggestions && <datalist id={'immortal-' + name.replace(/\s/g,'-')}>{suggestions.map(option => <option key={option} value={option} />)}</datalist>}
  </label>;
  const select = (name: string, value: string, choices: readonly string[], set: (value: string) => void) => <label className="block">
    {name}<select aria-label={name} className={field} value={value} onChange={event => set(event.target.value)}>
      <option value="">Escolha</option>{choices.map(item => <option key={item} value={item}>{label(item)}</option>)}
    </select>
  </label>;
  if (edition === 'demon') {
    const embeds = t.powers.filter(item => item.name.trim() && item.kind && item.kind !== 'Exploração').map(item => item.name);
    const skills = Object.values(skillGroups(character)).flat().filter(name => character.skills[name] > 0);
    return <div className="space-y-3">
      <fieldset className="classic-group space-y-3">
        <legend>Modelo Demônio {help('Criação de personagem')}</legend>
        {select('Encarnação', t.incarnation, Object.keys(demonIncarnations), incarnation => change({ incarnation }))}{help(t.incarnation)}
        {select('Agenda', t.agenda, demonAgendas, agenda => change({ agenda, secondAgenda: agenda === t.secondAgenda ? '' : t.secondAgenda }))}{help(t.agenda)}
        {!!character.merits['Múltiplas Agendas'] && select('Segunda Agenda', t.secondAgenda, demonAgendas.filter(name => name !== t.agenda), secondAgenda => change({ secondAgenda }))}
        <label>Primum<select aria-label="Primum" className={field} value={t.primum} onChange={event => {
          const primum = Number(event.target.value);
          change({ primum, covers: t.covers.slice(0,primum),
            coverMerits: Object.fromEntries(Object.entries(t.coverMerits).filter(([, cover]) => cover <= primum)),
            activeCover: t.activeCover <= primum ? t.activeCover : 0 });

        }}>{[1,2,3,4].filter(level => level <= t.primum || (level - t.primum) * 3 <= meritLeft)
          .map(level => <option key={level} value={level}>{level} · {(level - 1) * 3} pontos de Vantagem</option>)}</select></label>
        {t.covers.map((value, index) => <div key={index} className="flex items-end gap-2">
          {input(`Cobertura ${index + 1}`, value, name => change({ covers: t.covers.map((item, at) => at === index ? name : item) }))}
          {index > 0 && <button type="button" className={classicButton} onClick={() => change({ covers: t.covers.filter((_, at) => at !== index),
            coverMerits: Object.fromEntries(Object.entries(t.coverMerits).filter(([, cover]) => cover !== index + 1)
              .map(([name, cover]) => [name, cover > index + 1 ? cover - 1 : cover])),
            activeCover: t.activeCover === index + 1 ? 0 : t.activeCover > index + 1 ? t.activeCover - 1 : t.activeCover,
          })}>Remover</button>}
        </div>)}
        <button type="button" className={classicButton} disabled={meritLeft < 1 || t.covers.length >= t.primum}
          onClick={() => change({ covers: [...t.covers, ''] })}>Comprar Cobertura adicional · 1 ponto</button>
        {select('Habilidade da Especialidade de Cobertura', t.coverSpecialty.skill, skills, skill => change({ coverSpecialty: { ...t.coverSpecialty, skill } }))}
        {input('Especialidade que ameaça a Cobertura', t.coverSpecialty.name, name => change({ coverSpecialty: { ...t.coverSpecialty, name } }))}
        <label>Comprometimentos iniciais {help('Comprometimentos')}<textarea className={field} maxLength={4000} value={t.compromises} onChange={event => change({ compromises: event.target.value })} /></label>
      </fieldset>
      <fieldset className="classic-group space-y-2">
        <legend>Embutidos e Explorações {help('Embutidos e Explorações')}</legend>
        {t.powers.map((power, index) => {
          const set = (patch: Partial<typeof power>) => change({ powers: t.powers.map((item, at) => at === index ? { ...item, ...patch } : item) });
          return <div key={index} className="grid gap-2 sm:grid-cols-2">
            {select(`Categoria do poder ${index+1}`, power.kind, demonPowerKinds, kind => set({ kind, name: '', prerequisite: '' }))}
            <div>{input(`Poder ${index+1}`, power.name, name => set({ name }), demonExamples[power.kind])}{help(power.name)}</div>
            {power.kind === 'Exploração' && !!demonCatalogEntry(power.name)?.prerequisites?.length &&
              <p>Embutidos sugeridos · {demonCatalogEntry(power.name)!.prerequisites!.join(', ')}. O Narrador pode aprovar outro.</p>}
            {power.kind === 'Exploração' && select(`Embutido pré-requisito ${index+1}`, power.prerequisite, embeds, prerequisite => set({ prerequisite }))}
          </div>;
        })}
        {select('Primeira Chave', t.firstKey, embeds, firstKey => change({ firstKey }))}
      </fieldset>
      <fieldset className="classic-group space-y-2">
        <legend>Forma demoníaca {help('Forma demoníaca')}</legend>
        {demonFormGroups.map((group, index) => <div key={group}>
          <h3>{group}</h3>
          {t.form[index].slice(0,demonFormSlots(t.primum)[index]).map((value, at) => <div key={at}>
            {input(`${group} · ${at+1}`, value, name => change({ form: t.form.map((items, i) => i === index ? items.map((item, offset) => offset === at ? name : item) : items) }), demonExamples[group])}
            {help(value)}
          </div>)}
        </div>)}
      </fieldset>
    </div>;
  }
  const profile = mummySecondaryProfiles[t.secondaryProfile];
  const profileSelect = edition === 'mummy2' && <label>Modelo de personagem<select className={field} value={t.secondaryProfile} onChange={event => {
    const secondaryProfile = event.target.value;
    const merits = { ...character.merits };
    if (secondaryProfile) {
      delete merits.Culto;
      delete merits.Tumba;
    } else {
      merits.Culto = 1;
      merits.Tumba = 1;
    }
    update({ merits, immortal: { ...t, secondaryProfile, sekhem: secondaryProfile ? 1 : 10, favored: '',
      experience: { attributes: {}, skills: {}, merits: {}, pillars: {} } } });
  }}><option value="">Ressurgido</option>{Object.keys(mummySecondaryProfiles).map(name => <option key={name}>{name}</option>)}</select></label>;
  if (profile) return <section className="classic-group space-y-2">
    {profileSelect}
    {profile.favored && <p>{profile.favored} +1 · Potência dos Eternos 1 · Sekhem inicial 1</p>}
    {profile.favored && input('Maldição ou rito de imortalidade', t.curse, curse => change({ curse }))}
    {input('Arisen patrono', t.patron, patron => change({ patron }))}
    {t.secondaryProfile === 'Sadikh' && <label>Sekhem do patrono<select className={field} value={t.patronSekhem}
      onChange={event => change({ patronSekhem: Number(event.target.value) })}>
      {Array.from({ length: 11 }, (_, index) => <option key={index}>{index}</option>)}</select></label>}
    <ul>{profile.aspects.map(name => <li key={name}>{name}</li>)}</ul>
  </section>;
  const first = edition === 'mummy1', decree = mummyDecree(t.decree), guild = mummyGuild(t.guild);
  const spent = Object.values(t.pillars).reduce((sum, dots) => sum + pillarCost(edition,dots),0);
  const judgeGrant = first ? firstMummyJudgeGrant(t) : '';
  const judge = first ? firstMummyJudge(t.judge) : undefined;
  const budget = 9 + (first ? t.pillarExtra : 0);
  const affinities = first ? [1,2] : [0,1,2];
  const meritCatalog = requiemMerits(edition);
  const xpOptions = {
    attributes: Object.values(attributeGroups(character)).flat(), skills: Object.values(skillGroups(character)).flat(),
    merits: Object.keys(meritCatalog), pillars,
  };
  const xpLabel = { attributes:'Atributos', skills:'Habilidades', merits:'Vantagens', pillars:'Pilares' };
  const xpLeft = mummyExperienceBudget(edition) - mummyExperienceSpent(character);
  return <div className="space-y-3">
    <fieldset className="classic-group space-y-2">
      <legend>Modelo Ressurgido {help('Criação de personagem')}</legend>
      {profileSelect}
      {first ? <label>Juiz<select aria-label="Juiz" className={field} value={t.judge}
        onChange={event => change(selectFirstMummyJudge(t, event.target.value, 1 + Math.floor(Math.random() * 10)))}>
        <option value="">A cargo do Narrador</option>
        {t.judge && !judge && <option value={t.judge}>{t.judge}</option>}
        {Object.keys(firstMummyJudges).map(name => <option key={name}>{name}</option>)}
      </select>{help(t.judge)}</label> : <>{input('Juiz', t.judge, value => change({ judge: value }), mummyJudges)}{help(t.judge)}</>}
      {select('Decreto', t.decree, Object.keys(mummyDecrees).filter(name =>
        !first || (!judge?.pillar && t.judge !== 'Arem-Abfu') || name === t.decree),
      decree => change({ decree, favored: '' }))}{help(t.decree)}
      {select('Guilda', t.guild, Object.keys(mummyGuilds), guild => change({ guild, affinities: ['', ...t.affinities.slice(1)] }))}{help(t.guild)}
      {guild && <p>Receptáculo: {guild.vessel}</p>}
      {select('Atributo favorecido', t.favored, decree?.attributes ?? [], favored => change({ favored }))}
      {!first && <>
        {input('Pedra de Toque', character.touchstone, touchstone => update({ touchstone }))}
        <label>Sekhem ao despertar<select className={field} value={t.sekhem} onChange={event => change({ sekhem: Number(event.target.value) })}>
          <option value={10}>10 · Descida regular</option><option value={9}>9 · Invocação insatisfatória</option><option value={8}>8 · Despertar perturbado</option>
        </select></label>
      </>}
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Pilares {help('Pilares')}</legend>
      {first && <label>Pontos adicionais de Pilar<select className={field} value={t.pillarExtra} onChange={event => change({ pillarExtra: Number(event.target.value) })}>
        {[0,1,2].filter(points => points <= t.pillarExtra || (points - t.pillarExtra) * 3 <= meritLeft)
          .map(points => <option key={points} value={points}>{points} · {points * 3} pontos de Vantagem</option>)}
      </select></label>}
      <p>{spent} de {budget} gastos</p>
      {pillars.map(name => {
        const dots = t.pillars[name] ?? 0;
        const canAdd = dots < 5 && spent + pillarCost(edition,dots+1) - pillarCost(edition,dots) <= budget &&
          (!first || dots !== 4 || pillars.every(other => other === name || t.pillars[other]));
        const set = (value: number) => change({ pillars: { ...t.pillars, [name]: value } });
        return <ClassicRating key={name} name={name} value={dots} maximum={5} add={canAdd ? () => set(dots+1) : undefined} remove={dots > 0 ? () => set(dots-1) : undefined}/>;
      })}
    </fieldset>
    <fieldset className="classic-group space-y-2">
      <legend>Afinidades e Elocuções {help('Afinidades e Elocuções')}</legend>
      {first ? <p>Afinidade gratuita de Guilda: {guild ? mummyGuildAffinity1[t.guild] : 'escolha uma Guilda'}.</p> :
        <p>Afinidade gratuita de Decreto: {decree?.affinity || 'escolha um Decreto'}.</p>}
      {affinities.map(index => {
        const set = (value: string) => change({ affinities: t.affinities.map((item, at) => at === index ? value : item) });
        return <div key={index}>{first && index === 1 && judgeGrant ? <p>Afinidade do Juiz · {judgeGrant} {help(judgeGrant)}</p> : index === 0 ? select('Afinidade de Guilda', t.affinities[index], guild?.affinities ?? [], set)
          : input(index === 1 ? first ? 'Afinidade da Alma do Juiz e Decreto' : 'Afinidade da Alma do Pilar' : 'Outra Afinidade', t.affinities[index], set, first ? index === 1 ? judge?.affinities ?? Object.keys(firstMummySoulPowers)
            : Object.keys(firstMummySoulPowers).filter(name => name !== judgeGrant && name !== t.affinities[1]) : index === 1
            ? mummySoulAffinities[decree?.pillar ?? '']?.slice()
            : Object.entries(mummySoulAffinities).filter(([pillar]) => pillar === 'Todos' || (t.pillars[pillar] ?? 0) > 0)
              .flatMap(([, names]) => names))}
          {help(t.affinities[index])}</div>;
      })}
      {t.utterances.slice(0,mummyUtteranceCount(edition,t)).map((value,index) => <div key={index}>
        {input(`Elocução ${index+1}`,value,name => change({ utterances: t.utterances.map((item,at) => at === index ? name : item) }), mummyUtterances[first ? 'mummy1' : 'mummy2'].filter(entry => first || entry.name !== 'Sonhos dos Deuses Mortos').map(entry => entry.name))}{help(value)}
      </div>)}
      {!first && <p>Elocução inata: Sonhos dos Deuses Mortos.</p>}
    </fieldset>
    <details className="classic-group space-y-2">
      <summary>Experiência inicial {help('Experiência')}</summary>
      <p>{xpLeft} de {mummyExperienceBudget(edition)} disponíveis</p>
      <label>Traço a aumentar<select className={field} value={experienceGroup} onChange={event => setExperienceGroup(event.target.value as MummyExperienceGroup)}>
        {mummyExperienceGroups.map(group => <option key={group} value={group}>{xpLabel[group]}</option>)}
      </select></label>
      {xpOptions[experienceGroup].map(name => {
        const initial = mummyExperienceBase(character,experienceGroup,name);
        const owned = t.experience[experienceGroup][name] ?? 0;
        const value = initial + owned;
        const max = experienceGroup === 'attributes' && t.favored === name ? 6 : 5;
        const levels = experienceGroup === 'merits' ? meritCatalog[name] : undefined;
        const up = levels?.find(level => level > value) ?? value + 1;
        const down = levels ? [...levels].reverse().find(level => level < value && level >= initial) ?? initial : value - 1;
        const cost = Array.from({length: up-value}, (_, index) => mummyExperiencePrice(edition,experienceGroup,name,value + index + 1,t.decree)).reduce((sum, item) => sum + item,0);
        const set = (dots: number) => change({experience: {...t.experience,[experienceGroup]: {...t.experience[experienceGroup],[name]: dots}}});
        const allowed = experienceGroup !== 'merits' || (!!levels?.includes(up) && !meritRequirement(character,name));
        const pillarAllowed = !first || experienceGroup !== 'pillars' || up !== 5 || pillars.every(other => other === name || (t.pillars[other] ?? 0) + (t.experience.pillars[other] ?? 0) > 0);
        return <ClassicRating key={name} name={label(name) + ' · XP'} value={value} maximum={max}
          add={allowed && pillarAllowed && up <= max && cost <= xpLeft ? () => set(up - initial) : undefined}
          remove={owned > 0 ? () => set(down - initial) : undefined} />;
      })}
    </details>
  </div>;
}
