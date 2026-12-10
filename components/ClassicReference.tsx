import React from 'react';
import { ReferenceSections } from './ReferenceSections';
import { InfoModal } from './InfoModal';

export type ReferenceEntry = { title: string; text: string; details?: string[]; language?: 'en' | 'pt-BR'; source: string; sourceUrl?: string };

export function ReferenceButton({ title, open }: { title: string; open: () => void }) {
  return <button type="button" aria-label={`Consultar ${title}`} title={`Consultar ${title}`}
    className="reference-touch inline-flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-full border border-gray-600 text-sm text-gray-200 hover:bg-gray-700 focus-visible:ring-2 focus-visible:ring-red-400"
    onClick={open}><span aria-hidden="true" className="before:content-['?']" /></button>;
}

export function ReferenceDialog({ entry, onClose }: { entry: ReferenceEntry; onClose: () => void }) {
  return <InfoModal title={entry.title} onClose={onClose} showBookSources={false}>
    <div key={entry.title} lang={entry.language}><ReferenceSections text={entry.text} language={entry.language} /></div>
    {entry.details?.length > 0 && <ul className="mt-4 space-y-1 text-sm text-gray-300">
      {entry.details.map(item => <li key={item}>{item}</li>)}
    </ul>}
    <p className="mt-4 border-t border-gray-700 pt-3 text-sm text-gray-300">{entry.source}{entry.sourceUrl && <> · <a className="underline" href={entry.sourceUrl} target="_blank" rel="noreferrer">Abrir trecho do livro</a></>}</p>
  </InfoModal>;
}
