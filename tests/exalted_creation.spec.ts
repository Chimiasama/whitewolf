import { expect, test } from '@playwright/test';
import { generateClassicNpc } from '../lib/classicNpc';
import { newExalted, parseExalted, solarBonus, solarIssues, solarSecondary, solarWounds } from '../lib/exalted';

test('as edições derivam suas reservas e os custos de forma independente', () => {
  const second = newExalted('exalted2');
  second.initial.virtues = { Valor: 3, Convicção: 2 };
  second.bonus.secondary.Essência = 2;
  expect(solarSecondary(second)).toMatchObject({ essence: 4, willpower: 7, personal: 19, peripheral: 44 });
  expect(solarBonus(second)).toBe(14);
  const third = newExalted('exalted3');
  third.bonus.attributes.Percepção = 1;
  third.bonus.secondary['Força de Vontade'] = 1;
  expect(solarSecondary(third)).toMatchObject({ essence: 1, willpower: 6, personal: 13, peripheral: 33 });
  expect(solarBonus(third)).toBe(5);
  third.initial.advantages.Gigante = 4;
  third.initial.attributes.Vigor = 4;
  third.charms.push({ name: 'Técnica do Corpo de Boi', skill: 'Resistência', kind: 'Encanto', bonus: false });
  expect(solarWounds(third)).toHaveLength(11);
});

test('o NPC Solar mantém prioridades de sua edição e marca o que falta revisar', async () => {
  const raw = await generateClassicNpc('exalted3', 'Erudito da Primeira Era', 'neonate', 'pt');
  const c = parseExalted(raw, 'exalted3');
  expect(c.caste).toBe('Crepúsculo');
  expect(c.supernal).toBe('Ocultismo');
  expect(c.initial.skills.Ocultismo).toBe(3);
  expect(solarIssues(c)).toEqual(['Selecione quinze poderes iniciais.']);
});

test('abre Exalted pelas gavetas, guarda o rascunho e exporta a ficha', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Exalted', exact: true }).click();
  await page.getByRole('radio', { name: /Exalted — 3ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome do personagem').fill('Lótus de Bronze');
  await page.getByLabel('Casta Solar').selectOption('Crepúsculo');
  await page.getByRole('button', { name: /Consultar Crepúsculo/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Dureza 5');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Revisão', exact: false }).first().click();
  await expect(page.getByText('Lótus de Bronze', { exact: true })).toBeVisible();
  const pdf = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exportar PDF' }).click();
  expect((await pdf).suggestedFilename()).toMatch(/\.pdf$/);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Continuar personagem Exalted — 3ª edição Lótus de Bronze/ }).click();
  await expect(page.getByText('Lótus de Bronze', { exact: true })).toBeVisible();
});
