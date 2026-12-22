import React, { useState } from 'react';
import { suggestClassicIdentity, type IdentityField, type IdentitySetting } from '../lib/classicIdentity';
import { classicButton, classicField } from './ClassicSheetUI';
import { Input, TextArea } from './ui/Input';

export function ClassicIdentityField({ setting, kind, label, value, onChange, maxLength = 4000, multiline = false, help }: {
  key?: React.Key;
  setting: IdentitySetting;
  kind: IdentityField;
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  multiline?: boolean;
  help?: React.ReactNode;
}) {
  const [suggestion, setSuggestion] = useState('');
  const quick = kind === 'name' || kind === 'concept';
  const generateLabel = quick
    ? `Gerar ${kind === 'name' ? 'nome' : 'conceito'}`
    : `Sugerir ${label.split(' · ')[0].toLocaleLowerCase('pt-BR')}`;
  function generate() {
    const idea = suggestClassicIdentity(setting, kind, 'pt', suggestion || value).slice(0, maxLength);
    if (quick && !suggestion && !value) onChange(idea);
    else setSuggestion(idea);
  }
  const Editor = multiline ? TextArea : Input;
  return <div className="min-w-0">
    <Editor label={label} className={classicField} value={value} maxLength={maxLength}
      onChange={event => { setSuggestion(''); onChange(event.target.value); }}
      generateLabel={generateLabel} onGenerate={generate} />
    {help}
    {suggestion && <div className="mt-2 rounded border border-current/20 p-2">
      <p role="status" className="whitespace-pre-wrap break-words">{suggestion}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={classicButton} onClick={() => { onChange(suggestion); setSuggestion(''); }}>
          Usar sugestão
        </button>
        <button type="button" className={classicButton} onClick={() => setSuggestion('')}>
          Fechar sugestão
        </button>
      </div>
    </div>}
  </div>;
}
