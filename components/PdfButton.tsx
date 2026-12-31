import React, { useEffect, useRef, useState } from 'react';
import type { Character } from '../types';
import type { PdfRatingFormat } from '../lib/characterPdf';
import { THEME_LIST, useTheme, type ThemeId } from '../lib/theme';
import { useI18n } from '../lib/i18n';
import { PdfFormatSelect } from './PdfFormatSelect';

export function PdfButton({ character, label = 'Salvar PDF' }: { character: Character; label?: string }) {
  const { t, locale } = useI18n();
  const { resolved } = useTheme();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [format, setFormat] = useState<PdfRatingFormat>('dots');
  const [pdfTheme, setPdfTheme] = useState<ThemeId>(resolved);
  const lock = useRef(false);

  useEffect(() => {
    setPdfTheme(resolved);
  }, [resolved]);

  async function exportPdf() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setStatus('');
    try {
      const { exportCharacterPdf } = await import('../lib/characterPdf');
      const result = await exportCharacterPdf(character, t, locale, format, pdfTheme);
      setStatus(result.warnings.join(' ') || `PDF gerado: ${result.pages} páginas.`);
    } catch (error) {
      setStatus(`Não foi possível exportar o PDF. ${error instanceof Error ? error.message : 'Tente novamente.'}`);
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }

  return <span className="inline-flex min-w-0 flex-col gap-1.5">
    <PdfFormatSelect value={format} onChange={setFormat} disabled={busy} />
    <label className="block text-xs">
      <span className="block font-semibold uppercase tracking-wider opacity-80">Tema do PDF (A4)</span>
      <select
        aria-label="Tema do PDF"
        disabled={busy}
        className="mt-1 block w-full rounded border px-2.5 py-2 text-xs disabled:opacity-40"
        style={{ borderColor: 'var(--line)', background: 'var(--panel-deep)', color: 'var(--ink)' }}
        value={pdfTheme}
        onChange={(e) => setPdfTheme(e.target.value as ThemeId)}
      >
        {THEME_LIST.map((theme) => (
          <option key={theme.id} value={theme.id}>
            {theme.name} — {theme.subtitle}
          </option>
        ))}
      </select>
    </label>
    <button type="button" disabled={busy} className="min-h-11 rounded border border-gray-600 px-4 py-2 disabled:opacity-40" onClick={exportPdf}>
      {busy ? 'Gerando PDF…' : label}
    </button>
    {status && <span role="status" className="text-xs text-gray-300 break-words">{status}</span>}
  </span>;
}
