import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { changeOrientRating, newOrient, orientBonusLeft, orientCost, orientHealthTrack, orientIssues, orientRating, parseOrient } from '../lib/orient';

test('aplica custos próprios, limites e dependências do Oriente', () => {
  const c = newOrient();
  c.skillOrder = ['Perícias', 'Talentos', 'Conhecimentos'];
  c.base.skills['Artes Marciais'] = 3;
  expect(changeOrientRating(c, 'base', 'skills', 'Artes Marciais', 1)).toBeUndefined();
  const withBonus = changeOrientRating(c, 'bonus', 'skills', 'Artes Marciais', 1)!;
  expect(orientBonusLeft(withBonus)).toBe(12);
  expect(orientCost('chi', 'Yang')).toBe(3);
  c.base.powers = { 'Prana Yin': 2 };
  expect(changeOrientRating(c, 'base', 'powers', 'Trama', 1)).toBeUndefined();
  const demon = changeOrientRating(c, 'base', 'powers', 'Vento Negro', 1)!;
  expect(orientRating(demon, 'soul', 'P’o')).toBe(3);
  expect(orientIssues(demon, true)).toContain('A Força de Vontade inicial precisa ser pelo menos 5.');
  expect(() => parseOrient({ ...demon, base: { ...demon.base, backgrounds: { 'Geração': 1 } } })).toThrow();
});

test('Tamanho Enorme afeta a Vitalidade da forma demoníaca', () => {
  const c = newOrient();
  c.demonForm = ['Tamanho Enorme'];
  expect(orientHealthTrack(c)).toHaveLength(7);
  expect(orientHealthTrack(c, true)).toHaveLength(10);
  expect(orientHealthTrack(c, true).filter(level => level.label === 'Escoriado')).toHaveLength(4);
});

test('cria, consulta, salva e reabre um Kuei-jin pela tela inicial', async ({ page }, info) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Criar personagem/ }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiros do Oriente' }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Lótus da Noite');
  await page.getByLabel('Conceito', { exact: true }).fill('Mensageira');
  for (const [label, value] of [
    ['Direção', 'Oeste'], ['Darma', 'O Canto das Sombras'], ['Natureza Hun', 'Arquiteto'],
    ['Comportamento', 'Bon Vivant'], ['Natureza P’o', 'Bandido'],
  ]) {
    await page.getByText(label + ' · Escolher', { exact: true }).click();
    const options = page.getByRole('group', { name: label, exact: true });
    if (label === 'Darma') {
      await options.getByRole('button', { name: 'Consultar O Canto das Sombras' }).click();
      await expect(page.getByText('O Caminho do Oeste, do Metal e dos Ossos.', { exact: false })).toBeVisible();
      await page.keyboard.press('Escape');
    }
    await options.getByRole('button', { name: value, exact: true }).click();
  }
  const data = await page.evaluate(() => {
    const key = Object.keys(localStorage).find(k => k.startsWith('whitewolf_orient_character_v1:'))!;
    return { key, draft: JSON.parse(localStorage.getItem(key)!) };
  });
  const c = parseOrient(data.draft);
  c.attributeOrder = ['Físicos', 'Sociais', 'Mentais'];
  c.skillOrder = ['Talentos', 'Perícias', 'Conhecimentos'];
  c.base.attributes = { Força: 3, Destreza: 3, Vigor: 1, Carisma: 3, Manipulação: 2, Percepção: 3 };
  c.base.skills = { Briga: 3, Esportes: 3, Prontidão: 3, Liderança: 3, Lábia: 1, 'Artes Marciais': 2, Acrobacia: 3, Meditação: 2, Ocultismo: 3, Rituais: 2 };
  c.base.powers = { 'Vento Negro': 1, 'Prana Yin': 1, Equilíbrio: 1 };
  c.base.backgrounds = { Ritos: 2, Recursos: 3 };
  c.base.chi = { Yin: 3, Yang: 1 };
  c.martialStyle = 'Suave';
  c.rites = [{ name: 'Rito da crônica', level: 2 }];
  c.bonus.soul = { 'Força de Vontade': 4 };
  c.step = 4;
  expect(orientIssues(c, true)).toEqual([]);
  await page.evaluate(({ key, character }) => localStorage.setItem(key, JSON.stringify(character)), { key: data.key, character: c });
  await page.reload();
  await page.getByRole('button', { name: /^Continuar personagem Vampiros do Oriente Lótus da Noite$/ }).click();
  await page.getByRole('button', { name: 'Finalizar personagem' }).click();
  await expect(page.getByRole('heading', { name: 'Lótus da Noite' })).toBeVisible();
  await expect(page.getByText('Chi inicial · Yin 4 · Yang 2')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Atributos' }).getByRole('heading', { name: 'Mentais' })).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar JSON' }).click()]);
  expect(download.suggestedFilename()).toBe('Lótus da Noite-oriente.json');
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar PDF' }).click()]);
  expect(pdf.suggestedFilename()).toBe('Lotus-da-Noite-oriente-ficha.pdf');
  const target = info.outputPath('oriente.pdf');
  await pdf.saveAs(target);
  expect((await readFile(target)).subarray(0, 5).toString()).toBe('%PDF-');
});
