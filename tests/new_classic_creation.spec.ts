import { expansionTitles } from '../lib/expansionEditions';
import { expect, test } from '@playwright/test';
import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import {
  allowedPowers, creationIssues, derived, newOtherCharacter, otherTitles, parseOtherCharacter, purchasedCost, rating, spentMerits,
} from '../lib/otherClassic';
import { bonusBalance, evaluateXp, generationRules, parseV20Character, creationIssues as masqueradeIssues, newV20Character, vampireRules } from '../lib/v20';

test('Changeling aplica Corpo Grande e Desfigurado aos valores finais', () => {
  const c = newOtherCharacter('changeling2');
  c.lineage = 'Troll';
  c.seeming = 'Grump';
  c.attributes.Aparência = 2;
  expect(derived(c)).toMatchObject({ Vitalidade: 9, 'Vitalidade mortal': 7 });
  c.traits = [{ kind: 'quality', name: 'Corpo Grande', dots: 4 }, { kind: 'flaw', name: 'Desfigurado', dots: 2 }];
  expect(derived(c)).toMatchObject({ Vitalidade: 10, 'Vitalidade mortal': 8 });
  expect(rating(c, 'attributes', 'Aparência')).toBe(0);
  c.traits = [];
  expect(rating(c, 'attributes', 'Aparência')).toBe(3);
});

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
  const draft = parseOtherCharacter({ ...first, lineage: 'Daeva', attributes: { Destreza: 3 } });
  expect(draft.favored).toBe('Destreza');
  expect(derived(draft).Iniciativa).toBe(6);
  expect(parseOtherCharacter({ ...draft, favored: 'Manipulação' }).favored).toBe('Manipulação');
  second.faction = 'Círculo da Anciã';
  expect(allowedPowers(second)).not.toContain('Crúac');
  second.merits['Status na facção'] = 1;
  expect(allowedPowers(second)).toContain('Crúac');
});

for (const edition of ['requiem1', 'requiem2'] as const) {
  test(`${edition} soma o ponto de clã após a distribuição humana`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Criar personagem' }).click();
    await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
    await page.getByRole('radio', { name: otherTitles[edition], exact: true }).check();
    await page.getByRole('button', { name: 'Começar criação' }).click();

    const navigation = page.getByRole('navigation', { name: 'Etapas de criação' });
    await expect(page.getByRole('button', { name: 'Clã', exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Próxima etapa' }).click();
    const priority = page.getByLabel(/Primário · 5 pontos/);
    await priority.selectOption('Físicos');
    const increase = page.getByRole('button', { name: 'Aumentar Destreza', exact: true });
    for (let index = 0; index < 3; index++) await increase.click();
    await expect(page.getByRole('status', { name: 'Destreza', exact: true })).toHaveText('4');
    await expect(page.getByText('3 de 5 gastos', { exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Próxima etapa' }).click();
    await expect(page.getByLabel('Especialidade 1', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Próxima etapa' }).click();
    await chooseClassic(page, 'Clã', 'Daeva');
    await expect(choiceTrigger(page, 'Atributo favorecido')).toContainText('Destreza');
    await expect(page.getByText('Destreza · 4 + 1 do clã = 5', { exact: true })).toBeVisible();
    await navigation.getByRole('button', { name: 'Revisão', exact: true }).click();
    await expect(page.getByText('Destreza · 5', { exact: true })).toBeVisible();
    await expect(page.getByText('Iniciativa · 6', { exact: true })).toBeVisible();

    await navigation.getByRole('button', { name: 'Modelo vampírico', exact: true }).click();
    await chooseClassic(page, 'Atributo favorecido', 'Manipulação');
    await navigation.getByRole('button', { name: 'Revisão', exact: true }).click();
    await expect(page.getByText('Destreza · 4', { exact: true })).toBeVisible();
    await expect(page.getByText('Manipulação · 2', { exact: true })).toBeVisible();

    await navigation.getByRole('button', { name: 'Atributos', exact: true }).click();
    await increase.click();
    await expect(page.getByText(edition === 'requiem1' ? '5 de 5 gastos' : '4 de 5 gastos', { exact: true })).toBeVisible();
    await navigation.getByRole('button', { name: 'Modelo vampírico', exact: true }).click();
    await choiceTrigger(page, 'Atributo favorecido').click();
    await expect(choiceOptions(page, 'Atributo favorecido').getByRole('button', { name: 'Destreza', exact: true })).toHaveCount(0);
  });
}

test('valida, reabre e exporta as fichas de Réquiem e Changeling', async ({ page }, testInfo) => {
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
    await page.goto('/');
    await page.evaluate(saved => {
      localStorage.setItem(`whitewolf_${saved.edition}_character_v1:pdf-layout`, JSON.stringify(saved));
    }, sheet);
    await page.reload();
    await page.getByRole('button', { name: `Abrir ficha ${otherTitles[edition]} Lia` }).click();
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Salvar PDF', exact: true }).click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(`Lia-${edition}-ficha.pdf`);
    await download.saveAs(testInfo.outputPath(`${edition}.pdf`));
    await page.evaluate(saved => localStorage.removeItem(`whitewolf_${saved}_character_v1:pdf-layout`), edition);
  }
});

for (const [group, title, field, option] of [
  ['Vampiro', 'Vampiro: A Máscara 1ª edição', 'Clã', 'Tremere'],
  ['Crônicas das Trevas', otherTitles.requiem1, 'Clã', 'Daeva'],
  ['Crônicas das Trevas', otherTitles.requiem2, 'Clã', 'Mekhet'],
  ['Changeling', otherTitles.changeling2, 'Kith', 'Sidhe'],
] as const) {
  test(`${title} aparece na tela inicial e consulta uma opção de criação`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Criar personagem' }).click();
    await expect(page.getByRole('radio', { name: title, exact: true })).toBeHidden();
    await page.getByRole('button', { name: group, exact: true }).click();
    await page.getByRole('radio', { name: title, exact: true }).check();
    await page.getByRole('button', { name: 'Começar criação' }).click();
    if (title === otherTitles.requiem1 || title === otherTitles.requiem2) {
      await page.getByRole('navigation', { name: 'Etapas de criação' }).getByRole('button', { name: 'Modelo vampírico', exact: true }).click();
    }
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
  await expect(vampire.getByRole('radio')).toHaveCount(11);
  await expect(vampire.getByRole('radio', { name: /Vício Fatal/ })).toBeVisible();
  await expect(vampire.getByRole('radio', { name: /Era Vitoriana/ })).toBeVisible();
  await expect(vampire.getByRole('radio', { name: expansionTitles.hunted1 })).toBeVisible();
  await expect(vampire.getByRole('radio', { name: /Réquiem/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  await expect(vampire).toBeHidden();
  const darkness = page.getByRole('group', { name: 'Edições de Crônicas das Trevas' });
  await expect(darkness.getByRole('radio')).toHaveCount(10);
  for (const edition of ['darkness1', 'darkness2', 'forsaken1', 'forsaken2', 'requiem1', 'requiem2'] as const) {
    await expect(darkness.getByRole('radio', { name: otherTitles[edition] })).toBeVisible();
  }
  for (const edition of ['lost1', 'promethean1', 'geist1', 'awakening1'] as const) {
    await expect(darkness.getByRole('radio', { name: expansionTitles[edition] })).toBeVisible();
  }
  await page.getByRole('button', { name: 'Street Fighter', exact: true }).click();
  await expect(darkness).toBeHidden();
  await expect(page.getByRole('radio', { name: /Street Fighter RPG/ })).toBeVisible();
});


test('a edição revisada usa as próprias Habilidades, bônus e regras de Taumaturgia', async ({ page }) => {
  const rules = vampireRules('v3');
  expect(rules.abilities.Talentos).toContain('Esquiva');
  expect(rules.abilities.Conhecimentos).toContain('Linguística');
  expect(rules.abilities.Conhecimentos).not.toContain('Tecnologia');
  expect(rules.backgrounds).not.toContain('Domínio');
  expect(rules.bonusCosts).toMatchObject({ Humanidade: 1, 'Força de Vontade': 1 });

  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  const vampireEditions = page.getByRole('group', { name: 'Edições de Vampiro' });
  await vampireEditions.getByRole('radio', { name: 'Vampiro: A Máscara 3ª edição', exact: true }).check();
  await vampireEditions.getByRole('button', { name: 'Começar criação' }).click();
  await chooseClassic(page, 'Clã', 'Tremere');
  await page.getByRole('button', { name: 'Consultar Tremere', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Feiticeiros');
  await expect(page.getByRole('dialog').locator('[lang="pt-BR"]')).toBeVisible();
  await page.keyboard.press('Escape');
  const steps = page.getByRole('navigation', { name: 'Etapas 3ª edição' });
  await steps.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await page.getByRole('button', { name: 'Aumentar Taumaturgia', exact: true }).click();
  await steps.getByRole('button', { name: 'Revisão', exact: true }).click();
  await chooseClassic(page, 'Trilha primária', 'Linha do Sangue');
  await chooseClassic(page, 'Ritual inicial', 'Defesa do Refúgio Sagrado');
  await expect(choiceTrigger(page, 'Trilha primária')).toContainText('Linha do Sangue');
  await expect(choiceTrigger(page, 'Ritual inicial')).toContainText('Defesa do Refúgio Sagrado');
});


test('Ébano cria e reabre um Laibon com Legado, Orun, Aye e 14ª geração', async ({ page }) => {
  const sheet = newV20Character('ebony');
  Object.assign(sheet, {
    name: 'Adisa', concept: 'Guardiã', clan: 'Shango', nature: 'Arquiteto', demeanor: 'Juiz',
    attributeOrder: ['Físicos', 'Mentais', 'Sociais'],
    attributes: { Força: 3, Destreza: 2, Vigor: 2, Percepção: 3, Inteligência: 2, Carisma: 3 },
    abilityOrder: ['Conhecimentos', 'Talentos', 'Perícias'],
    abilities: { Divino: 3, Acadêmicos: 3, Ciência: 3, Ocultismo: 3, Medicina: 1, Briga: 3, Esportes: 3, Esquiva: 3, Sobrevivência: 3, Furtividade: 2 },
    disciplines: { 'Dur-An-Ki': 2, Rapidez: 2 }, backgrounds: { Artefato: 2, Recursos: 1 },
    virtues: { Orun: 6, Aye: 4 }, magic: { 'Dur-An-Ki': { path: 'Mau-olhado', ritual: '' } },
    bonus: { Atributos: { Manipulação: 1 }, Habilidades: { Divino: 2 }, 'Força de Vontade': { 'Força de Vontade': 6 } }, lastStep: 5,
  });
  expect(masqueradeIssues(sheet)).toEqual([]);
  expect(generationRules(sheet)).toMatchObject({ generation: 14, bloodCapacity: 10, bloodPerTurn: 1 });
  expect(evaluateXp(sheet).ratings.Virtudes).toMatchObject({ Orun: 6, Aye: 4, Coragem: 3 });
  expect(evaluateXp(sheet).ratings).not.toHaveProperty('Humanidade');
  expect(masqueradeIssues({ ...sheet, bonus: { ...sheet.bonus, Virtudes: { Orun: 1 } } })).toContain('Orun e Aye somados não podem exceder 10 na criação.');
  expect(parseV20Character({ ...sheet, complete: true })).toMatchObject({ edition: 'ebony', complete: true });

  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiros do Reino de Ébano', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await chooseClassic(page, 'Legado', 'Shango');
  await page.getByRole('button', { name: 'Consultar Shango', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('guerreiros temíveis');
  await expect(page.getByRole('dialog')).toContainText('Disciplinas do Legado');
  await expect(page.getByRole('dialog')).not.toContainText('Vampiiross do Reeiino');
  await page.keyboard.press('Escape');
  const steps = page.getByRole('navigation', { name: 'Etapas Reino de Ébano' });
  await steps.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Aumentar Dur-An-Ki' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Aumentar Orun' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Aumentar Artefato' })).toBeVisible();

  await page.evaluate(saved => {
    const key = Object.keys(localStorage).find(key => key.startsWith('whitewolf_ebony_character_v1:'))!;
    localStorage.setItem(key, JSON.stringify({ ...saved, complete: true, blood: 7 }));
  }, sheet);
  await page.reload();
  await page.getByRole('button', { name: /Abrir ficha Vampiros do Reino de Ébano.*Adisa/ }).click();
  await expect(page.getByRole('heading', { name: 'Adisa' })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: /Orun · 6/ })).toBeVisible();
  await page.getByText('Em jogo', { exact: true }).click();
  await expect(page.getByText(/14ª geração · Sangue 7\/10/)).toBeVisible();
});


test('V20 define as Virtudes da Trilha automaticamente', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara — V20/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByText('Opções de crônica', { exact: true }).click();
  for (const [path, virtues] of [
    ['Trilha de Caim', 'Convicção, Instinto, Coragem'],
    ['Trilha do Sangue', 'Convicção, Autocontrole, Coragem'],
    ['Trilha da Harmonia', 'Consciência, Instinto, Coragem'],
    ['Humanidade', 'Consciência, Autocontrole, Coragem'],
  ] as const) {
    await chooseClassic(page, 'Moralidade', path);
    await expect(page.getByText(`Virtudes · ${virtues}`, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole('checkbox', { name: 'Instinto', exact: true })).toHaveCount(0);
});

test('a ficha agrupa Atributos e Habilidades em colunas e empilha no celular', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: /Vampiro: A Máscara — V20/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Conceito', { exact: true }).fill('Investigadora');
  await chooseClassic(page, 'Clã', 'Tremere');
  await page.getByRole('navigation', { name: 'Etapas V20' }).getByRole('button', { name: 'Revisão', exact: true }).click();
  const attributes = page.getByRole('region', { name: 'Atributos', exact: true });
  const physical = attributes.getByRole('region', { name: 'Físicos', exact: true });
  const social = attributes.getByRole('region', { name: 'Sociais', exact: true });
  const mental = attributes.getByRole('region', { name: 'Mentais', exact: true });
  const [left, center, right] = await Promise.all([physical.boundingBox(), social.boundingBox(), mental.boundingBox()]);
  expect(left!.x).toBeLessThan(center!.x);
  expect(center!.x).toBeLessThan(right!.x);
  expect(left!.y).toBe(right!.y);
  const identity = page.locator('.classic-sheet-identity');
  await expect(identity).toContainText('Investigadora');
  await expect(identity).toContainText('Tremere');
  expect((await identity.boundingBox())!.y).toBeLessThan(left!.y);
  const abilities = page.getByRole('region', { name: 'Habilidades', exact: true });
  for (const name of ['Talentos', 'Perícias', 'Conhecimentos']) {
    await expect(abilities.getByRole('region', { name, exact: true })).toBeVisible();
  }
  await page.setViewportSize({ width: 360, height: 740 });
  expect((await physical.boundingBox())!.y).toBeLessThan((await social.boundingBox())!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
