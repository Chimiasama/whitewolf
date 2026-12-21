import { expect, test } from '@playwright/test';
import { earlySabbatReference, medievalVampireReference } from '../data/earlyVampireReferences';
import { generateClassicNpc } from '../lib/classicNpc';
import {
  backgroundBudgetFor, bonusGroups, clanDisciplines, creationGeneration, disciplineBudgetFor, evaluateXp, newV20Character, parseV20Character,
  ratingTotal, selectMoralPath, vampireBonusPrice, vampireRules, vampireVirtueBudget, virtueNames,
} from '../lib/v20';

test('Guia do Sabá aplica o modelo nas duas edições clássicas', () => {
  for (const edition of ['v1', 'v2'] as const) {
    const c = newV20Character(edition);
    c.clan = 'Ventrue antitribu';
    c.sect = 'Sabá';
    c.useEarlySabbat = true;
    Object.assign(c, selectMoralPath(c, 'Trilha da Harmonia'));
    c.virtues = { Frieza: 2, Instinto: 1, Moral: 2 };
    expect(clanDisciplines(c)).toEqual(['Auspícios', 'Dominação', 'Fortitude']);
    expect(disciplineBudgetFor(c)).toBe(4);
    expect(backgroundBudgetFor(c)).toBe(0);
    expect(vampireVirtueBudget(c)).toBe(5);
    expect(virtueNames(c)).toEqual(['Frieza', 'Instinto', 'Moral']);
    const restored = parseV20Character(c);
    expect(ratingTotal(restored, bonusGroups(restored).find(group => group.category === 'Força de Vontade')!, 'Força de Vontade')).toBe(3);
    expect(earlySabbatReference('Cultura do Sabá', true)?.text).toContain('rituais');
    Object.assign(c, selectMoralPath(c, ''));
    c.virtues = { Consciência: 3, Autocontrole: 2 };
    expect(ratingTotal(c, bonusGroups(c).find(group => group.category === 'Humanidade')!, 'Humanidade')).toBe(5);
    expect(disciplineBudgetFor(newV20Character(edition))).toBe(3);
  }
});

test('Idade das Trevas usa seu catálogo medieval e reimporta uma ficha completa', async () => {
  const c = newV20Character('medieval');
  c.clan = 'Capadócios';
  Object.assign(c, selectMoralPath(c, 'Caminho do Paradoxo'));
  expect(virtueNames(c)).toEqual(['Convicção', 'Autocontrole', 'Coragem']);
  expect(clanDisciplines(c)).toEqual(['Auspícios', 'Fortitude', 'Mortis']);
  expect(vampireRules('medieval').abilities.Perícias).toContain('Herborismo');
  expect(vampireRules('medieval').abilities.Perícias).not.toContain('Armas de Fogo');
  expect(disciplineBudgetFor(c)).toBe(4);
  expect(backgroundBudgetFor(c)).toBe(5);
  expect(creationGeneration(c)).toBe(12);
  c.backgrounds.Geração = 5;
  expect(creationGeneration(c)).toBe(7);
  expect(vampireBonusPrice(c, 'Humanidade', 'Humanidade')).toBe(1);
  expect(medievalVampireReference('Mortis')?.source).toContain('Idade das Trevas');
  const npc = await generateClassicNpc('medieval', 'Guardião do feudo', 'fledgling', 'pt');
  expect(parseV20Character(npc).complete).toBe(true);
});

test('seleciona Sabá na ficha antiga e abre a edição medieval pela gaveta', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiro: A Máscara 2ª edição' }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  const clan = page.getByRole('button', { name: 'Clã', exact: true });
  await expect(clan).toBeVisible({ timeout: 20_000 });
  await clan.click();
  await page.getByRole('button', { name: 'Lasombra', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Seita', exact: true })).toHaveText(/Sabá/);
  await page.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await expect(page.getByText('0 de 4 gastos', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiro: A Idade das Trevas', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await expect(page.getByRole('heading', { name: /Idade das Trevas/ })).toBeVisible({ timeout: 20_000 });
});

test('as consultas usam as colunas recuperadas dos livros da edição', () => {
  const mortis = medievalVampireReference('Mortis')!;
  expect(mortis.source).toContain('linhas');
  expect(mortis.text).toContain('Vigor + Medicina');
  expect(mortis.text).toContain('••••• Morte Negra');
  expect(mortis.text).not.toContain('Fidelidade');
  const bando = earlySabbatReference('Reconhecimento do Bando', true)!;
  expect(bando.text).toContain('••••• Você é indiscutivelmente o líder do bando.');
  expect(bando.text).not.toContain('sete fontes');
  expect(earlySabbatReference('Malkaviano antitribu', true)?.text).toContain('pelo menos duas');
});

test('excertos de clã e Caminho preservam as listas de criação', () => {
  const lasombra = earlySabbatReference('Lasombra', true)!;
  expect(lasombra.text).toContain('Dominação, Tenebrosidade, Potência');
  expect(lasombra.text).toContain('fotografias ou filmes');
  expect(medievalVampireReference('Caminho do Sangue')?.text).toContain('Convicção, Autocontrole e Coragem');
  expect(earlySabbatReference('Trilha das Revelações Malignas', true)?.text).toContain('Os jogadores não devem interpretar');
});

test('as hierarquias preservam a ordem e a edição da fonte', () => {
  const medieval = medievalVampireReference('Caminho da Humanidade')!;
  expect(medieval.text).toContain('10. Má ação acidental.');
  expect(medieval.text).toContain('1. Apenas os atos mais hediondos e dementes.');
  expect(medieval.text.match(/^\d+\. /gm)).toHaveLength(10);
  const caim = earlySabbatReference('Trilha de Caim', true)!;
  expect(caim.text).toContain('3. Não matar um mortal quando era necessário.');
  expect(caim.text).toContain('1. Beber do sangue de animais quando há humanos disponíveis.');
});

test('as tabelas recuperadas mantêm os dez níveis das fontes originais', () => {
  const levels = (text: string) => [...text.matchAll(/^(\d+)\. /gm)].map(([, level]) => Number(level));
  const descending = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  const beast = medievalVampireReference('Caminho da Besta')!;
  const blood = medievalVampireReference('Caminho do Sangue')!;
  expect(levels(beast.text)).toEqual(descending);
  expect(levels(blood.text)).toEqual(descending);
  expect(beast.text).not.toContain('Sucumbir ao frenesi');
  expect(blood.text).toContain('2. Sucumbir ao frenesi.');
  for (const [name, page] of [
    ['Trilha de Caim', 88], ['Trilha dos Cátaros', 91], ['Trilha da Morte e da Alma', 92],
    ['Trilha da Harmonia', 95], ['Trilha do Acordo Honrado', 97], ['Trilha do Poder e da Voz Interior', 99],
  ] as const) {
    const reference = earlySabbatReference(name, true)!;
    expect(levels(reference.text.split('Hierarquia dos pecados')[1])).toEqual(descending);
    expect(reference.source).toContain(`p. ${page}`);
  }
  expect(earlySabbatReference('Assamita antitribu', true)?.text).toContain('Pontos de Sangue ingeridos mais três');
});

test('as três Disciplinas consultam regras de sua própria edição', () => {
  const levels = (text: string) => [...text.matchAll(/^(•+) /gm)].map(([, dots]) => dots.length);
  for (const name of ['Demência', 'Tenebrosidade', 'Vicissitude']) {
    const medieval = medievalVampireReference(name)!;
    const sabbat = earlySabbatReference(name, true)!;
    expect(levels(medieval.text)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(levels(sabbat.text)).toEqual([1, 2, 3, 4, 5]);
    expect(medieval.source).toContain('Vampire: The Dark Ages');
    expect(sabbat.source).toContain('The Players Guide to the Sabbat');
  }
  expect(medievalVampireReference('Demência')?.text).toContain('Percepção + Ocultismo');
  expect(earlySabbatReference('Demência', true)?.text).toContain('Percepção + Medicina');
  expect(medievalVampireReference('Tenebrosidade')?.text).toContain('Força e Destreza iguais ao nível de Tenebrosidade');
  expect(earlySabbatReference('Tenebrosidade', true)?.text).toContain('Força 4, Destreza 3 e Briga 2');
});

test('Guia da Camarilla compra poder combinado pelo custo publicado e respeita a geração', () => {
  const character = newV20Character('v3');
  character.clan = 'Ventrue';
  character.disciplines = { Fortitude: 8, Ofuscação: 4 };
  character.play.generation = 5;
  character.xp = [
    { type: 'award', points: 40, note: 'Crônica' },
    { type: 'combination', name: 'Estoicismo Rudimentar' },
  ];
  expect(evaluateXp(character)).toMatchObject({ balance: 0, combinations: ['Estoicismo Rudimentar'] });
  character.play.generation = 6;
  expect(() => evaluateXp(character)).toThrow(/graduações/);
});
