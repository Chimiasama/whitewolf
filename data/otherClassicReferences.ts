import { requiem1ReferenceNote } from './requiem1ReferenceNotes';
import excerpts from './otherClassicBookExcerpts';
import requiem1Pt from '../docs/traducoes/requiem-1.json' with { type: 'json' };
import requiem2Pt from '../docs/traducoes/requiem-2.json' with { type: 'json' };
import { otherTitles, type OtherEdition } from '../lib/otherClassic';
import type { ReferenceEntry } from '../components/ClassicReference';

const files: Record<OtherEdition, string> = {
  requiem1: 'Vampire the Requem 1ed', requiem2: 'Vampire the Requiem 2ed', changeling2: 'Changeling2edPTBR',
};
const translations = { requiem1: requiem1Pt, requiem2: requiem2Pt };
type Note = readonly [pt: string, en: string];
const requiemDerived: Record<string, Note> = {
  'Força de Vontade': ['A reserva representa a determinação do personagem. O valor inicial é Determinação + Autocontrole.', 'The pool represents the character’s resolve. Its starting rating is Resolve + Composure.'],
  Vitalidade: ['Mede quanto dano o corpo suporta. Seu valor básico é Tamanho + Vigor.', 'Measures how much damage the body can take. Its base rating is Size + Stamina.'],
  Iniciativa: ['O modificador usado para determinar a ordem das ações é Destreza + Autocontrole.', 'The modifier used to determine action order is Dexterity + Composure.'],
  Deslocamento: ['A base para um adulto humanoide é 5 + Força + Destreza.', 'The base for an adult humanoid is 5 + Strength + Dexterity.'],
  Tamanho: ['Representa a escala do corpo e contribui para a Vitalidade. O valor padrão de um adulto é 5.', 'Represents body scale and contributes to Health. An adult’s default rating is 5.'],
  Vitae: ['O sangue que o vampiro pode gastar para alimentar seus poderes, curar-se e sustentar a não-vida.', 'The blood a vampire spends to fuel powers, heal, and sustain their unlife.'],
  'Reserva de Vitae': ['O máximo de Vitae que o vampiro pode armazenar. A Potência do Sangue determina esse máximo e o limite de gasto por turno.', 'The most Vitae a vampire can store. Blood Potency determines this maximum and the spending limit per turn.'],
};
const requiemDefense: Record<'requiem1' | 'requiem2', Note> = {
  requiem1: ['A Defesa básica é o menor valor entre Destreza e Raciocínio. Ela dificulta certos ataques contra o personagem.', 'Base Defense is the lower of Dexterity and Wits. It makes certain attacks against the character harder.'],
  requiem2: ['A Defesa básica soma Esportes ao menor valor entre Destreza e Raciocínio. Disciplinas como Celeridade podem aumentá-la.', 'Base Defense adds Athletics to the lower of Dexterity and Wits. Disciplines such as Celerity can increase it.'],
};

function derivedNote(edition: OtherEdition, title: string, locale: 'pt' | 'en'): ReferenceEntry | undefined {
  const changeling: Record<string, Note> = {
    'Força de Vontade': ['Mede a determinação do changeling. O valor inicial depende da Aparência feérica escolhida.', 'Measures the changeling’s determination. Its starting value depends on the character’s Seeming.'],
    Vitalidade: ['Registra os ferimentos e a condição do personagem. O número padrão de níveis pode ser afetado pelo Kith, como no caso dos Trolls.', 'Tracks the character’s injuries and condition. A Kith such as Troll can change the default number of levels.'],
  };
  const notes = edition === 'changeling2' ? changeling : requiemDerived;
  const text = title === 'Defesa' && edition !== 'changeling2' ? requiemDefense[edition] : Object.hasOwn(notes, title) ? notes[title] : undefined;
  if (!text) return;
  const book = edition === 'requiem1' ? 'World of Darkness Rulebook (2004) e Vampiro: O Réquiem, 1ª edição' : otherTitles[edition];
  return { title, text: text[locale === 'pt' ? 0 : 1], language: locale === 'pt' || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: `${book} · ${locale === 'pt' ? 'consulta resumida' : 'reference summary'}` };
}

export function otherReference(edition: OtherEdition, name: string, locale: 'pt' | 'en' = 'pt'): ReferenceEntry | undefined {
  const translated = locale === 'pt' && edition !== 'changeling2';
  const source: (typeof excerpts)[string] = translated ? translations[edition] : excerpts[edition];
  if (!Object.hasOwn(source, name)) {
    const effectiveLocale = edition === 'changeling2' ? 'pt' : locale;
    return derivedNote(edition, name, effectiveLocale) ?? (edition === 'requiem1' ? requiem1ReferenceNote(name, locale) : undefined);
  }
  const excerpt = source[name];
  return { title: name, text: excerpt.text, language: translated || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: translated ? `${otherTitles[edition]} · tradução PT-BR · original nas linhas ${excerpt.lines}`
      : `${otherTitles[edition]} · docs/${files[edition]}, linhas ${excerpt.lines}` };
}
