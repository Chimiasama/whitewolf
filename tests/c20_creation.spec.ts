import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import {
  c20Arts,
  c20Backgrounds,
  c20Houses,
  c20Kiths,
  c20Legacies,
  c20Merits,
  c20Realms,
  c20Reference,
  c20Seemings,
} from '../data/c20';
import {
  c20Advancement,
  c20FreebieBalance,
  c20HealthTrack,
  c20Issues,
  c20SeemingTempers,
  c20Total,
  c20XpCost,
  newC20,
  parseC20,
} from '../lib/c20';

test('C20 possui catálogo PT-BR completo, zero asteriscos e links válidos para Changeling20Ingles', () => {
  const sourceLines = fs.readFileSync('docs/Changeling20Ingles', 'utf8').split('\n').length;

  expect(c20Kiths).toHaveLength(13);
  expect(c20Houses).toHaveLength(14);
  expect(c20Houses.filter(h => h.court === 'Seelie')).toHaveLength(7);
  expect(c20Houses.filter(h => h.court === 'Unseelie')).toHaveLength(7);
  expect(c20Arts).toHaveLength(18);
  expect(c20Realms).toHaveLength(6);
  expect(c20Legacies).toHaveLength(28);
  expect(c20Backgrounds).toHaveLength(10);
  expect(c20Seemings).toHaveLength(3);
  expect(c20Merits.length).toBeGreaterThanOrEqual(115);

  for (const art of c20Arts) {
    expect(art.cantrips).toHaveLength(5);
    expect(art.cantrips.map(c => c.level)).toEqual([1, 2, 3, 4, 5]);
    expect(art.unleashing.length).toBeGreaterThan(20);
    expect(art.sourceLine).toBeGreaterThan(0);
    expect(art.sourceLine).toBeLessThanOrEqual(sourceLines);
  }

  for (const file of ['kiths.json', 'houses.json', 'arts1.json', 'arts2.json', 'merits.json']) {
    const raw = fs.readFileSync(`data/c20/${file}`, 'utf8');
    expect(raw, `${file} não deve conter asteriscos markdown`).not.toContain('*');
  }
  const coreRaw = fs.readFileSync('data/c20/core.ts', 'utf8');
  expect(coreRaw).not.toContain('**');

  for (const kith of c20Kiths) {
    const ref = c20Reference(kith.name);
    expect(ref.language).toBe('pt-BR');
    expect(ref.sourceUrl).toContain('Changeling20Ingles#L');
    expect(kith.sourceLine).toBeLessThanOrEqual(sourceLines);
  }
  for (const house of c20Houses) {
    const ref = c20Reference(house.name);
    expect(ref.language).toBe('pt-BR');
    expect(ref.sourceUrl).toContain('Changeling20Ingles#L');
  }
});

test('C20 calcula Temperamentos, Heranças, Pontos de Bônus e XP conforme o livro', () => {
  const child = { ...newC20(), seeming: 'childling' as const };
  expect(c20SeemingTempers(child)).toEqual({ glamour: 5, willpower: 4, banality: 3 });

  const grump = { ...newC20(), seeming: 'grump' as const };
  expect(c20SeemingTempers(grump)).toEqual({ glamour: 4, willpower: 5, banality: 3 });

  const wilderWp = { ...newC20(), seeming: 'wilder' as const, wilderTemperChoice: 'willpower' as const };
  expect(c20SeemingTempers(wilderWp)).toEqual({ glamour: 4, willpower: 5, banality: 3 });

  const sidhe = { ...newC20(), kith: 'arcadian-sidhe' };
  expect(c20Total(sidhe, 'attributes', 'Aparência')).toBe(3);

  const piskey = { ...newC20(), kith: 'piskey' };
  expect(c20Total(piskey, 'attributes', 'Destreza')).toBe(2);

  const satyr = { ...newC20(), kith: 'satyr' };
  expect(c20Total(satyr, 'attributes', 'Vigor')).toBe(2);

  const selkie = { ...newC20(), kith: 'selkie' };
  expect(c20Total(selkie, 'attributes', 'Aparência')).toBe(2);
  expect(c20Total(selkie, 'attributes', 'Carisma')).toBe(2);

  const troll = { ...newC20(), kith: 'troll', merits: [{ id: 'huge-size', name: 'Corpo Grande', cost: 4 }] };
  expect(c20Total(troll, 'attributes', 'Força')).toBe(2);
  expect(c20HealthTrack(troll)).toHaveLength(9);

  // Defeitos limitados a 7 pontos de bônus extras
  const flawed = {
    ...newC20(),
    flaws: [
      { id: 'f1', name: 'Defeito A', cost: 5 },
      { id: 'f2', name: 'Defeito B', cost: 5 },
    ],
    bonus: { arts: { Outono: 1 }, willpower: { willpower: 1 } }, // 5 + 2 = 7 gastos
  };
  expect(c20FreebieBalance(flawed)).toBe(15 + 7 - 7);

  // Custos de XP C20 (p. 176)
  expect(c20XpCost('attributes', 2)).toBe(8);
  expect(c20XpCost('abilities', 0)).toBe(3);
  expect(c20XpCost('abilities', 2)).toBe(4);
  expect(c20XpCost('arts', 0)).toBe(7);
  expect(c20XpCost('arts', 2)).toBe(8);
  expect(c20XpCost('realms', 0)).toBe(5);
  expect(c20XpCost('realms', 2)).toBe(6);
  expect(c20XpCost('willpower', 4)).toBe(8);
  expect(c20XpCost('glamour', 4)).toBe(12);

  // Fluxo completo de validação + XP + parse
  const valid = parseC20({
    ...newC20(),
    name: 'Anya',
    kith: 'boggan',
    seeming: 'wilder',
    court: 'Seelie',
    primaryLegacy: 'crafter',
    secondaryLegacy: 'rogue',
    attributeOrder: ['Sociais', 'Físicos', 'Mentais'],
    abilityOrder: ['Talentos', 'Perícias', 'Conhecimentos'],
    attributes: { Carisma: 3, Manipulação: 2, Aparência: 2, Força: 2, Destreza: 2, Vigor: 1, Percepção: 1, Inteligência: 1, Raciocínio: 1 },
    abilities: { Prontidão: 3, Empatia: 3, Expressão: 3, Tino: 2, Lábia: 2, Ofícios: 3, Etiqueta: 3, Furtividade: 3, Grimório: 3, Investigação: 2 },
    backgrounds: { Contatos: 2, Sonhadores: 2, Recursos: 1 },
    arts: { Primavera: 2, Vereda: 1 },
    realms: { Ator: 2, Fada: 2, Objetos: 1 },
    bonus: { arts: { Primavera: 1 }, attributes: { Carisma: 1 }, abilities: { Ofícios: 1 }, realms: { Ator: 1 }, backgrounds: { Recursos: 1 } }, // 5+5+2+2+1 = 15
    complete: true,
    xp: [{ award: 10, note: 'Sessão 1' }, { category: 'arts', name: 'Vereda' }],
  });
  expect(c20Issues(valid)).toEqual([]);
  const adv = c20Advancement(valid);
  expect(adv.xp).toBe(6); // 10 - (1*4)
  expect(adv.ratings.arts.Vereda).toBe(2);
});

test('UI de criação C20 permite abrir pela tela inicial, escolher opções, consultar referência PT-BR e salvar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Changeling', exact: true }).click();
  await page.getByRole('radio', { name: /Changeling: O Sonhar — 20º Aniversário/i }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();

  await expect(page.getByRole('heading', { name: /Changeling: O Sonhar — 20º Aniversário/i })).toBeVisible();
  await page.getByLabel('Nome').fill('Lia do Outono');

  // Consultar regra de criação em PT-BR
  await page.getByRole('button', { name: 'Consultar Criação de personagem' }).click();
  await expect(page.getByRole('dialog')).toContainText('Etapa 1 — Conceito');
  await page.getByRole('button', { name: 'Fechar' }).click();

  // Selecionar Kith Sidhe Arcadiano e consultar referência
  await page.getByRole('button', { name: 'Kith', exact: true }).click();
  await page.getByRole('button', { name: 'Sidhe Arcadiano', exact: true }).click();
  await expect(page.getByText('Afinidade: Tempo')).toBeVisible();

  await page.getByRole('button', { name: 'Consultar Sidhe Arcadiano' }).first().click();
  await expect(page.getByRole('dialog')).toContainText('Herança —');
  await page.getByRole('button', { name: 'Fechar' }).click();

  // Navegar até Vantagens e consultar uma Arte com todos os 5 truques
  await page.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await page.getByRole('button', { name: 'Consultar Outono' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Desencadeamento');
  await expect(dialog).toContainText('•••••');
  await page.getByRole('button', { name: 'Fechar' }).click();

  // Recarregar e verificar persistência na biblioteca
  await page.reload();
  await expect(page.getByRole('button', { name: 'Continuar personagem C20 Lia do Outono' })).toBeVisible();
});
