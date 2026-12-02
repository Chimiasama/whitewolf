import React from 'react';
import excerpts from '../data/w5RiteExcerpts.json' with { type: 'json' };
import translations from '../data/w5RitePortuguese';
import { useI18n } from '../lib/i18n';

export function W5RiteReference({ id }: { id: string }) {
  const { locale } = useI18n();
  const entry = (excerpts as Record<string, { line: number; text: string }>)[id];
  if (!entry) return null;
  const portuguese = locale === 'pt';
  const [description, pool, system] = translations[id.slice('w5-rite-'.length)];
  const sourceUrl = `https://github.com/Chimiasama/whitewolf/blob/main/docs/Werewolf5ed#L${entry.line}`;
  return <div lang={portuguese ? 'pt-BR' : 'en'} className="space-y-3">
    {portuguese ? <>
      <p>{description}</p>
      {pool && <p><strong>Parada</strong> · {pool}</p>}
      {system && <p><strong>Sistema</strong> · {system}</p>}
    </> : entry.text.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    <a className="underline" href={sourceUrl} target="_blank" rel="noreferrer">{portuguese ? 'Abrir trecho do livro em inglês' : 'Open book passage'}</a>
  </div>;
}
