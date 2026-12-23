import { vigilCatalogEndowments, vigilTactics } from '../data/vigilCatalog';
import React from 'react';
import { meritBudget, rating, skillGroups, spentMerits, vigilStatusCost, type OtherCharacter } from '../lib/otherClassic';
import { scalableVigilEndowments, isVigil, professions, slasherTraits, undertakingOf, undertakings, vigilExperienceProfiles, vigilOrganizations, type VigilTraits } from '../lib/vigil';

export function VigilTemplate({ character, update, field, label, help }: {
  character: OtherCharacter; update: (patch: Partial<OtherCharacter>) => void; field: string;
  label: (name: string) => string; help: (name: string) => React.ReactNode;
}) {
  const { edition, vigil: v } = character;
  if (!isVigil(edition)) return null;
  const set = (patch: Partial<VigilTraits>) => update({ vigil: { ...v, ...patch } });
  const options = (names: string[]) => names.map(name => <option key={name} value={name}>{label(name)}</option>);
  const available = meritBudget(character) - spentMerits(character);
  const training = character.merits['Treinamento Profissional'] ?? 0;
  const trained = v.trainingSkills.slice(0, training >= 3 ? 3 : 2);
  const skills = Object.values(skillGroups(character)).flat();
  const undertaking = undertakingOf(v.undertaking);
  function selectAttribute(attribute: string, next = v.undertaking) {
    const entry = undertakingOf(next);
    const attributes = { ...character.attributes };
    const merits = { ...character.merits };
    if (['Incomum', 'Mutante'].includes(next)) delete merits['Senso de Direção'];
    if (entry?.attributes.includes(attribute)) attributes[attribute] = Math.min(attributes[attribute] ?? 0, entry.prior ? 0 : 1);
    update({ attributes, merits, vigil: { ...v, undertaking: next, attribute, skills: next === v.undertaking ? v.skills : [] } });
  }

  return <section className="classic-group space-y-3">
    <h3>{edition === 'slasher' ? 'Modelo Slasher' : 'Modelo de caçador'} {help('Criação de personagem')}</h3>
    {edition === 'slasher' ? <>
      <label>Papel na crônica<select className={field} value={v.role} onChange={event => set({ role: event.target.value })}>
        {options(['Personagem de jogador','Antagonista','Coadjuvante'])}</select></label>
      <label>Senda<select aria-label="Senda" className={field} value={v.undertaking} onChange={event => {
        const name = event.target.value;
        const entry = undertakingOf(name);
        selectAttribute(entry?.attributes.length === 1 ? entry.attributes[0] : '', name);
      }}><option value="">Escolha</option>{Object.keys(undertakings).map(name => <option key={name} value={name}>{name} · {undertakings[name].prior ? 'Flagelo' : 'Retalhador'}</option>)}</select></label>
      {undertaking && <>
        {help(v.undertaking)}
        <label>Atributo característico · {undertaking.prior ? 5 : 4} pontos iniciais<select className={field} value={v.attribute} onChange={event => selectAttribute(event.target.value)}>
          <option value="">Escolha</option>{options(undertaking.attributes)}</select></label>
        <fieldset><legend>Escolha duas Habilidades da Senda</legend>
          {undertaking.skills.map(skill => <label key={skill} className="flex gap-2">
            <input type="checkbox" checked={v.skills.includes(skill)} disabled={!v.skills.includes(skill) && v.skills.length >= 2}
              onChange={event => set({ skills: event.target.checked ? [...v.skills, skill] : v.skills.filter(name => name !== skill) })} />
            {label(skill)}
          </label>)}
        </fieldset>
        <ul>{slasherTraits(v.undertaking).map(item => <li key={item}>{item} {help(item)}</li>)}</ul>
        {['Incomum', 'Mutante'].includes(v.undertaking) && <p>Senso de Direção • gratuito</p>}
      </>}
      <label>Moralidade inicial<select className={field} value={v.morality} onChange={event => set({ morality: Number(event.target.value) })}>
        {[0,1,2,3,4].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Profissão anterior, se houver<input className={field} value={v.pastProfession} maxLength={4000} onChange={event => set({ pastProfession: event.target.value })} /></label>
      <label>Sinal ou Perturbação, se houver<input className={field} value={v.tell} maxLength={4000} onChange={event => set({ tell: event.target.value })} /></label>
    </> : <>
      <label>Patamar<select className={field} value={v.tier} onChange={event => {
        const tier = Number(event.target.value);
        set({ tier, organization: '', status: tier > 1 && edition === 'vigil2' ? 1 : 0, endowments: ['', ''] });
      }}>
        <option value="1">1 · Célula independente</option><option value="2">2 · Pacto</option><option value="3">3 · Conspiração</option>
      </select></label>
      {v.tier > 1 && <>
        <label>{v.tier === 2 ? 'Pacto' : 'Conspiração'}<input className={field} list="vigil-organizations" value={v.organization} maxLength={4000}
          onChange={event => set({ organization: event.target.value, endowments: ['', ''] })} />
          <datalist id="vigil-organizations">{options(vigilOrganizations(edition, v.tier))}</datalist></label>
        <label>Status na organização<select className={field} value={v.status} onChange={event => set({ status: Number(event.target.value) })}>
          {[0,1,2,3,4,5].filter(value => value >= Number(edition === 'vigil2') && vigilStatusCost(character, value) <= vigilStatusCost(character) + available).map(value => <option key={value}>{value}</option>)}
        </select></label>
      </>}
      {edition === 'vigil1' ? <>
        <label>Experiência de partida da crônica<select className={field} value={v.experienceProfile} onChange={event => set({ experienceProfile: Number(event.target.value) })}>
          {vigilExperienceProfiles.map((profile, index) => <option key={profile.name} value={index}>{profile.name} · {profile.experience} XP e {profile.practical} XP prática</option>)}
        </select></label>
        <label>Moralidade inicial<select className={field} value={v.morality} onChange={event => set({ morality: Number(event.target.value) })}>
          <option value="7">7 · padrão</option><option value="6">6 · +5 XP com autorização do Narrador</option><option value="5">5 · +10 XP com autorização do Narrador</option>
        </select></label>
        <label>Profissão<select className={field} value={v.profession} onChange={event => set({ profession: event.target.value, specialtySkill: '', specialty: '' })}>
          <option value="">Escolha</option>{options(Object.keys(professions))}</select></label>
        {v.profession && Object.hasOwn(professions, v.profession) && <>
          <label>Habilidade da Profissão<select className={field} value={v.specialtySkill} onChange={event => set({ specialtySkill: event.target.value, specialty: '' })}>
            <option value="">Escolha</option>{options(professions[v.profession])}</select></label>
          <label>Especialidade gratuita da Profissão<input className={field} value={v.specialty} maxLength={4000} onChange={event => set({ specialty: event.target.value })} /></label>
        </>}
      </> : <>
        <label>Área de Treinamento Profissional<input className={field} value={v.profession} maxLength={4000} onChange={event => set({ profession: event.target.value })} /></label>
        <p>Treinamento Profissional · {training} {help('Treinamento Profissional')}</p>
        {trained.map((value, index) => <label key={index}>Habilidade profissional {index + 1}<select className={field} value={value} onChange={event => {
          const trainingSkills = v.trainingSkills.map((item, at) => index === at ? event.target.value : item);
          set({ trainingSkills, trainingDot: trainingSkills.includes(v.trainingDot) ? v.trainingDot : '',
            trainingSpecialties: v.trainingSpecialties.map(item => trainingSkills.includes(item.skill) ? item : {skill: '', name: ''}) });
        }}><option value="">Escolha</option>{options(skills.filter(name => name === value || !trained.includes(name)))}</select></label>)}
        {training >= 3 && v.trainingSpecialties.map((item, index) => <div key={index}>
          <label>Habilidade da especialidade profissional {index + 1}<select className={field} value={item.skill} onChange={event =>
            set({ trainingSpecialties: v.trainingSpecialties.map((other, at) => at === index ? { ...other, skill: event.target.value } : other) })}>
            <option value="">Escolha</option>{options(trained.filter(name => name && rating(character, 'skills', name)))}
          </select></label>
          <label>Especialidade profissional {index + 1}<input className={field} value={item.name} maxLength={4000} onChange={event =>
            set({ trainingSpecialties: v.trainingSpecialties.map((other, at) => at === index ? { ...other, name: event.target.value } : other) })} /></label>
        </div>)}
        {training >= 4 && <label>Ponto gratuito de Habilidade<select className={field} value={v.trainingDot} onChange={event => set({ trainingDot: event.target.value })}>
          <option value="">Escolha</option>{options(trained.filter(name => name && (character.skills[name] ?? 0) < 5))}
        </select></label>}
        <label>Pedra de Toque<input className={field} value={character.touchstone} maxLength={4000} onChange={event => update({ touchstone: event.target.value })} /></label>
        <datalist id="vigil-tactics">{vigilTactics[edition].map(name => <option key={name} value={name} />)}</datalist>
        <datalist id="vigil-endowments">{vigilCatalogEndowments(edition, v.organization).map(name => <option key={name} value={name} />)}</datalist>
        {v.tactics.map((value, index) => <label key={index}>Tática favorecida da célula {index+1}<input className={field} list="vigil-tactics" value={value} maxLength={4000}
          onChange={event => set({ tactics: v.tactics.map((item, at) => index === at ? event.target.value : item) })} /></label>)}
        {v.tier === 3 && edition === 'vigil2' && scalableVigilEndowments[v.organization] && <details className="classic-group">
          <summary>{scalableVigilEndowments[v.organization]} · opções do livro</summary>
          <ul>{vigilCatalogEndowments(edition, v.organization).map(name => <li key={name}>{name} {help(name)}</li>)}</ul>
        </details>}
        {v.tier === 3 && (edition === 'vigil2' && scalableVigilEndowments[v.organization] ? [] : v.endowments).map((value, index) => <label key={index}>Dom da conspiração {index+1}<input className={field} list="vigil-endowments" value={value} maxLength={4000}
          onChange={event => set({ endowments: v.endowments.map((item, at) => index === at ? event.target.value : item) })} /></label>)}
      </>}
    </>}
  </section>;
}
