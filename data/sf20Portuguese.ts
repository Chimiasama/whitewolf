export function sfPortuguese(text: string, locale: 'pt' | 'en') {
  return locale === 'pt' ? text.replace(/^Dragon Punch(?=$| \()/, 'Dragon Punch (Shoryuken / Soco do Dragão)') : text;
}
