import { expect, test } from '@playwright/test';
import { bonusBalance, creationGeneration, creationIssueDetails, disciplineBudgetFor, disciplineLimitFor,
  evaluateXp, personalDisciplineKey, newV20Character, parseV20Character, revisedBloodUse, vampireBackgroundAllowed,
  vampireBonusPrice, vampireBudgets, vampireVirtueBudget, virtueBase } from '../lib/v20';

test('Tempo do Sangue Fraco aplica o orçamento, as restrições e a vitae do perfil', () => {
  const character = newV20Character('v3');
  character.thinGeneration = 14;
  expect(vampireBudgets(character.edition, character.thinGeneration)).toEqual({ attributes: [6, 5, 3], abilities: [12, 8, 5], bonus: 18 });
  expect(bonusBalance(character)).toBe(20);
  expect(disciplineBudgetFor(character)).toBe(2);
  expect(disciplineLimitFor(character)).toBe(4);
  expect(vampireBonusPrice(character, 'Disciplinas', 'Rapidez')).toBe(10);
  expect(vampireBackgroundAllowed(character, 'Visão Interior')).toBe(true);
  expect(vampireBackgroundAllowed(character, 'Geração')).toBe(false);
  expect(vampireBackgroundAllowed(character, 'Status')).toBe(false);
  expect(revisedBloodUse(character)).toEqual({ usable: 8, multiplier: 1 });
  character.morality = 'Trilha do Sangue';
  expect(vampireVirtueBudget(character)).toBe(5);
  expect(virtueBase('Autocontrole', character)).toBe(0);
  character.thinGeneration = 15;
  character.flaws = [{ name: 'Protegido', cost: 3 }, { name: 'Decrepitude', cost: 3 }];
  const restored = parseV20Character(JSON.parse(JSON.stringify(character)));
  expect(creationGeneration(restored)).toBe(15);
  expect(bonusBalance(restored)).toBe(25);
  expect(disciplineLimitFor(restored)).toBe(3);
  expect(revisedBloodUse(restored)).toEqual({ usable: 6, multiplier: 2 });
  expect(creationIssueDetails(restored).some(issue => issue.message.includes('15ª geração são Caitiff'))).toBe(true);
});

test('XP da alta geração diferencia clã, Caitiff e Disciplina nova', () => {
  const character = newV20Character('v3');
  character.thinGeneration = 14;
  character.clan = 'Brujah';
  character.disciplines.Rapidez = 1;
  character.xp = [
    { type: 'award', points: 50, note: 'Crônica' },
    { type: 'trait', category: 'Disciplinas', name: 'Rapidez', power: '' },
    { type: 'trait', category: 'Disciplinas', name: 'Fortitude', power: '' },
  ];
  expect(evaluateXp(character).balance).toBe(25);
  character.clan = 'Caitiff';
  character.thinGeneration = 15;
  expect(evaluateXp(character).balance).toBe(23);
});

test('o perfil da 15ª geração seleciona Caitiff e muda as prioridades na interface', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiro: A Máscara 3ª edição', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Perfil de criação').selectOption('15');
  await expect(page.getByRole('button', { name: 'Clã', exact: true })).toHaveText(/Caitiff/);
  await page.getByRole('button', { name: 'Atributos', exact: true }).click();
  await expect(page.getByLabel('Primário · 6 pontos')).toBeVisible();
});

test('Dhampir recebe Potência no perfil e só amplia Disciplinas com vitae adequada', () => {
  const character = newV20Character('v3');
  character.dhampir = true;
  character.clan = 'Caitiff';
  character.disciplines.Rapidez = 1;
  const restored = parseV20Character(JSON.parse(JSON.stringify(character)));
  expect(vampireBudgets(restored.edition, restored.thinGeneration, restored.dhampir)).toEqual({ attributes: [6, 4, 3], abilities: [11, 7, 4], bonus: 18 });
  expect(evaluateXp(restored).ratings.Disciplinas.Potência).toBe(1);
  expect(disciplineBudgetFor(restored)).toBe(1);
  expect(disciplineLimitFor(restored)).toBe(1);
  expect(vampireBackgroundAllowed(restored, 'Rebanho')).toBe(false);
  restored.xp = [
    { type: 'award', points: 50, note: 'Crônica' },
    { type: 'trait', category: 'Disciplinas', name: 'Rapidez', power: '' },
  ];
  expect(() => evaluateXp(restored)).toThrow(/Limite de graduação/);
  restored.dhampirGhoul = true;
  restored.masterGeneration = 7;
  expect(evaluateXp(restored).balance).toBe(25);
});

test('a Disciplina pessoal usa o teto inicial e pode evoluir com XP', () => {
  const character = newV20Character('v3');
  character.thinGeneration = 14;
  character.clan = 'Caitiff';
  character.personalDiscipline = { name: 'Eco', notes: 'Registra a impressão sobrenatural de um local.' };
  character.bonus.Disciplinas = { [personalDisciplineKey]: 1 };
  const restored = parseV20Character(JSON.parse(JSON.stringify(character)));
  expect(bonusBalance(restored)).toBe(10);
  restored.xp = [{ type: 'award', points: 20, note: 'Crônica' },
    { type: 'trait', category: 'Disciplinas', name: personalDisciplineKey, power: '' }];
  expect(evaluateXp(restored).balance).toBe(8);
  expect(evaluateXp(restored).history.at(-1)?.label).toBe('Eco 2');
  restored.bonus.Disciplinas = { [personalDisciplineKey]: 2 };
  expect(creationIssueDetails(restored).some(issue => issue.message.includes('no máximo um círculo'))).toBe(true);
});

test('Tempo do Sangue Fraco expõe textos completos em PT-BR sem asteriscos e links de origem', async () => {
  const { default: excerpts } = await import('../data/revisedThinBloodExcerpts.json', { with: { type: 'json' } });
  const { revisedThinBloodReference, revisedThinBloodArchetypes, dhampirQualities, dhampirFlaws } = await import('../data/revisedThinBlood');
  const keys = Object.keys(excerpts);
  expect(keys.length).toBeGreaterThanOrEqual(33);
  for (const key of keys) {
    const entry = revisedThinBloodReference(key);
    expect(entry, key).toBeDefined();
    expect(entry!.language).toBe('pt-BR');
    expect(entry!.text.length, key).toBeGreaterThan(80);
    expect(entry!.text, key).not.toContain('*');
    expect(entry!.sourceUrl).toMatch(/^https:\/\/github\.com\/Chimiasama\/whitewolf\/blob\/main\/docs\/Tempo%20do%20Sangue%20Fraco.*#L\d+$/);
  }
  for (const archetype of revisedThinBloodArchetypes) {
    expect(revisedThinBloodReference(archetype)?.text.length).toBeGreaterThan(200);
  }
  expect(dhampirQualities).toEqual([['Perceber Vampiros', 2, 5]]);
  expect(dhampirFlaws).toEqual([['Ossos Frágeis', 5]]);
});

test('perfil Dhampir exibe Perceber Vampiros, Ossos Frágeis e referências de Tempo do Sangue Fraco', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiro: A Máscara 3ª edição', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Perfil de criação').selectOption('dhampir');
  await page.getByText('Referências de Tempo do Sangue Fraco').click();
  await page.getByRole('button', { name: 'Consultar Quadro Sinótico de Sangue Fraco' }).click();
  await expect(page.getByRole('dialog')).toContainText('14ª');
  await expect(page.getByRole('dialog')).toContainText('Abrir trecho do livro');
  await page.getByRole('button', { name: 'Fechar' }).click();
  await page.getByRole('button', { name: 'Pontos de bônus', exact: true }).click();
  await page.getByText('Qualidades e Defeitos', { exact: true }).click();
  await page.getByRole('button', { name: 'Catálogo da 3ª edição', exact: true }).click();
  await expect(page.getByRole('group', { name: 'Opções de Catálogo da 3ª edição' })).toContainText('Perceber Vampiros · 2/5');
  await page.getByRole('button', { name: 'Catálogo da 3ª edição', exact: true }).click();
  await page.getByLabel('Tipo').selectOption('flaws');
  await page.getByRole('button', { name: 'Catálogo da 3ª edição', exact: true }).click();
  await expect(page.getByRole('group', { name: 'Opções de Catálogo da 3ª edição' })).toContainText('Ossos Frágeis · 5');
});
