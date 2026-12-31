import { kreweRows } from './geistKrewe';
import { solarInitiatedCircles, solarSkillNames } from './exalted';
import { evolvedKrewe, evolvedRevisedTraits, learnedExperienceTraits, vigilPurchasedRating, vigilEndowments, vigilSpecialties } from './otherClassic';
import { ascensionTitles } from '../data/ascensionClassic';
import { effectiveMerits } from './otherClassic';
import { immortalSummary, isImmortalTemplate } from './immortalTemplates';
import { isRevisedTemplate, revisedSummary } from './revisedTemplates';
import { lost2Summary } from './lost2';
import { promethean2Summary } from './promethean2';
import { beastSummary } from './beast';
import { deviantSummary } from './deviant';
import { isVigil, slasherTraits } from './vigil';
import { forsakenPowerNames, isForsakenEdition } from './forsaken';
import { chosenGifts, garouRules, garouTitles, garouVitalities, renownNames, stats as w2Stats, vitalities, w2Rating, w2Renown, type W2Character } from './w2';
import { darkness1Label } from '../data/darkness1Labels';
import { w5GiftReference } from '../data/w5GiftReference';
import { w5RiteReference } from '../data/w5RiteReference';
import { W5_CAERN_TRAIT_MAP } from '../data/w5CaernTraits';
import { v5RitualReference } from '../data/v5RitualReference';
import { fifthEditionBane } from '../data/fifthEditionReferences';
import { orientAttributes, orientBackgrounds, orientBalance, orientCatalog, orientHealthTrack, orientPowers, orientRating, orientSkills, orientTitle, type OrientCharacter, type OrientGroup } from './orient';
import { allocationLabels, attributeGroups, changelingBackgrounds, derived, forsakenForms, isChangeling, usesDarkness1, otherTitles, rating, realms, skillGroups, type Allocation, type OtherCharacter } from './otherClassic';
import { sfPortuguese } from '../data/sf20Portuguese';
import thinTexts from "../data/thinBloodReferences.json";
import {advantageReferenceText} from '../data/advantageReferences';
import {THIN_MERITS,THIN_FLAWS} from '../data/thinBlood';
import {alternativeBane,hasAlternativeBane} from '../data/alternativeBanes';
import { advancement as sfXp, cards as sfCards, attributes as fighterAttributes, skills as fighterSkills, elementalAbsorption, Fighter, labels as fighterLabels, startingHonor } from './sf20';
import {jsPDF} from 'jspdf';
import { advancement, mageExtraWound, mageMeritEffects, mageTraitLabel, labels as mageLabels, mageAttributeGroups, mageSkillGroups, mageSkillLabel, Mage, sphereLabel } from './m20';
import { vampireDisciplineLabel, revisedBloodUse, revisedThinBloodGenerationFlaw, attributes as classicAttributes, evaluateXp, generationRules, healthLevels, vampireHealthTrack, vampireClanWeakness, vampireInitialFaith, vampireMovementEffect, vampireEditionLabel, vampireRules, woundPenalties, V20Character } from './v20';
import {Capacitor} from '@capacitor/core';
import {Directory,Filesystem} from '@capacitor/filesystem';
import {Share} from '@capacitor/share';
import {Character,GameType} from '../types';
import {aAttributeList,aSkillList,fnGetClanDetails,fnGetTribeDetails,fnGetAuspiceDetails,fnGetDisciplineDetails,fnGetPredatorTypes,fnGetLoresheets} from '../constants';
import {W5_GIFTS} from '../data/w5';
import {getBookReferences} from './bookReferences';
import {characterDamage,lunaFormHealth,trackCapacity,trackRemaining} from './damage';
import {drawThemedHeadingRule,loadPdfThemeImages,mixRgb,paintPdfPage,pdfThemeColors,type PdfThemeImages} from './pdfTheme';
import type {ThemeId} from './themePalette';

type Translate=(key:string)=>string;
let fontPromise:Promise<string>|undefined;
async function font(){
 if(!fontPromise)fontPromise=(async()=>{
  const response=await fetch(`${import.meta.env.BASE_URL}fonts/DejaVuSans.ttf`);
  if(!response.ok)throw new Error('Não foi possível carregar a fonte do PDF. Tente novamente.');
  const bytes=new Uint8Array(await response.arrayBuffer());let binary='';
  for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));
  return btoa(binary);
 })().catch(e=>{fontPromise=undefined;throw e;});
 return fontPromise;
}
const labels:Record<string,string>={faction:'Seita ou facção',group:'Grupo',territory:'Território',haven:'Refúgio',caern:'Caern',value:'Valor do caern',xpSpent:'XP gasto neste personagem',traits:'Traços do caern',patron:'Espírito patrono',publicMask:'Máscara pública',sireRelationship:'Relação com o Senhor',debts:'Dívidas e favores',resonance:'Ressonância',spiritRelations:'Relações com espíritos',personalTaboo:'Tabu pessoal',haranoTriggers:'Gatilhos de Harano',haugloskTriggers:'Gatilhos de Hauglosk',name:'Nome',kind:'Tipo',clan:'Clã',tribe:'Tribo',role:'Papel',feeling:'O que sinto',theirFeeling:'O que sente por mim',notes:'Notas',location:'Localização',description:'Descrição',guardian:'Guardião',spirits:'Espíritos',caretakers:'Responsáveis',rites:'Ritos',threats:'Ameaças',agreements:'Acordos',tone:'Tom',lines:'Linhas',veils:'Véus',tools:'Ferramentas',motivation:'Motivação',secret:'Segredo',relationship:'Vínculo',hook:'Gancho'};
export type PdfRatingFormat = 'dots' | 'numeric';
type SheetRating = { label: string; value?: number; specialty?: string };
type SheetColumn = { title?: string; rows: readonly (string | SheetRating)[] };

type SheetColor = [number, number, number];
const sheetColors = {
 vampire: [115, 42, 62], werewolf: [35, 88, 73], mage: [76, 64, 131],
 changeling: [36, 91, 104], fighter: [132, 69, 37],
} satisfies Record<string, SheetColor>;

type PdfRenderCtx = {
 themeId: ThemeId;
 images: PdfThemeImages;
 primary: SheetColor;
 secondary: SheetColor;
 ink: SheetColor;
 muted: SheetColor;
 line: SheetColor;
 panelFill: SheetColor;
 headerBg: SheetColor;
 headerInk: SheetColor;
 zebraBg: SheetColor;
 newPage: () => void;
};

const pdfContexts = new WeakMap<jsPDF, PdfRenderCtx>();

async function initPdfTheme(doc: jsPDF, themeId: ThemeId, fallbackColor: SheetColor): Promise<PdfRenderCtx> {
 const images = themeId === 'limpo' ? {} : await loadPdfThemeImages(themeId);
 const themed = themeId !== 'limpo';
 const c = pdfThemeColors(themeId);
 const primary: SheetColor = themed ? c.primary : fallbackColor;
 const secondary: SheetColor = themed ? c.secondary : [157, 127, 137];
 const ink: SheetColor = themed ? c.ink : [25, 25, 25];
 const muted: SheetColor = themed ? c.muted : [92, 88, 86];
 const line: SheetColor = themed ? c.line : [206, 200, 198];
 const panelFill: SheetColor = themed ? c.panelFill : [250, 248, 246];
 const ctx: PdfRenderCtx = {
  themeId,
  images,
  primary,
  secondary,
  ink,
  muted,
  line,
  panelFill,
  headerBg: themed ? mixRgb(panelFill, primary, 0.1) : [242, 235, 233],
  headerInk: themed ? mixRgb(ink, primary, 0.35) : [73, 53, 66],
  zebraBg: themed ? mixRgb(panelFill, line, 0.16) : [250, 248, 246],
  newPage: () => {
   doc.addPage();
   if (themed) paintPdfPage(doc, themeId, images, false);
  },
 };
 pdfContexts.set(doc, ctx);
 if (themed) paintPdfPage(doc, themeId, images, true);
 doc.addFileToVFS('DejaVuSans.ttf', await font());
 doc.addFont('DejaVuSans.ttf', 'Reference', 'normal');
 doc.setFont('Reference');
 return ctx;
}

function getPdfCtx(doc: jsPDF): PdfRenderCtx | undefined {
 return pdfContexts.get(doc);
}

function addThemedPage(doc: jsPDF): void {
 const ctx = getPdfCtx(doc);
 if (ctx) {
  ctx.newPage();
  return;
 }
 doc.addPage();
}

function sheetFooter(doc: jsPDF, name: string, color: SheetColor) {
 const ctx = getPdfCtx(doc);
 const themed = Boolean(ctx && ctx.themeId !== 'limpo');
 const pages = doc.getNumberOfPages();
 for (let page = 1; page <= pages; page++) {
  doc.setPage(page);
  if (themed && ctx) {
   doc.setFillColor(...ctx.panelFill);
   doc.setDrawColor(...ctx.line);
   doc.setLineWidth(.2);
   doc.roundedRect(16, 282.5, 178, 8, 1.2, 1.2, 'FD');
  } else {
   doc.setDrawColor(...color);
   doc.setLineWidth(.25);
   doc.line(18, 282, 192, 282);
  }
  doc.setTextColor(...color);
  doc.setFontSize(8);
  doc.text(doc.splitTextToSize(name ? `WHITEWOLF  /  ${name}` : 'WHITEWOLF', 138)[0], 18, 288);
  doc.text(`${page} / ${pages}`, 192, 288, {align:'right'});
 }
 return pages;
}

function sheetHeading(doc: jsPDF, title: string, y: number, color: SheetColor, themeId?: ThemeId) {
 const ctx = getPdfCtx(doc);
 const activeTheme = themeId ?? ctx?.themeId ?? 'limpo';
 const ink = ctx?.ink ?? [25, 25, 25];
 doc.setFontSize(10.5);
 const lines = doc.splitTextToSize(title, 174) as string[];
 if (y + lines.length * 6 + 9 > 276) { addThemedPage(doc); y = 20; }
 doc.setTextColor(...color);
 lines.forEach((line, index) => doc.text(line, 18, y + index * 6));
 y += (lines.length - 1) * 6;
 drawThemedHeadingRule(doc, y, activeTheme, 18, 192);
 doc.setTextColor(...ink);
 return y + 7;
}

function pdfColumns(doc: jsPDF, start: number, columns: readonly SheetColumn[], format: PdfRatingFormat = 'dots', availableWidth = 174): number {
 const ctx = getPdfCtx(doc);
 const headerBg = ctx?.headerBg ?? [242, 235, 233];
 const headerInk = ctx?.headerInk ?? [73, 53, 66];
 const zebraBg = ctx?.zebraBg ?? [250, 248, 246];
 const ink = ctx?.ink ?? [25, 25, 25];
 const dotStroke = ctx && ctx.themeId !== 'limpo' ? ctx.secondary : [157, 127, 137];
 const dotFill = ctx && ctx.themeId !== 'limpo' ? ctx.primary : [115, 66, 83];
 const width = (availableWidth - (columns.length - 1) * 5) / columns.length;
 doc.setFontSize(9);
 const dotSpacing = 2.3;
 const entries = columns.map(({ rows }) => {
  const rated = rows.filter((row): row is SheetRating => typeof row !== 'string');
  const scale = Math.max(5, ...rated.map(row => row.value ?? 0));
  const markerWidth = format === 'dots' ? scale * dotSpacing : 6;
  return rows.flatMap(row => {
   const trait = typeof row === 'string' ? { label: row } : row;
   const textWidth = width - 4 - (trait.value === undefined ? 0 : markerWidth + 2);
   const lines = (doc.splitTextToSize(trait.label, textWidth) as string[]).map((text, index) => ({
    text, rating: index === 0 ? trait.value : undefined, scale, specialty: '',
   }));
   if (trait.specialty) {
    const last = lines[lines.length - 1];
    const inline = ` · ${trait.specialty}`;
    if (!inline.includes('\n') && doc.getTextWidth(last.text + inline) + .6 <= textWidth) {
     last.specialty = inline;
    } else {
     for (const specialty of doc.splitTextToSize(trait.specialty, textWidth - .6) as string[]) {
      lines.push({ text: '', rating: undefined, scale, specialty });
     }
    }
   }
   return lines;
  });
 });
 const tallest = Math.max(0, ...entries.map(rows => rows.length));
 let y = start;
 for (let row = 0; row < Math.max(1, tallest); row++) {
  if (y + 11 > 276) { addThemedPage(doc); y = 20; }
  if (row === 0 || y === 20) {
   columns.forEach(({ title }, index) => {
    if (!title) return;
    doc.setFillColor(headerBg[0], headerBg[1], headerBg[2]);
    doc.roundedRect(18 + index * (width + 5), y - 4, width, 6, 1, 1, 'F');
    doc.setTextColor(headerInk[0], headerInk[1], headerInk[2]);
    doc.text(title, 20 + index * (width + 5), y);
   });
   if (columns.some(column => column.title)) y += 6;
  }
  if (row % 2 === 0 && tallest > 1) { doc.setFillColor(zebraBg[0], zebraBg[1], zebraBg[2]); doc.rect(18, y - 3.25, availableWidth, 4, 'F'); }
  doc.setTextColor(ink[0], ink[1], ink[2]);
  entries.forEach((lines, index) => {
   const entry = lines[row];
   if (!entry) return;
   const { text, rating, scale, specialty } = entry;
   const x = 20 + index * (width + 5);
   const right = x + width - 4;
   if (text) doc.text(text, x, y);
   if (specialty) {
    // Slant the embedded font so specialty text keeps the same Unicode coverage.
    const slant = .22;
    const baseline = (doc.internal.pageSize.getHeight() - y) * doc.internal.scaleFactor;
    const transform = doc.Matrix(1, 0, slant, 1, -slant * baseline, 0);
    doc.text(specialty, x + doc.getTextWidth(text), y, { angle: transform });
   }
   if (rating === undefined) return;
   if (format === 'numeric') {
    doc.text(String(rating), right, y, { align: 'right' });
    return;
   }
   doc.setDrawColor(dotStroke[0], dotStroke[1], dotStroke[2]);
   doc.setFillColor(dotFill[0], dotFill[1], dotFill[2]);
   doc.setLineWidth(.17);
   for (let dot = 0; dot < scale; dot++) {
    doc.circle(right - (scale - dot - .5) * dotSpacing, y - 1.1, .66, dot < rating ? 'F' : 'S');
   }
  });
  y += 4;
 }
 return y + 2.5;
}

type TrackMark = '' | '/' | '×' | '✱';
type SheetTrack = {
 label: string;
 value?: string;
 dots?: { capacity: number; filled: number };
 boxes?: { capacity: number; spent?: number; marks?: readonly TrackMark[] };
};

function sheetBox(doc: jsPDF, x: number, y: number, mark: TrackMark = '') {
 doc.rect(x, y, 3.5, 3.5, 'S');
 if (!mark) return;
 doc.line(x + .65, y + 2.85, x + 2.85, y + .65);
 if (mark !== '/') doc.line(x + .65, y + .65, x + 2.85, y + 2.85);
 if (mark === '✱') doc.line(x + 1.75, y + .45, x + 1.75, y + 3.05);
}

function pdfTracks(doc: jsPDF, y: number, tracks: readonly SheetTrack[], color: SheetColor, columns = 2) {
 const ctx = getPdfCtx(doc);
 const cardFill = ctx?.panelFill ?? [249, 245, 242];
 const cardBorder = ctx && ctx.themeId !== 'limpo' ? ctx.line : undefined;
 const ink = ctx?.ink ?? [25, 25, 25];
 const width = (174 - (columns - 1) * 4) / columns;
 const pitch = 4.2;
 const perLine = Math.floor((width - 8) / pitch);
 doc.setFontSize(9);
 for (let start = 0; start < tracks.length; start += columns) {
  const row = tracks.slice(start, start + columns).map(track => {
   const caption = track.value === undefined ? track.label : `${track.label} · ${track.value}`;
   const lines = doc.splitTextToSize(caption, width - 8) as string[];
   const dotLines = Math.ceil((track.dots?.capacity ?? 0) / perLine);
   const boxLines = Math.ceil((track.boxes?.capacity ?? 0) / perLine);
   return { track, lines, dotLines, boxLines };
  });
  const captionHeight = Math.max(...row.map(item => item.lines.length)) * 4;
  const height = 6.5 + captionHeight + Math.max(...row.map(item => item.dotLines + item.boxLines)) * pitch;
  if (y + height > 276) { addThemedPage(doc); y = 20; }
  row.forEach(({ track, lines, dotLines }, index) => {
   const x = 18 + index * (width + 4);
   doc.setFillColor(cardFill[0], cardFill[1], cardFill[2]);
   if (cardBorder) {
    doc.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
    doc.setLineWidth(.2);
    doc.roundedRect(x, y - 4, width, height, 1.5, 1.5, 'FD');
   } else {
    doc.roundedRect(x, y - 4, width, height, 1.5, 1.5, 'F');
   }
   doc.setTextColor(...color);
   doc.text(lines, x + 4, y + 1);
   doc.setDrawColor(...color);
   doc.setFillColor(...color);
   doc.setLineWidth(.23);
   const marksY = y + 2 + captionHeight;
   if (track.dots) {
    for (let dot = 0; dot < track.dots.capacity; dot++) {
     doc.circle(x + 5.75 + (dot % perLine) * pitch, marksY + Math.floor(dot / perLine) * pitch + 1.75, 1.1, dot < track.dots.filled ? 'FD' : 'S');
    }
   }
   if (track.boxes) {
    for (let box = 0; box < track.boxes.capacity; box++) {
     const mark = track.boxes.marks?.[box] ?? (box < (track.boxes.spent ?? 0) ? '×' : '');
     sheetBox(doc, x + 4 + (box % perLine) * pitch, marksY + (dotLines + Math.floor(box / perLine)) * pitch, mark);
    }
   }
  });
  y += height + 2;
 }
 doc.setTextColor(ink[0], ink[1], ink[2]);
 return y;
}

const permanentTrack = (label: string, rating: number, scale = 10, current = rating): SheetTrack => ({
 label, value: `${current}/${rating}`, dots: { capacity: Math.max(scale, rating), filled: rating },
 boxes: { capacity: Math.max(scale, rating), spent: Math.max(0, rating - current) },
});

function pdfWounds(doc: jsPDF, y: number, levels: readonly { label: string; penalty?: number; mark?: TrackMark }[], color: SheetColor) {
 const ctx = getPdfCtx(doc);
 const ink = ctx?.ink ?? [25, 25, 25];
 const width = 174 / levels.length;
 doc.setFontSize(8);
 const labels = levels.map(({ label }) => doc.splitTextToSize(label, width - 1.5) as string[]);
 const labelHeight = Math.max(...labels.map(lines => lines.length)) * 3.5;
 if (y + labelHeight + 14 > 276) { addThemedPage(doc); y = 20; }
 doc.setDrawColor(...color);
 doc.setTextColor(...color);
 doc.setLineWidth(.23);
 levels.forEach(({ penalty, mark }, index) => {
  const x = 18 + (index + .5) * width;
  doc.text(labels[index], x, y, { align: 'center' });
  sheetBox(doc, x - 1.75, y + labelHeight, mark);
  if (penalty) doc.text(`−${penalty}`, x, y + labelHeight + 7.5, { align: 'center' });
 });
 doc.setTextColor(ink[0], ink[1], ink[2]);
 return y + labelHeight + 12;
}

function pdfIdentity(doc: jsPDF, y: number, fields: readonly (readonly [string, string | number | undefined])[], width = 174) {
 const rows = fields.filter(([, value]) => value !== '' && value !== undefined)
  .map(([label, value]) => `${label}: ${value}`);
 for (let start = 0; start < rows.length; start += 3) {
  y = pdfColumns(doc, y, Array.from({ length: 3 }, (_, index) => ({ rows: rows[start + index] ? [rows[start + index]] : [] })), 'dots', width);
 }
 return y;
}

function pdfHeader(doc: jsPDF, name: string, color: SheetColor, fields: Parameters<typeof pdfIdentity>[2], portrait?: string) {
 const image = portrait ? doc.getImageProperties(portrait) : undefined;
 if (image && portrait) {
  const scale = Math.min(21 / image.width, 23 / image.height);
  const width = image.width * scale;
  doc.addImage(portrait, 192 - width, 14, width, image.height * scale);
 }
 doc.setDrawColor(...color);
 doc.setLineWidth(.45);
 doc.line(18, 12, 192, 12);
 const y = pdfIdentity(doc, 18, [['Nome', name.trim() || 'Personagem sem nome'], ...fields], image ? 147 : 174);
 return image ? Math.max(y, 41) : y;
}

function pdfAdvantages(doc: jsPDF, y: number, groups: readonly SheetColumn[], color: SheetColor, format: PdfRatingFormat) {
 const populated = groups.filter(group => group.rows.length);
 return populated.length ? pdfColumns(doc, sheetHeading(doc, 'Vantagens', y, color), populated, format) : y;
}

function pdfTraits(doc: jsPDF, y: number, format: PdfRatingFormat, groups: Record<string, readonly string[]>, row: (name: string) => SheetRating | undefined) {
 return pdfColumns(doc, y, Object.entries(groups).map(([title, names]) => ({
  title, rows: names.flatMap(name => row(name) ?? []),
 })), format);
}

export async function buildCharacterPdf(c:Character,t:Translate,locale:'pt'|'en'='pt', format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo'){
 const doc=new jsPDF({unit:'mm',format:'a4',compress:true});
 const wolf=c.gameType===GameType.Werewolf,clans=fnGetClanDetails(t),tribes=fnGetTribeDetails(t),auspices=fnGetAuspiceDetails(t),disciplines=fnGetDisciplineDetails(t);
 const ctx = await initPdfTheme(doc, themeId, wolf ? sheetColors.werewolf : sheetColors.vampire);
 doc.setProperties({title:`Ficha - ${c.name||'Personagem'}`,subject:'Ficha de personagem e referências',creator:'Whitewolf'});
 const warnings:string[]=[];let y=20;
 const color: SheetColor = ctx.primary;
 const newPage=()=>{ctx.newPage();y=20;};
 const room=(height:number)=>{if(y+height>276)newPage();};
 const line=(text:string,size=10)=>{doc.setFontSize(size);doc.setTextColor(...ctx.ink);const rows=doc.splitTextToSize(String(text).replace(/\t/g,'  '),174) as string[];for(const row of rows){room(size*.45+1);doc.text(row,18,y);y+=size*.45+1;}y+=1;};
 const heading=(text:string)=>{y=sheetHeading(doc,text,y+3,color,themeId);};
 const field=(name:string,value:unknown)=>{if(value!==undefined&&value!==null&&String(value).trim())line(`${name}: ${value}`);};
 const fields=(values:object|undefined)=>{for(const [key,value] of Object.entries(values||{}))if(key!=='id')field(labels[key]||key,value);};
 const sources=(title:string,sourceKey?:string)=>{for(const ref of getBookReferences(title,sourceKey,c.gameType||GameType.Vampire))if(ref.pages)line(`${ref.book} - p. ${ref.pages}${ref.pagination==='pdf'?' do PDF':''}${ref.language==='pt-BR'?' (pt-BR)':' (inglês)'}`,8);};
 const grid=(items:{name:string;value:number}[],columns=3)=>{const rows=Math.ceil(items.length/columns),width=174/columns;room(rows*6+3);doc.setFontSize(9);doc.setTextColor(...ctx.ink);for(let col=0;col<columns;col++)for(let row=0;row<rows;row++){const item=items[col*rows+row];if(item)doc.text(`${item.name}: ${item.value}`,18+col*width,y+row*6);}y+=rows*6+3;};
 const identity: Parameters<typeof pdfIdentity>[2] = [
  [wolf ? 'Tribo' : 'Clã', wolf ? (c.tribe ? tribes[c.tribe]?.name : undefined) : (c.clan ? clans[c.clan]?.name : undefined)],
  [wolf ? 'Mentor' : 'Senhor', wolf ? c.mentor : c.sire],
  ['Conceito', c.concept], ['Augúrio', wolf && c.auspice ? auspices[c.auspice]?.name : undefined], ['Seita ou facção', c.chronicle?.faction],
  ['Geração', wolf ? undefined : c.generation], ['Potência de Sangue', wolf ? undefined : c.bloodPotency],
  ['Tipo de predador', wolf ? undefined : fnGetPredatorTypes(t).find(item => item.id === c.predatorType)?.name],
 ];
 try {
  y = pdfHeader(doc, c.name, color, identity, c.portraitUrl);
 } catch {
  warnings.push('O retrato não pôde ser incorporado.');
  y = pdfHeader(doc, c.name, color, identity);
 }
 if(c.npcTemplate){heading('Paradas do NPC');grid((['physical','social','mental','power'] as const).map((key,i)=>({name:['Física','Social','Mental','Poder'][i],value:c.npcTemplate![key]})),2);}
 else {
  heading('Atributos');
  y = pdfTraits(doc, y, format, { Físicos: aAttributeList.slice(0, 3), Sociais: aAttributeList.slice(3, 6), Mentais: aAttributeList.slice(6) },
   key => ({ label: t('attributes.list.'+key), value: c.attributes[key as keyof typeof c.attributes] }));
  heading('Habilidades');
  y = pdfTraits(doc, y, format, { Físicas: aSkillList.slice(0, 9), Sociais: aSkillList.slice(9, 18), Mentais: aSkillList.slice(18) },
   key => ({ label: t('skills.list.'+key), value: c.skills[key as keyof typeof c.skills],
    specialty: c.specialties.filter(s => s.skill === key).map(s => s.name).join(', ') }));
 }
 if (c.npcTemplate && c.specialties.length) {
  heading('Especializações');
  y = pdfColumns(doc, y, [{ rows: c.specialties.map(s => ({ label: t('skills.list.' + s.skill), specialty: s.name })) }]);
 }
 y = pdfAdvantages(doc, y, [
  { title: wolf ? 'Renome e Dons' : 'Disciplinas', rows: wolf
   ? [...(['glory','honor','wisdom'] as const).map((name,i) => ({ label: ['Glória','Honra','Sabedoria'][i], value: c.renown[name] })),
      ...(c.gifts || []).map(g => W5_GIFTS.find(x => x.id === g.id)?.name || g.id)]
   : Object.entries(c.disciplines).filter(([,value]) => value > 0).map(([key,value]) => ({ label: disciplines[key]?.name || key, value })) },
  { title: 'Vantagens', rows: [
   ...c.advantages.map(item => ({ label: item.name, value: item.cost })),
   ...c.loresheets.map(item => ({ label: fnGetLoresheets(t).find(sheet => sheet.id === item.id)?.name ?? item.id, value: item.level })),
  ] },
  { title: 'Defeitos', rows: c.flaws.map(item => ({ label: item.name, value: item.cost })) },
 ], color, format);
 heading('Condição atual');field(wolf?'Fúria':'Fome',wolf?c.rage:c.hunger);
 const tracks: SheetTrack[] = [];
 for (const key of ['health', 'willpower'] as const) {
  if (c.npcTemplate?.kind === 'spirit' && key === 'willpower') continue;
  const capacity = trackCapacity(c, key);
  const damage = characterDamage(c, key);
  tracks.push({
   label: key === 'health' ? 'Vitalidade' : 'Força de Vontade',
   value: `${trackRemaining(c, key)}/${capacity} livres`,
   boxes: { capacity, marks: Array.from({ length: capacity }, (_, index) =>
    index < damage.aggravated ? '×' : index < damage.aggravated + damage.superficial ? '/' : '') },
  });
 }
 if (!wolf) tracks.push({ label: 'Humanidade', value: String(c.humanity), dots: { capacity: 10, filled: c.humanity } });
 y = pdfTracks(doc, y, tracks, color, tracks.length);
 line('/ Dano superficial    × Dano agravado', 8);
 const formHealth = lunaFormHealth(c);
 if (formHealth) field('Vitalidade por forma', Object.entries(formHealth).map(([form, maximum]) => `${form} ${maximum}`).join(' · '));
 if(wolf){field('Harano',c.harano);field('Hauglosk',c.hauglosk);}
 if(y>55)newPage();
 heading('História, Convicções e Pilares');
 field('Ambição',c.ambition);field('Desejo',c.desire);
 if(c.convictions?.length){heading('Convicções');for(const conviction of c.convictions){field('Convicção',conviction.belief);field('Pilar associado',conviction.touchstone);}}
 if(c.touchstoneLinks?.length){heading('Pilares');for(const link of c.touchstoneLinks){field('Nome',link.name);field('Vínculo',link.relationship);}}
 field('Pilares e anotações',c.touchstones);
 if(c.backstory){heading('História do personagem');line(c.backstory);}
 if(c.chronicle&&Object.values(c.chronicle).some(Boolean)){heading('Crônica e território');fields(c.chronicle);}
 if(c.narrative){heading('Narrativa do NPC');fields(c.narrative);}
 if(c.relationships?.length){heading('Relacionamentos');for(const relationship of c.relationships){const display={...relationship,clan:relationship.clan?clans[relationship.clan]?.name:undefined,tribe:relationship.tribe?tribes[relationship.tribe]?.name:undefined};fields(display);y+=3;}}
 if(c.caernRecord){
  heading('Registro do caern');
  const {value,xpSpent,traits,...textFields}=c.caernRecord;
  const traitLabels=Object.entries(traits||{}).filter(([,r])=>r>0).map(([id,r])=>{const t=W5_CAERN_TRAIT_MAP[id];return t?(t.max===1?t.name:`${t.name} ${r}`):`${id} (${r})`;});
  fields({
   ...textFields,
   ...(value!==undefined&&value>0?{value:`${value}/5`}:{}),
   ...(xpSpent!==undefined&&xpSpent>0?{xpSpent:String(xpSpent)}:{}),
   ...(traitLabels.length?{traits:traitLabels.join(', ')}:{}),
  });
 }
 if(c.sessionZero&&Object.values(c.sessionZero).some(Boolean)){heading('Acordos da mesa');fields(c.sessionZero);}
 newPage();heading(wolf?'Dons, Ritos e referências':'Disciplinas, poderes e referências');
 if(wolf){for(const gift of c.gifts||[]){const detail=W5_GIFTS.find(g=>g.id===gift.id);heading(detail?.name||gift.id);const entry=w5GiftReference(gift.id,locale);if(entry){line(entry.description);for(const [label,value] of entry.fields)field(label,value);field(locale==='pt'?'Sistema':'System',entry.system);}if(detail)sources(detail.name);}}
 else for(const [key,dots] of Object.entries(c.disciplines).filter(([,n])=>n>0)){
  const detail=disciplines[key];heading(`${detail?.name||key} - nível ${dots}`);if(detail?.description)line(detail.description);
  const ids=c.disciplinePowers[key]||[];
  if(!ids.length)line('Nenhum poder selecionado nesta Disciplina.');
  for(const id of ids){const power=detail?.powers.find(p=>p.id===id);heading(power?`${power.name} - nível ${power.level}`:id);if(power){line(power.description);field('Sistema',power.system);field('Custo',power.cost);sources(power.name,`power:${key}:${id}`);}}
 }
 for(const [title,items] of [['Ritos / rituais',c.rituals],['Talismãs',c.talismans]] as const)if(items.length){heading(title);for(const item of items){heading(item.name);const entry=wolf?w5RiteReference(item.id,locale):v5RitualReference(item.id,locale);line(entry?.text??item.description);sources(item.name);}}
 if(c.predatorType){const predator=fnGetPredatorTypes(t).find(p=>p.id===c.predatorType);if(predator){heading(`Tipo de predador - ${predator.name}`);line(predator.description);sources(predator.name,`predator:${predator.id}`);}}
 for(const title of ['Vantagens','Defeitos'] as const){const items=title==='Vantagens'?c.advantages:c.flaws;if(items.length){heading(`${title} - descrição`);for(const item of items){heading(`${item.name} - ${item.cost} pontos`);line(advantageReferenceText(item,c.gameType));sources(item.name,`${wolf?"wolfadvantage":"advantage"}:${item.id}`);}}}
 if(c.clan==='thinblood' && c.thinCurse) field('Maldição herdada',clans[c.thinCurse]?.name || c.thinCurse);
 if(c.clan==='thinblood')for(const [key,names,prefix] of [['thinMerits',THIN_MERITS,'thinmerit'],['thinFlaws',THIN_FLAWS,'thinflaw']] as const)for(const id of c[key]||[]){heading(names[id]||id);line(thinTexts[key][id]||'');line('Sem custo no orçamento comum; cada Defeito compensa uma Qualidade.');sources(names[id]||id,`${prefix}:${id}`);}
 const loresheets=fnGetLoresheets(t);
 for(const selected of c.loresheets){const sheet=loresheets.find(s=>s.id===selected.id);const level=sheet?.levels.find(l=>l.level===selected.level);heading(`${sheet?.name||selected.id} - ${selected.level} ${selected.level===1?"ponto":"pontos"}`);if(level){line(level.name);if(sheet)line(sheet.description);line(level.description);field('Sistema',level.system);}if(sheet)sources(sheet.name,`loresheet:${sheet.id}`);}
 if(c.npcTemplate){heading('Capacidades do NPC');field('Paradas excepcionais',c.npcTemplate.exceptional);field('Poderes e capacidades',c.npcTemplate.abilities);}
 if(c.clan){heading(`Clã - ${clans[c.clan]?.name||c.clan}`);const alternate=hasAlternativeBane(c)?alternativeBane(c):null;field('Maldição',c.baneVariant==='alternative'&&alternate?`${alternate.name}: ${fifthEditionBane(alternate.clan, locale)?.text ?? alternate.summary}`:clans[c.clan]?.bane);if(alternate&&c.flaws.some(f=>['twicecursed','twice-cursed'].includes(f.id)))field('Maldição adicional',`${alternate.name}: ${fifthEditionBane(alternate.clan, locale)?.text ?? alternate.summary}`);field('Compulsão',clans[c.clan]?.compulsion);}
 if(c.resourceChoices&&Object.keys(c.resourceChoices).length){heading('Detalhes dos recursos');for(const [key,value] of Object.entries(c.resourceChoices))field([...c.advantages,...c.flaws].find(a=>a.id===key)?.name||key,value);}
 if(c.experience?.length){heading('Experiência');for(const entry of c.experience)line(`${entry.date} - ${entry.kind==='earned'?'Ganho':'Gasto'}: ${entry.amount} XP - ${entry.note}`);}
 const pages=sheetFooter(doc,c.name,color);
 return {blob:doc.output('blob'),pages,warnings};
}
async function deliverPdf(blob: Blob, name: string, suffix: string) {
 const fileName=`${(name||'personagem').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9_-]+/gi,'-').slice(0,80)||'personagem'}-${suffix}.pdf`;
 if(Capacitor.isNativePlatform()){
  const base64=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(new Error('Não foi possível preparar o PDF.'));reader.readAsDataURL(blob);});
  const saved=await Filesystem.writeFile({path:`pdf/${fileName}`,data:base64,directory:Directory.Cache,recursive:true});
  await Share.share({title:`Ficha - ${name}`,files:[saved.uri],dialogTitle:'Salvar ou compartilhar PDF'});
 }else{
  const url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=fileName;document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
 return fileName;
}

export async function exportCharacterPdf(c:Character,t:Translate,locale:'pt'|'en'='pt', format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo'){
 const pdf=await buildCharacterPdf(c,t,locale,format,themeId);
 const fileName=await deliverPdf(pdf.blob,c.name,'ficha');
 return {...pdf,fileName};
}

export async function exportV20Pdf(character: V20Character, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const edition = character.edition === 'v20' ? '20º Aniversário' : vampireEditionLabel(character.edition);
 const title = character.edition === 'medieval' ? 'Vampiro: A Idade das Trevas' : character.edition === 'ebony' ? 'Vampiros do Reino de Ébano' : character.edition === 'ghoul' ? 'Carniçais: Vício Fatal — 3ª edição' : `Vampiro: A Máscara — ${edition}`;
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.vampire);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha ${edition} - ${character.name}`, subject: title });
 let y = 20;
 function print(value: string, size = 10) {
  if (size >= 13) { y = sheetHeading(doc, value, y + 2, color); return; }
  doc.setFontSize(size);
  doc.setTextColor(...ctx.ink);
  for (const row of doc.splitTextToSize(value, 174) as string[]) {
   if (y > 276) { addThemedPage(doc); y = 20; }
   doc.text(row, 18, y);
   y += size * .45 + 1;
  }
 }
 const { balance, ratings, history, paths, powers, combinations } = evaluateXp(character);
 const { generation, bloodCapacity, bloodPerTurn } = generationRules(character);
 const bloodUse = revisedBloodUse(character);
 const generationFlaw = revisedThinBloodGenerationFlaw(character);
 const maxWillpower = ratings['Força de Vontade']['Força de Vontade'];
 y = pdfHeader(doc, character.name, color, [
  [character.edition === 'ghoul' || character.dhampir ? 'Tipo ou família' : character.edition === 'ebony' ? 'Legado' : 'Clã', character.dhampir ? 'Dhampir' : character.customLineage.name || character.clan], [character.edition === 'ghoul' ? 'Dominador' : 'Senhor', character.sire], ['Conceito', character.concept], ['Clã de origem',character.osirisOrigin],
  [character.edition === 'ghoul' || character.dhampirGhoul ? 'Geração da fonte de vitae' : 'Geração', character.dhampir && !character.dhampirGhoul ? '' : `${generation}ª`], ['Natureza', character.nature], ['Comportamento', character.demeanor], ['Moralidade', character.morality],
  ['Jogador', character.player], ['Crônica', character.chronicle], ['Seita', character.sect], ['Refúgio', character.haven],
 ]);
 for (const [name, groups] of [['Atributos', classicAttributes], ['Habilidades', vampireRules(character.edition).abilities]] as const) {
  print(name, 13);
  y = pdfTraits(doc, y, format, groups, trait => {
   const dots = ratings[name][trait];
   const specialty = dots >= 4 ? character.specialties[trait] : '';
   return { label: trait, value: dots ?? 0, specialty };
  });
 }
 const currentBlood = Math.min(character.play.blood ?? character.blood, bloodCapacity);
 const currentWillpower = Math.min(character.play.willpower ?? maxWillpower, maxWillpower);
 const humanity = ratings.Humanidade?.Humanidade;
 y = pdfAdvantages(doc, y, [
  ...(['Disciplinas', 'Antecedentes', 'Virtudes'] as const).map(category => ({
   title: category,
   rows: Object.entries(ratings[category]).filter(([, value]) => value > 0).map(([label, value]) => ({
    label: category === 'Disciplinas' ? vampireDisciplineLabel(character, label) : label, value, specialty: value >= 4 ? character.specialties[label] : undefined,
   })),
  })),
 ], color, format);
 print('Reservas e moralidade', 13);
 y = pdfTracks(doc, y, [
  permanentTrack('Força de Vontade', maxWillpower, 10, currentWillpower),
  { label: 'Pontos de sangue', value: `${currentBlood}/${bloodCapacity} · ${character.dhampir ? 'recupera 1 por dia' : `${bloodPerTurn} por turno`}${bloodUse ? ` · ${bloodUse.usable} para poderes e cura (×${bloodUse.multiplier})` : ''}`,
    boxes: { capacity: bloodCapacity, spent: bloodCapacity - currentBlood } },
  ...(humanity === undefined ? [] : [{
   label: character.morality || 'Humanidade', value: String(humanity), dots: { capacity: 10, filled: humanity },
  }]),
 ], color, humanity === undefined ? 2 : 3);
 const movementEffect = vampireMovementEffect(character, ratings.Atributos.Destreza);
 if (movementEffect) print(movementEffect);
 if (vampireInitialFaith(character)) print('Fé Verdadeira inicial · 1');
 print(`Vitalidade · ${character.play.condition}`, 13);
 const damageMarks: Record<string, TrackMark> = { Normal: '/', Contusão: '/', Letal: '×', Agravado: '✱' };
 y = pdfWounds(doc, y, vampireHealthTrack(character).map(({ label, penalty }, index) => ({
  label, penalty, mark: damageMarks[character.play.damage[index]],
 })), color);
 print(character.edition === 'v1' || character.edition === 'v2' ? '/ Normal    ✱ Agravado' : '/ Contusão    × Letal    ✱ Agravado', 8);
 if (character.notes || vampireClanWeakness(character) || character.qualities.length || character.flaws.length || generationFlaw || Object.keys(character.magic).length || character.learnedRituals.length || powers.length || history.length) {
  addThemedPage(doc); y = 20;
  print('Detalhes e evolução', 13);
 }
 const weakness = vampireClanWeakness(character);
 if (weakness) print(`Fraqueza: ${weakness}`);
 if (character.notes) {
  print('História e anotações', 13);
  for (const paragraph of character.notes.split('\n').filter(Boolean)) print(paragraph);
 }
 for (const item of character.qualities) print(`Qualidade: ${item.name} (${item.cost})`);
 if (generationFlaw && character.personalDiscipline.name) print(`${character.personalDiscipline.name}: ${character.personalDiscipline.notes}`);
 if (generationFlaw) print(`Defeito: ${generationFlaw.name} (${generationFlaw.cost})`);
 for (const item of character.flaws) print(`Defeito: ${item.name} (${item.cost})`);
 for (const [art, magic] of Object.entries(character.magic)) {
  if (!ratings.Disciplinas[art]) continue;
  print(character.edition !== 'v1' && magic.path ? `${art} · Trilha primária: ${magic.path}` : art);
  if (magic.ritual) print(`Ritual inicial: ${magic.ritual}`);
  for (const [path, points] of Object.entries(paths[art] ?? {})) print(`${path}: ${points}`);
 }
 for (const ritual of character.learnedRituals) print(`${ritual.art} · ${ritual.name} (${ritual.level})`);
 for (const name of combinations) print(`Poder combinado · ${name}`);
 for (const power of powers) print(`${power.discipline} ${power.level} · ${power.name}`);
 y += 3;
 print(`Experiência · ${balance} disponíveis`, 13);
 for (const entry of history) print(`${entry.label} · ${entry.points > 0 ? '+' : ''}${entry.points} XP`);
 sheetFooter(doc, character.name, color);
 return deliverPdf(doc.output('blob'), character.name, `${character.edition}-ficha`);
}


export async function exportM20Pdf(mage: Mage, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.mage);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha - ${mage.name}`, subject: ascensionTitles[mage.edition] });
 let y = 20;
 function print(value: string, size = 10) {
  if (size >= 13) { y = sheetHeading(doc, value, y + 2, color); return; }
  doc.setFontSize(size);
  doc.setTextColor(...ctx.ink);
  for (const row of doc.splitTextToSize(value, 174) as string[]) {
   if (y > 276) { addThemedPage(doc); y = 20; }
   doc.text(row, 18, y);
   y += size * .45 + 1;
  }
 }
 const { ratings, xp, history } = advancement(mage);
 y = pdfHeader(doc, mage.name, color, [
  ['Conceito', mage.concept], ['Facção', mage.faction], ['Afiliação', mage.group], ['Essência', mage.essence],
  ['Afinidade', sphereLabel(mage, mage.affinity)], ['Natureza', mage.nature], ['Comportamento', mage.demeanor], ['Paradoxo inicial', 0],
 ]);
 for (const [category, groups] of [['attributes', mageAttributeGroups(mage)], ['skills', mageSkillGroups(mage)]] as const) {
  print(mageLabels[category], 13);
  y = pdfTraits(doc, y, format, groups, name => {
   const dots = ratings[category][name];
   const specialty = mage.specialties[name];
   return { label: name, value: dots ?? 0, specialty };
  });
 }
 y = pdfAdvantages(doc, y, Object.entries(ratings)
  .filter(([category]) => !['attributes', 'skills', 'arete', 'willpower', 'quintessence'].includes(category))
  .map(([category, traits]) => ({
   title: mageLabels[category as keyof typeof mageLabels],
   rows: Object.entries(traits).filter(([, value]) => value > 0).map(([name, value]) => ({
    label: category === 'spheres' ? sphereLabel(mage, name) : category === 'skills' ? mageSkillLabel(mage, name) : name, value, specialty: mage.specialties[name],
   })),
  })), color, format);
 print('Arete e reservas', 13);
 y = pdfTracks(doc, y, [
  { label: 'Arete', value: String(ratings.arete.arete), dots: { capacity: 10, filled: ratings.arete.arete } },
  permanentTrack('Força de Vontade', ratings.willpower.willpower),
  { label: 'Quintessência inicial', value: String(ratings.quintessence.quintessence) },
 ], color, 3);
 for (const [label, value] of mageMeritEffects(mage)) print(`${label} · ${value}`);
 print('Vitalidade', 13);
 const wounds = healthLevels.map((label, index) => ({ label, penalty: woundPenalties[index + 1] }));
 if (mageExtraWound(mage)) wounds.unshift({ label: healthLevels[0], penalty: 0 });
 y = pdfWounds(doc, y, wounds, color);
 addThemedPage(doc); y = 20;
 print('Foco e detalhes da crônica', 13);
 print(`Paradigma: ${mage.paradigm}`);
 if (mage.edition === 'm20') {
  print(`Prática: ${mage.practice}`);
  mage.instruments.filter(item => item.trim()).forEach(item => print(item));
 } else {
  Object.entries(mage.focusBySphere).filter(([name, value]) => value.trim() && ratings.spheres[name] > 0).forEach(([name,value]) => print(`Foco de ${name}: ${value}`));
  if (mage.edition === 'mage3') print(`Ressonância ${mage.resonance.type}: ${mage.resonance.trait} (1)`);
 }
 if (mage.notes) print(mage.notes);
 mage.merits.forEach(item => print(`Qualidade: ${mageTraitLabel(item)} (${item.cost})`));
 mage.flaws.forEach(item => print(`Defeito: ${mageTraitLabel(item)} (${item.cost})`));
 print(`Experiência · ${xp} disponíveis`, 13);
 history.forEach(entry => print(`${entry.name} · ${entry.points > 0 ? '+' : ''}${entry.points} XP`));
 sheetFooter(doc, mage.name, color);
 return deliverPdf(doc.output('blob'), mage.name, `${mage.edition}-ficha`);
}


export async function exportSF20Pdf(fighter: Fighter, locale: 'pt' | 'en' = 'pt', format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.fighter);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha SF20 - ${fighter.name}`, subject: 'Street Fighter RPG — 20 Anos' });
 let y = 20;
 function print(value: string, size = 10) {
  if (size >= 13) { y = sheetHeading(doc, value, y + 2, color); return; }
  doc.setFontSize(size);
  doc.setTextColor(...ctx.ink);
  for (const line of doc.splitTextToSize(value, 174) as string[]) {
   if (y > 276) { addThemedPage(doc); y = 20; }
   doc.text(line, 18, y);
   y += size * .45 + 1;
  }
 }
 const result = sfXp(fighter);
 const cards = sfCards(fighter, result);
 y = pdfHeader(doc, fighter.name, color, [
  ['Conceito', fighter.concept], ['Estilo', sfPortuguese(fighter.style, locale)], ['Origem', fighter.origin], ['Elemento', fighter.element],
  ['Jogador', fighter.player], ['Escola', fighter.school], ['Equipe', fighter.team],
 ]);
 for (const [category, groups] of [['attributes', fighterAttributes], ['skills', fighterSkills]] as const) {
  print(fighterLabels[category], 13);
  y = pdfTraits(doc, y, format, groups, name => {
   const dots = result.ratings[category][name];
   return { label: name, value: dots ?? 0 };
  });
 }
 print(`Honra permanente: ${startingHonor(fighter)} · Glória permanente: ${fighter.glory}`);
 const absorption = elementalAbsorption(fighter);
 if (absorption) print(`Absorção elemental: +1 contra ${absorption[0]} · −1 contra ${absorption[1]}`);
 y = pdfAdvantages(doc, y, (['backgrounds', 'techniques', 'renown'] as const).map(category => ({
  title: fighterLabels[category],
  rows: Object.entries(result.ratings[category]).filter(([, value]) => value > 0).map(([label, value]) => ({ label, value })),
 })), color, format);
 print('Reservas', 13);
 y = pdfTracks(doc, y, [
  permanentTrack('Chi', result.ratings.chi.chi),
  permanentTrack('Força de Vontade', result.ratings.willpower.willpower),
  { label: 'Saúde', value: String(result.ratings.health.health), boxes: { capacity: result.ratings.health.health } },
 ], color, 3);
 if (fighter.natural.length || fighter.implants.length || fighter.notes || result.combos.length || result.history.length) {
  addThemedPage(doc); y = 20;
  print('Detalhes do lutador', 13);
 }
 if (fighter.natural.length) print(`Habilidades naturais: ${fighter.natural.join(', ')}`);
 if (fighter.implants.length) print(`Áreas cibernéticas: ${fighter.implants.join(', ')}`);
 if (fighter.notes) print(fighter.notes);
 if (result.combos.length) {
  print('Combos', 13);
  for (const combo of result.combos) print(`${combo.moves.map(id => sfPortuguese(cards.find(card => card.id === id)?.name ?? id, locale)).join(' → ')}${combo.dizzy ? ' · Atordoante' : ''}`);
 }
 print(`Experiência · ${result.xp} disponíveis`, 13);
 for (const entry of result.history) print(`${sfPortuguese(entry.name, locale)} · ${entry.points > 0 ? '+' : ''}${entry.points} XP`);
 addThemedPage(doc);
 y = 20;
 print('Cartas de combate', 17);
 for (const card of cards) {
  if (y > 252) { addThemedPage(doc); y = 20; }
  print(`${sfPortuguese(card.name, locale)} · p. ${card.page}`, 12);
  print(`Velocidade ${card.speed} · Dano ${card.damage} · Movimento ${card.movement}`);
  print(`Custo em jogo: ${card.cost}`);
  y += 3;
 }
 sheetFooter(doc, fighter.name, color);
 return deliverPdf(doc.output('blob'), fighter.name, 'sf20-ficha');
}

export async function exportOtherClassicPdf(character: OtherCharacter, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const title = otherTitles[character.edition];
 const label = (name: string) => usesDarkness1(character) && (character.edition === 'darkness1' || name !== 'Lacaios') ? darkness1Label(name) : name;
 const changeling = isChangeling(character);
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const forsaken = isForsakenEdition(character.edition);
 const ctx = await initPdfTheme(doc, themeId, forsaken ? sheetColors.werewolf : changeling ? sheetColors.changeling : sheetColors.vampire);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha - ${character.name}`, subject: title });
 let y = 20;
 function print(text: string, size = 10) {
  if (size >= 13) { y = sheetHeading(doc, text, y + 2, color); return; }
  doc.setFontSize(size);
  doc.setTextColor(...ctx.ink);
  for (const row of doc.splitTextToSize(text, 174) as string[]) {
   if (y > 276) { addThemedPage(doc); y = 20; }
   doc.text(row, 18, y);
   y += size * .45 + 1;
  }
 }
 y = pdfHeader(doc, character.name, color, [
  ['Conceito', character.concept], [changeling ? 'Kith' : forsaken ? character.edition === 'forsaken2' ? 'Auspício' : 'Augúrio' : 'Clã', character.lineage],
  [changeling ? 'Corte' : forsaken ? 'Tribo' : 'Facção', character.faction], ['Aparência', character.seeming], ['Casa', character.house],
  [changeling ? 'Legado Seelie' : character.edition === 'mummy2' && !character.immortal.secondaryProfile ? 'Equilíbrio' : character.edition === 'demon' ? 'Virtude' : character.edition === 'geist2' ? 'Raiz' : character.edition === 'awakening2' ? 'Virtude' : character.edition === 'forsaken2' ? 'Sangue' : (usesDarkness1(character) || (character.edition === 'darkness2' || character.edition === 'vigil2')) ? 'Virtude' : 'Máscara', character.nature],
  [changeling ? 'Legado Unseelie' : character.edition === 'mummy2' && !character.immortal.secondaryProfile ? 'Fardo' : character.edition === 'demon' ? 'Vício' : character.edition === 'geist2' ? 'Florescimento' : character.edition === 'awakening2' ? 'Vício' : character.edition === 'forsaken2' ? 'Osso' : (usesDarkness1(character) || (character.edition === 'darkness2' || character.edition === 'vigil2')) ? 'Vício' : 'Réquiem', character.demeanor],
  [forsaken ? 'Pedra de Toque da Carne' : 'Pedra de Toque', character.touchstone],
  ['Pedra de Toque da Sombra', character.forsaken.boneTouchstone],
  ['Gatilhos de Kuruth', character.forsaken.kuruth],
  ...character.extraTouchstones.slice(0, character.merits['Pedras de Toque adicionais'] ?? 0)
   .map((value, index) => [`Pedra de Toque · Humanidade ${5 - index}`, value] as const),
 ]);
 for (const [key, groups] of [['attributes', attributeGroups(character)], ['skills', skillGroups(character)]] as const) {
  print(allocationLabels[key], 13);
  y = pdfTraits(doc, y, format, groups, name => {
   const dots = rating(character, key, name);
   const specialty = changeling
    ? (dots >= 4 ? character.changelingSpecialties[name] : '')
    : vigilSpecialties(character).filter(item => item.skill === name && item.name).map(item => item.name).join(', ');
   return { label: label(name), value: dots, specialty };
  });
 }
 const groups: { title: string; key: Allocation; names: readonly string[] }[] = [
  { title: changeling ? 'Artes' : 'Disciplinas', key: 'powers', names: [...new Set([...Object.keys(character.powers), ...Object.keys(character.bonus.powers ?? {}), ...learnedExperienceTraits(character, 'power')])] },
  ...(changeling ? [{ title: 'Reinos', key: 'realms', names: realms }, { title: 'Antecedentes', key: 'backgrounds', names: changelingBackgrounds }] as const : []),
 ];
 y = pdfAdvantages(doc, y, [
  ...groups.map(({ title, key, names }) => ({
   title, rows: names.flatMap(name => {
    const value = rating(character, key, name);
    return value > 0 ? [{ label: name, value }] : [];
   }),
  })),
  { title: 'Méritos', rows: [
   ...Object.entries(effectiveMerits(character)).filter(([, value]) => value > 0).map(([name, value]) => ({ label: label(name), value })),
   ...character.customMerits.map(item => ({ label: item.name, value: item.dots })),
  ] },
 ], color, format);
 if (isImmortalTemplate(character.edition)) {
  print(character.edition === 'demon' ? 'Modelo Demônio' : 'Modelo Ressurgido', 13);
  y = pdfIdentity(doc, y, immortalSummary(character.edition, character.immortal));
  if (character.edition === 'demon') y = pdfIdentity(doc, y, character.immortal.covers.filter(Boolean)
    .map(name => [name, vigilPurchasedRating(character, 'cover', name, 7)]));
 }
 if (character.edition === 'deviant') {
  print('Modelo Desviante', 13);
  for (const [k, v] of deviantSummary(character.deviant)) print(`${k}: ${v}`, 10);
 }
 if (character.edition === 'beast') {
  print('Modelo da Fera', 13);
  for (const [k, v] of beastSummary(character.beast)) print(`${k}: ${v}`, 10);
 }
 if (character.edition === 'promethean2') {
  print('Modelo dos Criados', 13);
  for (const [k, v] of promethean2Summary(character.promethean2)) print(`${k}: ${v}`, 10);
 }
 if (character.edition === 'lost2') {
  print('Modelo dos Perdidos', 13);
  for (const [k, v] of lost2Summary(character.lost2)) print(`${k}: ${v}`, 10);
 }
 if (isRevisedTemplate(character.edition)) {
  print(character.edition === 'awakening2' ? 'Modelo Desperto' : 'Modelo Devorador de Pecados', 13);
  y = pdfIdentity(doc, y, revisedSummary(character.edition, evolvedRevisedTraits(character)));
 if (character.edition === 'geist2' && character.revised.krewe.name) {
  print(character.revised.krewe.name, 13);
  y = pdfIdentity(doc, y, kreweRows(evolvedKrewe(character)));
 }
 }
 if (isVigil(character.edition)) {
  const v = character.vigil;
  print(character.edition === 'slasher' ? 'Modelo Slasher' : 'Modelo de caçador', 13);
  y = pdfIdentity(doc, y, character.edition === 'slasher' ?
   [['Papel', v.role], ['Senda', v.undertaking], ['Atributo', v.attribute], ['Habilidades da Senda', v.skills.map(label).join(', ')],
    ['Profissão anterior', v.pastProfession], ['Sinal ou Perturbação', v.tell]] :
   [['Patamar', v.tier], ['Organização', v.organization], ['Status', v.status || ''], ['Profissão', v.profession],
    ['Especialidade da Profissão', v.specialty ? `${label(v.specialtySkill)} · ${v.specialty}` : ''],
    ['Habilidades profissionais', character.edition === 'vigil2' ? v.trainingSkills.slice(0, (effectiveMerits(character)['Treinamento Profissional'] ?? 0) >= 3 ? 3 : 2).filter(Boolean).map(label).join(', ') : ''],
    ['Especialidades profissionais', character.edition === 'vigil2' && (effectiveMerits(character)['Treinamento Profissional'] ?? 0) >= 3 ? v.trainingSpecialties.filter(item => item.name).map(item => `${label(item.skill)} · ${item.name}`).join('; ') : ''],
    ['Táticas', [...v.tactics.filter(Boolean), ...learnedExperienceTraits(character, 'tactic')].join(', ')], ['Dons', vigilEndowments(character).join(', ')]]);
  if (character.edition === 'slasher') for (const item of slasherTraits(v.undertaking)) print(item);
 }
 print('Valores da ficha', 13);
 const values = derived(character);
 const tracks: SheetTrack[] = [
  permanentTrack('Força de Vontade', values['Força de Vontade'], values['Força de Vontade']),
  { label: changeling ? 'Vitalidade feérica' : 'Vitalidade', value: String(values.Vitalidade), boxes: { capacity: values.Vitalidade } },
 ];
 if (changeling) tracks.push({ label: 'Vitalidade mortal', boxes: { capacity: values['Vitalidade mortal'] } });
 const morality = Object.entries(values).find(([name]) => ['Moralidade', 'Humanidade', 'Integridade', 'Harmonia', 'Sabedoria', 'Memória', 'Cobertura'].includes(name));
 if (morality) tracks.push({ label: morality[0], value: String(morality[1]), dots: { capacity: 10, filled: morality[1]! } });
 if (values['Reserva de Vitae']) {
  const capacity = values['Reserva de Vitae'];
  const current = character.vitae;
  tracks.push({ label: 'Vitae', value: current === null ? String(capacity) : `${current}/${capacity}`,
   boxes: { capacity, spent: current === null ? 0 : Math.max(0, capacity - current) } });
 }
 y = pdfTracks(doc, y, tracks, color, tracks.length === 3 ? 3 : 2);
 y = pdfIdentity(doc, y, Object.entries(values).filter(([name]) =>
  !['Força de Vontade', 'Vitalidade', 'Reserva de Vitae', 'Humanidade', 'Moralidade', 'Vitalidade mortal'].includes(name)));
 for (const language of character.meritLanguages) print(`Idioma: ${language || 'a especificar'} (1)`);
 for (const item of character.traits) print(`${item.kind === 'quality' ? 'Qualidade' : 'Defeito'}: ${item.name} (${item.dots})`);
 for (const [group, title] of [['classicGift', 'Dom'], ['classicFreeGift', 'Dom'], ['classicFreeRite', 'Rito'], ['scale', 'Escala do Dragão'], ['devotion', 'Devoção'], ['legacy', 'Legado'], ['attainment', 'Dote'], ['affinity', 'Afinidade'], ['utterance', 'Elocução'], ['embed', 'Poder demoníaco']] as const) {
  for (const name of learnedExperienceTraits(character, group)) print(`${title} · ${name}`);
 }
 for (const name of [...learnedExperienceTraits(character, 'praxis'), ...learnedExperienceTraits(character, 'freePraxis')]) print(`Práxis · ${name}`);
 for (const name of [...learnedExperienceTraits(character, 'ritual'), ...learnedExperienceTraits(character, 'freeRitual')]) print(`Ritual · ${name}`);
 for (const name of [...learnedExperienceTraits(character, 'facet'), ...learnedExperienceTraits(character, 'renownFacet')]) print(`Faceta · ${name}`);
 const renderedSkills = Object.values(skillGroups(character)).flat();
 const extraSpecialties = vigilSpecialties(character).filter(item => item.name && (changeling || !renderedSkills.includes(item.skill)));
 if (extraSpecialties.length) {
  print('Especialidades', 13);
  y = pdfColumns(doc, y, [{ rows: extraSpecialties.map(item => ({ label: label(item.skill), specialty: item.name })) }]);
 }
 if (forsaken) {
  print('Formas Uratha', 13);
  for (const form of forsakenForms(character)) print(`${form.name} · TAM ${form.size} · VIT ${form.health} · DESL ${form.speed} · INI ${form.initiative} · DEF ${form.defense}`);
  print('Dons e Ritos', 13);
  for (const name of forsakenPowerNames(character)) print(name);
  if (character.forsaken.specialty) print(`${label(character.forsaken.bonusSkill)} · ${character.forsaken.specialty}`);
 }
 for (const item of character.aspirations) if (item) print(`Aspiração: ${item}`);
 for (const item of character.breakingPoints) if (item.trim()) print(`Ponto de Ruptura: ${item}`);
 if (character.ritual) print(`Ritual: ${character.ritual}`);
 if (character.notes) print(character.notes);
 sheetFooter(doc, character.name, color);
 return deliverPdf(doc.output('blob'), character.name, `${character.edition}-ficha`);
}


export async function exportOrientPdf(character: OrientCharacter, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.vampire);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha - ${character.name}`, subject: orientTitle, creator: 'Whitewolf' });
 let y = pdfHeader(doc, character.name, color, [
  ['Conceito', character.concept], ['Corte', character.court], ['Wu', character.wu],
  ['Direção', character.direction], ['Darma', character.dharma], ['Nível de Darma', 1],
  ['Natureza Hun', character.nature], ['Comportamento', character.demeanor], ['Natureza P’o', character.poNature],
  ['Equilíbrio do Chi', orientBalance(character)], ['Estilo de Artes Marciais', orientRating(character, 'skills', 'Artes Marciais') ? character.martialStyle : ''],
 ]);
 const trait = (group: OrientGroup) => (name: string) => {
  const value = orientRating(character, group, name);
  return value > 0 ? { label: name, value } : undefined;
 };
 for (const [group, title, groups] of [
  ['attributes', 'Atributos', orientAttributes],
  ['skills', 'Habilidades', orientSkills],
  ['powers', 'Disciplinas', orientPowers],
 ] as const) {
  y = sheetHeading(doc, title, y, color);
  y = pdfTraits(doc, y, format, groups, name => trait(group)(name) ?? (group !== 'powers' ? { label: name, value: 0 } : undefined));
 }
 y = sheetHeading(doc, 'Vantagens e virtudes', y, color);
 y = pdfColumns(doc, y, [
  {title:'Antecedentes', rows:orientBackgrounds.flatMap(name => trait('backgrounds')(name) ?? [])},
  {title:'Virtudes do Chi', rows:orientCatalog.chi.flatMap(name => trait('chi')(name) ?? [])},
  {title:'Virtudes da Alma', rows:orientCatalog.soul.filter(name => name !== 'Força de Vontade').flatMap(name => trait('soul')(name) ?? [])},
 ], format);
 y = pdfTracks(doc, y, [permanentTrack('Força de Vontade', orientRating(character, 'soul', 'Força de Vontade'))], color, 1);
 y = sheetHeading(doc, 'Vitalidade', y, color);
 y = pdfWounds(doc, y, orientHealthTrack(character), color);
 if (character.demonForm.includes('Tamanho Enorme')) {
  y = sheetHeading(doc, 'Vitalidade na forma demoníaca', y, color);
  y = pdfWounds(doc, y, orientHealthTrack(character, true), color);
 }
 const sections: [string, readonly string[]][] = [
  ['Forma demoníaca', character.demonForm],
  ['Ritos', character.rites.map(rite => `${rite.name} · Nível ${rite.level}`)],
  ['Qualidades e Defeitos', character.traits.map(item => `${item.name} · ${item.cost} pontos`)],
  ['Anotações', character.notes ? [character.notes] : []],
 ];
 for (const [title, rows] of sections) {
  if (rows.length === 0) continue;
  y = sheetHeading(doc, title, y, color);
  y = pdfColumns(doc, y, [{rows}]);
 }
 sheetFooter(doc, character.name, color);
 return deliverPdf(doc.output('blob'), character.name, 'oriente-ficha');
}

export async function exportW2Pdf(character: W2Character, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const { backgrounds: w2Backgrounds, gifts: w2Gifts, groups: w2Groups } = garouRules(character.edition);
 const title = garouTitles[character.edition];
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.werewolf);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha - ${character.name}`, subject: title });
 let y = pdfHeader(doc, character.name, color, [
  ['Conceito', character.concept], ['Raça', character.race], ['Augúrio', character.auspice], ['Tribo', character.tribe],
  ['Gênero', character.gender], ['Matilha', character.pack], ['Aparência', character.appearance], ['Posto', '1 · Cliath'],
 ]);
 for (const [key, title] of [['attributes', 'Atributos'], ['skills', 'Habilidades']] as const) {
  y = sheetHeading(doc, title, y + 2, color);
  y = pdfTraits(doc, y, format, w2Groups[key], name => {
   const value = w2Rating(character, key, name);
   const specialty = value >= 4 ? character.specialties[name] : '';
   return { label: name, value, specialty };
  });
 }
 const gear = [
  ...character.rituals.map(name => ['Ritual', name] as const),
  ...character.fetishes.map(name => ['Fetiche', name.slice(10)] as const),
  ['Totem da matilha', character.totem.slice(8)] as const,
 ];
 y = pdfAdvantages(doc, y, [
  { title: 'Antecedentes', rows: w2Backgrounds.flatMap(label => {
   const value = w2Rating(character, 'backgrounds', label);
   return value ? [{ label, value }] : [];
  }) },
  { title: 'Dons', rows: chosenGifts(character).flatMap(id => w2Gifts.find(gift => gift.id === id)?.name ?? []) },
  { title: 'Rituais e fetiches', rows: gear.filter(([, value]) => value).map(([name, value]) => `${name}: ${value}`) },
 ], color, format);
 y = sheetHeading(doc, 'Características Garou', y + 2, color);
 y = pdfTracks(doc, y, w2Stats.map(name => permanentTrack(name, w2Rating(character, name, name))), color, 3);
 y = pdfIdentity(doc, y, renownNames.map((name, i) => [name, w2Renown(character)[i]] as const));
 y = sheetHeading(doc, 'Vitalidade', y + 2, color);
 y = pdfWounds(doc, y, garouVitalities(character).map(label => ({ label, penalty: [0, 1, 1, 2, 2, 5, 0][vitalities.indexOf(label)] })), color);
 const deformities = [...character.deformities, character.customDeformity].filter(Boolean);
 if (deformities.length) y = pdfIdentity(doc, y, [['Deformidades', deformities.join(', ')]]);
 if (character.notes) {
  addThemedPage(doc);
  y = sheetHeading(doc, 'Anotações', 20, color);
  doc.setFontSize(10);
  for (const row of doc.splitTextToSize(character.notes, 174) as string[]) {
   if (y > 276) { addThemedPage(doc); y = 20; }
   doc.text(row, 18, y);
   y += 5.5;
  }
 }
 sheetFooter(doc, character.name, color);
 return deliverPdf(doc.output('blob'), character.name, `${character.edition}-ficha`);
}

export async function exportWraithPdf(character: import('./wraith').Wraith, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const { arcLabel, wraithGroups, wraithKnownArts, wraithPathos, wraithXp } = await import('./wraith');
 const { wraithTitles } = await import('./wraithEditions');
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.mage);
 const color = ctx.primary;
 const title = wraithTitles[character.edition];
 const progress = wraithXp(character);
 doc.setProperties({ title: `Ficha - ${character.name}`, subject: title });
 let y = pdfHeader(doc, character.name, color, [
  ['Conceito', character.concept], ['Natureza', character.nature], ['Comportamento', character.demeanor],
  ['Jogador', character.player], ['Crônica', character.chronicle], ['Círculo', character.circle],
  ...Object.entries(character.guildStatus),
 ]);
 const groups = wraithGroups(character.edition);
 for (const [group, name] of [['attributes', 'Atributos'], ['skills', 'Habilidades']] as const) {
  y = sheetHeading(doc, name, y, color);
  y = pdfTraits(doc, y, format, groups[group], label => {
   const value = progress.rating[group][label];
   return { label, value, specialty: value >= 4 ? character.specialties[label] : '' };
  });
 }
 y = pdfAdvantages(doc, y, [
  { title: 'Antecedentes', rows: Object.entries(progress.rating.backgrounds).filter(([, value]) => value).map(([label, value]) => ({ label, value })) },
  { title: 'Paixões', rows: character.passions.map(item => ({ label: `${item.text} (${item.emotion})`, value: item.points + item.bonus })) },
  { title: 'Grilhões', rows: character.fetters.map(item => ({ label: item.text, value: item.points + item.bonus })) },
 ], color, format);
 y = sheetHeading(doc, arcLabel(character.edition), y, color);
 y = pdfIdentity(doc, y, Object.entries(progress.rating.arcs).filter(([, value]) => value));
 y = sheetHeading(doc, 'Reservas', y, color);
 y = pdfTracks(doc, y, [
  character.edition === 'wr1'
   ? { label: 'Corpus', value: '10', dots: { capacity: 10, filled: 10 } }
   : permanentTrack('Corpus', 10),
  permanentTrack('Força de Vontade', progress.willpower),
  { label: 'Pathos inicial', value: String(wraithPathos(character)), boxes: { capacity: 10 } },
 ], color, 3);
 const arts = wraithKnownArts(character, progress);
 if (arts.length || progress.basic.size) y = pdfColumns(doc, y, [{ rows: [
  ...arts.map(art => `${art.ref} · nível ${art.level}`),
  ...Array.from(progress.basic, name => `${name} · Habilidades básicas`),
 ] }]);
 y = sheetHeading(doc, `Experiência · ${progress.balance} disponíveis`, y, color);
 y = pdfColumns(doc, y, [{ rows: progress.history.map(entry => `${entry.label} · ${entry.delta > 0 ? '+' : ''}${entry.delta} XP`) }]);
 if (character.life || character.death || character.regret || character.notes) {
  addThemedPage(doc);
  y = sheetHeading(doc, 'História e anotações', 20, color);
  y = pdfIdentity(doc, y, [['Vida', character.life], ['Morte', character.death], ['Arrependimento', character.regret]]);
  if (character.notes) pdfColumns(doc, y, [{ rows: [character.notes] }]);
 }
 sheetFooter(doc, character.name, color);
 return deliverPdf(doc.output('blob'), character.name, `${character.edition}-ficha`);
}

export async function exportExpansionPdf(character: import('./expansions').ExpansionCharacter, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const { expansionAttributes, expansionSkills, expansionDerived, expansionLabel, expansionValue, expansionSpecialties, chosenExpansionPowers, traitNames, expansionPowerName, prometheanBestowments } = await import('./expansions');
 const { expansionTitles } = await import('./expansionEditions');
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.mage);
 const color = ctx.primary;
 const title = expansionTitles[character.edition];
 const label = (name: string) => expansionLabel(character.edition,name);
 const specialties = expansionSpecialties(character);
 doc.setProperties({ title: `Ficha - ${character.name}`, subject: title });
 let y = pdfHeader(doc, character.name, color, [
  ['Conceito',character.concept], [character.edition === 'awakening1' ? 'Senda' : 'Identidade sobrenatural',character.lineage],
  [character.edition === 'awakening1' ? 'Ordem' : 'Afiliação',character.affiliation],
  ['Jogador',character.player],['Crônica',character.chronicle],['Motivação',character.motivation],
  ['Método',character.method],['Residência',character.residence],
  ['Detalhe',character.variant], ['Motivação',character.nature], ['Conduta',character.demeanor], ['Chaves',character.keys.join(', ')],
  ['Melhoramento',prometheanBestowments[character.lineage] ?? ''],
 ]);
 for (const [group, heading, groups] of [
  ['attributes','Atributos',expansionAttributes(character.edition)],['skills','Habilidades',expansionSkills(character.edition,character.optional)],
 ] as const) {
  y = sheetHeading(doc,heading,y,color);
  y = pdfTraits(doc,y,format,groups,name => {
   const value = expansionValue(character,group,name);
   const specialty = [...new Set(specialties.filter(item => item.skill === name && item.name).map(item => item.name))].join(', ');
   return { label:label(name),value,specialty };
  });
 }
 const values = expansionDerived(character);
 const trackNames = new Set(['Força de Vontade', 'Vitalidade', 'Humanidade', 'Sabedoria', 'Claridade', 'Sinergia']);
 const tracks = Object.entries(values).flatMap(([name, value]): SheetTrack[] => {
  if (!trackNames.has(name)) return [];
  if (name === 'Força de Vontade') return [permanentTrack(name, value)];
  if (name === 'Vitalidade') return [{ label: name, boxes: { capacity: value } }];
  return [{ label: name, dots: { capacity: 10, filled: value } }];
 });
 y = pdfAdvantages(doc, y, [
  { title: 'Antecedentes e Méritos', rows: traitNames(character,'advantages').flatMap(name => {
   const value = expansionValue(character,'advantages',name);
   return value ? [{ label: label(name), value }] : [];
  }) },
  { title: expansionPowerName(character.edition), rows: [
   ...traitNames(character,'powers').flatMap(name => {
    const value = expansionValue(character,'powers',name);
    return value ? [{ label: name, value }] : [];
   }),
   ...chosenExpansionPowers(character).map(power => `${power.name} · ${power.level}`),
   ...character.customRotes.map(rote => `${rote.name} · ${Object.entries(rote.requirements).map(([name,rank]) => `${name} ${rank}`).join(', ')}`),
  ] },
  { title: 'Características derivadas', rows: Object.entries(values).filter(([name]) => !trackNames.has(name))
   .map(([name, value]) => `${label(name)}: ${value}`) },
 ], color, format);
 if (tracks.length) y = pdfTracks(doc, sheetHeading(doc, 'Reservas e condição', y, color), tracks, color, 3);
 const notes = [
  ...character.echoes.filter(Boolean).map(text => `Eco · ${text}`),
  ...character.minorAspects.filter(Boolean).map(text => `Aspecto menor · ${text}`),
  ...character.majorAspects.filter(Boolean).map(text => `Aspecto maior · ${text}`),
  ...character.traits.map(item => `${item.name} · ${item.value}`),
  character.notes,
 ].filter(Boolean);
 if (notes.length) {
  addThemedPage(doc);
  y = sheetHeading(doc,'Anotações',20,color);
  pdfColumns(doc,y,[{ rows:notes }]);
 }
 sheetFooter(doc,character.name,color);
 return deliverPdf(doc.output('blob'),character.name,`${character.edition}-ficha`);
}

export async function exportDarkMagePdf(c: import('./darkMage').DarkMage, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const { darkMageTitle, darkMageAttributes, darkMageSkills, darkMageNames, darkMageRating, darkMageAura, darkMageQuintessence } = await import('./darkMage');
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.mage);
 const color = ctx.primary;
 doc.setProperties({ title: c.name, subject: darkMageTitle });
 let y = pdfHeader(doc, c.name, color, [['Jogador', c.player], ['Conceito', c.concept], ['Sociedade', c.society], ['Natureza', c.nature], ['Comportamento', c.demeanor], ['Idade', c.age]]);
 for (const [group, title, groups] of [['attributes', 'Atributos', darkMageAttributes], ['skills', 'Habilidades', darkMageSkills]] as const) {
  y = sheetHeading(doc, title, y, color);
  y = pdfTraits(doc, y, format, groups, label => ({ label, value: darkMageRating(c, group, label),
   specialty: c.specialties.filter(item => item.skill === label).map(item => item.name).join(', ') }));
 }
 y = pdfAdvantages(doc, y, [
  { title: 'Fundação e Pilares', rows: (['foundation', 'pillars'] as const).flatMap(group => darkMageNames(c, group).map(label => ({ label, value: darkMageRating(c, group, label) }))) },
  { title: 'Antecedentes', rows: darkMageNames(c, 'backgrounds').filter(name => darkMageRating(c, 'backgrounds', name)).map(label => ({ label, value: darkMageRating(c, 'backgrounds', label) })) },
 ], color, format);
 y = pdfIdentity(doc, y, [['Aura', darkMageAura(c) ? `±${darkMageAura(c)}` : '0'], ['Quintessência inicial', darkMageQuintessence(c)], ['Pilar Natural', c.traits.some(item => item.name === 'Pilar Natural') ? c.naturalPillar : '']]);
 y = pdfTracks(doc, y, [permanentTrack('Força de Vontade', darkMageRating(c, 'willpower', 'Força de Vontade'))], color, 1);
 y = pdfWounds(doc, sheetHeading(doc, 'Vitalidade', y, color), healthLevels.map((label, index) => ({ label, penalty: woundPenalties[index + 1] })), color);
 if (c.traits.length) y = pdfColumns(doc, sheetHeading(doc, 'Qualidades e Defeitos', y, color), [{ rows: c.traits.map(trait => `${trait.name} · ${trait.cost}`) }]);
 if (c.notes) pdfColumns(doc, sheetHeading(doc, 'Anotações', y, color), [{ rows: [c.notes] }]);
 sheetFooter(doc, c.name, color);
 return deliverPdf(doc.output('blob'), c.name, 'darkMage-ficha');
}

export async function exportExaltedPdf(c: import('./exalted').ExaltedCharacter, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const { exaltedTitles, exaltedAttributes, exaltedSkills, exaltedVirtues, isSolar2, solarDiscount, solarRating, solarSecondary, solarWounds, solarExcellencies } = await import('./exalted');
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.mage);
 const color = ctx.primary;
 doc.setProperties({ title: c.name, subject: exaltedTitles[c.edition] });
 const second = isSolar2(c), skills = solarSkillNames(c), stats = solarSecondary(c);
 let y = pdfHeader(doc, c.name, color, [['Jogador', c.player], ['Casta', c.caste], ['Conceito', c.concept], ['Motivação', c.motivation], ['Habilidade Superna', c.supernal]]);
 y = pdfTraits(doc, sheetHeading(doc, 'Atributos', y, color), format, exaltedAttributes, label => ({ label, value: solarRating(c, 'attributes', label) }));
 y = pdfTraits(doc, sheetHeading(doc, 'Habilidades', y, color), format, {
  'Casta e Favorecidas': skills.filter(name => solarDiscount(c, name)),
  Outras: skills.filter(name => !solarDiscount(c, name) && solarRating(c, 'skills', name) > 0),
 }, label => ({ label, value: solarRating(c, 'skills', label), specialty: c.specialties.filter(item => item.skill === label).map(item => item.name).join(', ') }));
 y = pdfAdvantages(doc, y, [
  { title: second ? 'Antecedentes' : 'Méritos', rows: [...new Set([...Object.keys(c.initial.advantages), ...Object.keys(c.bonus.advantages)])]
    .map(label => ({ label, value: solarRating(c, 'advantages', label) })) },
  ...(second ? [{ title: 'Virtudes', rows: exaltedVirtues.map(label => ({ label, value: solarRating(c, 'virtues', label) })) }] : []),
 ], color, format);
 y = pdfIdentity(doc, y, [['Essência', stats.essence], ['Essência Pessoal', stats.personal], ['Essência Periférica', stats.peripheral],
  ['Defeito de Virtude', c.flaw], ['Gatilho de Limite', c.limit]]);
 y = pdfTracks(doc, y, [permanentTrack('Força de Vontade', stats.willpower)], color, 1);
 const health = solarWounds(c);
 y = pdfWounds(doc, sheetHeading(doc, 'Vitalidade', y, color), health.map(label => ({ label })), color);
 if (c.charms.length) y = pdfColumns(doc, sheetHeading(doc, 'Poderes', y, color), [{ rows: c.charms.map(item => `${item.name} · ${item.kind}${item.skill ? ` · ${item.skill}` : ''}${item.techniques?.length ? ` · ${item.techniques.join(', ')}` : ''}`) }]);
 for (const circle of solarInitiatedCircles(c)) {
  const initiation = c.sorcery[circle];
  if (initiation) y = pdfIdentity(doc, y, [[`Controle · Círculo ${circle}`, initiation.spell], ['Ritual de moldagem', initiation.ritual]]);
 }
 const excellencies = solarExcellencies(c);
 if (excellencies.length) y = pdfColumns(doc, sheetHeading(doc, 'Excelências automáticas', y, color), [{ rows: excellencies }]);
  if (c.intimacies.length) y = pdfColumns(doc, sheetHeading(doc, 'Intimidades', y, color), [{ rows: c.intimacies.map(item => second ? item.text : `${item.text} · ${item.kind} · ${item.strength} · ${item.mood}`) }]);
 if (c.notes) pdfColumns(doc, sheetHeading(doc, 'Anotações', y, color), [{ rows: [c.notes] }]);
 sheetFooter(doc, c.name, color);
 return deliverPdf(doc.output('blob'), c.name, `${c.edition}-ficha`);
}

export async function exportC20Pdf(c: import('./c20').C20Character, format: PdfRatingFormat = 'dots', themeId: ThemeId = 'limpo') {
 const { C20_TITLE, c20AbilityDisplay, c20Advancement, c20HealthTrack, c20MaxFor, c20SeemingTempers } = await import('./c20');
 const { c20Abilities, c20Arts, c20Attributes, c20Backgrounds, c20FindHouse, c20FindKith, c20Legacies, c20Realms, c20Seemings } = await import('../data/c20');
 const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
 const ctx = await initPdfTheme(doc, themeId, sheetColors.mage);
 const color = ctx.primary;
 doc.setProperties({ title: `Ficha - ${c.name || 'Changeling'}`, subject: C20_TITLE });
 const { ratings, xp, history } = c20Advancement(c);
 const kith = c20FindKith(c.kith);
 const house = c20FindHouse(c.house);
 const seeming = c20Seemings.find(s => s.id === c.seeming);
 const tempers = c20SeemingTempers(c);
 let y = pdfHeader(doc, c.name || 'Changeling', color, [
  ['Conceito', c.concept],
  ['Kith', kith?.name ?? ''],
  ['Afinidade', kith?.affinity ?? ''],
  ['Aspecto', seeming?.name ?? ''],
  ['Corte', c.court],
  ['Casa Nobre', house?.name ?? ''],
  ['Legado Primário', c20Legacies.find(l => l.id === c.primaryLegacy)?.name ?? ''],
  ['Legado Secundário', c20Legacies.find(l => l.id === c.secondaryLegacy)?.name ?? ''],
 ]);
 y = pdfTraits(doc, sheetHeading(doc, 'Atributos', y, color), format, c20Attributes, label => ({
  label,
  value: ratings.attributes[label] ?? 0,
  max: Math.max(5, c20MaxFor(c, 'attributes', label)),
  specialty: c.specialties[label],
 }));
 y = pdfTraits(doc, sheetHeading(doc, 'Habilidades', y, color), format, c20Abilities, label => ({
  label: c20AbilityDisplay(c, label),
  value: ratings.abilities[label] ?? 0,
  specialty: c.specialties[label],
 }));
 y = pdfAdvantages(doc, y, [
  { title: 'Antecedentes', rows: c20Backgrounds.filter(b => (ratings.backgrounds[b.name] ?? 0) > 0).map(b => ({ label: b.name, value: ratings.backgrounds[b.name] })) },
  { title: 'Artes', rows: c20Arts.filter(a => (ratings.arts[a.name] ?? 0) > 0).map(a => ({ label: a.name, value: ratings.arts[a.name] })) },
  { title: 'Reinos', rows: c20Realms.filter(r => (ratings.realms[r.name] ?? 0) > 0).map(r => ({ label: r.name, value: ratings.realms[r.name] })) },
 ], color, format);
 y = pdfTracks(doc, y, [
  permanentTrack('Glamour', ratings.glamour.glamour),
  permanentTrack('Força de Vontade', ratings.willpower.willpower),
  { label: 'Banalidade', value: String(tempers.banality), dots: { capacity: 10, filled: tempers.banality } },
 ], color, 3);
 y = pdfWounds(doc, sheetHeading(doc, 'Vitalidade', y, color), c20HealthTrack(c).map(lvl => ({ label: lvl.label, penalty: lvl.penalty })), color);
 if (kith || house || c.merits.length || c.flaws.length || c.notes || history.length) {
  addThemedPage(doc);
  y = 20;
  if (kith) {
   y = pdfColumns(doc, sheetHeading(doc, `Heranças e Fraqueza — ${kith.name}`, y, color), [{
    rows: [
     ...kith.birthrights.map(b => `${b.name}: ${b.description}`),
     `Fraqueza (${kith.frailty.name}): ${kith.frailty.description}`,
    ],
   }]);
  }
  if (house) {
   y = pdfColumns(doc, sheetHeading(doc, `Casa Nobre — ${house.name}`, y, color), [{
    rows: [
     `Dádiva (${house.boon.name}): ${house.boon.description}`,
     `Defeito (${house.flaw.name}): ${house.flaw.description}`,
    ],
   }]);
  }
  if (c.merits.length || c.flaws.length) {
   y = pdfColumns(doc, sheetHeading(doc, 'Qualidades e Defeitos', y, color), [{
    rows: [
     ...c.merits.map(m => `Qualidade: ${m.name} (${m.cost} pt)${m.note ? ` · ${m.note}` : ''}`),
     ...c.flaws.map(f => `Defeito: ${f.name} (+${f.cost} pt)${f.note ? ` · ${f.note}` : ''}`),
    ],
   }]);
  }
  if (c.notes) y = pdfColumns(doc, sheetHeading(doc, 'Anotações', y, color), [{ rows: [c.notes] }]);
  if (history.length) {
   pdfColumns(doc, sheetHeading(doc, `Experiência · ${xp} disponíveis`, y, color), [{
    rows: history.map(entry => `${entry.name} · ${entry.points > 0 ? `+${entry.points}` : entry.points} XP`),
   }]);
  }
 }
 sheetFooter(doc, c.name || 'Changeling', color);
 return deliverPdf(doc.output('blob'), c.name || 'Changeling', 'c20-ficha');
}

