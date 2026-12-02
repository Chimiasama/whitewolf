import React, { useId, useRef, useState } from 'react';

const searchKey = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

type Choice = string | { value: string; label: string; reference?: string; group?: string };

export function ClassicChoice({ label, value, options, onChange, help, fieldReference, placeholder = 'Escolha',
  custom = false, disabled = false }: {
  key?: string | number; label: string; value: string; options: readonly Choice[]; onChange: (value: string) => void;
  help: (name: string) => React.ReactNode; fieldReference?: string; placeholder?: string; custom?: boolean; disabled?: boolean;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editingCustom, setEditingCustom] = useState(false);
  const choices = options.map(option => typeof option === 'string' ? { value: option, label: option } : option);
  const searchable = choices.length >= 8;
  const search = searchKey(query.trim());
  const visible = searchable && search ? choices.filter(option => searchKey(`${option.label} ${option.group ?? ''} ${option.reference ?? ''}`).includes(search)) : choices;
  const selected = choices.find(option => option.value === value);
  const expanded = open && !disabled;

  function close() {
    setOpen(false);
    setQuery('');
    trigger.current?.focus();
  }

  return <div className="classic-choice" onKeyDown={event => {
    if (!expanded || event.key !== 'Escape') return;
    event.stopPropagation();
    close();
  }}>
    <div className="classic-choice-heading">
      <span id={`${id}-label`}>{label}</span>
      {fieldReference && help(fieldReference)}
    </div>
    <div className="classic-choice-trigger">
      <button type="button" ref={trigger} aria-labelledby={`${id}-label`} aria-describedby={`${id}-value`}
        aria-expanded={expanded} aria-controls={expanded ? id : undefined} disabled={disabled} className="classic-field"
        onClick={() => { setOpen(!expanded); setQuery(''); setEditingCustom(custom && !!value && !selected); }}>
        <span id={`${id}-value`}>{selected?.label ?? (value || placeholder)}</span><span aria-hidden="true">⌄</span>
      </button>
      {!expanded && selected?.value && help(selected.reference ?? selected.value)}
    </div>
    {expanded && <div className="classic-choice-drawer" id={id} role="group" aria-label={`Opções de ${label}`}>
      {searchable && <div className="classic-choice-search">
        <input type="search" className="classic-field" aria-label={`Buscar opções de ${label}`}
          placeholder="Buscar opção" value={query} onChange={event => setQuery(event.target.value)} />
      </div>}
      {visible.length === 0 && <p role="status" className="classic-choice-search">Nenhuma opção encontrada.</p>}
      <ul>
        {visible.map((option, index) => <li key={option.value}>
          {option.group && option.group !== visible[index - 1]?.group && <p className="classic-choice-group">{option.group}</p>}
          <div className="classic-choice-row">
            <button type="button" aria-pressed={value === option.value} onClick={() => { onChange(option.value); close(); }}>
              {option.label}
              {value === option.value && <span aria-hidden="true">✓</span>}
            </button>
            {option.value && help(option.reference ?? option.value)}
          </div>
        </li>)}
      </ul>
      {custom && <div className="classic-choice-custom">
        {editingCustom ? <label>Texto personalizado
          <input autoFocus className="classic-field" maxLength={4000} value={selected ? '' : value} onChange={event => onChange(event.target.value)} />
        </label> : <button type="button" className="classic-button" onClick={() => setEditingCustom(true)}>Usar texto personalizado</button>}
        {editingCustom && <button type="button" className="classic-button" onClick={close}>Concluir</button>}
      </div>}
    </div>}
  </div>;
}
