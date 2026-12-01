import { expect, test } from '@playwright/test';
import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import {
  allowedPowers, creationIssues, derived, newOtherCharacter, otherTitles, parseOtherCharacter, purchasedCost, spentMerits,
} from '../lib/otherClassic';
import { bonusBalance, evaluateXp, creationIssues as masqueradeIssues, newV20Character, vampireRules } from '../lib/v20';

test('Máscara 1ª edição usa custo próprio, arquétipos opcionais e exige as Formas', () => {
  const sheet = newV20Character('v1');
  sheet.name = 'Marta';
  sheet.concept = 'Ocultista';
  sheet.clan = 'Tremere';
  sheet.disciplines = { Taumaturgia: 3 };
  sheet.bonus = { 'Força de Vontade': { 'Força de Vontade': 1 } };
  expect(vampireRules('v1').bonusCosts['Força de Vontade']).toBe(1);
  expect(vampireRules('v2').bonusCosts).toMatchObject({ Humanidade: 2, 'Força de Vontade': 1 });
  expect(bonusBalance(sheet)).toBe(14);
  expect(masqueradeIssues(sheet)).not.toContain('Preencha nome, conceito e clã.');
  expect(masqueradeIssues(sheet)).toContain('Escolha uma Forma de Taumaturgia distinta para cada graduação a partir da segunda.');
  sheet.magic.Taumaturgia = { path: 'Gosto do Sangue|Movimento da Mente', ritual: 'Comunicação com o Senhor' };
  expect(masqueradeIssues(sheet)).not.toContain('Escolha uma Forma de Taumaturgia distinta para cada graduação a partir da segunda.');
});

test('Máscara 1ª edição desbloqueia Formas distintas e cobra XP pela ordem de aprendizado', () => {
  const sheet = newV20Character('v1');
  sheet.clan = 'Tremere';
  sheet.disciplines = { Taumaturgia: 2 };
  sheet.magic.Taumaturgia = { path: 'Gosto do Sangue', ritual: 'Comunicação com o Senhor' };
  sheet.xp = [
    { type: 'award', points: 20, note: 'Sessão' },
    { type: 'trait', category: 'Disciplinas', name: 'Taumaturgia', power: 'Movimento da Mente' },
    { type: 'path', art: 'Taumaturgia', name: 'Gosto do Sangue' },
    { type: 'path', art: 'Taumaturgia', name: 'Movimento da Mente' },
  ];
  expect(evaluateXp(sheet)).toMatchObject({ balance: 9, paths: { Taumaturgia: { 'Gosto do Sangue': 2, 'Movimento da Mente': 2 } } });
  sheet.xp.push({ type: 'trait', category: 'Disciplinas', name: 'Taumaturgia', power: 'Gosto do Sangue' });
  expect(() => evaluateXp(sheet)).toThrow('Forma de Taumaturgia ainda desconhecida');
});

test('Réquiem distingue o quinto ponto, a Potência e a Defesa das duas edições', () => {
  const first = newOtherCharacter('requiem1');
  const second = newOtherCharacter('requiem2');
  first.potency = second.potency = 2;
  first.merits = second.merits = { Recursos: 2 };
  first.skills = second.skills = { Esportes: 3 };
  expect(purchasedCost(first, 4, true)).toBe(5);
  expect(purchasedCost(second, 4, true)).toBe(4);
  expect(purchasedCost(first, 5)).toBe(6);
  expect(purchasedCost(second, 5)).toBe(5);
  expect(spentMerits(first)).toBe(5);
  expect(spentMerits(second)).toBe(7);
  expect(derived(first).Defesa).toBe(1);
  expect(derived(second).Defesa).toBe(4);
  second.faction = 'Círculo da Anciã';
  expect(allowedPowers(second)).not.toContain('Crúac');
  second.merits['Status na facção'] = 1;
  expect(allowedPowers(second)).toContain('Crúac');
});

test('valida e reabre fichas completas das três novas opções', () => {
  for (const edition of ['requiem1', 'requiem2', 'changeling2'] as const) {
    const sheet = newOtherCharacter(edition);
    sheet.name = 'Lia';
    sheet.concept = 'Pesquisadora';
    sheet.attributeOrder = ['Mentais', 'Sociais', 'Físicos'];
    if (edition === 'changeling2') {
      Object.assign(sheet, {
        lineage: 'Troll', seeming: 'Grump', faction: 'Seelie', nature: 'Paladino', demeanor: 'Besta',
        attributes: { Inteligência: 3, Percepção: 3, Raciocínio: 1, Aparência: 2, Manipulação: 3, Força: 1, Destreza: 2 },
        skillOrder: ['Conhecimentos', 'Perícias', 'Talentos'],
        skills: { Ciência: 3, Computador: 3, Enigmas: 3, Grimório: 3, Medicina: 1, Direção: 3, Etiqueta: 3, Furtividade: 3, Kenning: 3, Esportes: 2 },
        powers: { Ardil: 3 }, realms: { Ator: 5 }, backgrounds: { Recursos: 5 },
        bonus: { glamour: { Glamour: 5 } },
      });
      expect(derived(sheet)).toMatchObject({ Glamour: 8, 'Força de Vontade': 5, Banalidade: 5, Vitalidade: 9 });
    } else {
      Object.assign(sheet, {
        lineage: 'Daeva', favored: 'Destreza', nature: edition === 'requiem1' ? 'Caridade' : 'Guru', demeanor: edition === 'requiem1' ? 'Ira' : 'Monstro',
        touchstone: 'Meus irmãos', aspirations: ['Conhecer a cidade', 'Reencontrar um amigo', 'Dominar a fome'],
        attributes: { Inteligência: 2, Raciocínio: 2, Determinação: 1, Presença: 2, Manipulação: 2, Força: 2, Vigor: 1 },
        skillOrder: ['Mentais', 'Sociais', 'Físicas'],
        skills: { Ciência: 4, Medicina: 4, Investigação: 3, Empatia: 4, Persuasão: 3, Esportes: 4 },
        powers: { Celeridade: 2, Dominação: 1 },
        specialties: [{ skill: 'Ciência', name: 'Química' }, { skill: 'Ciência', name: 'Física' }, { skill: 'Medicina', name: 'Primeiros socorros' }],
        merits: { Recursos: 4, Mentor: 3, ...(edition === 'requiem2' ? { Lacaios: 3 } : {}) },
      });
    }
    expect(creationIssues(sheet)).toEqual([]);
    sheet.complete = true;
    expect(parseOtherCharacter(JSON.parse(JSON.stringify(sheet)))).toEqual(sheet);
  }
});

for (const [title, field, option] of [
  ['Vampiro: A Máscara 1ª edição', 'Clã', 'Tremere'],
  [otherTitles.requiem1, 'Clã', 'Daeva'],
  [otherTitles.requiem2, 'Clã', 'Mekhet'],
  [otherTitles.changeling2, 'Kith', 'Sidhe'],
] as const) {
  test(`${title} aparece na tela inicial e consulta uma opção de criação`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Criar personagem' }).click();
    await expect(page.getByRole('radio', { name: title, exact: true })).toBeHidden();
    const group = title.startsWith('Changeling') ? 'Changeling' : 'Vampiro';
    await page.getByRole('button', { name: group, exact: true }).click();
    await page.getByRole('radio', { name: title, exact: true }).check();
    await page.getByRole('button', { name: 'Começar criação' }).click();
    await choiceTrigger(page, field).click();
    await choiceOptions(page, field).getByRole('button', { name: `Consultar ${option}`, exact: true }).click();
    await expect(page.getByRole('dialog')).toContainText(option);
    // Model Escape arriving before focus has moved away from the underlying choice.
    await choiceTrigger(page, field).focus();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(choiceOptions(page, field)).toBeVisible();
    await chooseClassic(page, field, option);
    await expect(choiceTrigger(page, field)).toContainText(option);
    if (title === otherTitles.changeling2) {
      for (let step = 0; step < 4; step++) await page.getByRole('button', { name: 'Próxima etapa' }).click();
      await page.getByText('Qualidades e Defeitos', { exact: true }).click();
      await chooseClassic(page, 'Nome do traço', 'Corpo Grande');
      await expect(page.getByLabel('Pontos', { exact: true })).toHaveValue('4');
      await page.getByRole('button', { name: 'Adicionar', exact: true }).click();
      await expect(page.getByRole('button', { name: 'Remover Corpo Grande' })).toBeVisible();
    }
  });
}

test('as tabelas originais de XP e os textos de escolha pertencem às suas edições', async () => {
  const { otherReference } = await import('../data/otherClassicReferences');
  const { v1Reference } = await import('../data/v1');
  expect(v1Reference('Bon Vivant', 'en').text).toContain('instant gratification');
  expect(otherReference('requiem1', 'Experiência', 'en')?.text).toMatch(/New dots\s*x\s*5/i);
  expect(otherReference('requiem2', 'Experiência', 'en')?.text).toContain('4 Experiences per dot');
  expect(otherReference('changeling2', 'Experiência')?.text).toContain('Nova Arte 7');
  expect(otherReference('requiem2', 'Pedra de Toque', 'en')?.text).toContain('a place or thing');
  expect(otherReference('requiem2', 'Guru')?.text).toContain('Guru');
  expect(otherReference('changeling2', 'Cortesão')?.text).toContain('Cortesão');
});


test('cada consulta inglesa tem um trecho correspondente em português', async () => {
  const { default: masquerade } = await import('../data/v1BookExcerpts');
  const { default: otherBooks } = await import('../data/otherClassicBookExcerpts');
  const { v1Reference } = await import('../data/v1');
  const { otherReference } = await import('../data/otherClassicReferences');

  for (const name of Object.keys(masquerade)) {
    const translated = v1Reference(name, 'pt');
    expect(translated.language, name).toBe('pt-BR');
    expect(translated.text, name).not.toBe(v1Reference(name, 'en').text);
  }
  for (const edition of ['requiem1', 'requiem2'] as const) {
    for (const name of Object.keys(otherBooks[edition])) {
      const translated = otherReference(edition, name, 'pt');
      expect(translated?.language, `${edition} · ${name}`).toBe('pt-BR');
      expect(translated?.text, name).not.toBe(otherReference(edition, name, 'en')?.text);
    }
  }
  expect(v1Reference('Comportamento', 'pt').text).toContain('personalidade que finge ter');
  expect(v1Reference('Natureza', 'pt').text).toContain('quem seu personagem é por dentro');
  expect(v1Reference('Arquiteto', 'pt').text).toContain('Recupere dois pontos de Força de Vontade');
  for (const name of ['Empatia com Animais', 'Condução', 'Esquiva', 'Manha', 'Armas Brancas', 'Linguística']) {
    expect(v1Reference(name, 'pt').text).toMatch(new RegExp(`^${name}:`));
  }
  expect(v1Reference('Empatia com Animais', 'pt').text).toContain('Treinar um cão-guia');
  expect(v1Reference('Empatia com Animais', 'en').text).toContain('Animal Ken');
  expect(otherReference('requiem1', 'Experiência')?.text).toContain('Atributo · nova graduação × 5');
  expect(otherReference('requiem2', 'Experiência')?.text).toContain('Atributo · 4 Experiências por ponto');
});

test('a tela inicial abre somente as edições da família escolhida', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await expect(page.getByRole('radio')).toHaveCount(0);
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  const vampire = page.getByRole('group', { name: 'Edições de Vampiro' });
  await expect(vampire.getByRole('radio')).toHaveCount(6);
  await expect(vampire.getByRole('radio', { name: otherTitles.requiem2 })).toBeVisible();
  await page.getByRole('button', { name: 'Street Fighter', exact: true }).click();
  await expect(vampire).toBeHidden();
  await expect(page.getByRole('radio', { name: /Street Fighter RPG/ })).toBeVisible();
});
