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
