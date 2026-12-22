import { expect, test } from '@playwright/test';
import { solarCharms } from '../data/exaltedCharms';
import { fifthEditionClan } from '../data/fifthEditionReferences';
import { meritRequirement, newOtherCharacter } from '../lib/otherClassic';
import { Clan } from '../types';

test('todos os 16 clãs V5 possuem transcrição completa em PT-BR sem asteriscos', () => {
  for (const clan of Object.values(Clan)) {
    const entry = fifthEditionClan(clan);
    expect(entry, `Clã ausente: ${clan}`).toBeTruthy();
    expect(entry!.whoAre.length).toBeGreaterThan(250);
    expect(entry!.archetypes.length).toBeGreaterThan(150);
    expect(entry!.disciplines.length).toBeGreaterThan(100);
    expect(entry!.bane.length).toBeGreaterThan(100);
    expect(entry!.compulsion.length).toBeGreaterThan(50);
    expect(JSON.stringify(entry)).not.toMatch(/\*/);
  }
});

test('selecionar Ventrue na criação V5 exibe o texto completo do livro, Perdição e Compulsão', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: /Vampiro/i }).first().click();
  const v5Radio = page.getByRole('radio', { name: /5ª edição/i }).first();
  if (await v5Radio.isVisible()) await v5Radio.check();
  const startBtn = page.getByRole('button', { name: 'Começar criação' });
  if (await startBtn.isVisible()) await startBtn.click();

  // Navigate to Natureza step where Clan selection lives
  await page.getByRole('button', { name: /Natureza/i }).first().click();
  await page.getByRole('button', { name: 'Ventrue', exact: true }).click();

  await expect(page.getByText('Quem são (texto completo do livro)')).toBeVisible();
  await expect(page.getByText('Arquétipos do clã')).toBeVisible();
  await expect(page.getByText('Disciplinas do clã')).toBeVisible();

  await page.getByText('Quem são (texto completo do livro)').click();
  await expect(page.getByText(/Aos próprios olhos, apenas o Clã dos Reis/)).toBeVisible();

  await page.getByText('Perdição', { exact: true }).click();
  await expect(page.getByText(/Determinação \+ Percepção/)).toBeVisible();

  await page.getByText('Compulsão', { exact: true }).click();
  await expect(page.getByText(/não pode ser imposta sobrenaturalmente/)).toBeVisible();
});

test('Crônicas das Trevas 2e valida automaticamente pré-requisitos e exclusões de Vantagens', () => {
  const c = newOtherCharacter('darkness2');
  expect(meritRequirement(c, 'Flexibilidade nas Juntas')).toContain('Destreza 3');
  c.attributes.Destreza = 3;
  expect(meritRequirement(c, 'Flexibilidade nas Juntas')).toBeUndefined();

  expect(meritRequirement(c, 'Vontade de Ferro')).toContain('Determinação 4');
  c.attributes.Determinação = 4;
  expect(meritRequirement(c, 'Vontade de Ferro')).toBeUndefined();

  expect(meritRequirement(c, 'Boa Gestão do Tempo')).toContain('Acadêmicos 2 ou Ciência 2');
  c.skills.Ciência = 2;
  expect(meritRequirement(c, 'Boa Gestão do Tempo')).toBeUndefined();

  expect(meritRequirement(c, 'Pele de Aço')).toContain('Vigor 3');
  expect(meritRequirement(c, 'Pele de Aço')).toContain('Artes Marciais 2 ou Briga de Rua 2');
  c.attributes.Vigor = 3;
  c.merits['Artes Marciais'] = 2;
  expect(meritRequirement(c, 'Pele de Aço')).toBeUndefined();

  c.merits.Fama = 1;
  expect(meritRequirement(c, 'Anonimato')).toBe('remover Fama');
  delete c.merits.Fama;
  c.merits.Anonimato = 1;
  expect(meritRequirement(c, 'Fama')).toBe('remover Anonimato');
});

test('Exalted 2e possui 84 Encantos completos sem placeholders ou pré-requisitos quebrados', () => {
  const charms = solarCharms.exalted2;
  expect(charms).toHaveLength(84);
  const names = new Set(charms.map(item => item.name));
  expect(names.size).toBe(84);
  for (const charm of charms) {
    expect(charm.text, `Placeholder em ${charm.name}`).not.toMatch(/^Exige [^.]+\.$/);
    const prereqs = typeof charm.prerequisite === 'string' ? [charm.prerequisite] : charm.prerequisite ?? [];
    for (const prereq of prereqs) {
      expect(names.has(prereq), `Pré-requisito ausente: ${charm.name} -> ${prereq}`).toBe(true);
    }
  }
});
