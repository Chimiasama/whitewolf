import kithsJson from './kiths.json' with { type: 'json' };
import housesJson from './houses.json' with { type: 'json' };
import arts1Json from './arts1.json' with { type: 'json' };
import arts2Json from './arts2.json' with { type: 'json' };
import meritsJson from './merits.json' with { type: 'json' };
import type { ReferenceEntry } from '../../components/ClassicReference';
import {
  C20_BOOK_TITLE,
  c20Abilities,
  c20AbilityNote,
  c20AttributeNote,
  c20Attributes,
  c20Backgrounds,
  c20CoreRules,
  c20Courts,
  c20FreebieCosts,
  c20HealthLevels,
  c20Legacies,
  c20Realms,
  c20Seemings,
  c20SourceUrl,
  c20Thresholds,
  c20XpCosts,
} from './core';

export interface C20Kith {
  id: string;
  name: string;
  originalName: string;
  affinity: string;
  page: number;
  sourceLine: number;
  summary: string;
  description: string;
  birthrights: { name: string; description: string }[];
  frailty: { name: string; description: string };
  mechanics: {
    appearanceBonus: number;
    strengthBonus: number;
    staminaBonus: number;
    extraHealthLevels: number;
    notes: string;
  };
}

export interface C20House {
  id: string;
  name: string;
  originalName: string;
  court: 'Seelie' | 'Unseelie';
  page: number;
  sourceLine: number;
  summary: string;
  description: string;
  motto?: string;
  boon: { name: string; description: string };
  flaw: { name: string; description: string };
}

export interface C20Cantrip {
  level: number;
  name: string;
  originalName: string;
  type: string;
  description: string;
}

export interface C20Art {
  id: string;
  name: string;
  originalName: string;
  attribute: string;
  page: number;
  sourceLine: number;
  description: string;
  unleashing: string;
  cantrips: C20Cantrip[];
}

export interface C20Merit {
  id: string;
  name: string;
  originalName: string;
  kind: 'merit' | 'flaw';
  category: 'Físico' | 'Mental' | 'Social' | 'Sobrenatural';
  costs: number[];
  page: number;
  sourceLine: number;
  description: string;
}

export const c20Kiths = kithsJson as C20Kith[];
export const c20Houses = housesJson as C20House[];
export const c20Arts = [...(arts1Json as C20Art[]), ...(arts2Json as C20Art[])];
export const c20Merits = meritsJson as C20Merit[];

export {
  C20_BOOK_TITLE,
  c20Abilities,
  c20AbilityNote,
  c20AttributeNote,
  c20Attributes,
  c20Backgrounds,
  c20CoreRules,
  c20Courts,
  c20FreebieCosts,
  c20HealthLevels,
  c20Legacies,
  c20Realms,
  c20Seemings,
  c20SourceUrl,
  c20Thresholds,
  c20XpCosts,
};

export const c20ArtNames = c20Arts.map(art => art.name);
export const c20RealmNames = c20Realms.map(realm => realm.name);
export const c20BackgroundNames = c20Backgrounds.map(bg => bg.name);

export function c20FindKith(value: string): C20Kith | undefined {
  return c20Kiths.find(item => item.id === value || item.name === value || item.originalName === value);
}

export function c20FindHouse(value: string): C20House | undefined {
  return c20Houses.find(item => item.id === value || item.name === value || item.originalName === value);
}

export function c20FindArt(value: string): C20Art | undefined {
  return c20Arts.find(item => item.id === value || item.name === value || item.originalName === value);
}

export function c20FindMerit(value: string): C20Merit | undefined {
  return c20Merits.find(item => item.id === value || item.name === value || item.originalName === value);
}

export function c20Reference(rawName: string): ReferenceEntry {
  const name = rawName.trim();
  const rule = c20CoreRules[name];
  if (rule) {
    return {
      title: rule.title,
      text: rule.text,
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · ${rule.page}`,
      sourceUrl: c20SourceUrl(rule.sourceLine),
    };
  }

  const seeming = c20Seemings.find(s => s.id === name || s.name === name || s.originalName === name);
  if (seeming) {
    return {
      title: `${seeming.name} (${seeming.originalName})`,
      text: seeming.description,
      details: [
        `Temperamentos · ${seeming.temperNote}`,
        `Gatilho de Banalidade · ${seeming.trigger}`,
        `Imunidade · ${seeming.immunity}`,
      ],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · ${seeming.page}`,
      sourceUrl: c20SourceUrl(seeming.sourceLine),
    };
  }

  const court = c20Courts.find(c => c.id === name || c.name === name);
  if (court) {
    return {
      title: court.name,
      text: court.description,
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · ${court.page}`,
      sourceUrl: c20SourceUrl(court.sourceLine),
    };
  }

  const kith = c20FindKith(name);
  if (kith) {
    const sections = [
      kith.description,
      ...kith.birthrights.map(b => `Herança — ${b.name}\n${b.description}`),
      `Fraqueza — ${kith.frailty.name}\n${kith.frailty.description}`,
    ];
    return {
      title: kith.name === kith.originalName ? kith.name : `${kith.name} (${kith.originalName})`,
      text: sections.join('\n\n'),
      details: [
        `Reino de Afinidade · ${kith.affinity}`,
        ...(kith.mechanics.notes ? [`Ajustes na ficha · ${kith.mechanics.notes}`] : []),
      ],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · p. ${kith.page}`,
      sourceUrl: c20SourceUrl(kith.sourceLine),
    };
  }

  const house = c20FindHouse(name);
  if (house) {
    const sections = [
      house.description,
      ...(house.motto ? [`Lema: ${house.motto}`] : []),
      `Dádiva — ${house.boon.name}\n${house.boon.description}`,
      `Defeito — ${house.flaw.name}\n${house.flaw.description}`,
    ];
    return {
      title: house.name,
      text: sections.join('\n\n'),
      details: [`Corte tradicional · ${house.court}`],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · p. ${house.page}`,
      sourceUrl: c20SourceUrl(house.sourceLine),
    };
  }

  const legacy = c20Legacies.find(l => l.id === name || l.name === name || l.originalName === name);
  if (legacy) {
    return {
      title: `${legacy.name} (${legacy.originalName})`,
      text: `${legacy.description}\n\nBusca (Quest): ${legacy.quest}\n\nProibição (Ban): ${legacy.ban}`,
      details: [`Corte · ${legacy.court}`],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · ${legacy.page}`,
      sourceUrl: c20SourceUrl(legacy.sourceLine),
    };
  }

  const background = c20Backgrounds.find(b => b.id === name || b.name === name || b.originalName === name);
  if (background) {
    return {
      title: `${background.name} (${background.originalName})`,
      text: `${background.description}\n\n${background.levels.join('\n')}`,
      details: background.poolable ? ['Pode ser compartilhado pelo grupo (motley).'] : undefined,
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · ${background.page}`,
      sourceUrl: c20SourceUrl(background.sourceLine),
    };
  }

  const art = c20FindArt(name);
  if (art) {
    const cantripBlocks = art.cantrips.map(
      c => `${'•'.repeat(c.level)} ${c.name} (${c.originalName}) · Tipo: ${c.type}\n${c.description}`,
    );
    return {
      title: `${art.name} (${art.originalName})`,
      text: [
        art.description,
        `Parada de dados: ${art.attribute}`,
        `Desencadeamento (Unleashing)\n${art.unleashing}`,
        ...cantripBlocks,
      ].join('\n\n'),
      details: [`Parada · ${art.attribute}`, `Truques · 5 níveis completos`],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · p. ${art.page}`,
      sourceUrl: c20SourceUrl(art.sourceLine),
    };
  }

  const realm = c20Realms.find(r => r.id === name || r.name === name || r.originalName === name);
  if (realm) {
    return {
      title: `${realm.name} (${realm.originalName})`,
      text: `${realm.description}\n\n${realm.levels.map((lvl, i) => `${'•'.repeat(i + 1)} ${lvl.name}: ${lvl.description}`).join('\n\n')}`,
      details: realm.modifier ? ['Reino modificador · +1 na dificuldade; não altera a parada de dados.'] : ['Reino primário · soma-se à Arte na parada de dados.'],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · ${realm.page}`,
      sourceUrl: c20SourceUrl(realm.sourceLine),
    };
  }

  const merit = c20FindMerit(name);
  if (merit) {
    return {
      title: `${merit.name} (${merit.originalName})`,
      text: merit.description,
      details: [
        `${merit.kind === 'merit' ? 'Qualidade' : 'Defeito'} · ${merit.category}`,
        `Custo · ${merit.costs.join(', ')} ponto(s)`,
      ],
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · p. ${merit.page}`,
      sourceUrl: c20SourceUrl(merit.sourceLine),
    };
  }

  const allAttrs = Object.values(c20Attributes).flat();
  if (allAttrs.includes(name)) {
    return {
      title: name,
      text: c20AttributeNote(name),
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · pp. 160–162`,
      sourceUrl: c20SourceUrl(9100),
    };
  }

  const allAbilities = Object.values(c20Abilities).flat();
  if (allAbilities.includes(name)) {
    return {
      title: name,
      text: c20AbilityNote(name),
      language: 'pt-BR',
      source: `${C20_BOOK_TITLE} · pp. 162–168`,
      sourceUrl: c20SourceUrl(9200),
    };
  }

  return {
    title: name,
    text: 'Consulte o livro-base Changeling: O Sonhar (20º Aniversário) para detalhes adicionais deste elemento.',
    language: 'pt-BR',
    source: C20_BOOK_TITLE,
    sourceUrl: c20SourceUrl(),
  };
}
