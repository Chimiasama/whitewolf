import { expect, test } from '@playwright/test';
import { ascensionReference } from '../data/ascensionClassicReferences';
import { revisedTraitCatalog } from '../data/ascensionRevisedTraits';
import { advancement, balance, mageAttributeBudget, mageGeasTargets, mageExtraWound, mageSkillBudget, mageStartingLimit, eligibleAffinity, issues, mageBackgroundCost, mageBonusAllowed, mageFreeSphere, mageSkillGroups, newMage, parseMage, sphereSpent } from '../lib/m20';
import { generateClassicNpc } from '../lib/classicNpc';

test('as edições mantêm Habilidades e Afinidades próprias', () => {
  const second = newMage('mage2');
  const revised = newMage('mage3');
  const anniversary = newMage();
  expect(mageSkillGroups(second).Talentos).toContain('Instrução');
  expect(mageSkillGroups(revised).Talentos).toContain('Esquiva');
  expect(mageSkillGroups(anniversary).Talentos).not.toContain('Esquiva');
  Object.assign(second, { faction: 'Tradições', group: 'Coro Celestial', affinity: 'Primórdio' });
  expect(eligibleAffinity(second)).toEqual(['Primórdio']);
  expect(sphereSpent(second)).toBe(1);
  Object.assign(revised, { faction: 'Independentes', group: 'Órfãos' });
  expect(mageFreeSphere(revised)).toBe(false);
  expect(issues(revised).some(message => message.includes('Ressonância'))).toBe(true);
  expect(mageBonusAllowed(second, 'skills', 'Instrução')).toBe(false);
  second.skills.Instrução = 1;
  expect(mageBonusAllowed(second, 'skills', 'Instrução')).toBe(true);
  expect(mageBonusAllowed(revised, 'skills', 'Expressão')).toBe(true);
  expect(mageBackgroundCost(second, 'Santuário')).toBe(1);
});

test('Dó na 2ª edição tem limite inicial próprio e exige treinamento', () => {
  const mage = newMage('mage2');
  expect(mageSkillGroups(mage).Perícias).toContain('Do');
  expect(mageSkillGroups(newMage('mage3')).Perícias).not.toContain('Do');
  mage.skills.Do = 2;
  expect(issues(mage)).toContain('Na criação padrão, apenas a Irmandade de Akasha pode começar com Dó, até 2.');
  mage.group = 'Irmandade de Akasha';
  expect(issues(mage).some(message => message.includes('Dó,'))).toBe(false);
  mage.xp = [{ award: 10, note: 'Treinamento' }, { category: 'skills', name: 'Do' }];
  expect(advancement(mage).ratings.skills.Do).toBe(3);
});

test('o custo de XP usa nível atual na 2ª e nível novo na Revisada', () => {
  const second = newMage('mage2');
  const revised = newMage('mage3');
  for (const mage of [second,revised]) {
    mage.skills.Medicina = 2;
    mage.xp = [{ award:20,note:'Crônica' }, { category:'skills',name:'Medicina' }];
  }
  expect(advancement(second).xp).toBe(18);
  expect(advancement(revised).xp).toBe(14);
});

test('os NPCs compilam e preservam a edição ao importar', async () => {
  for (const edition of ['mage2','mage3'] as const) {
    for (const scale of ['fledgling','ancilla'] as const) {
      const mage = parseMage(await generateClassicNpc(edition,'',scale,'pt'));
      expect(mage.edition).toBe(edition);
      expect(issues(mage)).toEqual([]);
      expect(mage.complete).toBe(true);
    }
  }
});

test('a edição Revisada abre em Mago e registra a Ressonância no JSON', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button',{name:'Criar personagem',exact:true}).click();
  await page.getByRole('button',{name:'Mago',exact:true}).click();
  await page.getByRole('radio',{ name:/Ascensão — 3ª edição Revisada/ }).check();
  await page.getByRole('button',{name:'Começar criação'}).click();
  await page.getByRole('button',{name:'Esferas e Arete',exact:true}).click();
  await page.getByRole('button',{name:'Tipo de Ressonância',exact:true}).click();
  await page.getByRole('button',{name:'Entrópica',exact:true}).click();
  await page.getByLabel('Traço de Ressonância · 1 círculo').fill('Melancólica');
  await page.getByRole('button',{name:'Revisão',exact:true}).click();
  await expect(page.getByText('Entrópica · Melancólica · 1',{exact:true})).toBeVisible();
});

test('a Revisada preserva traços do apêndice e aplica Vitalidade e XP por Esfera', () => {
  const mage = newMage('mage3');
  expect(revisedTraitCatalog.merits['Corpo Grande']).toEqual([4]);
  expect(revisedTraitCatalog.flaws['Maldição da Efemeridade']).toEqual([5, 10]);
  mage.merits = [{ name: 'Corpo Grande', cost: 4 }, { name: 'Esfera Natural', cost: 5, sphere: 'Vida' }];
  mage.flaws = [{ name: 'Maldição da Efemeridade', cost: 10 }, { name: 'Inaptidão em Esfera', cost: 5, sphere: 'Mente' }];
  const restored = parseMage(JSON.parse(JSON.stringify(mage)));
  restored.xp = [{ award: 30, note: 'Crônica' }, { category: 'spheres', name: 'Vida' }, { category: 'spheres', name: 'Mente' }];
  expect(mageExtraWound(restored)).toBe(true);
  expect(advancement(restored).history.map(entry => entry.points)).toEqual([30, -7, -13]);
  expect(ascensionReference('mage3', 'Corpo Grande').text).toContain('caixa Escoriado extra');
  expect(ascensionReference('mage2', 'Instrução').text).toContain('\n\n••••• Mestre:');
});

test('o catálogo da Revisada permite escolher a Esfera do traço', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Mago', exact: true }).click();
  await page.getByRole('radio', { name: /Ascensão — 3ª edição Revisada/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Pontos de bônus', exact: true }).click();
  await page.getByText('Qualidades e Defeitos', { exact: true }).click();
  await page.getByRole('button', { name: 'Catálogo da Revisada', exact: true }).click();
  await page.getByRole('button', { name: 'Esfera Natural', exact: true }).click();
  await page.getByLabel('Esfera do traço').selectOption('Vida');
  await page.getByRole('button', { name: 'Adicionar', exact: true }).click();
  await expect(page.getByText('Esfera Natural · Vida · 5', { exact: false })).toBeVisible();
});

test('Déficit de Habilidade altera o grupo escolhido e só limita graduações na criação', () => {
  const mage = newMage('mage3');
  mage.skillOrder = ['Perícias', 'Talentos', 'Conhecimentos'];
  mage.flaws = [{ name: 'Déficit de Habilidade', cost: 5, skillGroup: 'Perícias' }, { name: 'Desfigurado', cost: 2 }];
  mage.skills.Condução = 2;
  const restored = parseMage(JSON.parse(JSON.stringify(mage)));
  expect(mageSkillBudget(restored, 'Perícias', 0)).toBe(8);
  expect(mageSkillBudget(restored, 'Talentos', 1)).toBe(9);
  expect(mageStartingLimit(restored, 'skills', 'Condução')).toBe(2);
  expect(mageStartingLimit(restored, 'skills', 'Briga')).toBe(5);
  expect(mageStartingLimit(restored, 'attributes', 'Aparência')).toBe(2);
  restored.xp = [{ award: 10, note: 'Crônica' }, { category: 'skills', name: 'Condução' }];
  expect(advancement(restored).ratings.skills.Condução).toBe(3);
  restored.flaws = [];
  expect(mageSkillBudget(restored, 'Perícias', 0)).toBe(13);
  expect(mageStartingLimit(restored, 'attributes', 'Aparência')).toBe(5);
  expect(ascensionReference('mage2', 'Esquiva').text).toContain('\n\n••••• Mestre:');
});

test('Atributos Reduzidos computa crédito fora do teto e restaura o orçamento ao remover', () => {
  const mage = newMage('mage3');
  mage.attributeOrder = ['Físicos', 'Sociais', 'Mentais'];
  mage.flaws = [{ name: 'Atributos Reduzidos', cost: 9, attributeGroup: 'Físicos' }, { name: 'Cego', cost: 6 }];
  const restored = parseMage(JSON.parse(JSON.stringify(mage)));
  expect(mageAttributeBudget(restored, 'Físicos', 0)).toBe(4);
  expect(balance(restored)).toBe(30);
  restored.flaws.push({ name: 'Vício', cost: 1 });
  expect(issues(restored)).toContain('Atributos Reduzidos permite apenas um Defeito adicional.');
  restored.flaws = restored.flaws.filter(trait => !trait.attributeGroup);
  expect(mageAttributeBudget(restored, 'Físicos', 0)).toBe(7);
  expect(balance(restored)).toBe(22);
});

test('Geas ajusta o saldo segundo o vínculo e preserva um ponto no traço', () => {
  const mage = newMage('mage3');
  mage.merits = [{ name: 'Corpo Grande', cost: 4 }];
  mage.flaws = [{ name: 'Degeneração', cost: 6 }];
  mage.backgrounds.Maravilha = 5;
  mage.flaws.push(
    { name: 'Geas', cost: 2, geas: { category: 'merits', name: 'Corpo Grande', condition: 'Cumprir o voto' } },
    { name: 'Geas', cost: 1, geas: { category: 'flaws', name: 'Degeneração', condition: 'Preservar o acordo' } },
    { name: 'Geas', cost: 4, geas: { category: 'backgrounds', name: 'Maravilha', condition: 'Nunca erguer a espada com raiva' } },
  );
  const restored = parseMage(JSON.parse(JSON.stringify(mage)));
  expect(balance(restored)).toBe(22);
  expect(mageGeasTargets(restored)).toContainEqual({ category: 'backgrounds', name: 'Maravilha', value: 5 });
  expect(issues(restored).some(message => message.includes('Cada Geas'))).toBe(false);
  restored.backgrounds.Maravilha = 4;
  expect(issues(restored).some(message => message.includes('Cada Geas'))).toBe(true);
});

test('a Revisada configura Atributos Reduzidos e Geas pela etapa de bônus', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Mago', exact: true }).click();
  await page.getByRole('radio', { name: /Ascensão — 3ª edição Revisada/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Atributos', exact: true }).click();
  await page.getByLabel('Primário · 7 pontos').selectOption('Físicos');
  await page.getByRole('button', { name: 'Pontos de bônus', exact: true }).click();
  await page.getByText('Qualidades e Defeitos', { exact: true }).click();
  const catalog = page.getByRole('button', { name: 'Catálogo da Revisada', exact: true });
  const add = page.getByRole('button', { name: 'Adicionar', exact: true });
  await catalog.click();
  await page.getByRole('button', { name: 'Corpo Grande', exact: true }).click();
  await add.click();
  await page.getByLabel('Tipo', { exact: true }).selectOption('flaws');
  await catalog.click();
  await page.getByRole('button', { name: 'Atributos Reduzidos', exact: true }).click();
  await page.getByLabel('Grupo de Atributos').selectOption('Físicos');
  await page.getByLabel('Valor', { exact: true }).selectOption('6');
  await add.click();
  await catalog.click();
  await page.getByRole('button', { name: 'Geas', exact: true }).click();
  await page.getByLabel('Traço vinculado').selectOption({ label: 'Qualidade · Corpo Grande' });
  await page.getByLabel('Condição do Geas').fill('Cumprir o voto');
  await page.getByLabel('Valor', { exact: true }).selectOption('2');
  await add.click();
  await expect(page.getByText(/Saldo de bônus · 19/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Remover Corpo Grande' })).toBeDisabled();
  await page.getByRole('button', { name: 'Remover Geas', exact: true }).click();
  await expect(page.getByText(/Saldo de bônus · 17/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Remover Corpo Grande' })).toBeEnabled();
});
