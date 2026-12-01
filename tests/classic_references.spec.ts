import { expect, test, type Page } from '@playwright/test';

async function start(page: Page, edition: RegExp) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('radio', { name: edition }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
}

test('SF20 consulta Shoryuken e estilo sem comprar ou trocar a seleção', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 750 });
  await start(page, /Street Fighter RPG — 20 Anos/);
  await page.getByLabel('Estilo', { exact: true }).selectOption('Karatê Shotokan');
  await page.getByRole('button', { name: 'Consultar Karatê Shotokan' }).click();
  await expect(page.getByRole('dialog')).toContainText('Chi inicial 3');
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Estilo', { exact: true })).toHaveValue('Karatê Shotokan');
  await page.getByRole('navigation', { name: 'Etapas SF20' }).getByRole('button', { name: 'Manobras e Combos' }).click();
  await page.getByLabel('Buscar manobra').fill('Dragon Punch');
  const consult = page.getByRole('button', { name: 'Consultar Dragon Punch', exact: true });
  await consult.click();
  const dialog = page.getByRole('dialog', { name: 'Dragon Punch', exact: true });
  await expect(dialog).toContainText('Shoryuken');
  await expect(dialog).toContainText('Gouken é o único mestre vivo');
  await expect(dialog).toContainText('que está disparando os projéteis.');
  const system = dialog.locator('p').filter({ hasText: /^Sistema:/ });
  expect(await system.textContent()).not.toContain('\n');
  await expect(dialog.locator('p').filter({ hasText: /^Dano:/ })).toHaveText('Dano: +6');
  await expect(dialog).toContainText('Pré-requisitos');
  await expect(dialog).toContainText('Street Fighter RPG — 20 Anos · p. 78');
  await page.keyboard.press('Escape');
  await expect(consult).toBeFocused();
  await expect(page.getByText('7 Pontos de Poder disponíveis', { exact: true })).toBeVisible();
});

test('V20 consulta a Natureza selecionada e explica Geração e Sangue', async ({ page }) => {
  await start(page, /Vampiro: A Máscara — V20/);
  await page.getByLabel('Natureza', { exact: true }).fill('Arquiteto');
  await page.getByRole('button', { name: 'Consultar Arquiteto', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('valor duradouro');
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Natureza', { exact: true })).toHaveValue('Arquiteto');
  await page.getByLabel('Clã', { exact: true }).selectOption('Seguidores de Set');
  await page.getByRole('button', { name: 'Consultar Seguidores de Set' }).click();
  await expect(page.getByRole('dialog')).toContainText('Serpentis');
  await page.keyboard.press('Escape');
  await page.getByRole('navigation', { name: 'Etapas V20' }).getByRole('button', { name: 'Revisão' }).click();
  await page.getByRole('button', { name: 'Consultar Geração', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('a pureza de seu sangue');
});

test('M20 consulta Afinidade, Esfera e Arete sem mudar as graduações', async ({ page }) => {
  await start(page, /Mago: A Ascensão — M20/);
  await page.getByLabel('Afiliação', { exact: true }).selectOption('Tradições');
  await page.getByLabel('Grupo', { exact: true }).selectOption('Ordem de Hermes');
  await page.getByLabel('Esfera de Afinidade', { exact: true }).selectOption('Forças');
  await page.getByRole('button', { name: 'Consultar Ordem de Hermes' }).click();
  await expect(page.getByRole('dialog')).toContainText('Afinidade · Forças');
  await page.keyboard.press('Escape');
  await page.getByRole('navigation', { name: 'Etapas M20' }).getByRole('button', { name: 'Esferas e Arete' }).click();
  await page.getByRole('button', { name: 'Consultar Arete', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Arete, Focos e Instrumentos');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Consultar Forças', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Ampliando as Tempestades');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('status', { name: 'Forças', exact: true })).toHaveText('1');
});
