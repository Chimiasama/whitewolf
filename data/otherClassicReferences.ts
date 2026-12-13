import darkness1Excerpts from './darkness1BookExcerpts.json' with { type: 'json' };
import darkness1ScannedExcerpts from './darkness1ScannedExcerpts.json' with { type: 'json' };
import { darkness1Label } from './darkness1Labels';
import { darkness1Merits } from './darkness1Merits';
import { requiem1ReferenceNote } from './requiem1ReferenceNotes';
import excerpts from './otherClassicBookExcerpts';
import requiem1Pt from '../docs/traducoes/requiem-1.json' with { type: 'json' };
import requiem2Pt from '../docs/traducoes/requiem-2.json' with { type: 'json' };
import { attributeGroups, newOtherCharacter, otherTitles, skillGroups, type OtherEdition } from '../lib/otherClassic';
import type { ReferenceEntry } from '../components/ClassicReference';

const files: Record<Exclude<OtherEdition, 'darkness1'>, string> = {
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

// The PDF text layer omits page 101. Its Virtues were transcribed from the supplied image.
const baseExcerpts: Record<string, { title: string; text: string; pages: string }> = {
  ...darkness1Excerpts,
  ...darkness1ScannedExcerpts,
};

const mortal = newOtherCharacter('darkness1');
const sharedTraitNames = new Set([...Object.values(attributeGroups(mortal)).flat(), ...Object.values(skillGroups(mortal)).flat()]);

function derivedNote(edition: OtherEdition, title: string, locale: 'pt' | 'en'): ReferenceEntry | undefined {
  const changeling: Record<string, Note> = {
    'Força de Vontade': ['Mede a determinação do changeling. O valor inicial depende da Aparência feérica escolhida.', 'Measures the changeling’s determination. Its starting value depends on the character’s Seeming.'],
    Vitalidade: ['Registra os ferimentos e a condição do personagem. O número padrão de níveis pode ser afetado pelo Kith, como no caso dos Trolls.', 'Tracks the character’s injuries and condition. A Kith such as Troll can change the default number of levels.'],
  };
  const notes = edition === 'changeling2' ? changeling : requiemDerived;
  const text = title === 'Defesa' && edition !== 'changeling2' ? requiemDefense[edition === 'darkness1' ? 'requiem1' : edition] : Object.hasOwn(notes, title) ? notes[title] : undefined;
  if (!text) return;
  const book = edition === 'requiem1' ? 'World of Darkness Rulebook (2004) e Vampiro: O Réquiem, 1ª edição' : otherTitles[edition];
  return { title, text: text[locale === 'pt' ? 0 : 1], language: locale === 'pt' || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: `${book} · ${locale === 'pt' ? 'consulta resumida' : 'reference summary'}` };
}

export function otherReference(edition: OtherEdition, name: string, locale: 'pt' | 'en' = 'pt'): ReferenceEntry | undefined {
  if (edition === 'requiem2' && name === 'Pés Ligeiros') {
    return {
      title: locale === 'pt' ? name : 'Fleet of Foot',
      text: locale === 'pt'
        ? 'Pré-requisito: Esportes ••.\n\nEfeito: O personagem é incrivelmente rápido e corre muito mais depressa do que seu porte sugere. Ele ganha +1 de Deslocamento por ponto. Quem o persegue sofre −1 dado por ponto em testes de perseguição a pé.'
        : 'Prerequisite: Athletics ••.\n\nEffect: Your character is remarkably quick and runs far faster than her frame suggests. She gains +1 Speed per dot; anyone pursuing her suffers a –1 die penalty per dot to any foot chase rolls.',
      language: locale === 'pt' ? 'pt-BR' : 'en',
      source: otherTitles.requiem2 + ' · p. 121',
    };
  }
  const baseMerit = (edition === 'darkness1' || edition === 'requiem1') && Object.hasOwn(darkness1Merits, name) && darkness1Merits[name];
  const requiemOverrides = ['Lacaios', 'Moralidade', 'Experiência'];
  if (locale === 'pt' && (edition === 'darkness1' || (edition === 'requiem1' && !(baseMerit && baseMerit.mortal) && !requiemOverrides.includes(name))) &&
      Object.hasOwn(baseExcerpts, name)) {
    const excerpt = baseExcerpts[name];
    if (name === 'Força de Vontade') {
      const effort = darkness1Excerpts['Esforço heróico'];
      return { title: excerpt.title, text: `${excerpt.text}\n\n${effort.title}\n\n${effort.text}`, language: 'pt-BR',
        source: `O Mundo das Trevas · pp. ${excerpt.pages} e ${effort.pages}` };
    }
    return { title: excerpt.title, text: excerpt.text, language: 'pt-BR', source: `O Mundo das Trevas · p. ${excerpt.pages}` };
  }
  if (edition === 'darkness1') {
    const entry = derivedNote(edition, name, locale) ?? requiem1ReferenceNote(name, locale);
    if (entry && !['Humanidade', 'Vitae', 'Reserva de Vitae'].includes(name)) return locale === 'pt' ? { ...entry, title: darkness1Label(name) } : entry;
    if (name === 'Especialidades') return {
      title: name, text: locale === 'pt' ? 'Escolha três Especialidades para Habilidades que o personagem possui. É possível concentrar todas na mesma Habilidade, desde que sejam distintas.' : 'Choose three distinct Specialties for Skills the character has, all in the same Skill if desired.',
      language: locale === 'pt' ? 'pt-BR' : 'en', source: 'World of Darkness Rulebook (2004) · p. 34',
    };
    if (name === 'Moralidade') return { title: name, text: locale === 'pt' ? 'Humanos começam com Moralidade 7.' : 'Mortals begin with Morality 7.', source: 'World of Darkness Rulebook (2004) · p. 34' };
    if (name === 'Experiência') return { title: name, text: locale === 'pt' ? 'Atributo: nova graduação × 5. Habilidade: nova graduação × 3. Especialidade: 3. Mérito: nova graduação × 2. Moralidade: nova graduação × 3.' : 'Attribute: new rating × 5. Skill: new rating × 3. Specialty: 3. Merit: new rating × 2. Morality: new rating × 3.', source: 'World of Darkness Rulebook (2004) · criação de personagem' };
  }
  if (edition === 'darkness1' || (baseMerit && !baseMerit.mortal && !Object.hasOwn(requiem1Pt, name) && !requiem1ReferenceNote(name, locale))) {
    if (!baseMerit) return;
    const requirements = baseMerit.requires?.map(group => group.map(([trait, level]) => `${trait} ${level}`).join(' + ')).join(locale === 'pt' ? ' ou ' : ' or ');
    const text = `${locale === 'pt' ? 'Graduações disponíveis' : 'Available ratings'} · ${baseMerit.dots.join(', ')}.`
      + (baseMerit.mortal ? (locale === 'pt' ? ' Exclusivo de mortais.' : ' Mortals only.') : '')
      + (requirements ? ` ${locale === 'pt' ? 'Pré-requisitos' : 'Prerequisites'} · ${requirements}.` : '');
    return { title: name, text, language: locale === 'pt' ? 'pt-BR' : 'en', source: 'World of Darkness Rulebook (2004) · pp. 108–117' };
  }
  const translated = locale === 'pt' && edition !== 'changeling2';
  const source: (typeof excerpts)[string] = translated ? translations[edition] : excerpts[edition];
  if (!Object.hasOwn(source, name)) {
    const effectiveLocale = edition === 'changeling2' ? 'pt' : locale;
    const local = derivedNote(edition, name, effectiveLocale) ?? (edition === 'requiem1' ? requiem1ReferenceNote(name, locale) : undefined);
    if (local || edition !== 'requiem2' || locale !== 'pt') return local;
    // Borrow descriptive traits only. Combat and derived traits follow their own edition.
    const shared = baseExcerpts[name];
    if (shared && sharedTraitNames.has(name)) {
      return { title:shared.title, text:shared.text, language:'pt-BR', source:`O Mundo das Trevas · p. ${shared.pages}` };
    }
    return;
  }
  const excerpt = source[name];
  return { title: name, text: excerpt.text, language: translated || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: translated ? `${otherTitles[edition]} · tradução PT-BR · original nas linhas ${excerpt.lines}`
      : `${otherTitles[edition]} · docs/${files[edition]}, linhas ${excerpt.lines}` };
}
