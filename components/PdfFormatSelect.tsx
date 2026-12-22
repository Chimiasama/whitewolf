import React from 'react';
import type { PdfRatingFormat } from '../lib/characterPdf';

export function PdfFormatSelect({ value, onChange, disabled }: {
  value: PdfRatingFormat;
  onChange: (value: PdfRatingFormat) => void;
  disabled?: boolean;
  locale?: 'pt';
}) {
  return <label className="inline-flex min-h-11 flex-wrap items-center gap-x-2 text-sm">
    Graduação no PDF
    <select className="min-h-11 rounded border border-gray-600 bg-gray-950 px-2 text-gray-100"
      value={value} disabled={disabled} onChange={event => onChange(event.target.value === 'numeric' ? 'numeric' : 'dots')}>
      <option value="dots">Clássica (bolinhas)</option>
      <option value="numeric">Numérica</option>
    </select>
  </label>;
}
