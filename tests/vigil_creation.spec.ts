import { expect, test } from '@playwright/test';
import { allocationCost, derived, newOtherCharacter, parseOtherCharacter, rating, spentMerits } from '../lib/otherClassic';
import { slasherTraits } from '../lib/vigil';

test('Slasher aplica a Senda sem consumir os pontos da base', () => {
  const c = newOtherCharacter('slasher');
  c.vigil.undertaking = 'Bruto';
  c.vigil.attribute = 'Força';
  expect(rating(c, 'attributes', 'Força')).toBe(4);
  expect(derived(c).Deslocamento).toBe(10);
  expect(allocationCost(c, 'attributes', 'Força', 1)).toBe(2);
  c.vigil.undertaking = 'Máscara';
  c.vigil.morality = 0;
  expect(rating(c, 'attributes', 'Força')).toBe(5);
  expect(slasherTraits(c.vigil.undertaking)).toHaveLength(4);
  expect(derived(parseOtherCharacter(c))).toMatchObject({ Moralidade: 0, Deslocamento: 11 });
});

test('Vigília aplica a gratuidade de Status e Treinamento apenas na segunda edição', () => {
  const first = newOtherCharacter('vigil1');
  const second = newOtherCharacter('vigil2');
  for (const c of [first, second]) Object.assign(c.vigil, {tier: 2, organization: 'A União', status: 1});
  expect(spentMerits(first)).toBe(1);
  expect(spentMerits(second)).toBe(0);
  expect(derived(second)).toMatchObject({ Integridade: 7, 'Experiências iniciais': 3 });
  expect(derived(first)).toMatchObject({ Moralidade: 7, 'Experiência inicial': 0 });
  expect(parseOtherCharacter(second).vigil.organization).toBe('A União');
  second.vigil.trainingSkills = ['Ciência', 'Medicina', 'Investigação'];
  second.vigil.trainingDot = 'Ciência';
  second.skills.Ciência = 3;
  second.merits['Treinamento Profissional'] = 4;
  expect(rating(parseOtherCharacter(second), 'skills', 'Ciência')).toBe(4);
  expect(spentMerits(second)).toBe(3);
  second.merits['Treinamento Profissional'] = 3;
  expect(rating(second, 'skills', 'Ciência')).toBe(3);
});

test('Slasher abre nas Crônicas, permite papel de antagonista e aplica a transformação', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  await page.getByRole('radio', { name: /Slasher/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await page.getByLabel('Papel na crônica').selectOption('Antagonista');
  await page.getByLabel('Senda', { exact: true }).selectOption('Máscara');
  await expect(page.getByText('Talento: Imparável', { exact: true })).toBeVisible();
  await expect(page.getByText('Talento: Máquina Imparável', { exact: true })).toBeVisible();
  await page.getByLabel('Moralidade inicial').selectOption('0');
  await page.getByRole('button', { name: 'Revisão', exact: true }).click();
  await expect(page.getByText('Antagonista', { exact: true })).toBeVisible();
});
