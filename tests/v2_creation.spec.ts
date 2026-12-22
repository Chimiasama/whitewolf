import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import { expect, test } from '@playwright/test';
import { bonusBalance, parseV20Character, rollRevisedEdition, rollSecondEdition } from '../lib/v20';
import englishExcerpts from '../data/v2BookExcerpts';
import portugueseExcerpts from '../data/v2PtBookExcerpts';

test('cria e reabre um Tremere da segunda edição com Investigação 5 e ritual inicial', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara 2ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  const step = (name: string) => page.getByRole('navigation', { name: 'Etapas 2ª edição' }).getByRole('button', { name, exact: true }).click();
  const increase = (name: string) => page.getByRole('button', { name: `Aumentar ${name}`, exact: true });
  const add = async (name: string, dots: number) => {
    for (let i = 0; i < dots; i++) await increase(name).click();
  };
  const clan = choiceTrigger(page, 'Clã');
  await clan.click();
  await expect(choiceOptions(page, 'Clã').getByRole('button', { name: 'Salubri', exact: true })).toBeVisible();
  await chooseClassic(page, 'Clã', 'Caitiff');
  await step('Vantagens');
  await expect(increase('Taumaturgia')).toBeVisible();
  await expect(increase('Rapidez')).toBeVisible();
  await expect(increase('Necromancia')).toBeVisible();
  await step('Conceito');
  await chooseClassic(page, 'Clã', 'Malkaviano');
  await step('Vantagens');
  await expect(increase('Dominação')).toBeVisible();
  await expect(increase('Demência')).toHaveCount(0);
  await step('Conceito');
  await chooseClassic(page, 'Clã', 'Tremere');
  await page.getByLabel('Nome', { exact: true }).fill('Íris 2e');
  await page.getByLabel('Conceito', { exact: true }).fill('Investigadora');
  await chooseClassic(page, 'Natureza', 'Sobrevivente');
  await chooseClassic(page, 'Comportamento', 'Rebelde');

  await step('Atributos');
  await page.getByLabel('Primário · 7 pontos').selectOption('Mentais');
  await page.getByLabel('Secundário · 5 pontos').selectOption('Sociais');
  await page.getByLabel('Terciário · 3 pontos').selectOption('Físicos');
  for (const [name, dots] of [['Percepção', 4], ['Inteligência', 3], ['Carisma', 3], ['Aparência', 2], ['Força', 3]] as const) await add(name, dots);

  await step('Habilidades');
  await page.getByLabel('Primário · 13 pontos').selectOption('Conhecimentos');
  await page.getByLabel('Secundário · 9 pontos').selectOption('Talentos');
  await page.getByLabel('Terciário · 5 pontos').selectOption('Perícias');
  await add('Investigação', 3);
  await expect(increase('Investigação')).toBeDisabled();
  for (const [name, dots] of [
    ['Burocracia', 3], ['Linguística', 3], ['Direito', 3], ['Ocultismo', 1],
    ['Briga', 3], ['Esquiva', 3], ['Interpretação', 3], ['Música', 3], ['Reparos', 2],
  ] as const) await add(name, dots);

  await step('Vantagens');
  for (const [name, dots] of [['Taumaturgia', 3], ['Geração', 5], ['Consciência', 3], ['Autocontrole', 2], ['Coragem', 2]] as const) await add(name, dots);
  await page.getByRole('button', { name: 'Consultar Taumaturgia', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Manipulação + Sobrevivência');
  await page.keyboard.press('Escape');

  await step('Pontos de bônus');
  const category = page.getByLabel('Comprar pontos');
  await category.selectOption('Habilidades');
  await add('Investigação', 2);
  await expect(increase('Investigação')).toBeDisabled();
  await category.selectOption('Força de Vontade');
  await add('Força de Vontade', 2);
  await expect(page.getByRole('status').filter({ hasText: 'Saldo de bônus' })).toContainText('9');
  await category.selectOption('Humanidade');
  await add('Humanidade', 1);
  await expect(page.getByRole('status').filter({ hasText: 'Saldo de bônus' })).toContainText('7');
  await category.selectOption('Disciplinas');
  await add('Rapidez', 1);
  await step('Revisão');
  await expect(page.getByText('Trilha primária', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Finalizar ficha' })).toBeDisabled();
  await chooseClassic(page, 'Ritual inicial', 'Defesa do Refúgio Sagrado');
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await expect(page.getByRole('listitem').filter({ hasText: /^Investigação · 5$/ })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: /^Humanidade · 8$/ })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: /^Força de Vontade · 5$/ })).toBeVisible();
  await expect(page.getByText(/Sangue inicial (10|[1-9]) \/ 15/)).toBeVisible();

  await page.getByText('Evolução com XP · 0 disponíveis').click();
  await page.getByLabel('XP recebido').fill('7');
  await page.getByLabel('Origem do XP').fill('Primeira sessão');
  await page.getByRole('button', { name: 'Registrar XP' }).click();
  await page.getByLabel('Trilha', { exact: true }).selectOption('Movimento da Mente');
  await page.getByRole('button', { name: 'Evoluir trilha' }).click();
  await expect(page.getByText('Taumaturgia · Movimento da Mente 1 · -7 XP')).toBeVisible();

  const saved = await page.evaluate(() => {
    const key = Object.keys(localStorage).find(key => key.startsWith('whitewolf_v2_character_v1:'))!;
    return JSON.parse(localStorage.getItem(key)!);
  });
  const legacy = { ...saved, bonus: { ...saved.bonus, Humanidade: { Humanidade: 2 }, 'Força de Vontade': { 'Força de Vontade': 1 } } };
  expect(bonusBalance(saved)).toBe(0);
  expect(bonusBalance(legacy)).toBe(-1);
  expect(parseV20Character(legacy)).toMatchObject({ complete: true, bonus: legacy.bonus, xp: legacy.xp });

  const pdf = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Salvar PDF 2ª edição' }).click();
  expect((await pdf).suggestedFilename()).toMatch(/v2-ficha.*\.pdf$/);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exportar ficha 2ª edição' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/-v2\.json$/);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Abrir ficha Vampiro · 2ª edição.*Íris 2e/ }).click();
  await expect(page.getByRole('heading', { name: 'Íris 2e' })).toBeVisible();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.locator('input[accept=".json"]').setInputFiles((await file.path())!);
  await expect(page.getByRole('heading', { name: 'Vampiro: A Máscara — 2ª edição' })).toBeVisible();
});

test('aplica falha crítica e novas rolagens de especialidade da segunda edição', () => {
  expect(rollSecondEdition([6, 1, 1], 6, false, () => 2)).toEqual({ successes: 0, botch: true });
  expect(rollSecondEdition([6, 1], 6, false, () => 2)).toEqual({ successes: 0, botch: false });
  const rerolls = [10, 7];
  expect(rollSecondEdition([10], 6, true, () => rerolls.shift()!)).toEqual({ successes: 3, botch: false });
});

test('consulta os trechos da segunda edição no idioma do app sem mudar a ficha', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 750 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara 2ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  const clan = choiceTrigger(page, 'Clã');
  await clan.click();
  const brujahHelp = choiceOptions(page, 'Clã').getByRole('button', { name: 'Consultar Brujah', exact: true });
  await brujahHelp.click();
  const dialog = page.getByRole('dialog');
  const description = dialog.locator('[lang="pt-BR"]');
  const refugeSection = description.locator('details').filter({ has: page.locator('summary', { hasText: /^Refúgio$/ }) });
  const refuge = refugeSection.locator('p').first();
  await expect(refuge).toBeHidden();
  await refugeSection.locator('summary').click();
  await expect(refuge).toBeVisible();
  await expect(refuge).toContainText('freqüentemente expulsando os infelizes');
  await expect(refuge).not.toContainText('127');
  expect(await refuge.textContent()).not.toContain('\n');
  await refugeSection.locator('summary').click();
  await expect(refuge).toBeHidden();
  await expect(dialog.locator('[lang="en"]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(brujahHelp).toBeFocused();
  await expect(clan).toContainText('Escolha o clã');
  await chooseClassic(page, 'Clã', 'Brujah');
  await expect(clan).toContainText('Brujah');
  await page.getByRole('button', { name: 'Vantagens', exact: true }).click();
  const consult = page.getByRole('button', { name: 'Consultar Rapidez', exact: true });
  await consult.click();
  await expect(dialog.locator('[lang="pt-BR"]')).toHaveText(portugueseExcerpts.Rapidez.text);
  await expect(dialog).toContainText('docs/Vampiro2edPTBR, linhas 11361–11376');
  await page.keyboard.press('Escape');
  await expect(consult).toBeFocused();
  await expect(page.getByRole('status', { name: 'Rapidez', exact: true })).toHaveText('0');

  await page.addInitScript(() => localStorage.setItem('whitewolf_locale', 'en'));
  await page.reload();
  await page.getByRole('button', { name: /Continuar personagem Vampiro · 2ª edição/ }).click();
  await consult.click();
  await expect(dialog.locator('[lang="pt-BR"]')).toHaveText(portugueseExcerpts.Rapidez.text);
  await expect(dialog.locator('[lang="en"]')).toHaveCount(0);
  await expect(dialog).toContainText('docs/Vampiro2edPTBR, linhas 11361–11376');
});

test('todos os verbetes da edição em inglês têm o correspondente do livro em português', () => {
  expect(Object.keys(portugueseExcerpts).sort()).toEqual(Object.keys(englishExcerpts).sort());
  const text = portugueseExcerpts.Animalismo.text;
  expect(text.indexOf('O clã Gangrel')).toBeLessThan(text.indexOf('• Sussurros'));
  expect(text).toContain('você não pode convocar animais de espécies diferentes');
  expect(text).toContain('Expulsando a Besta');
});

test('mantém as linhas da tabela de gerações e os hífens das palavras compostas', () => {
  expect(portugueseExcerpts['Geração · Tabela'].text).toContain('Quarta 9 50 10\nQuinta 8 40 8');
  expect(portugueseExcerpts.Brujah.text).toContain('submetendo-as à Dominação');
  expect(portugueseExcerpts.Brujah.text).toContain('São os vampiros mais incontroláveis da Família.');
});

test('a terceira edição relança os 10 da especialização e mantém o critério de falha crítica da Revisada', () => {
  const extras = [10, 7];
  const dice = [10, 8];
  expect(rollRevisedEdition(dice, 6, true, () => extras.shift()!)).toEqual({ successes: 4, botch: false });
  expect(dice).toEqual([10, 8, 10, 7]);
  expect(rollRevisedEdition([6, 1, 1], 6, false, () => 2)).toEqual({ successes: 0, botch: false });
});
