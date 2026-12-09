import React from 'react';
import { useI18n } from '../lib/i18n';

import type { PdfRatingFormat } from '../lib/characterPdf';

export function PdfFormatSelect({ value, onChange, disabled, locale: preferredLocale }: {
  value: PdfRatingFormat;
  onChange: (value: PdfRatingFormat) => void;
  disabled?: boolean;
  locale?: 'pt' | 'en';
}) {
  const i18n = useI18n();
  const locale = preferredLocale ?? i18n.locale;
  return <label className="inline-flex min-h-11 flex-wrap items-center gap-x-2 text-sm">
    {locale === 'pt' ? 'Graduação no PDF' : 'PDF rating style'}
    <select className="min-h-11 rounded border border-gray-600 bg-gray-950 px-2 text-gray-100"
      value={value} disabled={disabled} onChange={event => onChange(event.target.value === 'numeric' ? 'numeric' : 'dots')}>
      <option value="dots">{locale === 'pt' ? 'Clássica (bolinhas)' : 'Classic (dots)'}</option>
      <option value="numeric">{locale === 'pt' ? 'Numérica' : 'Numeric'}</option>
    </select>
  </label>;
}
