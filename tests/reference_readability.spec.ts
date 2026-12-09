import { expect, test } from '@playwright/test';
import { referenceParagraphs } from '../components/ReferenceText';
import { v20Reference } from '../data/v20References';
import { otherReference } from '../data/otherClassicReferences';
import { expansionBook, loadExpansionBook } from '../lib/expansions';
import wolf from '../data/w3Book.json' with { type: 'json' };

test('separa descrição, sistema e graduações sem mudar os termos da regra', () => {
  expect(referenceParagraphs('Descrição breve. Sistema: Faça o teste.\n• Primeiro grau.\n•• Segundo grau.\n\nPré-requisito: Força ••• e Vigor ••.')).toEqual([
    'Descrição breve.', 'Sistema: Faça o teste.', '• Primeiro grau.', '•• Segundo grau.', 'Pré-requisito: Força ••• e Vigor ••.',
  ]);
  expect(referenceParagraphs('Great Wall of China\n\nPré-requisitos: Chute •••••, Lightning Leg\n\nSistema: Use o modificador de dano.')).toEqual([
    'Great Wall of China', 'Pré-requisitos: Chute •••••, Lightning Leg', 'Sistema: Use o modificador de dano.',
  ]);
});

test('preserva a ordem e o texto das graduações de Animalismo em cada Réquiem', () => {
  for (const edition of ['requiem1', 'requiem2'] as const) {
    const entry = otherReference(edition, 'Animalismo', 'pt')!;
    const grades = referenceParagraphs(entry.text).filter(p => /^•+\s/.test(p)).slice(0, 5);
    expect(grades).toHaveLength(5);
    expect(grades[0]).toBe('• Sussurros Ferais');
    expect(grades.map(p => /^•+/.exec(p)?.[0].length)).toEqual([1, 2, 3, 4, 5]);
    expect(credits(entry.text)).toEqual([]);
  }
  expect(otherReference('requiem1', 'Força de Vontade', 'pt')?.source).toContain('O Mundo das Trevas');
});

function credits(text: string) {
  return text.match(/\b1\d{2} Vampiros?: o Réquiem\b/gi) ?? [];
}

test('restaura colunas misturadas e associa Vazio e Manto aos respectivos trechos', async () => {
  await loadExpansionBook('lost1');
  expect(wolf.references['Portadores da Luz Interior'].text).toContain('dispostos a auxiliar seus companheiros quando necessário');
  expect(wolf.references['Totem · Cuco'].text).toContain('dois pontos temporários de qualquer premiação de Renome por Honra');
  expect(expansionBook('lost1').refs.Manto.text).toMatch(/^Manto[\s\S]+conexão mística/);
  expect(expansionBook('lost1').refs.Vazio.text).not.toContain('Benevolência da corte');
});

test('V20 abre Auspícios e Dominação com a introdução da própria Disciplina', () => {
  const auspex = v20Reference('Auspícios').text;
  expect(auspex).toMatch(/^Auspícios dá aos vampiros/);
  expect(auspex).not.toContain('Desencadear a Besta');
  const dominate = v20Reference('Dominação').text;
  expect(dominate).toMatch(/^Dominação é uma das mais temidas Disciplinas/);
  const heightened = v20Reference('Sentidos Aguçados').text;
  expect(heightened).toContain('de notar.');
  expect(heightened).not.toContain('•• Percepção da Aura');
});
