import { isImmortalTemplate, type ImmortalEdition } from '../lib/immortalTemplates';
import { immortalReference } from './immortalReferences';
import { isRevisedTemplate, type RevisedTemplateEdition } from '../lib/revisedTemplates';
import { revisedTemplateReference } from './revisedTemplateReferences';
import { lost2Reference } from './lost2References';
import { promethean2Reference } from './promethean2References';
import { beastReference } from './beastReferences';
import { deviantReference } from './deviantReferences';
import { isVigil, type VigilEdition } from '../lib/vigil';
import { vigilReference } from './vigilReferences';
import { forsakenReference } from './forsakenReferences';
import darkness2Traits from './darkness2Traits.json' with { type: 'json' };
import { revisedMeritCatalog as darkness2Merits } from './darkness2MeritRules';
import darkness1Excerpts from './darkness1BookExcerpts.json' with { type: 'json' };
import darkness1ScannedExcerpts from './darkness1ScannedExcerpts.json' with { type: 'json' };
import darkness1SecondSightJson from './darkness1SecondSight.json' with { type: 'json' };
import darkness1ReliquaryJson from './darkness1Reliquary.json' with { type: 'json' };
import darkness1SkinchangersJson from './darkness1Skinchangers.json' with { type: 'json' };
import { darkness1Label } from './darkness1Labels';
import { darkness1Merits } from './darkness1Merits';

const darkness1SecondSight = darkness1SecondSightJson as Record<string, { first: number; last: number; group: string; text: string }>;
const darkness1Reliquary = darkness1ReliquaryJson as Record<string, { first: number; last: number; group: string; text: string }>;
const darkness1Skinchangers = darkness1SkinchangersJson as Record<string, { first: number; last: number; group: string; text: string }>;
import { requiem1ReferenceNote } from './requiem1ReferenceNotes';
import excerpts from './otherClassicBookExcerpts';
import requiem1Pt from '../docs/traducoes/requiem-1.json' with { type: 'json' };
import requiem2Pt from '../docs/traducoes/requiem-2.json' with { type: 'json' };
import requiem2Devotions from './requiem2Devotions.json' with { type: 'json' };
import { otherTitles, type OtherEdition } from '../lib/otherClassic';
import type { ReferenceEntry } from '../components/ClassicReference';

const files: Record<Exclude<OtherEdition, 'darkness1' | 'darkness2' | 'forsaken1' | 'forsaken2' | 'lost2' | 'promethean2' | 'beast' | 'deviant' | VigilEdition | RevisedTemplateEdition | ImmortalEdition>, string> = {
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


function derivedNote(edition: OtherEdition, title: string, locale: 'pt' | 'en'): ReferenceEntry | undefined {
  const changeling: Record<string, Note> = {
    'Força de Vontade': ['Mede a determinação do changeling. O valor inicial depende da Aparência feérica escolhida.', 'Measures the changeling’s determination. Its starting value depends on the character’s Seeming.'],
    Vitalidade: ['Registra os ferimentos e a condição do personagem. O número padrão de níveis pode ser afetado pelo Kith, como no caso dos Trolls.', 'Tracks the character’s injuries and condition. A Kith such as Troll can change the default number of levels.'],
  };
  const notes = edition === 'changeling2' ? changeling : requiemDerived;
  const text = title === 'Defesa' && (edition === 'requiem1' || edition === 'requiem2' || edition === 'darkness1' || edition === 'darkness2') ? requiemDefense[edition === 'darkness1' ? 'requiem1' : edition === 'darkness2' ? 'requiem2' : edition] : Object.hasOwn(notes, title) ? notes[title] : undefined;
  if (!text) return;
  const book = edition === 'requiem1' ? 'World of Darkness Rulebook (2004) e Vampiro: O Réquiem, 1ª edição' : otherTitles[edition];
  return { title, text: text[locale === 'pt' ? 0 : 1], language: locale === 'pt' || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: `${book} · ${locale === 'pt' ? 'consulta resumida' : 'reference summary'}` };
}

function darkness2TraitReference(name: string): ReferenceEntry | undefined {
  const entry = darkness2Traits[name as keyof typeof darkness2Traits];
  if (!Object.hasOwn(darkness2Traits, name)) return;
  return { title: entry.title, text: entry.text, language: 'pt-BR',
    source: `Crônicas das Trevas, 2ª edição · linhas ${entry.lines}` };
}

export function otherReference(edition: OtherEdition, name: string, locale: 'pt' | 'en' = 'pt'): ReferenceEntry | undefined {
  if (isImmortalTemplate(edition)) return immortalReference(edition, name) ?? otherReference(edition === 'mummy1' ? 'darkness1' : 'darkness2', name, locale);
  if (edition === 'lost2') return lost2Reference(name) ?? otherReference('darkness2', name, locale);
  if (edition === 'promethean2') return promethean2Reference(name) ?? otherReference('darkness2', name, locale);
  if (edition === 'beast') return beastReference(name) ?? otherReference('darkness2', name, locale);
  if (edition === 'deviant') return deviantReference(name) ?? otherReference('darkness2', name, locale);
  if (isRevisedTemplate(edition)) return revisedTemplateReference(edition, name) ?? otherReference('darkness2', name, locale);
  if (isVigil(edition)) return vigilReference(edition, name) ?? otherReference(edition === 'vigil2' ? 'darkness2' : 'darkness1', name, locale);
  if (edition === 'forsaken1' || edition === 'forsaken2') {
    return forsakenReference(edition, name) ?? otherReference(edition === 'forsaken1' ? 'darkness1' : 'darkness2', name, locale);
  }
  if (name === 'Criação de personagem' && (edition === 'darkness1' || edition === 'requiem1')) {
    return { title: name, language: 'pt-BR',
      text: 'Priorize as três categorias de Atributos (5/4/3). O personagem começa com um círculo em cada Atributo. Priorize também as categorias de Habilidades (11/7/4) e escolha três Especializações.\n\nInvista sete círculos em Vantagens. O quinto círculo de um Atributo, Habilidade ou Vantagem custa dois.\n\nSe o jogo usar um modelo sobrenatural, aplique-o depois de distribuir os Atributos, as Habilidades e as Especializações.',
      source: 'O Mundo das Trevas · p. 34 · docs/Crônica das Trevas 1ed ptbr ocr, linhas 1854–1913' };
  }
  if (edition === 'darkness2') {
    const merit = darkness2Merits[name as keyof typeof darkness2Merits];
    if (Object.hasOwn(darkness2Merits, name)) return { title: name, text: merit.text, language: 'pt-BR',
      source: `Crônicas das Trevas, 2ª edição · linhas ${merit.first}–${merit.last}` };
    const rules: Record<string, string> = {
      'Criação de personagem': 'Defina um conceito, três Aspirações, uma Virtude e um Vício. Priorize Atributos (5/4/3) e Habilidades (11/7/4). Escolha três Especializações e distribua sete círculos entre Vantagens. O personagem começa com um círculo em cada Atributo.',
      Virtude: 'Âncoras: Virtude e Vício são palavras que descrevem aspectos-chave da personalidade, como Cruel ou Generoso. Não vale descrição física (Limpo) nem traço já coberto por Atributo ou Habilidade (Atlético, Controlado). Não são um indicativo de moralidade, e Virtude e Vício não podem ser o mesmo traço. Quem age de acordo com a Virtude ou o Vício na cena reafirma quem é e recupera Força de Vontade. Podem mudar após um evento que altere a vida ou a personalidade do personagem.\n\nA Virtude é a vocação mais elevada do personagem, o traço que mostra quem ele é quando está no seu melhor. Agir de acordo com ela dá satisfação, mas é difícil, e deve ser possível cumpri-la mesmo sofrendo um ponto de ruptura. Exemplos do livro: Competitivo, Generoso, Justo, Leal. A lista não é completa.',
      Vício: 'Âncoras: Virtude e Vício são palavras que descrevem aspectos-chave da personalidade, como Cruel ou Generoso. Não vale descrição física (Limpo) nem traço já coberto por Atributo ou Habilidade (Atlético, Controlado). Não são um indicativo de moralidade, e Virtude e Vício não podem ser o mesmo traço. Quem age de acordo com a Virtude ou o Vício na cena reafirma quem é e recupera Força de Vontade. Podem mudar após um evento que altere a vida ou a personalidade do personagem.\n\nO Vício é o conforto a curto prazo, a saída mais fácil e o traço usado para evitar confrontar sentimentos ou problemas reais. Agir de acordo com ele alivia o estresse, mas não é saudável a longo prazo. Exemplos do livro: Ambicioso, Arrogante, Competitivo, Ganancioso. A lista não é completa.',
      Aspiração: 'Aspirações são objetivos que o personagem quer realizar ou eventos que o jogador gostaria de ver durante a crônica. Escolha três ao criar a ficha.',
      Especialidades: 'Escolha três Especializações de Habilidades. Elas representam áreas específicas de prática ou experiência.',
      'Pontos de Ruptura': 'Defina experiências que desafiam a capacidade do personagem de lidar com uma situação e que podem afetar sua Integridade. As cinco perguntas ajudam a estabelecer os Pontos de Ruptura iniciais.',
      Integridade: 'Todos os personagens mortais começam com Integridade 7.',
      Defesa: 'Some Esportes ao menor valor entre Raciocínio e Destreza.',
      'Força de Vontade': 'Some Perseverança e Autocontrole.',
      Vitalidade: 'Some Tamanho e Vigor.',
      Tamanho: 'Um humano adulto tem Tamanho 5, salvo efeito de uma Vantagem.',
      Iniciativa: 'Some Destreza e Autocontrole.',
      Deslocamento: 'Some Força, Destreza e 5 para determinar o deslocamento em metros por turno.',
      Atos: 'Cinco Atos equivalem a uma Experiência.',
      Experiência: 'Cinco Atos equivalem a uma Experiência, usada para melhorar as características do personagem.',
    };
    if (Object.hasOwn(rules, name)) return { title: name, text: rules[name], language: 'pt-BR',
      source: `Crônicas das Trevas, 2ª edição · ${name === 'Atos' || name === 'Experiência' ? 'linhas 1454–1456' : name === 'Pontos de Ruptura' ? 'linhas 1989–2110' : 'pp. 25–28'}` };
    return darkness2TraitReference(name);
  }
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
  if (edition === 'requiem2' && Object.hasOwn(requiem2Devotions, name)) {
    const devotion = requiem2Devotions[name as keyof typeof requiem2Devotions];
    return {
      title: name,
      text: devotion.text,
      language: 'pt-BR',
      source: `${otherTitles.requiem2} · linhas ${devotion.first}–${devotion.last}`,
      sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Vampire%20the%20Requiem%202ed%20%28Cr%C3%B4nica%20das%20Trevas%29%20ingl%C3%AAs#L${devotion.first}-L${devotion.last}`,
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
    if (Object.hasOwn(darkness1SecondSight, name)) {
      const entry = darkness1SecondSight[name];
      return {
        title: name,
        text: entry.text,
        language: 'pt-BR',
        source: `World of Darkness — Second Sight · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      };
    }
    if (Object.hasOwn(darkness1Reliquary, name)) {
      const entry = darkness1Reliquary[name];
      return {
        title: name,
        text: entry.text,
        language: 'pt-BR',
        source: `World of Darkness — Reliquary · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      };
    }
    if (Object.hasOwn(darkness1Skinchangers, name)) {
      const entry = darkness1Skinchangers[name];
      return {
        title: name,
        text: entry.text,
        language: 'pt-BR',
        source: `World of Darkness — Skinchangers · ${entry.group} · linhas ${entry.first}–${entry.last}`,
      };
    }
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
    return darkness2TraitReference(name);
  }
  const excerpt = source[name];
  return { title: name, text: excerpt.text, language: translated || edition === 'changeling2' ? 'pt-BR' : 'en',
    source: translated ? `${otherTitles[edition]} · tradução PT-BR · original nas linhas ${excerpt.lines}`
      : `${otherTitles[edition]} · docs/${files[edition]}, linhas ${excerpt.lines}` };
}
