import React from 'react';
import { useI18n } from '../lib/i18n';
import { classicField } from './ClassicSheetUI';
import { Input } from './ui/Input';

const exampleHeading = /\b(?:Especialidades(?: Sugeridas)?|Especializaç(?:ões|ão)(?: Sugeridas?)?|Specialt(?:ies|y)(?: Examples)?)\s*:\s*/i;

function examplesFrom(text: string) {
  const heading = exampleHeading.exec(text);
  if (!heading) return [];
  const list = text.slice(heading.index + heading[0].length)
    .split(/\n\s*\n|\s+(?:Possuíd[oa] por|Possessed by|Sistema|System|Fraco|Amador|Novato):|\s+[•·]{1,5}(?:\s|$)/i)[0]
    .replace(/\s+/g, ' ').trim().split(/\.(?=\s+[A-ZÀ-Ú][a-zà-ú]+\s+[a-zà-ú]+\s+[a-zà-ú]+\s)/)[0];
  return list.split(/[,;]\s*|\s+(?:e|ou|and|or)\s+(?=[^,;]*$)|\.\s+(?=[A-ZÀ-Ú])/i)
    .map(value => value.trim().replace(/[.]+$/, ''))
    .filter(value => value.length > 1 && value.length <= 55);
}

export function ClassicSpecialtyField({ trait, value, onChange, bookText = '', locale: preferredLocale }: {
  key?: React.Key;
  trait: string;
  value: string;
  onChange: (value: string) => void;
  bookText?: string;
  locale?: 'pt' | 'en';
}) {
  const i18n = useI18n();
  const locale = preferredLocale ?? i18n.locale;
  const examples = [...new Set(examplesFrom(bookText))];
  const label = locale === 'pt' ? `Especialização de ${trait}` : `Specialty for ${trait}`;
  const generateLabel = locale === 'pt' ? 'Sortear exemplo' : 'Random example';
  return <div className="min-w-0 space-y-1">
    <Input label={label} className={`${classicField} italic`} maxLength={4000} value={value}
      onChange={event => onChange(event.target.value)} generateLabel={generateLabel}
      onGenerate={examples.length > 1 ? () => {
        const candidates = examples.filter(name => name !== value);
        onChange(candidates[Math.floor(Math.random() * candidates.length)]);
      } : undefined} />
    {examples.length > 0 && <select className={classicField} aria-label={locale === 'pt' ? `Exemplos para ${trait}` : `Examples for ${trait}`}
      value="" onChange={event => { if (event.target.value) onChange(event.target.value); }}>
      <option value="">{locale === 'pt' ? 'Escolher exemplo do livro' : 'Choose a book example'}</option>
      {examples.map(name => <option key={name} value={name}>{name}</option>)}
    </select>}
  </div>;
}
