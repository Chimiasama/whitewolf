import { C20_TITLE } from '../lib/c20';
import { ascensionTitles, type MageEdition } from '../data/ascensionClassic';
import { exaltedTitles, isExalted, type ExaltedEdition } from '../lib/exalted';
import { classicNpcFamilies, npcInfluence, type ClassicNpcEdition, type NpcInfluence } from '../data/classicNpcRoles';
import { darkMageTitle } from '../lib/darkMage';
import { InfoModal } from './InfoModal';
import { isExpansionEdition, expansionEditions, expansionTitles, type ExpansionEdition } from '../lib/expansionEditions';
import { isWraithEdition, wraithEditions, wraithTitles, type WraithEdition } from '../lib/wraithEditions';
import { garouTitles, type GarouEdition } from '../lib/garouEditions';
import { orientTitle } from '../lib/orient';
import { isOtherEdition, otherTitles, type OtherEdition } from '../lib/otherClassic';
import {ThemeControl} from '../lib/theme';
import {ThemeCornerStickers} from './ui/ThemeDecorations';
import React, { useState } from "react";
import {NPC_ROLE_PROFILES} from '../data/npcRoles';
import {RandomCharacterOptions} from '../lib/randomizer';
import {fnGetClanDetails,fnGetTribeDetails,fnGetAuspiceDetails} from '../constants';
import {useI18n} from '../lib/i18n';
import { Clan, Tribe, Auspice, GameType } from "../types";
type HistoricalEdition = 'medieval' | 'ghoul' | 'victorian' | 'darkMage';
type ClassicEdition = ClassicNpcEdition | 'c20';
type GameChoice = { name: string; subtitle?: string } & ({ game: GameType } | { classic: ClassicEdition });

const savedEditionTitles: Record<OtherEdition | ExpansionEdition | WraithEdition, string> = {
  mummy1: 'Múmia 1ed', mummy2: 'Múmia 2ed', demon: 'Demônio: A Descida',
  awakening2: 'Despertar 2ed', geist2: 'Geist 2ed', lost2: 'Perdidos 2ed', promethean2: 'Prometeu 2ed', beast: 'Fera', deviant: 'Desviante',
  vigil1: 'Vigília 1ed', vigil2: 'Vigília 2ed', slasher: 'Slasher 1ed',
  forsaken1: 'Destituídos 1ed', forsaken2: 'Destituídos 2ed',
  darkness2: 'Crônicas das Trevas 2ed',
  darkness1: 'Crônicas das Trevas 1ed', requiem1: 'Réquiem 1ed', requiem2: 'Réquiem 2ed',
  changeling2: 'Changeling 2ed', lost1: 'Os Perdidos 1ed', promethean1: 'Prometeu 1ed', geist1: 'Geist 1ed',
  hunted1: 'Os Caçadores Caçados 1ed', awakening1: 'Despertar 1ed',
  daFae: 'Fée', hunter1: 'Caçador 1ed', wr1: 'Aparição 1ed', wr2: 'Aparição 2ed', wr20: 'Aparição 20 anos',
};

const fifthEdition: GameChoice[] = [
  { game: GameType.Vampire, name: 'Vampiro: A Máscara', subtitle: '5ª edição' },
  { game: GameType.Werewolf, name: 'Lobisomem: O Apocalipse', subtitle: '5ª edição' },
];

const gameGroups: { title: string; art: string; choices: GameChoice[] }[] = [
  { title: 'Vampiro', art: 'vampire', choices: [
    fifthEdition[0],
    { classic: 'v20', name: 'Vampiro: A Máscara — V20', subtitle: 'Edição de 20º Aniversário' },
    { classic: 'v3', name: 'Vampiro: A Máscara 3ª edição' },
    { classic: 'ghoul', name: 'Carniçais: Vício Fatal — 3ª edição' },
    { classic: 'medieval', name: 'Vampiro: A Idade das Trevas' },
    { classic: 'victorian', name: 'Vampiro: Era Vitoriana — 3ª edição' },
    { classic: 'v2', name: 'Vampiro: A Máscara 2ª edição' },
    { classic: 'v1', name: 'Vampiro: A Máscara 1ª edição' },
    { classic: 'hunted1', name: expansionTitles.hunted1, subtitle: 'Caçador mortal' },
    { classic: 'orient', name: orientTitle },
    { classic: 'ebony', name: 'Vampiros do Reino de Ébano' },
  ] },
  { title: 'Crônicas das Trevas', art: 'chronicles', choices: [
    { classic: 'mummy2', name: otherTitles.mummy2 },
    { classic: 'mummy1', name: otherTitles.mummy1 },
    { classic: 'demon', name: otherTitles.demon },
    { classic: 'awakening2', name: otherTitles.awakening2 },
    { classic: 'geist2', name: otherTitles.geist2 },
    { classic: 'lost2', name: otherTitles.lost2 },
    { classic: 'promethean2', name: otherTitles.promethean2 },
    { classic: 'beast', name: otherTitles.beast },
    { classic: 'deviant', name: otherTitles.deviant },
    { classic: 'vigil2', name: otherTitles.vigil2 },
    { classic: 'vigil1', name: otherTitles.vigil1 },
    { classic: 'slasher', name: otherTitles.slasher },
    { classic: 'forsaken2', name: otherTitles.forsaken2 },
    { classic: 'forsaken1', name: otherTitles.forsaken1 },
    { classic: 'darkness2', name: otherTitles.darkness2, subtitle: 'Personagem humano' },
    { classic: 'darkness1', name: otherTitles.darkness1, subtitle: 'Personagem humano' },
    { classic: 'requiem2', name: otherTitles.requiem2 },
    { classic: 'requiem1', name: otherTitles.requiem1 },
    { classic: 'lost1', name: expansionTitles.lost1 },
    { classic: 'promethean1', name: expansionTitles.promethean1 },
    { classic: 'geist1', name: expansionTitles.geist1 },
    { classic: 'awakening1', name: expansionTitles.awakening1 },
  ] },
  { title: 'Lobisomem', art: 'werewolf', choices: [fifthEdition[1], { classic: 'w3', name: garouTitles.w3 }, { classic: 'w2', name: garouTitles.w2 }] },
  { title: 'Mago', art: 'mage', choices: [{ classic: 'm20', name: ascensionTitles.m20, subtitle: 'Edição de 20º Aniversário' },
    { classic: 'mage3', name: ascensionTitles.mage3 }, { classic: 'mage2', name: ascensionTitles.mage2 }, { classic: 'darkMage', name: darkMageTitle }] },
  { title: 'Aparição', art: 'wraith', choices: wraithEditions.map(classic => ({ classic, name: wraithTitles[classic] })) },
  { title: 'Changeling', art: 'changeling', choices: [
    { classic: 'c20', name: C20_TITLE, subtitle: 'Edição de 20º Aniversário' },
    { classic: 'changeling2', name: otherTitles.changeling2 },
    { classic: 'daFae', name: expansionTitles.daFae },
  ] },
  { title: 'Caçador', art: 'hunter', choices: [{ classic: 'hunter1', name: expansionTitles.hunter1 }] },
  { title: 'Exalted', art: 'exalted', choices: [
    { classic: 'exalted2', name: exaltedTitles.exalted2, subtitle: 'Exaltado Solar' },
    { classic: 'exalted3', name: exaltedTitles.exalted3, subtitle: 'Exaltado Solar' },
  ] },
  { title: 'Street Fighter', art: 'fighter', choices: [{ classic: 'sf20', name: 'Street Fighter RPG — 20 Anos', subtitle: 'Edição de fãs' }] },
];

export function StartScreen({
  onStart,
  onStartV20,
  onStartV2,
  onStartV3,
  onStartHistorical, historicalCharacters, onStartExalted, exaltedCharacters,
  onStartEbony,
  onStartOrient,
  onStartW2,
  onStartExpansion,
  onStartClassicNpc,
  expansionCharacters,
  onStartWraith,
  wraithCharacters,
  w2Characters,
  w3Characters,
  orientCharacters,
  ebonyCharacters,
  v3Characters,
  onStartV1,
  onStartOther,
  v1Characters,
  otherCharacters,
  v2Characters,
  onStartM20,
  onStartC20,
  onStartSF20,
  onDeleteSF20,
  sf20Characters,
  onDeleteM20,
  m20Characters, c20Characters, mage2Characters, mage3Characters,
  onDeleteV20,
  v20Characters,
  onContinue,
  fifthSaves, onOpenFifth, onDeleteFifth, onLibraryOpen,
  onImport,
  draft,
}: {
  onStartExalted: (edition: ExaltedEdition, key?: string) => void;
  exaltedCharacters: Record<ExaltedEdition, { key: string; name: string; complete: boolean }[]>;
  onStartHistorical: (edition: HistoricalEdition, key?: string) => void;
  historicalCharacters: Record<HistoricalEdition, { key: string; name: string; complete: boolean }[]>;
  onStartV1: (key?: string) => void;
  onStartOther: (edition: OtherEdition, key?: string) => void;
  v1Characters: { key: string; name: string; complete: boolean }[];
  otherCharacters: Record<OtherEdition, { key: string; name: string; complete: boolean }[]>;
  onStartSF20: (key?: string) => void;
  onDeleteSF20: (key: string) => void;
  sf20Characters: { key: string; name: string; complete: boolean }[];
  onStartM20: (key?: string, edition?: MageEdition) => void;
  onStartC20: (key?: string) => void;
  onDeleteM20: (key: string) => void;
  m20Characters: { key: string; name: string; complete: boolean }[];
  c20Characters: { key: string; name: string; complete: boolean }[];
  mage2Characters: { key: string; name: string; complete: boolean }[];
  mage3Characters: { key: string; name: string; complete: boolean }[];
  onStartClassicNpc: (edition: ClassicNpcEdition, role: string, scale: NpcInfluence) => Promise<void>;
  onStartExpansion: (edition: ExpansionEdition, key?: string) => void;
  expansionCharacters: Record<ExpansionEdition, { key: string; name: string; complete: boolean }[]>;
  onStartWraith: (edition: WraithEdition, key?: string) => void;
  wraithCharacters: Record<WraithEdition, { key: string; name: string; complete: boolean }[]>;
  onStartW2: (edition: GarouEdition, key?: string) => void;
  w3Characters: { key: string; name: string; complete: boolean }[];
  w2Characters: { key: string; name: string; complete: boolean }[];
  onStartOrient: (key?: string) => void;
  orientCharacters: { key: string; name: string; complete: boolean }[];
  onStartEbony: (key?: string) => void;
  ebonyCharacters: { key: string; name: string; complete: boolean }[];
  onStartV3: (key?: string) => void;
  v3Characters: { key: string; name: string; complete: boolean }[];
  onStartV2: (key?: string) => void;
  v2Characters: { key: string; name: string; complete: boolean }[];
  onStartV20: (key?: string) => void;
  onDeleteV20: (key: string) => void;
  v20Characters: { key: string; name: string; complete: boolean }[];
  onStart: (
    mode: "player" | "npc",
    game: GameType,
    role: string,
    scale: string,
    template?: string,
    options?: RandomCharacterOptions,
  ) => void;
  onContinue: () => void;
  fifthSaves: {name:string; game:string; complete:boolean}[];
  onLibraryOpen: () => void;
  onOpenFifth: (name:string) => void;
  onDeleteFifth: (name:string) => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  draft: { name: string; gameType: GameType } | null;
}) {
  const {t}=useI18n();
  const [classic, setClassic] = useState<ClassicEdition | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [options,setOptions]=useState<RandomCharacterOptions>({});
  const clans=fnGetClanDetails(t),tribes=fnGetTribeDetails(t),auspices=fnGetAuspiceDetails(t);
  const [template,setTemplate]=useState("");
  const [mode, setMode] = useState<"player" | "npc" | null>(null),
    [game, setGame] = useState(GameType.Vampire),
    [role, setRole] = useState(""),
    [scale, setScale] = useState<NpcInfluence>("fledgling");
  const [generatingNpc,setGeneratingNpc] = useState(false);
  const [npcError,setNpcError] = useState('');
  const currentRoles = classic && classic !== 'c20' ? classicNpcFamilies[classic].roles : null;
  async function startNpc() {
    if (!classic) return onStart("npc", game, role, scale, template, template ? {} : options);
    if (classic === 'c20') return;
    setGeneratingNpc(true);
    setNpcError('');
    try { await onStartClassicNpc(classic,role,scale); }
    catch (error) { setNpcError(error instanceof Error ? error.message : 'Não foi possível gerar o NPC.'); }
    finally { setGeneratingNpc(false); }
  }
  const [libraryOpen,setLibraryOpen] = useState(false);
  const [libraryQuery,setLibraryQuery] = useState('');
  const [libraryEdition,setLibraryEdition] = useState('');
  const [libraryState,setLibraryState] = useState('');
  const classicGroups = [
          { edition: 'SF20', shortTitle: 'Street Fighter 20 anos', characters: sf20Characters, open: onStartSF20, remove: onDeleteSF20 },
          { edition: ascensionTitles.mage2, shortTitle: 'Ascensão 2ed', characters: mage2Characters, open: (key: string) => onStartM20(key, 'mage2'), remove: onDeleteM20 },
          { edition: ascensionTitles.mage3, shortTitle: 'Ascensão 3ed', characters: mage3Characters, open: (key: string) => onStartM20(key, 'mage3'), remove: onDeleteM20 },
          { edition: 'M20', shortTitle: 'Mago 20 anos', characters: m20Characters, open: onStartM20, remove: onDeleteM20 },
          { edition: 'C20', shortTitle: 'Changeling 20 anos', characters: c20Characters, open: onStartC20, remove: onDeleteV20 },
          ...Object.keys(otherTitles).filter(isOtherEdition).map(edition => ({
            edition: otherTitles[edition], shortTitle: savedEditionTitles[edition], characters: otherCharacters[edition], open: (key: string) => onStartOther(edition, key), remove: onDeleteV20,
          })),
          { edition: 'Vampiro · 1ª edição', shortTitle: 'Vampiro 1ed', characters: v1Characters, open: onStartV1, remove: onDeleteV20 },
          { edition: 'Vampiro · 2ª edição', shortTitle: 'Vampiro 2ed', characters: v2Characters, open: onStartV2, remove: onDeleteV20 },
          { edition: 'Vampiro · 3ª edição', shortTitle: 'Vampiro 3ed', characters: v3Characters, open: onStartV3, remove: onDeleteV20 },
          ...expansionEditions.map(edition => ({ edition: expansionTitles[edition], shortTitle: savedEditionTitles[edition], characters: expansionCharacters[edition], open: (key: string) => onStartExpansion(edition, key), remove: onDeleteV20 })),
          ...wraithEditions.map(edition => ({
            edition: wraithTitles[edition], shortTitle: savedEditionTitles[edition], characters: wraithCharacters[edition], open: (key: string) => onStartWraith(edition, key), remove: onDeleteV20,
          })),
          { edition: garouTitles.w2, shortTitle: 'Lobisomem 2ed', characters: w2Characters, open: (key: string) => onStartW2('w2', key), remove: onDeleteV20 },
          { edition: garouTitles.w3, shortTitle: 'Lobisomem 3ed', characters: w3Characters, open: (key: string) => onStartW2('w3', key), remove: onDeleteV20 },
          { edition: orientTitle, shortTitle: 'Vampiros do Oriente', characters: orientCharacters, open: onStartOrient, remove: onDeleteV20 },
          { edition: 'Vampiros do Reino de Ébano', shortTitle: 'Reino de Ébano', characters: ebonyCharacters, open: onStartEbony, remove: onDeleteV20 },
          ...([
            ['ghoul', 'Carniçais: Vício Fatal — 3ª edição', 'Carniçais 3ed'],
            ['medieval', 'Vampiro: A Idade das Trevas', 'Idade das Trevas'],
            ['victorian', 'Vampiro: Era Vitoriana — 3ª edição', 'Era Vitoriana 3ed'],
            ['darkMage', darkMageTitle, 'Mago: Idade das Trevas'],
          ] as const).map(([id, edition, shortTitle]) => ({
            edition, shortTitle, characters: historicalCharacters[id], open: (key: string) => onStartHistorical(id, key), remove: onDeleteV20,
          })),
          ...Object.keys(exaltedTitles).filter(isExalted).map(edition => ({
            edition: exaltedTitles[edition], shortTitle: exaltedTitles[edition], characters: exaltedCharacters[edition],
            open: (key: string) => onStartExalted(edition, key), remove: onDeleteV20,
          })),
          { edition: 'V20', shortTitle: 'V20', characters: v20Characters, open: onStartV20, remove: onDeleteV20 },
        ];
  const allGroups = [...classicGroups, ...['Vampiro: A Máscara', 'Lobisomem: O Apocalipse'].map((game, index) => ({
    edition: `${game} · 5ª edição`, shortTitle: index === 0 ? 'Vampiro 5ed' : 'Lobisomem 5ed', fifth: true, open:onOpenFifth, remove:onDeleteFifth,
    characters: fifthSaves.filter(item => item.game === game).map(item => ({...item,key:item.name})),
  }))].filter(group => group.characters.length);
  const searchKey = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
  const visibleGroups = allGroups.filter(group => !libraryEdition || libraryEdition === group.edition)
    .map(group => ({...group,characters:group.characters.filter(character =>
      (!libraryState || (libraryState === 'complete') === character.complete) &&
      searchKey(character.name).includes(searchKey(libraryQuery.trim()))
    )})).filter(group => group.characters.length);
  function renderLibrary(groups: typeof allGroups) {
    return groups.filter(group => group.characters.length > 0).map(group => <ul key={group.edition} className="my-3 grid gap-2 sm:grid-cols-2">
      {group.characters.map(character => <li key={character.key} className="ww-saved-character">
        <button className="ww-saved-open rounded border border-gray-600 text-left"
          aria-label={'fifth' in group ? `Carregar: ${character.name}` :
            `${character.complete ? 'Abrir ficha' : 'Continuar personagem'} ${group.edition} ${character.name || 'Sem nome'}`}
          onClick={() => {setLibraryOpen(false); group.open(character.key);}}>
          <strong>{group.shortTitle}</strong>
          <span className="block text-gray-300">{character.name || 'Sem nome'}</span>
        </button>
        <button className="ww-saved-delete rounded border border-gray-600" aria-label={`Excluir ficha ${group.edition} de ${character.name || 'personagem sem nome'}`} onClick={() => {
          if (window.confirm(`Excluir a ficha ${group.edition} de ${character.name || 'personagem sem nome'}?`)) group.remove(character.key);
        }}>Excluir</button>
      </li>)}
    </ul>);
  }
  function isSelected(choice: GameChoice) {
    return 'classic' in choice ? classic === choice.classic : !classic && game === choice.game;
  }

  function startPlayer() {
    if (isExalted(classic)) return onStartExalted(classic);
    if (isExpansionEdition(classic)) return onStartExpansion(classic);
    if (isWraithEdition(classic)) return onStartWraith(classic);
    if (isOtherEdition(classic)) return onStartOther(classic);
    switch (classic) {
      case 'w2':
      case 'w3':
        return onStartW2(classic);
      case 'orient': return onStartOrient();
      case 'v1': return onStartV1();
      case 'v2': return onStartV2();
      case 'medieval':
      case 'ghoul':
      case 'victorian':
      case 'darkMage': return onStartHistorical(classic);
      case 'v3': return onStartV3();
      case 'v20': return onStartV20();
      case 'ebony': return onStartEbony();
      case 'mage2':
      case 'mage3':
      case 'm20': return onStartM20(undefined, classic);
      case 'c20': return onStartC20();
      case 'sf20': return onStartSF20();
      default: return onStart("player", game, role, scale, template, template ? {} : options);
    }
  }

  function startPlayerButton() {
    return <button type="button" className="w-full rounded-lg bg-red-800 px-5 py-3 hover:bg-red-700 sm:w-auto" onClick={startPlayer}>
      Começar criação
    </button>;
  }

  function classicNpcControls() {
    return <fieldset className="mt-3 grid gap-3 rounded-lg border border-gray-700 p-3" disabled={generatingNpc}>
      <legend className="px-1">Configurar NPC</legend>
      <label>Papel narrativo
        <select className="classic-field" value={role} onChange={event => setRole(event.target.value)}>
          <option value="">Surpreenda-me</option>
          {currentRoles?.map(([title]) => <option key={title}>{title}</option>)}
        </select>
      </label>
      {role && <p aria-live="polite">{currentRoles?.find(([title]) => title === role)?.[1]}</p>}
      <label>Influência na história
        <select className="classic-field" value={scale} onChange={event => setScale(event.target.value as NpcInfluence)}>
          {Object.entries(npcInfluence).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <button type="button" className="rounded-lg bg-red-800 px-5 py-3 hover:bg-red-700" onClick={startNpc}>
        {generatingNpc ? 'Gerando NPC…' : 'Gerar NPC'}
      </button>
      {npcError && <p role="alert">{npcError}</p>}
    </fieldset>;
  }

  function editionChoice(choice: GameChoice) {
    const selected = isSelected(choice);
    return <div key={choice.name}>
      <label className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${selected ? 'border-red-500 bg-red-950/30' : 'border-gray-700 hover:border-gray-500'}`}>
        <input type="radio" name="game" aria-label={choice.name} className="mt-1" checked={selected} onChange={() => {
          if ('classic' in choice) {
            setClassic(choice.classic);
            setRole('');
            setNpcError('');
            return;
          }
          setGame(choice.game);
          setClassic(null);
          setRole('');
          setTemplate('');
          setOptions({});
        }} />
        <span>{choice.name}{choice.subtitle && <span className="block text-sm text-gray-300">{choice.subtitle}</span>}</span>
      </label>
      {selected && (mode === 'player' ? <div className="mt-2">{startPlayerButton()}</div>
        : 'classic' in choice && classicNpcControls())}
    </div>;
  }

  return (
    <main className="start-screen ww-home mx-auto w-full" data-choosing={mode !== null}>
      <div className="ww-home-toolbar">
        <span className="ww-home-brand">Whitewolf</span>
        <div className="max-w-xs"><ThemeControl/></div>
      </div>
      <div className="ww-home-hero-wrap theme-frame-host">
        <ThemeCornerStickers />
        <section className="ww-home-hero theme-card" aria-labelledby="home-title">
          <div className="ww-hero-copy">
            <h1 id="home-title"><span>Personagens do</span> <span>Mundo das Trevas</span></h1>
            <p>Crie e exporte sua ficha.</p>
          </div>
        </section>
      </div>
      {!mode ? (
        <div className="ww-home-actions grid gap-4 sm:grid-cols-2">
          <button
            className="ww-home-action ww-home-action--primary"
            onClick={() => setMode("player")}
          >
            <strong className="block text-xl">Criar personagem</strong>
          </button>
          <button
            className="ww-home-action"
            onClick={() => setMode("npc")}
          >
            <strong className="block text-xl">Criar NPC</strong>
          </button>
          {draft && (
            <button
              className="sm:col-span-2 rounded-xl border border-gray-600 p-5 text-left"
              onClick={onContinue}
            >
              <strong>Continuar personagem</strong>
              <span className="block text-gray-300">
                {draft.name || "Sem nome"} ·{" "}
                {draft.gameType === GameType.Vampire ? "Vampiro" : "Lobisomem"}
              </span>
            </button>
          )}
        </div>
      ) : (
        <section
          aria-label="Nova criação"
          className="ww-game-picker space-y-5"
        >
          <button className="text-sm underline" disabled={generatingNpc} onClick={() => { setMode(null); setClassic(null); setOpenGroup(null); }}>
            Voltar ao início
          </button>
          <h2 className="text-xl">
            {mode === "player" ? "Criar personagem" : "Criar NPC"}
          </h2>
          <fieldset className="ww-game-grid grid gap-3" disabled={generatingNpc}>
            <legend className="mb-2">Escolha o jogo e a edição</legend>
            {mode === 'npc' && <div className="col-span-full grid gap-3 sm:grid-cols-2">{fifthEdition.map(editionChoice)}</div>}
            {gameGroups.map(({ title, art, choices: titles }, index) => {
              const choices = mode === 'npc' ? titles.filter(choice => 'classic' in choice && choice.classic !== 'c20') : titles;
              const expanded = openGroup === title;
              const selected = choices.find(isSelected);
              const id = `start-editions-${index}`;
              return <div key={title} className="ww-game-drawer" data-game-art={art}>
                <button type="button" className="ww-game-drawer-trigger"
                  aria-expanded={expanded} aria-controls={id} aria-label={title}
                  onClick={() => setOpenGroup(expanded ? null : title)}>
                  <span><strong>{title}</strong>{!expanded && selected && <span className="block text-sm text-gray-300">
                    {selected.name}{selected.subtitle ? ` · ${selected.subtitle}` : ''}
                  </span>}</span>
                  <span aria-hidden="true">{expanded ? '▴' : '▾'}</span>
                </button>
                <div id={id} role="group" aria-label={`Edições de ${title}`} className="px-3 pb-3" hidden={!expanded}>
                  {choices.map(editionChoice)}
                </div>
                {mode === 'player' && !openGroup && selected && <div className="px-3 pb-3">{startPlayerButton()}</div>}
              </div>;
            })}
          </fieldset>
          {mode === "npc" && !classic && (
            <>
              <label className="block">Tipo de NPC<select aria-label="Tipo de NPC" className="block mt-2 w-full bg-gray-950 p-3 rounded" value={template} onChange={e=>setTemplate(e.target.value)}><option value="">{game===GameType.Vampire?'Vampiro':'Garou'}</option><option value="human">Humano</option><option value="ghoul">Carniçal</option>{game===GameType.Werewolf&&<><option value="spirit">Espírito</option><option value="fomor">Fomor</option></>}</select></label>
              <label className="block">
                Papel narrativo
                <select
                  className="block mt-2 w-full bg-gray-950 p-3 rounded"
                  aria-label="Papel narrativo"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">Surpreenda-me</option>
                  {NPC_ROLE_PROFILES[game].map(r=><option key={r.role}>{r.role}</option>)}
                </select>
              </label>
              {role&&<p className="rounded-lg border border-gray-700 bg-gray-950 p-3 text-sm text-gray-300" aria-live="polite">Prioriza {NPC_ROLE_PROFILES[game].find(r=>r.role===role)?.attributes.map(a=>t(`attributes.list.${a}`)).join(', ')} e {NPC_ROLE_PROFILES[game].find(r=>r.role===role)?.skills.slice(0,3).map(skill=>t(`skills.list.${skill}`)).join(', ')}. O clã ou a tribo não altera essas prioridades.</p>}
              {!template && <div className="grid gap-4 sm:grid-cols-2">
                {game===GameType.Vampire ? <label className="block">Clã do NPC
                  <select aria-label="Clã do NPC" className="block mt-2 w-full min-w-0 bg-gray-950 p-3 rounded" value={options.clan||''} onChange={e=>setOptions({clan:e.target.value as Clan||undefined})}>
                    <option value="">Aleatório</option>{Object.values(Clan).filter(clan=>clan!==Clan.ThinBlood).map(clan=><option key={clan} value={clan}>{clans[clan].name}</option>)}
                  </select></label> : <>
                  <label className="block">Tribo do NPC<select aria-label="Tribo do NPC" className="block mt-2 w-full min-w-0 bg-gray-950 p-3 rounded" value={options.tribe||''} onChange={e=>setOptions(prev=>({...prev,tribe:e.target.value as Tribe||undefined}))}><option value="">Aleatória</option>{Object.values(Tribe).map(tribe=><option key={tribe} value={tribe}>{tribes[tribe].name}</option>)}</select></label>
                  <label className="block">Augúrio do NPC<select aria-label="Augúrio do NPC" className="block mt-2 w-full min-w-0 bg-gray-950 p-3 rounded" value={options.auspice||''} onChange={e=>setOptions(prev=>({...prev,auspice:e.target.value as Auspice||undefined}))}><option value="">Aleatório</option>{Object.values(Auspice).map(auspice=><option key={auspice} value={auspice}>{auspices[auspice].name}</option>)}</select></label>
                </>}
              </div>}
              <label className="block">
                Influência na história
                <select
                  className="block mt-2 w-full bg-gray-950 p-3 rounded"
                  aria-label="Influência na história"
                  value={scale}
                  onChange={(e) => setScale(e.target.value as NpcInfluence)}
                >
                  {Object.entries(npcInfluence).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
              <p className="text-sm text-gray-300">
                O papel orienta atributos, habilidades e história. Deixe as outras escolhas no aleatório ou defina a origem. Geração para o Narrador, sem orçamento de XP.
              </p>
            </>
          )}
          {mode === "npc" && !classic && <button type="button" className="rounded-lg bg-red-800 hover:bg-red-700 px-5 py-3"
            onClick={startNpc}>Gerar NPC</button>}
        </section>
      )}
      <section className="ww-home-library">
        <h2 className="text-lg mb-3">Meus personagens</h2>
        {!libraryOpen && renderLibrary(classicGroups)}
        {libraryOpen && <InfoModal title="Personagens salvos" onClose={() => setLibraryOpen(false)} showBookSources={false}>
          <div className="grid gap-2 sm:grid-cols-3">
            <label>Nome<input className="classic-field" type="search" value={libraryQuery} onChange={event => setLibraryQuery(event.target.value)} /></label>
            <label>Jogo e edição<select className="classic-field" value={libraryEdition} onChange={event => setLibraryEdition(event.target.value)}>
              <option value="">Todos</option>{allGroups.map(group => <option key={group.edition}>{group.edition}</option>)}
            </select></label>
            <label>Estado<select className="classic-field" value={libraryState} onChange={event => setLibraryState(event.target.value)}>
              <option value="">Todos</option><option value="draft">Rascunhos</option><option value="complete">Fichas concluídas</option>
            </select></label>
          </div>
          {visibleGroups.length ? renderLibrary(visibleGroups) : <p>Nenhum personagem encontrado.</p>}
        </InfoModal>}
        <div className="flex flex-wrap gap-2 text-sm">
          <button className="border rounded px-3 py-2" onClick={() => {onLibraryOpen(); setLibraryOpen(true);}}>
            Abrir personagens salvos
          </button>
          <label className="border rounded px-3 py-2 cursor-pointer">
            Importar JSON
            <input
              type="file"
              accept=".json"
              className="sr-only"
              onChange={onImport}
            />
          </label>
        </div>
        <p className="mt-3 text-sm text-gray-400">
          Rascunhos salvos neste navegador.
        </p>
      </section>
    </main>
  );
}
