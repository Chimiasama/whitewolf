import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import { expect, test, type Page } from '@playwright/test';

async function start(page: Page, edition: RegExp) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  const group = edition.source.startsWith('Street') ? 'Street Fighter' : edition.source.startsWith('Mago') ? 'Mago' : 'Vampiro';
  await page.getByRole('button', { name: group, exact: true }).click();
  await page.getByRole('radio', { name: edition }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
}

test('SF20 consulta Shoryuken e estilo sem comprar ou trocar a seleção', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 750 });
  await start(page, /Street Fighter RPG — 20 Anos/);
  const style = choiceTrigger(page, 'Estilo');
  await style.click();
  await choiceOptions(page, 'Estilo').getByRole('button', { name: 'Consultar Karatê Shotokan', exact: true }).click();
  const styleDialog = page.getByRole('dialog');
  await expect(styleDialog).toContainText('Chi inicial 3');
  const schools = styleDialog.locator('details').filter({has: page.locator('summary', {hasText:/^Escolas$/})});
  await expect(schools.locator('p').first()).toBeHidden();
  await schools.locator('summary').click();
  await expect(schools.getByText(/maioria das escolas de Shotokan/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(style).toContainText('Escolha');
  await expect(style).toHaveAttribute('aria-expanded', 'true');
  await chooseClassic(page, 'Estilo', 'Karatê Shotokan');
  await expect(style).toContainText('Karatê Shotokan');
  await page.getByRole('navigation', { name: 'Etapas SF20' }).getByRole('button', { name: 'Manobras e Combos' }).click();
  await page.getByLabel('Buscar manobra').fill('Dragon Punch');
  const consult = page.getByRole('button', { name: 'Consultar Dragon Punch (Shoryuken / Soco do Dragão)', exact: true });
  await consult.click();
  const dialog = page.getByRole('dialog', { name: 'Dragon Punch (Shoryuken / Soco do Dragão)', exact: true });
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
  const nature = choiceTrigger(page, 'Natureza');
  await nature.click();
  const consultArchetype = choiceOptions(page, 'Natureza').getByRole('button', { name: 'Consultar Arquiteto', exact: true });
  await consultArchetype.click();
  await expect(page.getByRole('dialog')).toContainText('valor duradouro');
  await page.keyboard.press('Escape');
  await expect(consultArchetype).toBeFocused();
  await expect(nature).toContainText('Escolha');
  await chooseClassic(page, 'Natureza', 'Arquiteto');
  await chooseClassic(page, 'Comportamento', 'Bon Vivant');
  await expect(nature).toContainText('Arquiteto');
  const demeanor = choiceTrigger(page, 'Comportamento');
  await expect(demeanor).toContainText('Bon Vivant');
  await demeanor.click();
  const demeanorOptions = choiceOptions(page, 'Comportamento');
  await demeanorOptions.getByRole('button', { name: 'Usar texto personalizado' }).click();
  const custom = demeanorOptions.getByLabel('Texto personalizado');
  await expect(custom).toBeFocused();
  await custom.fill('Observador');
  await demeanorOptions.getByRole('button', { name: 'Concluir', exact: true }).click();
  await expect(demeanor).toContainText('Observador');
  await expect(nature).toContainText('Arquiteto');
  await chooseClassic(page, 'Clã', 'Seguidores de Set');
  await page.getByRole('button', { name: 'Consultar Seguidores de Set' }).click();
  await expect(page.getByRole('dialog')).toContainText('Serpentis');
  await page.keyboard.press('Escape');
  await page.getByRole('navigation', { name: 'Etapas V20' }).getByRole('button', { name: 'Revisão' }).click();
  await page.getByRole('button', { name: 'Consultar Geração', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('a pureza de seu sangue');
});

test('M20 consulta Afinidade, Esfera e Arete sem mudar as graduações', async ({ page }) => {
  await start(page, /Mago: A Ascensão — M20/);
  await chooseClassic(page, 'Afiliação', 'Tradições');
  await chooseClassic(page, 'Grupo', 'Ordem de Hermes');
  await chooseClassic(page, 'Esfera de Afinidade', 'Forças');
  await page.getByRole('button', { name: 'Consultar Ordem de Hermes' }).click();
  const orderDialog = page.getByRole('dialog');
  await expect(orderDialog).toContainText('Afinidade · Forças');
  const initiation = orderDialog.locator('details').filter({has: page.locator('summary', {hasText:/^Iniciação$/})});
  await expect(initiation.locator('p').first()).toBeHidden();
  await initiation.locator('summary').click();
  await expect(initiation.getByText(/Recrutado na academia/)).toBeVisible();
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

for (const [edition, navigation, groupLabels] of [
  [/Vampiro: A Máscara — V20/, 'Etapas V20', ['Primário · 7 pontos', 'Secundário · 5 pontos', 'Terciário · 3 pontos']],
  [/Vampiro: A Máscara 2ª edição/, 'Etapas 2ª edição', ['Primário · 7 pontos', 'Secundário · 5 pontos', 'Terciário · 3 pontos']],
  [/Mago: A Ascensão — M20/, 'Etapas M20', ['Primário · 7 pontos', 'Secundário · 5 pontos', 'Terciário · 3 pontos']],
  [/Street Fighter RPG — 20 Anos/, 'Etapas SF20', ['Grupo primário', 'Grupo secundário', 'Grupo terciário']],
] as const) {
  test(`${navigation} acomoda os marcadores e controles em tela estreita`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await start(page, edition);
    await page.getByRole('navigation', { name: navigation }).getByRole('button', { name: 'Atributos', exact: true }).click();
    for (const [index, group] of ['Físicos', 'Sociais', 'Mentais'].entries()) {
      await page.getByLabel(groupLabels[index], { exact: true }).selectOption(group);
    }
    const rating = page.locator('.classic-rating').filter({ has: page.getByRole('status', { name: 'Força', exact: true }) });
    await expect(rating.locator('[data-filled="true"]')).toHaveCount(1);
    await rating.getByRole('button', { name: 'Aumentar Força', exact: true }).click();
    await expect(rating.locator('[data-filled="true"]')).toHaveCount(2);
    await expect(rating.getByRole('status', { name: 'Força', exact: true })).toHaveText('2');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}


test('SF20 restaura a ordem das colunas dos antecedentes Cibernético e Elemental', async ({ page }) => {
  await start(page, /Street Fighter RPG — 20 Anos/);
  await choiceTrigger(page, 'Origem').click();
  const origins = choiceOptions(page, 'Origem');
  await origins.getByRole('button', { name: 'Consultar Cibernético', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('MEMBROS EXTRAS');
  await expect(dialog).toContainText('Ciborgues começam com Honra negativa');
  await expect(dialog).not.toContainText('ANTECEDENTE ELEMENTAL');
  await page.keyboard.press('Escape');

  await origins.getByRole('button', { name: 'Consultar Elemental', exact: true }).click();
  const text = await dialog.locator('[lang="pt-BR"]').innerText();
  expect(text).toMatch(/^ELEMENTALISTA/);
  expect(text.indexOf('TRABALHANDO COM O ANTECEDENTE ELEMENTAL')).toBeGreaterThan(text.indexOf('NOVO ANTECEDENTE: ELEMENTAL'));
  expect(text).toContain('BÔNUS DE ABSORÇÃO');
  expect(text).toContain('MANOBRAS ESPECIAIS ELEMENTAIS');
  expect(text).not.toContain('MEMBROS EXTRAS');
});


test('Ventrue Revisada abre Refúgio e Fraquezas separadamente', async ({ page }) => {
  await start(page, /Vampiro: A Máscara 3ª edição/);
  await choiceTrigger(page, 'Clã').click();
  await choiceOptions(page, 'Clã').getByRole('button', { name:'Consultar Ventrue', exact:true }).click();
  const dialog = page.getByRole('dialog', { name:'Ventrue', exact:true });
  const refuge = dialog.locator('details').filter({has: page.locator('summary', {hasText:/^Refúgio$/})});
  const weakness = dialog.locator('details').filter({has: page.locator('summary', {hasText:/^Fraquezas$/})});
  await expect(refuge.locator('p').first()).toBeHidden();
  await expect(weakness.locator('p').first()).toBeHidden();
  await refuge.locator('summary').click();
  await expect(refuge.getByText(/Apenas os melhores/)).toBeVisible();
  await expect(weakness.locator('p').first()).toBeHidden();
  await weakness.locator('summary').click();
  await expect(weakness.getByText(/exclusividade/)).toBeVisible();
  await refuge.locator('summary').click();
  await expect(refuge.locator('p').first()).toBeHidden();
  await expect(weakness.getByText(/exclusividade/)).toBeVisible();
});
