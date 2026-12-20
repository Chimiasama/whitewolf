import React from 'react';
import { ReferenceText, referenceParagraphs } from './ReferenceText';

const headings = new Set([
  'apelido', 'apelidos', 'seita', 'seitas', 'faccao', 'faccoes', 'afiliacao', 'aparencia', 'refugio', 'refugios',
  'antecedentes', 'criacao de personagem', 'criacao de personagens', 'disciplinas', 'disciplinas do cla',
  'fraqueza', 'fraquezas', 'defeito de cla', 'maldicao', 'maldicao do cla', 'compulsao', 'organizacao',
  'linhagem', 'linhagens', 'mote', 'citacao', 'estereotipos', 'parente', 'parentes', 'territorio', 'totem',
  'totem tribal', 'restricoes de antecedentes', 'dons', 'dons iniciais', 'forca de vontade inicial',
  'gnose inicial', 'furia inicial', 'origem', 'heranca', 'fragilidade', 'vantagem', 'vantagens', 'desvantagem', 'desvantagens', 'bencao', 'favor',
  'filosofia', 'historia', 'crencas', 'membros', 'recrutamento', 'objetivos', 'estrutura', 'praticas',
  'hierarquia de transgressoes', 'hierarquia dos pecados', 'trilhas preferidas', 'virtudes',
  'paradigma', 'pratica', 'foco', 'focus', 'instrumentos', 'esfera', 'esfera de afinidade', 'esferas de afinidade',
  'iniciacao', 'tradicoes aliadas', 'convencoes aliadas', 'a tecnocracia', 'as tradicoes', 'os discrepantes', 'conceitos', 'escolas', 'lema',
  'chi inicial', 'manobras', 'manobras especiais', 'soco', 'chute', 'bloqueio', 'apresamento', 'esportes',
  'nickname', 'sect', 'appearance', 'haven', 'background', 'backgrounds', 'character creation', 'clan disciplines',
  'weakness', 'weaknesses', 'organization', 'bloodlines', 'quote', 'stereotypes', 'kinfolk', 'territory', 'tribal totem',
  'starting gifts', 'schools', 'members', 'concepts', 'special maneuvers', 'history', 'philosophy',
]);

type ReferenceSection = { title: string; paragraphs: string[] };
const headingKey = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const sectionHeading = /^(?:[•●]\s+)?([\p{L}][\p{L} ’'-]{1,54})(?:\s*:\s*([\s\S]*))?$/u;

export function referenceSections(text: string, introTitle: string): ReferenceSection[] {
  if (text.length < 550) return [];
  const sections: ReferenceSection[] = [{ title: introTitle, paragraphs: [] }];
  // Some Street Fighter tables have their technique headings joined to the previous list.
  const separated = /\bChi Inicial:/i.test(text)
    ? text.replace(/(\(\d+\)) +(?=(?:Soco|Chute|Bloqueio|Apresamento|Esportes|Foco)\b)/g, '$1\n\n')
      .replace(/(^|\n\n)(Soco|Chute|Bloqueio|Apresamento|Esportes|Foco) +(?=\S)/g, '$1$2: ')
    : text;
  for (const paragraph of referenceParagraphs(separated)) {
    const match = sectionHeading.exec(paragraph);
    if (match && headings.has(headingKey(match[1].trim()))) {
      const title = match[1].trim();
      sections.push({
        title: title === title.toUpperCase() ? title[0] + title.slice(1).toLowerCase() : title,
        paragraphs: match[2]?.trim() ? [match[2].trim()] : [],
      });
    } else {
      sections[sections.length - 1].paragraphs.push(paragraph);
    }
  }
  const populated = sections.filter(section => section.paragraphs.length);
  return populated.filter(section => section !== sections[0]).length >= 2 ? sections.filter(section => section !== sections[0] || section.paragraphs.length) : [];
}

export function ReferenceDisclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return <details className="reference-disclosure">
    <summary>{title}</summary>
    <div className="reference-disclosure-body">{children}</div>
  </details>;
}

export function ReferenceSections({ text, language }: { text: string; language?: string }) {
  const sections = referenceSections(text, language === 'en' ? 'Overview' : 'Descrição geral');
  if (!sections.length) return <ReferenceText text={text} />;
  return <div className="space-y-2">
    {sections.map(({ title, paragraphs }, index) => (
      <React.Fragment key={index}>
        {paragraphs.length ? <ReferenceDisclosure title={title}><ReferenceText text={paragraphs.join('\n\n')} /></ReferenceDisclosure> : <p>{title}</p>}
      </React.Fragment>
    ))}
  </div>;
}
