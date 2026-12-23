import React from 'react';
import { Character } from '../types';
import {
  CAERN_CATEGORY_LABELS,
  CaernTraitCategory,
  W5_CAERN_TRAIT_MAP,
  W5_CAERN_TRAITS,
  caernNextLevelXp,
} from '../data/w5CaernTraits';
import { HelpLabel } from './HelpLabel';

export const CAERN_FIELDS = {
  name: 'Nome do caern',
  location: 'Localização e acesso',
  description: 'Aparência e história',
  guardian: 'Espírito guardião',
  spirits: 'Outros espíritos e relações',
  caretakers: 'Seita, alcateias e responsáveis',
  rites: 'Ritos e tradições locais',
  threats: 'Ameaças e problemas',
  agreements: 'Tabus, deveres e acordos',
  notes: 'Notas do caern',
} as const;

const CATEGORIES: CaernTraitCategory[] = ['bawn', 'spiritual', 'amenity'];

export function CaernRecord({
  character: c,
  onChange,
}: {
  character: Character;
  onChange: (key: keyof Character, value: any) => void;
}) {
  const rec = c.caernRecord || {};
  const value = rec.value ?? 0;
  const xpSpent = rec.xpSpent ?? 0;
  const traits = rec.traits || {};
  const nextCost = caernNextLevelXp(value);

  const update = (patch: Partial<NonNullable<Character['caernRecord']>>) =>
    onChange('caernRecord', { ...rec, ...patch });

  const setTrait = (id: string, rating: number) => {
    const next = { ...traits };
    if (rating <= 0) delete next[id];
    else next[id] = rating;
    update({ traits: next });
  };

  return (
    <section aria-label="Registro individual do caern" className="space-y-4">
      <p className="text-sm text-gray-400">
        Registro individual e livre do caern nesta ficha, sem vínculo automático com outras fichas.
        Anote o Valor do caern, quanto XP você gastou nele e quais benefícios o lugar possui.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 rounded border border-white/10 p-3">
        <label className="block">
          Valor do caern (0–5)
          <input
            type="number"
            aria-label="Valor do caern"
            min={0}
            max={5}
            step={1}
            className="block border rounded p-2 w-full mt-1"
            value={value}
            onChange={(e) => {
              const n = Math.max(0, Math.min(5, Math.floor(Number(e.target.value) || 0)));
              update({ value: n });
            }}
          />
          <span className="block text-xs text-gray-400 mt-1">
            {nextCost
              ? `Referência W5 (p. 110): subir para Valor ${value + 1} custa ${nextCost} XP (novo nível × 5, pago livremente pela matilha).`
              : 'Valor máximo (5) atingido.'}
          </span>
        </label>

        <label className="block">
          XP gasto por este personagem no caern
          <input
            type="number"
            aria-label="XP gasto no caern"
            min={0}
            max={9999}
            step={1}
            className="block border rounded p-2 w-full mt-1"
            value={xpSpent}
            onChange={(e) => {
              const n = Math.max(0, Math.min(9999, Math.floor(Number(e.target.value) || 0)));
              update({ xpSpent: n });
            }}
          />
          <span className="block text-xs text-gray-400 mt-1">
            Anotação pessoal livre; não altera nem trava automaticamente o saldo de XP da ficha.
          </span>
        </label>
      </div>

      <div className="space-y-3 rounded border border-white/10 p-3">
        <h4 className="font-semibold">Benefícios e Traços do caern (W5, pp. 193–195)</h4>
        {CATEGORIES.map((category) => (
          <div key={category} className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-gray-400">{CAERN_CATEGORY_LABELS[category]}</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {W5_CAERN_TRAITS.filter((trait) => trait.category === category).map((trait) => {
                const rating = traits[trait.id] || 0;
                const help = (
                  <div className="space-y-2">
                    <p>
                      {trait.english} · {trait.max === 1 ? 'Único (1× por caern)' : `Escala 1–${trait.max}`} · W5, p. {trait.page}
                    </p>
                    <p>{trait.description}</p>
                    <a className="underline" href={trait.sourceUrl} target="_blank" rel="noreferrer">
                      Werewolf: The Apocalypse 5e (p. {trait.page})
                    </a>
                  </div>
                );
                return (
                  <div
                    key={trait.id}
                    className="flex items-center justify-between gap-2 border border-white/10 rounded p-2"
                  >
                    <div className="text-sm">
                      <HelpLabel title={trait.name} content={help}>
                        {trait.name}
                      </HelpLabel>
                    </div>
                    {trait.max === 1 ? (
                      <input
                        type="checkbox"
                        aria-label={trait.name}
                        checked={rating > 0}
                        onChange={(e) => setTrait(trait.id, e.target.checked ? 1 : 0)}
                      />
                    ) : (
                      <input
                        type="number"
                        aria-label={trait.name}
                        min={0}
                        max={trait.max}
                        step={1}
                        className="border rounded p-1 w-16 text-center"
                        value={rating}
                        onChange={(e) => {
                          const n = Math.max(0, Math.min(trait.max, Math.floor(Number(e.target.value) || 0)));
                          setTrait(trait.id, n);
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {(Object.entries(CAERN_FIELDS) as Array<[keyof typeof CAERN_FIELDS, string]>).map(([key, label]) => (
          <label key={key}>
            {label}
            <textarea
              aria-label={label}
              rows={3}
              maxLength={10000}
              className="block border rounded p-3 w-full mt-1"
              value={rec[key] || ''}
              onChange={(e) => update({ [key]: e.target.value })}
            />
          </label>
        ))}
      </div>
    </section>
  );
}

export function CaernSummary({ character: c }: { character: Character }) {
  const rec = c.caernRecord;
  if (!rec) return null;
  const activeTraits = Object.entries(rec.traits || {}).filter(([, rating]) => rating > 0);
  const hasText = (Object.keys(CAERN_FIELDS) as Array<keyof typeof CAERN_FIELDS>).some((k) => Boolean(rec[k]));
  const hasStats = Boolean(rec.value) || Boolean(rec.xpSpent) || activeTraits.length > 0;
  if (!hasText && !hasStats) return null;

  return (
    <details className="border rounded p-4">
      <summary>
        Caern · {rec.name || 'Registro do lugar'}
        {rec.value !== undefined && rec.value > 0 ? ` · Valor ${rec.value}` : ''}
      </summary>
      {(rec.value !== undefined && rec.value > 0) || (rec.xpSpent !== undefined && rec.xpSpent > 0) || activeTraits.length > 0 ? (
        <div className="mt-2 space-y-1 text-sm">
          {rec.value !== undefined && rec.value > 0 && <p><strong>Valor do caern:</strong> {rec.value}/5</p>}
          {rec.xpSpent !== undefined && rec.xpSpent > 0 && <p><strong>XP gasto por este personagem:</strong> {rec.xpSpent}</p>}
          {activeTraits.length > 0 && (
            <p>
              <strong>Traços:</strong>{' '}
              {activeTraits
                .map(([id, rating]) => {
                  const trait = W5_CAERN_TRAIT_MAP[id];
                  if (!trait) return `${id} (${rating})`;
                  return trait.max === 1 ? trait.name : `${trait.name} ${rating}`;
                })
                .join(', ')}
            </p>
          )}
        </div>
      ) : null}
      <dl>
        {(Object.entries(CAERN_FIELDS) as Array<[keyof typeof CAERN_FIELDS, string]>)
          .filter(([key]) => rec[key])
          .map(([key, label]) => (
            <div key={key} className="mt-2">
              <dt className="font-semibold">{label}</dt>
              <dd className="whitespace-pre-wrap">{rec[key]}</dd>
            </div>
          ))}
      </dl>
    </details>
  );
}
