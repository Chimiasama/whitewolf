import { chooseClassic } from './classic-choice';
import { expect, test } from '@playwright/test';

test('cria, salva e reabre um neófito V20 com prioridades e bônus próprios', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara — V20/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Alice V20');
  await page.getByLabel('Conceito', { exact: true }).fill('Investigadora');
  await chooseClassic(page, 'Natureza', 'Sobrevivente');
  await chooseClassic(page, 'Comportamento', 'Rebelde');
  await chooseClassic(page, 'Clã', 'Brujah');
  const step = (name: string) => page.getByRole('navigation', { name: 'Etapas V20' }).getByRole('button', { name, exact: true }).click();
  const add = async (name: string, dots: number) => {
    for (let i = 0; i < dots; i++) await page.getByRole('button', { name: `Aumentar ${name}`, exact: true }).click();
  };
  await step('Atributos');
  await expect(page.getByRole('button', { name: 'Aumentar Percepção' })).toHaveCount(0);
  await page.getByLabel('Primário · 7 pontos', { exact: true }).selectOption('Mentais');
  await page.getByLabel('Secundário · 5 pontos', { exact: true }).selectOption('Sociais');
  await page.getByLabel('Terciário · 3 pontos', { exact: true }).selectOption('Físicos');
  for (const [name, dots] of [['Percepção', 4], ['Inteligência', 3], ['Carisma', 3], ['Aparência', 2], ['Força', 3]] as const) await add(name, dots);
  await step('Habilidades');
  await page.getByLabel('Primário · 13 pontos', { exact: true }).selectOption('Conhecimentos');
  await page.getByLabel('Secundário · 9 pontos', { exact: true }).selectOption('Talentos');
  await page.getByLabel('Terciário · 5 pontos', { exact: true }).selectOption('Perícias');
  for (const [name, dots] of [
    ['Investigação', 3], ['Acadêmicos', 3], ['Computador', 3], ['Direito', 3], ['Ocultismo', 1],
    ['Briga', 3], ['Empatia', 3], ['Acuidade', 3], ['Condução', 3], ['Furtividade', 2],
  ] as const) await add(name, dots);
  await expect(page.getByRole('button', { name: 'Aumentar Investigação', exact: true })).toBeDisabled();
  await step('Vantagens');
  await add('Potência', 3);
  await add('Geração', 5);
  await add('Consciência', 3);
  await add('Autocontrole', 2);
  await add('Coragem', 2);
  await step('Pontos de bônus');
  await page.getByText('Qualidades e Defeitos', { exact: true }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Sentido Aguçado');
  await page.getByRole('button', { name: 'Adicionar' }).click();
  await page.getByLabel('Tipo', { exact: true }).selectOption('flaws');
  await page.getByLabel('Nome', { exact: true }).fill('Pesadelos');
  await page.getByRole('button', { name: 'Adicionar' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Saldo de bônus' })).toContainText('15');
  await page.getByLabel('Comprar pontos').selectOption('Disciplinas');
  await add('Fortitude', 1);
  await page.getByLabel('Comprar pontos').selectOption('Habilidades');
  await add('Investigação', 1);
  await page.getByLabel('Comprar pontos').selectOption('Força de Vontade');
  await add('Força de Vontade', 6);
  await step('Revisão');
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await expect(page.getByRole('heading', { name: 'Alice V20' })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: /^Investigação · 4$/ })).toBeVisible();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Abrir ficha V20.*Alice V20/ }).click();
  await expect(page.getByRole('heading', { name: 'Alice V20' })).toBeVisible();
});

test('importa ficha V20, joga, compra com XP e exporta PDF', async ({ page }) => {
  await page.goto('/');
  const fixture = {
    gameType: 'Vampire', edition: 'v20', schemaVersion: 1, name: 'Íris V20', concept: 'Bruxa',
    nature: 'Sobrevivente', demeanor: 'Rebelde', clan: 'Tremere', weakness: '',
    attributeOrder: ['Mentais', 'Sociais', 'Físicos'], abilityOrder: ['Conhecimentos', 'Talentos', 'Perícias'],
    attributes: { Percepção: 4, Inteligência: 3, Carisma: 3, Aparência: 2, Força: 3 },
    abilities: { Investigação: 3, Acadêmicos: 3, Computador: 3, Direito: 3, Ocultismo: 1, Briga: 3, Empatia: 3, Acuidade: 3, Condução: 3, Furtividade: 2 },
    disciplines: { Taumaturgia: 3 }, backgrounds: { Geração: 5 },
    virtues: { Consciência: 3, Autocontrole: 2, Coragem: 2 },
    bonus: { Disciplinas: { Taumaturgia: 2 }, 'Força de Vontade': { 'Força de Vontade': 1 } },
    magic: { Taumaturgia: { path: 'Linha do Sangue', ritual: 'Defesa do Refúgio Sagrado' } },
    qualities: [{ name: 'Corpo Grande', cost: 4 }],
    flaws: [{ name: 'Assombrado', cost: 3 }, { name: 'Deficiência Auditiva', cost: 1 }], blood: 5, complete: true,
  };
  const upload = page.locator('input[accept=".json"]');
  await upload.setInputFiles({ name: 'iris.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)) });
  await expect(page.getByRole('heading', { name: 'Íris V20' })).toBeVisible();
  await page.getByText('Em jogo', { exact: true }).click();
  await page.getByRole('button', { name: 'Gastar sangue', exact: true }).click();
  await expect(page.getByText('8ª geração · Sangue 4/15 · Gasto neste turno 1/3')).toBeVisible();
  await page.getByRole('button', { name: 'Marcar ferimento' }).click();
  await expect(page.getByText('Escoriado · Letal')).toBeVisible();
  await expect(page.getByText('Machucado · Livre', { exact: true })).toHaveCount(2);
  await page.getByText('Rolagem Storyteller', { exact: true }).click();
  await page.getByLabel('Atributo da rolagem').selectOption('Percepção');
  await page.getByLabel('Habilidade da rolagem').selectOption('Investigação');
  await page.getByRole('button', { name: 'Rolar 8d10' }).click();
  await expect(page.getByRole('status').filter({ hasText: /sucesso|Falha crítica/ })).toBeVisible();
  await page.getByText('Evolução com XP · 0 disponíveis').click();
  await page.getByLabel('XP recebido').fill('40');
  await page.getByLabel('Origem do XP').fill('Capítulo 1');
  await page.getByRole('button', { name: 'Registrar XP' }).click();
  await page.getByLabel('Categoria de XP').selectOption('Disciplinas');
  await page.getByLabel('Característica de XP').selectOption('Taumaturgia');
  await expect(page.getByText('Limite de graduação atingido.')).toBeVisible();
  await page.getByLabel('Geração em jogo').selectOption('7');
  await page.getByLabel('Linha secundária para o ponto adicional').fill('Dom da crônica');
  await page.getByRole('button', { name: 'Comprar com XP' }).click();
  await expect(page.getByText('Taumaturgia 6 · Dom da crônica · -25 XP')).toBeVisible();
  await page.getByLabel('Trilha secundária').fill('Movimento da Mente');
  await page.getByRole('button', { name: 'Evoluir trilha' }).click();
  await expect(page.getByText('Evolução com XP · 8 disponíveis')).toBeVisible();
  await page.getByText('Rituais aprendidos', { exact: true }).click();
  await page.getByLabel('Ritual', { exact: true }).fill('Encanto da crônica');
  await page.getByRole('button', { name: 'Registrar ritual' }).click();
  await expect(page.getByText('Taumaturgia · Encanto da crônica 1')).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Salvar PDF V20' }).click();
  expect((await download).suggestedFilename()).toBe('Iris-V20-v20-ficha.pdf');
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Abrir ficha V20.*Íris V20/ }).click();
  await expect(page.getByText('Evolução com XP · 8 disponíveis')).toBeVisible();
});

test('no celular, preserva a etapa e aplica a fraqueza e a opção de crônica V20', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara — V20/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Nina V20');
  await chooseClassic(page, 'Clã', 'Nosferatu');
  await page.getByText('Opções de crônica', { exact: true }).click();
  await page.getByLabel('4 Disciplinas e 0 Antecedentes iniciais').check();
  const step = (name: string) => page.getByRole('navigation', { name: 'Etapas V20' }).getByRole('button', { name, exact: true }).click();
  await step('Vantagens');
  await expect(page.getByText('0 de 4 gastos', { exact: true })).toBeVisible();
  await expect(page.getByText('0 de 0 gastos', { exact: true })).toBeVisible();
  await step('Atributos');
  await page.getByLabel('Primário · 7 pontos').selectOption('Sociais');
  await page.getByLabel('Secundário · 5 pontos').selectOption('Físicos');
  await page.getByLabel('Terciário · 3 pontos').selectOption('Mentais');
  await expect(page.getByRole('button', { name: 'Aumentar Aparência' })).toBeDisabled();
  await expect(page.getByRole('status', { name: 'Aparência' })).toHaveText('0');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Continuar personagem V20.*Nina V20/ }).click();
  await expect(page.getByRole('heading', { name: 'Atributos', exact: true })).toBeVisible();
  await expect(page.getByLabel('Primário · 7 pontos')).toHaveValue('Sociais');
});

test('V20 mantém a busca ao consultar e leva a pendência à distribuição no celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara — V20/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Clã', exact: true }).click();
  const search = page.getByRole('searchbox', { name: 'Buscar opções de Clã' });
  await search.fill('nosferatu');
  const options = page.getByRole('group', { name: 'Opções de Clã' });
  await expect(options.getByRole('button', { name: 'Brujah', exact: true })).toHaveCount(0);
  await options.getByRole('button', { name: 'Consultar Nosferatu', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(search).toHaveValue('nosferatu');
  await options.getByRole('button', { name: 'Nosferatu', exact: true }).click();
  const steps = page.getByRole('navigation', { name: 'Etapas V20' });
  await steps.getByRole('button', { name: 'Revisão', exact: true }).click();
  await page.getByRole('button', { name: /prioridade e a distribuição de Atributos/ }).click();
  await expect(steps.getByRole('button', { name: 'Atributos', exact: true })).toHaveAttribute('aria-current', 'step');
  await expect(page.locator('[data-issue-target="priorities"]')).toBeFocused();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(steps.getByRole('button', { name: 'Habilidades', exact: true })).toHaveAttribute('aria-current', 'step');
});
