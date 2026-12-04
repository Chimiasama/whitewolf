import React, { useRef, useState } from 'react';
import type { Character } from '../types';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { useI18n } from '../lib/i18n';
import { PdfFormatSelect } from './PdfFormatSelect';

export function PdfButton({ character, label = 'Salvar PDF' }: { character: Character; label?: string }) {
  const { t, locale } = useI18n();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [format, setFormat] = useState<PdfRatingFormat>('dots');
  const lock = useRef(false);

  async function exportPdf() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setStatus('');
    try {
      const { exportCharacterPdf } = await import('../lib/characterPdf');
      const result = await exportCharacterPdf(character, t, locale, format);
      setStatus(result.warnings.join(' ') || `PDF gerado: ${result.pages} páginas.`);
    } catch (error) {
      setStatus(`Não foi possível exportar o PDF. ${error instanceof Error ? error.message : 'Tente novamente.'}`);
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }

  return <span className="inline-flex min-w-0 flex-col gap-1">
    <PdfFormatSelect value={format} onChange={setFormat} disabled={busy} />
    <button type="button" disabled={busy} className="min-h-11 rounded border border-gray-600 px-4 py-2 disabled:opacity-40" onClick={exportPdf}>
      {busy ? 'Gerando PDF…' : label}
    </button>
    {status && <span role="status" className="text-xs text-gray-300 break-words">{status}</span>}
  </span>;
}
