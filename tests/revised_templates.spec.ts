import { revisedTemplateReference } from '../data/revisedTemplateReferences';
import { expect, test } from '@playwright/test';
import { creationIssues, derived, newOtherCharacter, parseOtherCharacter, rating, spentMerits } from '../lib/otherClassic';

test('Despertar aplica o modelo após a base e recalcula Gnose, Mana e Resistência', () => {
  const c = newOtherCharacter('awakening2');
  c.attributes.Vigor = 3;
  c.skills.Ocultismo = 2;
  Object.assign(c.revised, { path: 'Thyrsus', order: 'Mysterium', resistance: 'Vigor', potency: 3, dots: { Vida: 3, Espírito: 2, Matéria: 1 } });
  expect(rating(c, 'attributes', 'Vigor')).toBe(5);
  expect(rating(c, 'skills', 'Ocultismo')).toBe(3);
  expect(spentMerits(c)).toBe(10);
  expect(derived(parseOtherCharacter(c))).toMatchObject({ Vitalidade: 10, Gnose: 3, Mana: 12, Sabedoria: 7, 'Status na Ordem': 1 });
  expect(creationIssues(c)).not.toContain('Distribua seis círculos de Arcanos, com 3–5 entre os dois Regentes e nenhum no Inferior.');
  c.revised.order = 'Inominável';
  expect(rating(c, 'skills', 'Ocultismo')).toBe(2);
  expect(derived(c)).not.toHaveProperty('Status na Ordem');
});

test('Geist usa afinidades do Fardo e divide Vantagens com Cerimônias e Sinergia', () => {
  const c = newOtherCharacter('geist2');
  Object.assign(c.revised, { burden: 'Enlutado', potency: 2, dots: { Oráculo: 2, Memória: 1 }, ceremonies: [{name:'Armadilha de Fantasmas',dots:2}] });
  c.merits['Geist Temível'] = 3;
  expect(spentMerits(c)).toBe(10);
  expect(derived(parseOtherCharacter(c))).toMatchObject({ Sinergia: 2, Plasma: 11, 'Posto do Geist': 4 });
  expect(creationIssues(c)).not.toContain('Distribua três círculos de Assombrações, com pelo menos dois em afinidades do Fardo.');
  c.revised.dots = { Memória: 2, Oráculo: 1 };
  expect(creationIssues(c)).toContain('Distribua três círculos de Assombrações, com pelo menos dois em afinidades do Fardo.');
});

test('os títulos em minúsculas do OCR não se fundem com o feitiço anterior', () => {
  const prophecy = revisedTemplateReference('awakening2', 'Profecia')!;
  expect(prophecy.text).toContain('Adivinhação');
  expect(prophecy.text).not.toContain('Rasgar o Tempo de Vida');
  const rewritten = revisedTemplateReference('awakening2', 'Reescrever a História')!;
  expect(rewritten.text).toContain('linha do tempo');
  expect(rewritten.sourceUrl).toMatch(/#L5506-L5517$/);
});

test('Despertar 2 aparece na gaveta das Crônicas e abre o modelo após Habilidades', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  await page.getByRole('radio', { name: /Mago: O Despertar — 2ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await page.getByLabel('Senda', { exact: true }).selectOption('Thyrsus');
  await page.getByLabel('Ordem', { exact: true }).selectOption('Mysterium');
  await page.getByRole('button', { name: 'Consultar Thyrsus' }).click();
  await expect(page.getByRole('dialog')).toContainText('Espírito e Vida');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Aumentar Forças' }).click();
  await page.getByLabel('Clássico 1', { exact: true }).fill('Visão Noturna');
  await page.getByRole('button', { name: 'Consultar Visão Noturna' }).click();
  await expect(page.getByRole('dialog')).toContainText('Fator Primário');
});

test('Geist 2 disponibiliza Fardo, Chaves e Cerimônias na mesma ficha', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  await page.getByRole('radio', { name: /Geist: Os Devoradores de Pecados — 2ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await page.getByLabel('Fardo', { exact: true }).selectOption('Enlutado');
  await page.getByLabel('Chave inata', { exact: true }).selectOption('Vento Frio');
  await page.getByRole('button', { name: 'Consultar Vento Frio' }).click();
  await expect(page.getByRole('dialog')).toContainText('Atributo de Desbloqueio: Determinação');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Consultar Ossuário' }).click();
  await expect(page.getByRole('dialog')).toContainText('Erguer o Ossuário');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Consultar Fazer a Passagem' }).click();
  await expect(page.getByRole('dialog')).toContainText('Cerimônia inata');
  await page.keyboard.press('Escape');
  await page.getByLabel('Cerimônias do livro').selectOption('Armadilha de Fantasmas');
  await page.getByRole('button', { name: 'Adicionar do livro' }).click();
  await page.getByRole('button', { name: 'Revisão', exact: true }).click();
  await expect(page.getByText('Armadilha de Fantasmas 2', { exact: true })).toBeVisible();
  await expect(page.getByText('Vento Frio', { exact: true })).toBeVisible();
});

test('Geist 2 possui todos os 10 Assombrações, 9 Chaves e 20 Cerimônias completos sem asteriscos', async () => {
  const { default: geist2 } = await import('../data/geist2PowerTexts.json', { with: { type: 'json' } });
  const names = [
    ...Object.keys(geist2.haunts),
    ...Object.keys(geist2.keys),
    ...Object.keys(geist2.ceremonies),
  ];
  expect(Object.keys(geist2.haunts)).toHaveLength(10);
  expect(Object.keys(geist2.keys)).toHaveLength(9);
  expect(Object.keys(geist2.ceremonies)).toHaveLength(20);
  for (const name of names) {
    const ref = revisedTemplateReference('geist2', name);
    expect(ref, `Referência ausente: ${name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto: ${name}`).toBeGreaterThanOrEqual(450);
    expect(ref!.text, `Asterisco cru em ${name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `sourceUrl ausente: ${name}`).toMatch(/Geist%20the%20Sin%20Eaters%202ed.*#L\d+-L\d+$/);
  }
});
