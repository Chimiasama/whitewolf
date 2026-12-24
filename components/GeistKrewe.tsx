import { vices, virtues } from '../lib/revisedTemplates';
import { ephemeralAttributes, ghostValues, kreweArchetypes, kreweIssues, newGhostCelebrant, newLivingCelebrant, type Krewe } from '../lib/geistKrewe';
import { classicButton as button, classicField as field } from './ClassicSheetUI';

export function GeistKrewe({ krewe, update }: { krewe: Krewe; update: (value: Krewe) => void }) {
  const change = (patch: Partial<Krewe>) => update({ ...krewe, ...patch });
  const text = (label: string, value: string, set: (value: string) => void) =>
    <label>{label}<input className={field} maxLength={4000} value={value} onChange={event => set(event.target.value)} /></label>;
  const points = (label: string, value: number, min: number, max: number, set: (value: number) => void) =>
    <label>{label}<select className={field} value={value} onChange={event => set(Number(event.target.value))}>
      {Array.from({ length: max - min + 1 }, (_, index) => <option key={index}>{min + index}</option>)}
    </select></label>;
  const replace = <T,>(values: T[], index: number, value: T) => values.map((entry, at) => at === index ? value : entry);
  const attributes = (values: number[], set: (value: number[]) => void) =>
    <div className="grid gap-2 sm:grid-cols-3">{ephemeralAttributes.map((name, index) => <div key={name}>
      {points(name, values[index], 1, 7, value => set(replace(values, index, value)))}
    </div>)}</div>;
  return <details className="classic-group space-y-3">
    <summary>Krewe e celebrantes</summary>
    <div className="grid gap-2 sm:grid-cols-2">
      {text('Nome da Krewe', krewe.name, name => change({ name }))}
      <label>Arquétipo da Krewe<select className={field} value={krewe.archetype} onChange={event => change({ archetype: event.target.value })}>
        <option value="">Escolha</option>{Object.keys(kreweArchetypes).map(name => <option key={name}>{name}</option>)}
      </select></label>
      {text('Virtude da Krewe', krewe.virtue, virtue => change({ virtue }))}
      {text('Credo', krewe.creed, creed => change({ creed }))}
      {krewe.doctrines.map((name, index) => <div key={index}>{text(`Doutrina ${index + 1}`, name,
        value => change({ doctrines: replace(krewe.doctrines, index, value) }))}</div>)}
      {text('Iniciação no Culto de Mistério', krewe.initiation, initiation => change({ initiation }))}
    </div>
    {attributes(krewe.attributes, values => change({ attributes: values }))}
    <p>Esoteria 1 · Congregação {5 + krewe.attributes[2]}</p>
    <p>Cerimônias · {['Conceder Regalia', ...(kreweArchetypes[krewe.archetype] ?? [])].join(', ')}</p>
    <p>Lugar Seguro 1 · {krewe.merits.reduce((sum, merit) => sum + merit.dots, 0)} de 7 círculos adicionais</p>
    {krewe.merits.map((merit, index) => <div key={index} className="grid gap-2 sm:grid-cols-3">
      {text('Vantagem de Krewe', merit.name, name => change({ merits: replace(krewe.merits, index, { ...merit, name }) }))}
      {points('Círculos', merit.dots, 1, 5, dots => change({ merits: replace(krewe.merits, index, { ...merit, dots }) }))}
      <button type="button" className={button} onClick={() => change({ merits: krewe.merits.filter((_, at) => at !== index) })}>Remover Vantagem</button>
    </div>)}
    <button type="button" className={button} disabled={krewe.merits.length >= 7}
      onClick={() => change({ merits: [...krewe.merits, { name: '', dots: 1 }] })}>Adicionar Vantagem da Krewe</button>
    {krewe.ghosts.map((ghost, index) => {
      const set = (patch: Partial<typeof ghost>) => change({ ghosts: replace(krewe.ghosts, index, { ...ghost, ...patch }) });
      return <fieldset className="classic-group space-y-2" key={index}>
        <legend>{ghost.name || 'Celebrante fantasma'}</legend>
        <div className="grid gap-2 sm:grid-cols-2">{([
          ['name', 'Nome do fantasma'], ['concept', 'Conceito'], ['remains', 'Restos mortais'],
          ['anchor', 'Segunda Âncora'], ['manifestation', 'Manifestação adicional'], ['ban', 'Interdição'], ['bane', 'Perdição'],
        ] as const).map(([key, label]) => <div key={key}>{text(label, ghost[key], value => set({ [key]: value }))}</div>)}
          {([['virtue', 'Virtude', virtues], ['vice', 'Vício', vices]] as const).map(([key, label, names]) => <label key={key}>{label}
            <select aria-label={label} className={field} value={ghost[key]} onChange={event => set({ [key]: event.target.value })}>
              <option value="">Escolha</option>{names.map(name => <option key={name}>{name}</option>)}
            </select></label>)}
          {points('Tamanho', ghost.size, 1, 10, size => set({ size }))}
          {ghost.influence.map((value, at) => <div key={at}>{points(`Influência da Âncora ${at + 1}`, value, 0, 2,
            dots => set({ influence: replace(ghost.influence, at, dots) }))}</div>)}
        </div>
        {attributes(ghost.attributes, values => set({ attributes: values }))}
        {ghost.aspirations.map((value, at) => <div key={at}>{text(`Aspiração ${at + 1}`, value, name => set({ aspirations: replace(ghost.aspirations, at, name) }))}</div>)}
        {ghost.numina.map((value, at) => <div key={at}>{text(`Numen ${at + 1}`, value, name => set({ numina: replace(ghost.numina, at, name) }))}</div>)}
        <p>{Object.entries(ghostValues(ghost)).map(([name, value]) => `${name} ${value}`).join(' · ')}</p>
        <button type="button" className={button} onClick={() => change({ ghosts: krewe.ghosts.filter((_, at) => at !== index) })}>Remover fantasma</button>
      </fieldset>;
    })}
    <button type="button" className={button} disabled={krewe.ghosts.length >= 20}
      onClick={() => change({ ghosts: [...krewe.ghosts, newGhostCelebrant()] })}>Adicionar fantasma</button>
    {krewe.living.map((member, index) => {
      const set = (patch: Partial<typeof member>) => change({ living: replace(krewe.living, index, { ...member, ...patch }) });
      return <fieldset className="classic-group grid gap-2 sm:grid-cols-2" key={index}>
        <legend>{member.name || 'Celebrante vivo'}</legend>
        {text('Nome do celebrante', member.name, name => set({ name }))}
        {text('Conceito do celebrante', member.concept, concept => set({ concept }))}
        {text('Aspiração do celebrante', member.aspiration, aspiration => set({ aspiration }))}
        {member.actions.map((value, at) => <div key={at}>{text(`Ação · ${5 - at} dados`, value, action => set({ actions: replace(member.actions, at, action) }))}</div>)}
        <button type="button" className={button} onClick={() => change({ living: krewe.living.filter((_, at) => at !== index) })}>Remover celebrante vivo</button>
      </fieldset>;
    })}
    <button type="button" className={button} disabled={krewe.living.length >= 20}
      onClick={() => change({ living: [...krewe.living, newLivingCelebrant()] })}>Adicionar celebrante vivo</button>
    {krewe.name && <ul>{kreweIssues(krewe).map(issue => <li key={issue}>{issue}</li>)}</ul>}
  </details>;
}
