import { test, expect } from '@playwright/test';
import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import { bonusBalance, bonusGroups, clanDisciplines, creationIssues, disciplineLimitFor, generationRules, newV20Character, parseV20Character, ratingTotal, vampireBonusPrice, vampireRules } from '../lib/v20';
import { darkMageAttributes, darkMageBackgrounds, darkMageIssues, darkMageQuintessence, darkMageSkills, newDarkMage, parseDarkMage } from '../lib/darkMage';
import { historicalReference } from '../data/historicalReferences';
import { historicTraits } from '../data/historicalVampire';

test('Guia acrescenta opções às duas edições iniciais, com os custos do livro', () => {
  for (const edition of ['v1', 'v2'] as const) {
    const rules = vampireRules(edition);
    expect(rules.clans.Samedi).toEqual(['Necromancia', 'Ofuscação', 'Tanatose']);
    expect(rules.abilities.Perícias).toContain('Herbalismo');
    const c = newV20Character(edition);
    c.clan = 'Salubri';
    c.guideDiscount = true;
    c.qualities = [{ name: 'Código de Honra', cost: 1 }];
    c.flaws = [{ name: 'Estatura Baixa', cost: 1 }];
    c.bonus.Habilidades = { Herbalismo: 1 };
    expect(vampireBonusPrice(c, 'Habilidades', 'Herbalismo')).toBe(1);
    expect(bonusBalance(parseV20Character(c))).toBe(14);
  }
  expect(historicalReference('guide', 'Obeah')?.text).toContain('Obeah');
  expect(vampireRules('v3').abilities.Perícias).not.toContain('Herbalismo');
});

test('faz ghouls com Potência gratuita e limites próprios da fonte de vitae', () => {
  const c = newV20Character('ghoul');
  c.clan = 'Servo';
  c.masterClan = 'Gangrel';
  c.masterGeneration = 7;
  c.disciplines = { Metamorfose: 1 };
  expect(bonusBalance(c)).toBe(21);
  expect(clanDisciplines(c)).toContain('Metamorfose');
  expect(clanDisciplines(c)).not.toContain('Taumaturgia');
  expect(disciplineLimitFor(c)).toBe(2);
  expect(ratingTotal(c, bonusGroups(c).find(g => g.category === 'Disciplinas')!, 'Potência')).toBe(1);
  expect(parseV20Character(c)).toMatchObject({ edition: 'ghoul', masterClan: 'Gangrel', masterGeneration: 7 });
  expect(vampireRules('ghoul').backgrounds).not.toContain('Geração');
  expect(creationIssues({ ...c, clan: 'Independente' })).toContain('Revise as opções de Disciplinas do carniçal.');
});

test('Era Vitoriana começa na 12ª geração e usa as opções da época', () => {
  const c = newV20Character('victorian');
  c.clan = 'Malkaviano';
  expect(generationRules(c)).toMatchObject({ generation: 12, bloodCapacity: 11 });
  expect(clanDisciplines(c)).toEqual(['Auspícios', 'Dominação', 'Ofuscação']);
  expect(clanDisciplines({ ...c, sect: 'Sabá' })).toContain('Demência');
  expect(vampireRules(c.edition).abilities.Perícias).toContain('Cavalgar');
  expect(vampireRules(c.edition).abilities.Conhecimentos).not.toContain('Computador');
  expect(generationRules({ ...c, flaws: [{ name: '13ª Geração', cost: 2 }] }).generation).toBe(13);
  expect(historicTraits('victorian', 'quality')).toContainEqual(['Médium', 2, 4]);
});

test('Mago medieval conclui distribuição, Fundação e Pilares próprios', async ({ page }) => {
  const c = newDarkMage();
  Object.assign(c, { name: 'Inês', concept: 'Astrônoma', nature: 'Sábia', demeanor: 'Reservada', society: 'Ordem de Hermes', step: 5 });
  for (const [key, groups, budgets] of [
    ['attributes', darkMageAttributes, [7, 5, 3]],
    ['skills', darkMageSkills, [13, 9, 5]],
  ] as const) {
    Object.values(groups).forEach((names, index) => {
      let remaining = budgets[index];
      for (const name of names) {
        c[key][name] = Math.min(3, remaining);
        remaining -= c[key][name];
        if (!remaining) break;
      }
    });
  }
  c.pillars = { Anima: 2, Corona: 1 };
  c.backgrounds = { Cray: 3, Fonte: 2 };
  c.bonus = { foundation: { Modus: 2 }, backgrounds: { Fonte: 3 }, willpower: { 'Força de Vontade': 2 } };
  expect(darkMageQuintessence(c)).toBe(8);
  expect(darkMageIssues(c)).toEqual([]);
  expect(parseDarkMage({ ...c, complete: true }).complete).toBe(true);
  expect(() => parseDarkMage({ ...c, pillars: { Outono: 3 } })).toThrow();
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'ines.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
  });
  await expect(page.getByText('Modus · 3', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Finalizar ficha', exact: true }).click();
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF', exact: true }).click()]);
  expect(pdf.suggestedFilename()).toBe('Ines-darkMage-ficha.pdf');
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Abrir ficha Mago: Idade das Trevas.*Inês/ }).click();
  await expect(page.getByRole('heading', { name: 'Inês', exact: true })).toBeVisible();
});

for (const [group, title, label] of [
  ['Vampiro', 'Carniçais: Vício Fatal — 3ª edição', 'Tipo de carniçal ou família'],
  ['Vampiro', 'Vampiro: Era Vitoriana — 3ª edição', 'Clã'],
  ['Mago', 'Mago: Idade das Trevas — 3ª edição', 'Sociedade'],
] as const) {
  test(`abre ${title} pela gaveta correta`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
    await page.getByRole('button', { name: group, exact: true }).click();
    await page.getByRole('radio', { name: title, exact: true }).check();
    await page.getByRole('button', { name: 'Começar criação' }).click();
    await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible();
  });
}

for (const edition of [1, 2]) {
  test(`mostra o Guia integrado na ${edition}ª edição e consulta Salubri`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
    await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
    await page.getByRole('radio', { name: `Vampiro: A Máscara ${edition}ª edição`, exact: true }).check();
    await page.getByRole('button', { name: 'Começar criação' }).click();
    await expect(page.getByLabel('Usar o Guia dos Jogadores')).toHaveCount(0);
    await choiceTrigger(page, 'Clã').click();
    await choiceOptions(page, 'Clã').getByRole('button', { name: 'Consultar Salubri', exact: true }).click();
    await expect(page.getByRole('dialog')).toContainText('guia dos jogadores');
    await page.keyboard.press('Escape');
    await chooseClassic(page, 'Clã', 'Salubri');
    const nav = page.getByRole('navigation', { name: `Etapas ${edition}ª edição` });
    await nav.getByRole('button', { name: 'Vantagens', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Aumentar Obeah', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Diminuir Geração', exact: true })).toBeDisabled();
    await expect(page.getByText(/linhagem Salubri investe os cinco/)).toBeVisible();
    await nav.getByRole('button', { name: 'Pontos de bônus', exact: true }).click();
    await page.getByText('Qualidades e Defeitos · Guias do Jogador e do Sabá', { exact: true }).click();
    await choiceTrigger(page, 'Guias do Jogador e do Sabá').click();
    await expect(choiceOptions(page, 'Guias do Jogador e do Sabá').getByRole('button', { name: 'Consultar Código de Honra', exact: true })).toBeVisible();
  });
}

for (const edition of ['ghoul', 'victorian'] as const) {
  test(`finaliza, exporta e reabre um personagem ${edition}`, async ({ page }) => {
    const ghost = edition === 'ghoul';
    const c = newV20Character(edition);
    Object.assign(c, {
      name: 'Rosa', concept: 'Investigadora', nature: 'Sobrevivente', demeanor: 'Rebelde',
      clan: ghost ? 'Independente' : 'Brujah', lastStep: 5,
      attributeOrder: ['Físicos', 'Sociais', 'Mentais'],
      abilityOrder: ['Talentos', 'Perícias', 'Conhecimentos'],
    });
    c.attributes = { Força: 3, Destreza: 3, Vigor: ghost ? 0 : 1, Carisma: 3, Manipulação: ghost ? 1 : 2, Percepção: 3 };
    c.virtues = { Consciência: 2, Autocontrole: 2, Coragem: 3 };
    c.backgrounds = { Aliados: 3, Recursos: 2 };
    c.disciplines = ghost ? { Fortitude: 1 } : { Potência: 1, Rapidez: 1, Presença: 1 };
    c.abilityOrder.forEach((group, index) => {
      let remaining = (ghost ? [11, 7, 4] : [13, 9, 5])[index];
      const groups = vampireRules(edition).abilities;
      for (const name of groups[group as keyof typeof groups]) {
        c.abilities[name] = Math.min(3, remaining);
        remaining -= c.abilities[name];
        if (!remaining) break;
      }
    });
    c.bonus = { Atributos: { Vigor: 2 }, 'Força de Vontade': { 'Força de Vontade': ghost ? 6 : 1 } };
    if (ghost) c.bonus.Antecedentes = { Contatos: 1 };

    c.bonus.Habilidades = { [vampireRules(edition).abilities.Talentos[0]]: 2 };
    expect(creationIssues(c)).toEqual([]);
    await page.goto('/');
    await page.locator('input[type=file]').first().setInputFiles({
      name: 'rosa.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
    });
    await page.getByRole('button', { name: 'Finalizar ficha', exact: true }).click();
    if (ghost) await expect(page.getByText('Potência · 1', { exact: true })).toBeVisible();
    const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /^Salvar PDF/ }).click()]);
    expect(pdf.suggestedFilename()).toBe(`Rosa-${edition}-ficha.pdf`);
    await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
    await page.getByRole('button', { name: /Abrir ficha.*3ª edição Rosa/ }).click();
    await expect(page.getByRole('heading', { name: 'Rosa', exact: true })).toBeVisible();
  });
}


test('Guia da Camarilla integra a edição revisada e Voo gratuito não consome pontos', async ({ page }) => {
  const c = newV20Character('v3');
  Object.assign(c, { clan: 'Gárgulas', lastStep: 3, sect: 'Camarilla' });
  c.disciplines = { Fortitude: 1, Potência: 1, Visceratika: 1 };
  expect(vampireRules('v3').clans['Lasombra antitribu']).toEqual(['Dominação', 'Tenebrosidade', 'Potência']);
  expect(vampireRules('victorian').clans).not.toHaveProperty('Gárgulas');
  const restored = parseV20Character({ ...c, useGuide: false });
  const groups = bonusGroups(restored);
  expect(ratingTotal(restored, groups.find(g => g.category === 'Atributos')!, 'Aparência')).toBe(0);
  expect(ratingTotal(restored, groups.find(g => g.category === 'Disciplinas')!, 'Voo')).toBe(1);
  expect(creationIssues({ ...restored, backgrounds: { Mentor: 1 } })).toContain('Revise os Antecedentes restritos pelo clã ou pela geração.');
  expect(creationIssues(restored).some(issue => issue.includes('pontos iniciais em Disciplinas'))).toBe(false);
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'gargula.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(restored)),
  });
  await expect(page.getByText('Voo 1 gratuito, além dos três pontos iniciais.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Diminuir Voo', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Consultar Voo', exact: true }).first().click();
  await expect(page.getByRole('dialog')).toContainText('Guia da Camarilla');
});
