import { expect, test } from '@playwright/test';
import { auspiceOf, forsakenPowers, forsakenRenown, moonFacets, secondGiftOptions } from '../lib/forsaken';
import { creationIssues, derived, forsakenForms, newOtherCharacter, parseOtherCharacter, purchasedCost, rating, spentMerits } from '../lib/otherClassic';
import { generateClassicNpc } from '../lib/classicNpc';

test('Destituídos usa os custos da base correspondente e o bônus da edição', () => {
  const first = newOtherCharacter('forsaken1');
  const second = newOtherCharacter('forsaken2');
  first.lineage = second.lineage = 'Rahu';
  first.forsaken.bonusSkill = second.forsaken.bonusSkill = 'Briga';
  first.skills.Briga = second.skills.Briga = 4;
  expect(purchasedCost(first, 5)).toBe(6);
  expect(purchasedCost(second, 5)).toBe(5);
  expect(rating(first, 'skills', 'Briga')).toBe(4);
  expect(rating(second, 'skills', 'Briga')).toBe(5);
  second.skills.Briga = 5;
  expect(rating(second, 'skills', 'Briga')).toBe(5);
  expect(creationIssues(second)).toContain('Escolha o círculo grátis de uma Habilidade do Auspício abaixo de cinco.');
  first.skills.Esportes = second.skills.Esportes = 2;
  expect(derived(first)).toMatchObject({ Harmonia: 7, Essência: 7, Defesa: 1 });
  expect(derived(second)).toMatchObject({ Harmonia: 7, Essência: 7, Defesa: 3, Totem: 1 });
  expect(forsakenForms(second).find(form => form.name === 'Gauru')).toMatchObject({ size: 7, health: 10, speed: 11, initiative: 3 });
  second.potency = first.potency = 2;
  expect(spentMerits(first)).toBe(3);
  expect(spentMerits(second)).toBe(5);
});

test('Renome e afinidades governam as Facetas iniciais e o catálogo é localizado', () => {
  const c = newOtherCharacter('forsaken2');
  c.lineage = 'Rahu';
  c.faction = 'Aqueles que Caçam nas Trevas';
  c.forsaken.renown = 'Glória';
  expect(forsakenRenown(c)).toMatchObject({ Pureza: 2, Glória: 1 });
  expect(moonFacets(c).map(power => power.level)).toEqual([1, 2]);
  expect(secondGiftOptions(c, 2)).toEqual([]);
  expect(secondGiftOptions(c, 0).every(power => [auspiceOf(c)!.renown, 'Glória'].includes(power.renown!))).toBe(true);
  expect(forsakenPowers.filter(power => power.kind === 'shadow')).toHaveLength(75);
  expect(forsakenPowers.find(power => power.original === 'Sacred Hunt')?.name).toBe('Caçada Sagrada');
  c.faction = 'Lobos Fantasmas';
  expect(forsakenRenown(c)).toMatchObject({ Pureza: 1, Glória: 1 });
  expect(secondGiftOptions(c, 2).length).toBeGreaterThan(0);
});

test('NPCs Uratha produzem fichas válidas e reimportáveis nas duas edições', async () => {
  const first = await generateClassicNpc('forsaken1', 'Guardião do território', 'fledgling', 'pt');
  const second = await generateClassicNpc('forsaken2', 'Mediador da alcateia', 'neonate', 'pt');
  expect(parseOtherCharacter(first).complete).toBe(true);
  expect(parseOtherCharacter(second).complete).toBe(true);
});

test('abre as duas edições na gaveta de Crônicas e exporta o PDF Uratha', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', {name:'Criar personagem', exact:true}).click();
  await page.getByRole('button', {name:'Crônicas das Trevas', exact:true}).click();
  await expect(page.getByRole('radio', {name:/Destituídos — 1ª edição/})).toBeVisible();
  await page.getByRole('radio', {name:/Destituídos — 2ª edição/}).check();
  await page.getByRole('button', {name:'Começar criação'}).click();
  await expect(page.getByRole('textbox', {name:/^Sangue/})).toBeVisible({ timeout:15_000 });
  await page.getByRole('button', {name:'Voltar à tela inicial'}).click();

  const npc = await generateClassicNpc('forsaken2', 'Mediador da alcateia', 'neonate', 'pt');
  await page.locator('input[type=file]').first().setInputFiles({
    name:'uratha.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(npc)),
  });
  await expect(page.getByRole('heading', {name:'Formas Uratha', exact:true})).toBeVisible({timeout:15_000});
  await expect(page.getByText(/Rito · Caçada Sagrada/)).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', {name:'Salvar PDF'}).click()]);
  expect(download.suggestedFilename()).toMatch(/-forsaken2-ficha\.pdf$/);
});


test('Destituídos 1ª edição oferece Dons e Ritos em listas de criação', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  await page.getByRole('radio', { name: /Destituídos — 1ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Modelo Uratha', exact: true }).click();
  await page.getByLabel('Augúrio', { exact: true }).selectOption('Elodoth');
  await page.getByLabel('Tribo', { exact: true }).selectOption('Lobos Fantasmas');
  await page.getByLabel('Lista de Dom · Auspício').selectOption('Meia-Lua');
  const gift = page.getByRole('button', { name: 'Dom · Auspício', exact: true });
  await gift.click();
  await expect(page.getByRole('button', { name: /Rosnado Imperioso/ })).toHaveCount(0);
  await page.getByRole('button', { name: /Odor Verdadeiro · 1/ }).click();
  await expect(gift).toHaveText(/Odor Verdadeiro/);
  await page.getByLabel(/Trocar a escolha livre/).check();
  await page.getByRole('button', { name: 'Rito de nível 1 · 1', exact: true }).click();
  await page.getByRole('button', { name: 'Rito de Dedicação', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Rito de nível 1 · 1', exact: true })).toHaveText(/Rito de Dedicação/);
});
