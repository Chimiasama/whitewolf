import { expect, test } from '@playwright/test';
import { otherReference } from '../data/otherClassicReferences';
import { creationIssues, customMeritAllowed, derived, meritRequirement, newOtherCharacter, parseOtherCharacter, purchasedCost, requiemMerits, spentMerits } from '../lib/otherClassic';

test('a base de 2004 é compartilhada e os Méritos respeitam o tipo de personagem', () => {
  const human = newOtherCharacter('darkness1');
  const vampire = newOtherCharacter('requiem1');
  expect(purchasedCost(human, 4, true)).toBe(5);
  expect(purchasedCost(human, 5)).toBe(6);
  expect(requiemMerits('darkness1').Rebanho).toBeUndefined();
  expect(requiemMerits('requiem1').Rebanho).toContain(5);
  expect(requiemMerits('darkness1')['Sentido do Invisível']).toEqual([3]);
  expect(requiemMerits('requiem1')['Sentido do Invisível']).toBeUndefined();
  expect(customMeritAllowed(vampire, 'sentido do invisivel')).toBe(false);
  expect(customMeritAllowed(vampire, 'Sexto Sentido')).toBe(false);
  expect(otherReference('darkness1', 'Sentido do Invisível')).toMatchObject({
    title: 'Sexto Sentido',
    source: 'O Mundo das Trevas · p. 110',
    text: expect.stringContaining('ser um mortal'),
  });
  expect(otherReference('requiem1', 'Sentido do Invisível')).toBeUndefined();
  expect(otherReference('requiem1', 'Precisão em Combate')?.text).toContain('Destreza ••• e Armamento •.');
  expect(requiemMerits('darkness1')['Cura Rápida']).toEqual([4]);
  expect(meritRequirement(human, 'Vigor de Ferro')).toBe('Vigor 2 ou Perseverança 3');
  expect(customMeritAllowed(human, 'Rebanho')).toBe(false);
  expect(meritRequirement(human, 'Sentido do Invisível')).toBe('Raciocínio 2');
  human.attributes.Raciocínio = 1;
  expect(meritRequirement(human, 'Sentido do Invisível')).toBeUndefined();
  expect(derived(human)).toMatchObject({ Moralidade: 7, Defesa: 1, Vitalidade: 6 });
  expect(derived(human)).not.toHaveProperty('Reserva de Vitae');
  expect(creationIssues(human)).not.toContain('Gaste pelo menos dois pontos nas Disciplinas do clã.');
  expect(() => parseOtherCharacter({ ...human, merits: { Rebanho: 1 } })).toThrow();
  expect(() => parseOtherCharacter({ ...vampire, merits: { 'Sentido do Invisível': 3 } })).toThrow();
  const migrated = parseOtherCharacter({ ...vampire, customMerits: [{ name: 'Gigante', dots: 4 }] });
  expect(migrated.merits.Gigante).toBe(4);
  expect(migrated.customMerits).toEqual([]);
  expect(derived(migrated)).toMatchObject({ Tamanho: 6, Vitalidade: 7 });
  const legacy = parseOtherCharacter({ ...human, meritLanguages: undefined, merits: { Idioma: 2 } });
  expect(legacy.meritLanguages).toEqual(['', '']);
  expect(spentMerits(legacy)).toBe(2);
  const polyglot = { ...human, meritLanguages: ['Inglês', 'Espanhol', 'Francês', 'Alemão', 'Italiano'] };
  expect(spentMerits(parseOtherCharacter(polyglot))).toBe(5);
  expect(creationIssues({ ...polyglot, meritLanguages: ['Inglês', 'ingles'] })).toContain(
    'Informe um idioma diferente para cada aquisição da Vantagem Idiomas.',
  );
});

test('Vantagens permanentes alteram a ficha e manobras de esquiva preservam a Defesa base', () => {
  for (const edition of ['darkness1', 'requiem1'] as const) {
    const c = newOtherCharacter(edition);
    c.attributes = { Força: 2, Destreza: 2, Raciocínio: 1, Vigor: 1 };
    c.skills = { Briga: 3, Armamento: 2 };
    c.merits = { 'Pés Ligeiros': 2, 'Reflexos Rápidos': 2, Gigante: 4, 'Esquiva com Briga': 1, 'Esquiva com Armamento': 1 };
    expect(derived(c)).toMatchObject({ Deslocamento: 13, Iniciativa: 6, Defesa: 2, Tamanho: 6, Vitalidade: 8 });
    c.merits = { 'Esquiva com Briga': 1, 'Esquiva com Armamento': 1 };
    expect(derived(c)).toMatchObject({ Deslocamento: 11, Iniciativa: 4, Defesa: 2, Tamanho: 5, Vitalidade: 7 });
  }

  const vampire = newOtherCharacter('requiem2');
  expect(requiemMerits('requiem2')['Pés Ligeiros']).toEqual([1, 2, 3]);
  expect(meritRequirement(vampire, 'Pés Ligeiros')).toBe('Esportes 2');
  vampire.skills.Esportes = 2;
  vampire.merits['Pés Ligeiros'] = 2;
  vampire.powers.Ímpeto = 1;
  expect(meritRequirement(vampire, 'Pés Ligeiros')).toBeUndefined();
  expect(derived(vampire)).toMatchObject({ Deslocamento: 10, Iniciativa: 2, Defesa: 3 });
  expect(otherReference('requiem2', 'Pés Ligeiros')?.text).toContain('+1 de Deslocamento por ponto');
  const migrated = parseOtherCharacter({ ...vampire, merits: {}, customMerits: [{ name: 'Pés Ligeiros', dots: 2 }] });
  expect(derived(migrated).Deslocamento).toBe(10);
  expect(migrated.customMerits).toEqual([]);
});

test('Caridade e Esperança usam o texto recuperado da página 101', () => {
  for (const edition of ['darkness1', 'requiem1'] as const) {
    expect(otherReference(edition, 'Caridade')).toMatchObject({
      title: 'Caridade',
      source: 'O Mundo das Trevas · p. 101',
      text: expect.stringContaining('Ele precisa fazer um verdadeiro sacrifício'),
    });
    expect(otherReference(edition, 'Esperança')).toMatchObject({
      title: 'Esperança',
      source: 'O Mundo das Trevas · p. 101',
      text: expect.stringContaining('mas deve haver algum risco envolvido'),
    });
  }
});

test('abre, compra Méritos, finaliza, reabre e exporta um humano de Crônicas das Trevas', async ({ page }, testInfo) => {
  const c = newOtherCharacter('darkness1');
  Object.assign(c, {
    name: 'Marina da Costa', concept: 'Investigadora', nature: 'Justiça', demeanor: 'Orgulho', step: 3,
    attributeOrder: ['Físicos', 'Sociais', 'Mentais'], skillOrder: ['Mentais', 'Sociais', 'Físicas'],
  });
  c.attributes = { Força: 2, Destreza: 2, Vigor: 1, Presença: 2, Manipulação: 1, Autocontrole: 1, Raciocínio: 1, Inteligência: 1, Determinação: 1 };
  c.skills = { Investigação: 4, Acadêmicos: 4, Ocultismo: 3, Expressão: 3, Persuasão: 3, Manha: 1, Briga: 2, Condução: 2 };
  c.specialties = [{ skill: 'Investigação', name: 'Vestígios' }, { skill: 'Acadêmicos', name: 'História' }, { skill: 'Ocultismo', name: 'Fantasmas' }];
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  await page.getByRole('radio', { name: 'Crônicas das Trevas — 1ª edição' }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  const nav = page.getByRole('navigation', { name: 'Etapas de criação' });
  await expect(nav.getByRole('button', { name: 'Poderes', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Virtude', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'marina.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
  });
  await expect(page.getByRole('button', { name: 'Aumentar Rebanho' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Aumentar Potência do Sangue' })).toHaveCount(0);
  const totals = page.getByRole('status', { name: 'Características secundárias' });
  const speed = totals.locator('div').filter({ has: page.getByText('Deslocamento', { exact: true }) });
  const defense = totals.locator('div').filter({ has: page.getByText('Defesa', { exact: true }) });
  await expect(speed).toHaveText('Deslocamento11');
  await page.getByRole('button', { name: 'Aumentar Ligeiro', exact: true }).click();
  await expect(speed).toHaveText('Deslocamento12');
  await page.getByRole('button', { name: 'Diminuir Ligeiro', exact: true }).click();
  await expect(speed).toHaveText('Deslocamento11');
  await page.getByRole('button', { name: 'Aumentar Esquiva [Briga]', exact: true }).click();
  await expect(defense).toHaveText('Defesa2');
  await page.getByRole('button', { name: 'Diminuir Esquiva [Briga]', exact: true }).click();
  await page.getByRole('button', { name: 'Aumentar Gigante', exact: true }).click();
  await page.getByRole('button', { name: 'Consultar Sexto Sentido', exact: true }).click();
  await expect(page.getByText('O Mundo das Trevas · p. 110', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Adicionar idioma · 1 ponto' }).click();
  await page.getByLabel('Idioma adicional 1').fill('Francês');
  await page.getByRole('button', { name: 'Remover idioma 1' }).click();
  await page.getByRole('button', { name: 'Aumentar Sexto Sentido', exact: true }).click();
  await nav.getByRole('button', { name: 'Revisão', exact: true }).click();
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await expect(page.getByText('Moralidade · 7')).toBeVisible();
  await expect(page.getByText(/Vitae inicial/)).toHaveCount(0);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Abrir ficha Crônicas das Trevas.*Marina/ }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF' }).click()]);
  expect(download.suggestedFilename()).toBe('Marina-da-Costa-darkness1-ficha.pdf');
  await download.saveAs(testInfo.outputPath(download.suggestedFilename()));
});

test('a base mortal revisada usa Integridade, Defesa com Esportes e Vantagens próprias', () => {
  const c = newOtherCharacter('darkness2');
  c.attributes = { Força: 1, Destreza: 2, Raciocínio: 1, Vigor: 1 };
  c.skills = { Esportes: 2 };
  c.merits = { Ligeiro: 2, 'Reflexos Rápidos': 2, Gigante: 3 };

  expect(purchasedCost(c, 4, true)).toBe(4);
  expect(purchasedCost(c, 5)).toBe(5);
  expect(spentMerits(c)).toBe(7);
  expect(derived(parseOtherCharacter(c))).toMatchObject({
    Integridade: 7, Defesa: 4, Tamanho: 6, Vitalidade: 8, Deslocamento: 12, Iniciativa: 6,
  });
  expect(creationIssues(c)).toContain('Registre as três Aspirações.');
  expect(customMeritAllowed(c, 'Rebanho')).toBe(false);
  expect(meritRequirement(c, 'Médium')).toBe('Empatia 2');
  c.skills.Empatia = 2;
  expect(meritRequirement(c, 'Médium')).toBeUndefined();
  expect(parseOtherCharacter({ ...c, breakingPoints: ['Fugiu de um incêndio.'] }).breakingPoints).toEqual(['Fugiu de um incêndio.']);
  expect(otherReference('darkness2', 'Furto')?.text).toContain('••••• Mestre:');
  expect(otherReference('darkness2', 'Defesa')?.text).toContain('Some Esportes');
});
