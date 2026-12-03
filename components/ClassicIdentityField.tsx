import React from 'react';
import { suggestClassicIdentity, type IdentitySetting } from '../lib/classicIdentity';
import { useI18n } from '../lib/i18n';
import { classicField } from './ClassicSheetUI';
import { Input } from './ui/Input';

export function ClassicIdentityField({ setting, kind, label, value, onChange, maxLength = 4000 }: {
  key?: React.Key;
  setting: IdentitySetting;
  kind: 'name' | 'concept';
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}) {
  const { locale } = useI18n();
  const generateLabel = locale === 'pt'
    ? kind === 'name' ? 'Gerar nome' : 'Gerar conceito'
    : kind === 'name' ? 'Generate name' : 'Generate concept';
  return <Input label={label} className={classicField} value={value} maxLength={maxLength}
    onChange={event => onChange(event.target.value)} generateLabel={generateLabel}
    onGenerate={() => onChange(suggestClassicIdentity(setting, kind, locale, value))} />;
}
