import { expect, test } from '@playwright/test';
import { allocationCost, derived, vigilAdvancement, vigilSpecialties, newOtherCharacter, parseOtherCharacter, rating, spentMerits } from '../lib/otherClassic';
import { generateClassicNpc } from '../lib/classicNpc';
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
  await page.getByRole('button', { name: 'Consultar Talento: Máquina Imparável' }).click();
  await expect(page.getByRole('dialog')).toContainText('Unstoppable Killing Machine');
  await page.keyboard.press('Escape');
  await page.getByLabel('Moralidade inicial').selectOption('0');
  await page.getByRole('button', { name: 'Revisão', exact: true }).click();
  await expect(page.getByText('Antagonista', { exact: true })).toBeVisible();
});

test('Vigília 1ª separa prática de XP comum e usa a nova graduação', () => {
  const c = newOtherCharacter('vigil1');
  c.vigil.experienceProfile = 1;
  c.attributes.Força = 1;
  c.skills.Briga = 1;
  c.vigil.experience = [
    { type: 'purchase', group: 'attributes', name: 'Força', target: 3, practical: false, detail: '' },
    { type: 'purchase', group: 'skills', name: 'Briga', target: 2, practical: true, detail: '' },
  ];
  expect(vigilAdvancement(c)).toMatchObject({ regular: 10, practical: 6 });
  expect(derived(c).Deslocamento).toBe(9);
  c.vigil.experience[0].practical = true;
  expect(() => vigilAdvancement(c)).toThrow(/Experiência Prática/);
});

test('Vigília 2ª usa Experiências de custo fixo e conserva compras no JSON', () => {
  const c = newOtherCharacter('vigil2');
  c.vigil.experience = [
    { type: 'purchase', group: 'skills', name: 'Esportes', target: 1, practical: false, detail: '' },
    { type: 'purchase', group: 'specialty', name: 'Esportes', target: 1, practical: false, detail: 'Escalada' },
  ];
  const imported = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(imported).regular).toBe(0);
  expect(derived(imported).Defesa).toBe(2);
  expect(vigilSpecialties(imported)).toContainEqual({ skill: 'Esportes', name: 'Escalada' });
  imported.vigil.experience.pop();
  expect(vigilAdvancement(imported).regular).toBe(1);
});


test('Vigília registra uma compra na ficha e permite desfazê-la', async ({ page }) => {
  await page.goto('/');
  const npc = await generateClassicNpc('vigil2', '', 'fledgling', 'pt');
  expect(npc.complete).toBe(true);
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'vigil.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(npc)),
  });
  await page.getByText('Evolução · 3 Experiências', { exact: true }).click();
  await page.getByLabel('Categoria de experiência').selectOption('skills');
  const skills = page.getByLabel('Característica de experiência');
  await skills.selectOption({ index: 1 });
  await expect(page.getByText('Custo · 2 Experiências', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Comprar característica' }).click();
  await expect(page.getByText('Evolução · 1 Experiência', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Desfazer último lançamento' }).click();
  await expect(page.getByText('Evolução · 3 Experiências', { exact: true })).toBeVisible();
});

test('a 2ª edição combina cinco Atos e desfaz a conversão junto com o crédito', () => {
  const c = newOtherCharacter('vigil2');
  c.vigil.experience = [
    { type: 'award', points: 3, note: 'Cena', practical: false, beats: true },
    { type: 'award', points: 4, note: 'Caçada', practical: false, beats: true },
  ];
  expect(vigilAdvancement(c)).toMatchObject({ regular: 4, beats: 2 });
  c.vigil.experience.pop();
  expect(vigilAdvancement(c)).toMatchObject({ regular: 3, beats: 3 });
});

test('Vigília 2ª avança Treinamento Profissional e Dons escaláveis', () => {
  const c = newOtherCharacter('vigil2');
  c.vigil.tier = 3;
  c.vigil.status = 1;
  c.vigil.organization = 'Os Ascendentes';
  c.vigil.trainingSkills = ['Esportes', 'Medicina', 'Ciência'];
  c.vigil.trainingSpecialties = [{ skill: 'Medicina', name: 'Diagnóstico' }, { skill: 'Ciência', name: 'Reagentes' }];
  c.vigil.trainingDot = 'Esportes';
  c.skills.Medicina = 1;
  c.skills.Ciência = 1;
  c.vigil.experience = [
    { type: 'award', points: 5, practical: false, note: 'Crônica' },
    ...[2, 3, 4].map(target => ({ type: 'purchase' as const, group: 'merits' as const, name: 'Treinamento Profissional', target, practical: false, detail: '' })),
    { type: 'purchase', group: 'skills', name: 'Esportes', target: 2, practical: false, detail: '' },
    { type: 'purchase', group: 'endowmentRating', name: 'Elixir', target: 3, practical: false, detail: '' },
  ];
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(restored)).toMatchObject({ regular: 0, beats: 1 });
  expect(rating(restored, 'skills', 'Esportes')).toBe(2);
});

test('Slasher possui todas as 10 Sendas e 20 Talentos/Fragilidades completos sem asteriscos', async () => {
  const { vigilReference } = await import('../data/vigilReferences');
  const { undertakings } = await import('../lib/vigil');
  const names = Object.keys(undertakings);
  expect(names).toHaveLength(10);
  const allTraits = [...new Set(names.flatMap(name => slasherTraits(name)))];
  expect(allTraits).toHaveLength(20);
  for (const name of [...names, ...allTraits]) {
    const ref = vigilReference('slasher', name);
    expect(ref, `Referência ausente: ${name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto: ${name}`).toBeGreaterThanOrEqual(120);
    expect(ref!.text, `Asterisco cru em ${name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `sourceUrl ausente: ${name}`).toMatch(/Slasher%201ed.*#L\d+-L\d+$/);
  }
});
