import { isMageEdition } from '../data/ascensionClassic';
import { c20Key, listC20, parseC20 } from './c20';
import { darkMageLibrary, darkMageSaveKey, parseDarkMage } from './darkMage';
import { exaltedLibrary, exaltedSaveKey, isExalted, parseExalted, type ExaltedEdition } from './exalted';
import { expansionEditions, expansionKey, expansionLibrary, isExpansionEdition, type ExpansionEdition } from './expansionEditions';
import { w2Library, w2SaveKey, type GarouEdition } from './garouEditions';
import { listMages, mageKey, parseMage } from './m20';
import { orientLibrary, orientSaveKey, parseOrient } from './orient';
import { isOtherEdition, otherLibrary, otherSaveKey, otherTitles, parseOtherCharacter, type OtherEdition } from './otherClassic';
import { fighterKey, listFighters, parseFighter } from './sf20';
import { isVampireEdition, listV20Characters, newV20SaveKey, parseV20Character } from './v20';
import { isWraithEdition, wraithEditions, wraithLibrary, wraithSaveKey, type WraithEdition } from './wraithEditions';

export type ClassicCharacterEntry = { key: string; name: string; complete: boolean };

export type ClassicSession =
  | { kind: 'sf20'; key: string }
  | { kind: 'm20'; key: string }
  | { kind: 'c20'; key: string }
  | { kind: 'expansion'; key: string; edition: ExpansionEdition }
  | { kind: 'wraith'; key: string; edition: WraithEdition }
  | { kind: 'orient'; key: string }
  | { kind: 'w2'; key: string; edition: GarouEdition }
  | { kind: 'other'; key: string; edition: OtherEdition }
  | { kind: 'exalted'; key: string; edition: ExaltedEdition }
  | { kind: 'darkMage'; key: string }
  | { kind: 'v20'; key: string };

export async function importClassicCharacter(loaded: Record<string, unknown> | null): Promise<ClassicSession | null> {
  if (loaded?.edition === 'c20') {
    const imported = parseC20(loaded);
    const key = c20Key();
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'c20', key };
  }
  if (loaded?.edition === 'sf20') {
    const imported = parseFighter(loaded);
    const key = fighterKey();
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'sf20', key };
  }
  if (isMageEdition(loaded?.edition)) {
    const imported = parseMage(loaded);
    const key = mageKey(imported.edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'm20', key };
  }
  if (isExpansionEdition(loaded?.edition)) {
    const { loadExpansionBook, parseExpansion } = await import('./expansions');
    await loadExpansionBook(loaded.edition);
    const imported = parseExpansion(loaded);
    const key = expansionKey(imported.edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'expansion', key, edition: imported.edition };
  }
  if (isWraithEdition(loaded?.edition)) {
    const { parseWraith } = await import('./wraith');
    const imported = parseWraith(loaded);
    const key = wraithSaveKey(imported.edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'wraith', key, edition: imported.edition };
  }
  if (loaded?.edition === 'orient') {
    const imported = parseOrient(loaded);
    const key = orientSaveKey();
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'orient', key };
  }
  if (loaded?.edition === 'w2' || loaded?.edition === 'w3') {
    const { parseW2 } = await import('./w2');
    const imported = parseW2(loaded);
    const key = w2SaveKey(imported.edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'w2', key, edition: imported.edition };
  }
  if (isOtherEdition(loaded?.edition)) {
    const imported = parseOtherCharacter(loaded);
    const key = otherSaveKey(imported.edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'other', key, edition: imported.edition };
  }
  if (isExalted(loaded?.edition)) {
    const edition = loaded.edition;
    const imported = parseExalted(loaded, edition);
    const key = exaltedSaveKey(edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'exalted', key, edition };
  }
  if (loaded?.edition === 'darkMage') {
    const imported = parseDarkMage(loaded);
    const key = darkMageSaveKey();
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'darkMage', key };
  }
  if (isVampireEdition(loaded?.edition)) {
    const imported = parseV20Character(loaded);
    const key = newV20SaveKey(imported.edition);
    localStorage.setItem(key, JSON.stringify(imported));
    return { kind: 'v20', key };
  }
  return null;
}

export function loadClassicLibraries() {
  const expansionCharacters: Record<ExpansionEdition, ClassicCharacterEntry[]> = {
    hunted1: [], awakening1: [], hunter1: [], daFae: [], lost1: [], promethean1: [], geist1: [],
  };
  const wraithCharacters: Record<WraithEdition, ClassicCharacterEntry[]> = {
    wr1: [], wr2: [], wr20: [],
  };
  const otherCharacters: Record<OtherEdition, ClassicCharacterEntry[]> = {
    mummy1: [], mummy2: [], demon: [], awakening2: [], geist2: [], lost2: [], promethean2: [], beast: [], deviant: [], vigil1: [], vigil2: [], slasher: [],
    darkness1: [], darkness2: [], forsaken1: [], forsaken2: [], requiem1: [], requiem2: [], changeling2: [],
  };
  let exaltedCharacters: Record<ExaltedEdition, ClassicCharacterEntry[]> = { exalted2: [], exalted3: [] };

  const result = {
    sf20Characters: [] as ClassicCharacterEntry[],
    m20Characters: [] as ClassicCharacterEntry[],
    c20Characters: [] as ClassicCharacterEntry[],
    mage2Characters: [] as ClassicCharacterEntry[],
    mage3Characters: [] as ClassicCharacterEntry[],
    v20Characters: [] as ClassicCharacterEntry[],
    v3Characters: [] as ClassicCharacterEntry[],
    v2Characters: [] as ClassicCharacterEntry[],
    v1Characters: [] as ClassicCharacterEntry[],
    w2Characters: [] as ClassicCharacterEntry[],
    w3Characters: [] as ClassicCharacterEntry[],
    orientCharacters: [] as ClassicCharacterEntry[],
    ebonyCharacters: [] as ClassicCharacterEntry[],
    ghoulCharacters: [] as ClassicCharacterEntry[],
    medievalCharacters: [] as ClassicCharacterEntry[],
    victorianCharacters: [] as ClassicCharacterEntry[],
    darkMageCharacters: [] as ClassicCharacterEntry[],
    exaltedCharacters,
    expansionCharacters,
    wraithCharacters,
    otherCharacters,
  };

  try {
    result.sf20Characters = listFighters(localStorage);
    result.m20Characters = listMages(localStorage);
    result.c20Characters = listC20(localStorage);
    result.mage2Characters = listMages(localStorage, 'mage2');
    result.mage3Characters = listMages(localStorage, 'mage3');
    result.v20Characters = listV20Characters(localStorage);
    result.v3Characters = listV20Characters(localStorage, 'v3');
    result.v2Characters = listV20Characters(localStorage, 'v2');
    result.v1Characters = listV20Characters(localStorage, 'v1');
    result.ebonyCharacters = listV20Characters(localStorage, 'ebony');
    result.ghoulCharacters = listV20Characters(localStorage, 'ghoul');
    result.medievalCharacters = listV20Characters(localStorage, 'medieval');
    result.victorianCharacters = listV20Characters(localStorage, 'victorian');
    result.w2Characters = w2Library(localStorage);
    result.w3Characters = w2Library(localStorage, 'w3');
    result.orientCharacters = orientLibrary(localStorage);
    result.darkMageCharacters = darkMageLibrary(localStorage);
    result.exaltedCharacters = {
      exalted2: exaltedLibrary(localStorage, 'exalted2'),
      exalted3: exaltedLibrary(localStorage, 'exalted3'),
    };
    for (const edition of expansionEditions) result.expansionCharacters[edition] = expansionLibrary(localStorage, edition);
    for (const edition of wraithEditions) result.wraithCharacters[edition] = wraithLibrary(localStorage, edition);
    for (const edition of Object.keys(otherTitles).filter(isOtherEdition)) result.otherCharacters[edition] = otherLibrary(localStorage, edition);
  } catch {
    /* localStorage pode estar desabilitado ou bloqueado. */
  }

  return result;
}
