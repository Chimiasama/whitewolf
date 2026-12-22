import clanReferences from './v5ClanReferences.json' with { type: 'json' };
import tribeReferences from './w5TribeReferences.json' with { type: 'json' };
import auspiceReferences from './w5AuspiceReferences.json' with { type: 'json' };
import originals from './ptReviewOriginals.json' with { type: 'json' };
import translations from './ptReviewTranslations.json' with { type: 'json' };
import { GameType } from '../types';

type Group = keyof typeof originals;
const books = {
  vampire: { file: 'Vapire5edenglish', title: 'Vampiro: A Máscara, 5ª edição' },
  werewolf: { file: 'Werewolf5ed', title: 'Lobisomem: O Apocalipse, 5ª edição' },
  banes: { file: 'Vampire5edPlayersGuide01', title: 'Guia do Jogador de Vampiro: A Máscara' },
};

function source(group: Group, id: string, locale: string) {
  const entries: Record<string, { line: number; text: string }> = originals[group];
  if (!Object.hasOwn(entries, id)) return;
  const entry = entries[id];
  const localized: Record<string, string> = translations[group];
  return {
    text: locale === 'pt' ? localized[id] : entry.text,
    book: books[group].title,
    url: `https://github.com/Chimiasama/whitewolf/blob/main/docs/${books[group].file}#L${entry.line}`,
  };
}

export const fifthEditionTrait = (id: string, game: string, locale: string) =>
  source(game === GameType.Werewolf ? 'werewolf' : 'vampire', id, locale);
export const fifthEditionBane = (id: string, locale: string) => source('banes', id, locale);

export interface FifthEditionClanEntry {
  source: string;
  file: string;
  line: number;
  whoAre: string;
  archetypes: string;
  disciplines: string;
  bane: string;
  compulsion: string;
  url: string;
}

export function fifthEditionClan(id: string): FifthEditionClanEntry | undefined {
  if (!Object.hasOwn(clanReferences, id)) return undefined;
  const entry = clanReferences[id as keyof typeof clanReferences];
  return {
    ...entry,
    url: `https://github.com/Chimiasama/whitewolf/blob/main/docs/${entry.file}#L${entry.line}`,
  };
}

export interface FifthEditionTribeEntry {
  source: string;
  file: string;
  line: number;
  patron: string;
  whoAre: string;
  favor: string;
  bane: string;
  archetypes: string;
  url: string;
}

export function fifthEditionTribe(id: string): FifthEditionTribeEntry | undefined {
  if (!Object.hasOwn(tribeReferences, id)) return undefined;
  const entry = tribeReferences[id as keyof typeof tribeReferences];
  return {
    ...entry,
    url: `https://github.com/Chimiasama/whitewolf/blob/main/docs/${entry.file}#L${entry.line}`,
  };
}

export interface FifthEditionAuspiceEntry {
  source: string;
  file: string;
  line: number;
  moon: string;
  text: string;
  url: string;
}

export function fifthEditionAuspice(id: string): FifthEditionAuspiceEntry | undefined {
  if (!Object.hasOwn(auspiceReferences, id)) return undefined;
  const entry = auspiceReferences[id as keyof typeof auspiceReferences];
  return {
    ...entry,
    url: `https://github.com/Chimiasama/whitewolf/blob/main/docs/${entry.file}#L${entry.line}`,
  };
}


