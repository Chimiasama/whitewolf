import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import { expect, test } from '@playwright/test';
import { advancement, balance, eligibleAffinity, issues, newMage, parseMage, sphereSpent, total } from '../lib/m20';

function startingMage() {
  return {
    ...newMage(),
    name: 'Íris', concept: 'Pesquisadora hermética', nature: 'Idealista', demeanor: 'Inovadora',
    essence: 'Investigadora', faction: 'Tradições', group: 'Ordem de Hermes', affinity: 'Forças',
    attributeOrder: ['Mentais', 'Sociais', 'Físicos'],
    attributes: { Inteligência: 4, Percepção: 3, Carisma: 3, Manipulação: 2, Destreza: 3 },
    skillOrder: ['Conhecimentos', 'Talentos', 'Perícias'],
    skills: { Ciência: 3, Computação: 3, Erudição: 3, Enigmas: 3, Ocultismo: 1, Artes: 3, Briga: 3, Consciência: 3, Meditação: 3, Pesquisa: 2 },
    backgrounds: { Avatar: 3, 'Santuário / Laboratório': 2 },
    paradigm: 'O cosmos segue relações simbólicas.', practice: 'Alta Mágika Ritual',
    instruments: ['Diagrama', 'Anel', 'Sal', 'Vela', 'Canto', 'Grimório', 'Incenso'],
    spheres: { Forças: 2, Mente: 2, Primórdio: 1 },
    bonus: { arete: { arete: 2 }, spheres: { Primórdio: 1 } },
  };
}

test('M20 valida afinidade, Foco, Esferas, Arete e Antecedentes ponderados', () => {
  const mage = startingMage();
  expect(eligibleAffinity(mage)).toEqual(['Forças']);
  expect(sphereSpent(mage)).toBe(6);
  expect(total(mage, 'spheres', 'Forças')).toBe(3);
  expect(total(mage, 'quintessence', 'quintessence')).toBe(3);
  expect(balance(mage)).toBe(0);
  expect(issues(mage)).toEqual([]);
  expect(issues({ ...mage, instruments: Array(7).fill('Anel') })).toContain('Defina paradigma, prática e pelo menos sete instrumentos distintos.');
  expect(issues({ ...mage, bonus: {} })).toContain('Revise Forças. Graduação acima do limite.');
  expect(issues({ ...mage, affinity: 'Tempo' })).toContain('Escolha uma afiliação válida e uma Esfera de Afinidade permitida.');
  expect(() => parseMage({ ...mage, skills: { Ciência: 4 }, complete: true })).toThrow();
});

test('M20 cobra os custos de evolução e limita Antecedentes e Esferas', () => {
  const mage = startingMage();
  const grant = { award: 100, note: 'Crônica' };
  expect(() => advancement({ ...mage, xp: [grant, { category: 'spheres', name: 'Forças' }] })).toThrow('Graduação no limite');
  const result = advancement({ ...mage, xp: [grant, { category: 'arete', name: 'arete' }, { category: 'spheres', name: 'Forças' }, { category: 'spheres', name: 'Mente' }, { category: 'spheres', name: 'Tempo' }, { category: 'skills', name: 'Ciência' }] });
  expect(result.history.map(entry => entry.points)).toEqual([100, -24, -21, -16, -10, -6]);
  expect(() => advancement({ ...mage, backgroundXp: true, xp: [grant, { category: 'backgrounds', name: 'Avatar' }] })).toThrow('indisponível');
  const training = advancement({ ...mage, backgroundXp: true, xp: [grant, { category: 'backgrounds', name: 'Santuário / Laboratório' }] });
  expect(training.xp).toBe(88);
});

test('abre M20 na tela inicial, restringe a afinidade e retoma no celular', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Mago', exact: true }).click();
  await page.getByRole('radio', { name: /Mago: A Ascensão — M20/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Nina M20');
  await chooseClassic(page, 'Afiliação', 'Tradições');
  await chooseClassic(page, 'Grupo', 'Ordem de Hermes');
  await choiceTrigger(page, 'Esfera de Afinidade').click();
  await expect(choiceOptions(page, 'Esfera de Afinidade').locator('li')).toHaveCount(1);
  await chooseClassic(page, 'Esfera de Afinidade', 'Forças');
  await page.getByRole('navigation', { name: 'Etapas M20' }).getByRole('button', { name: 'Esferas e Arete' }).click();
  await expect(page.getByRole('status', { name: 'Forças', exact: true })).toHaveText('1');
  await expect(page.getByRole('button', { name: 'Aumentar Forças' })).toBeDisabled();
  await page.getByRole('button', { name: 'Aumentar Arete' }).click();
  await page.getByRole('button', { name: 'Aumentar Forças' }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Continuar personagem M20.*Nina M20/ }).click();
  await expect(page.getByRole('status', { name: 'Forças', exact: true })).toHaveText('2');
});

test('importa rascunho M20, finaliza, registra XP e gera PDF', async ({ page }) => {
  const mage = { ...startingMage(), step: 6 };
  await page.goto('/');
  await page.locator('input[accept=".json"]').setInputFiles({ name: 'iris-m20.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(mage)) });
  await page.getByRole('button', { name: 'Finalizar ficha M20' }).click();
  await expect(page.getByRole('heading', { name: 'Íris' })).toBeVisible();
  await page.getByText('Evolução com XP · 0 disponíveis').click();
  await page.getByLabel('XP recebido').fill('40');
  await page.getByLabel('Origem do XP').fill('Crônica');
  await page.getByRole('button', { name: 'Registrar XP' }).click();
  await page.getByLabel('Categoria de XP').selectOption('arete');
  await page.getByLabel('Característica de XP').selectOption('arete');
  await page.getByRole('button', { name: 'Comprar com XP' }).click();
  await expect(page.getByText('Evolução com XP · 16 disponíveis')).toBeVisible();
  await page.getByText('Rolagem de Arete', { exact: true }).click();
  await page.getByLabel('Maior nível de Esfera usado').selectOption('3');
  await page.getByLabel('Tipo de efeito', { exact: true }).selectOption('5');
  await page.getByRole('button', { name: 'Rolar Arete' }).click();
  await expect(page.getByRole('status').filter({ hasText: /Dificuldade 8 · Dados/ })).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Salvar PDF M20' }).click();
  expect((await download).suggestedFilename()).toBe('Iris-m20-ficha.pdf');
});


test('M20 impede Do inicial fora da Irmandade Akáshica e exige estudo associado', () => {
  const mage = startingMage();
  expect(issues({ ...mage, skills: { ...mage.skills, Do: 1 } })).toContain('Na criação padrão, apenas a Irmandade Akáshica pode começar com Do, até 2.');
  const akashic = { ...mage, group: 'Irmandade Akáshica', affinity: 'Mente', skills: { Do: 2 } };
  expect(issues(akashic)).toContain('Cada ponto em Do exige dois pontos nas Habilidades dos membros associados.');
});
