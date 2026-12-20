import React from 'react';

const ratingMarker = /^[\t ]*([•●]{1,10})(?=\s|$)/u;
const ratingHeading = /^[\t ]*(Nível\s+(?:[1-9]\d?|Um|Dois|Três|Quatro|Cinco|Seis|Sete|Oito|Nove|Dez))\s*(?:[:–—.-]|$)/iu;
const ruleField = /(?<=[.!?])\s+(?=(?:Sistema|Custo|Parada de Dados|Tipo de Ação|Ação|Duração|Pré[- ]requisitos?|Resultados? (?:do|de) Teste|Captura|Exceção|Efeito|Especializa(?:ções|ção|ções sugeridas)|Especialidades(?: sugeridas)?):)/giu;

export function referenceParagraphs(text: string) {
  return text.replace(/\r\n?/g, '\n')
    .replace(/^[\t ]*===\s+(?:Página|Page)\s+\d+\s+===[\t ]*(?:\n|$)/gimu, '')
    .replace(/^([\t ]*)([•●](?:[\t ]+[•●]){1,9})(?=[\t ]|$)/gmu, (_, indent, dots) =>
      indent + dots.replace(/[\t ]/g, ''))
    .replace(ruleField, '\n\n')
    .replace(/(?<=[.!?])[^\S\n]+(?=[•●]{1,10}[^\S\n]+[A-ZÀ-Ý])/gu, '\n\n')
    .split(/\n[\t ]*\n+|\n(?=[\t ]*(?:[•●]{1,10}(?:\s|$)|Nível\s+(?:[1-9]|Um|Dois|Três|Quatro|Cinco|Seis|Sete|Oito|Nove|Dez)\b))/iu)
    .map(paragraph => paragraph.trim()).filter(Boolean);
}

export function ReferenceText({ text }: { text: string }) {
  const paragraphs = referenceParagraphs(text);
  return <div className="space-y-3 leading-relaxed">
    {paragraphs.map((paragraph, index) => {
      const separator = index > 0 ? "\n\n" : "";
      const dots = ratingMarker.exec(paragraph);
      const level = ratingHeading.exec(paragraph);
      if (dots) {
        const count = dots[1].length;
        const isGrade = count > 1 || /^••[ \t]/u.test(paragraphs[index + 1] ?? '');
        const label = count === 1 ? '1 ponto' : `${count} pontos`;
        return <React.Fragment key={index}>{separator}<p className="flex gap-2 break-words">
          <strong className="shrink-0 tracking-wider" role={isGrade ? 'img' : undefined}
            aria-label={isGrade ? label : undefined} aria-hidden={isGrade ? undefined : true}>
            {'•'.repeat(count)}
          </strong>{' '}
          <span className="min-w-0 whitespace-pre-line">{paragraph.slice(dots[0].length).trim()}</span>
        </p></React.Fragment>;
      }
      return <React.Fragment key={index}>{separator}<p className="whitespace-pre-line break-words">
        {level ? <><strong>{level[0]}</strong>{paragraph.slice(level[0].length)}</> : paragraph}
      </p></React.Fragment>;
    })}
  </div>;
}
