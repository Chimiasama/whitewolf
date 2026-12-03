import riteExcerpts from '../data/w5RiteExcerpts.json' with { type: 'json' };
import riteTranslations from '../data/w5RitePortuguese';
import { expect, test } from '@playwright/test';
import { otherReference } from '../data/otherClassicReferences';
import { orientReference } from '../data/orientReferences';
import { W5_GIFTS, W5_RITES } from '../data/w5';
import { w5GiftReference } from '../data/w5GiftReference';
import { orientPowers } from '../lib/orient';
import { attributeGroups, newOtherCharacter, requiemMerits, skillGroups, vices, virtues } from '../lib/otherClassic';

test('cada Disciplina de Vampiros do Oriente tem consulta das graduações do livro básico', () => {
  for (const name of Object.values(orientPowers).flat()) {
    const entry = orientReference(name);
    expect(entry?.language, name).toBe('pt-BR');
    expect(entry?.source, name).toContain('texto restaurado do OCR');
    expect(entry?.sourceUrl, name).toMatch(/Vampiros%20do%20Oriente%20PTBR#L\d+$/);
    if (name === 'Vento Negro') {
      expect(entry?.text).toContain('Níveis 1 a 5');
      expect(entry?.text).toContain('um ponto de Chi Demoníaco por turno');
    } else {
      expect(entry?.text.match(/^Nível [1-5] —/gm), name).toEqual(
        [1, 2, 3, 4, 5].map(level => `Nível ${level} —`),
      );
    }
  }
  expect(orientReference('Shintai da Carne')?.text).toMatch(/Nível 1 — Pescoço Longo[\s\S]*Nível 2 — Separar Membro/);
});

test('Réquiem 1 tem consultas individuais de características, Virtudes, Vícios e Refúgio', () => {
  const c = newOtherCharacter('requiem1');
  const options = [
    ...Object.values(attributeGroups(c)).flat(), ...Object.values(skillGroups(c)).flat(),
    ...Object.keys(requiemMerits('requiem1')), ...virtues, ...vices,
  ];
  for (const name of options) {
    expect(otherReference('requiem1', name)?.language, name).toBe('pt-BR');
    expect(otherReference('requiem1', name, 'en')?.language, name).toBe('en');
  }
  expect(otherReference('requiem1', 'Localização do refúgio')?.text).toContain('testes de caça');
  expect(otherReference('requiem1', 'Defesa')?.text).toContain('idêntica a sua Destreza ou a seu Raciocínio, o que for menor');
  expect(otherReference('requiem2', 'Defesa')?.text).toContain('Esportes');
});

test('a consulta de uma Disciplina do Oriente exibe os níveis e o link para o livro', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Criar personagem/ }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByRole('radio', { name: 'Vampiros do Oriente' }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('navigation', { name: 'Etapas de Vampiros do Oriente' }).getByRole('button', { name: 'Vantagens' }).click();
  await page.getByText('Shintai', { exact: true }).click();
  await page.getByRole('button', { name: 'Consultar Shintai do Sangue' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Nível 5 — Despertar do Sangue');
  await expect(dialog.getByRole('link', { name: 'Abrir trecho do livro' })).toHaveAttribute('href', /#L8438$/);
});

test('Dons de W5 mostram os campos do básico e resolvem referências da tribo para o Dom original', () => {
  for (const gift of W5_GIFTS) {
    const entry = w5GiftReference(gift.id, 'pt');
    const fields = Object.fromEntries(entry?.fields ?? []);
    for (const label of ['Custo', 'Ação', 'Parada', 'Duração']) expect(fields[label], gift.id).toBeTruthy();
    expect(entry?.sourceUrl, gift.id).toMatch(/Werewolf5ed#L\d+$/);
  }
  const catfeet = w5GiftReference('native-catfeet', 'pt');
  expect(catfeet?.fields).toContainEqual(['Ação', 'Livre']);
  expect(catfeet?.fields).toContainEqual(['Parada', 'Nenhuma (Raciocínio + Sobrevivência para ativação reflexiva)']);
  const repeated = W5_GIFTS.filter(g => g.english === 'Thieving Talons Of The Magpie');
  expect(repeated).toHaveLength(2);
  expect(w5GiftReference(repeated[0].id, 'pt')).toEqual(w5GiftReference(repeated[1].id, 'pt'));
  expect(W5_RITES.every(rite => !rite.description.includes('Conferir condições'))).toBeTruthy();
});

test('a consulta de um Dom de W5 mostra a parada na criação antes de comprar', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('whitewolf_locale', 'pt'));
  await page.goto('/');
  await page.getByRole('button', { name: /^Criar personagem/ }).click();
  await page.getByRole('button', { name: 'Lobisomem', exact: true }).click();
  await page.getByRole('radio', { name: 'Lobisomem: O Apocalipse', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: /Poderes/ }).click();
  const choices = page.getByRole('region', { name: 'Dom nativo', exact: true });
  await choices.getByRole('button', { name: 'Escolher', exact: true }).click();
  await choices.getByRole('searchbox').fill('Pés de Gato');
  await choices.getByRole('button', { name: 'Informações: Pés de Gato' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('1 Força de Vontade');
  await expect(dialog).toContainText('Raciocínio + Sobrevivência');
  await expect(dialog).toContainText('Uma cena');
});


test('Ritos de W5 têm verbetes nas duas línguas e preservam as transições de página', () => {
  for (const rite of W5_RITES) {
    const excerpt = (riteExcerpts as Record<string, { line: number; text: string }>)[rite.id];
    const translation = riteTranslations[rite.id.slice('w5-rite-'.length)];
    expect(excerpt?.text, rite.id).toBeTruthy();
    expect(translation?.[0], rite.id).toBeTruthy();
    expect(excerpt.text).not.toMatch(/CHAPTER SIX|WEREWOLF: THE APOCALYPSE|Satire Rite A Satire Rite|Gathering for the Departed This Rite/);
    expect(!!translation[2], rite.id).toBe(excerpt.text.includes('System:'));
  }
  expect(riteExcerpts['w5-rite-shadow-passage'].text).toContain('a level of Aggravated damage');
  expect(riteTranslations.dedication[2]).toContain('água corrente de rio ou riacho');
});

test('a consulta do Rito inicial de W5 mostra o sistema traduzido', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('whitewolf_locale', 'pt'));
  await page.goto('/');
  await page.getByRole('button', { name: /^Criar personagem/ }).click();
  await page.getByRole('button', { name: 'Lobisomem', exact: true }).click();
  await page.getByRole('radio', { name: 'Lobisomem: O Apocalipse', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: /Poderes/ }).click();
  await page.getByRole('tab', { name: 'Rito', exact: true }).click();
  const choices = page.getByRole('region', { name: 'Rito inicial', exact: true });
  await choices.getByRole('button', { name: 'Escolher', exact: true }).click();
  await choices.getByRole('searchbox').fill('Dedicação');
  await choices.getByRole('button', { name: 'Informações: Rito de Dedicação' }).click();
  const modal = page.getByRole('dialog');
  await expect(modal).toContainText('água corrente de rio ou riacho');
  await expect(modal.getByRole('link', { name: 'Abrir trecho do livro em inglês' })).toHaveAttribute('href', /#L12478$/);
});


test('as consultas restauradas dos Shintai preservam os custos e efeitos por nível', () => {
  const bones = orientReference('Shintai dos Ossos');
  expect(bones?.source).toContain('texto restaurado do OCR');
  expect(bones?.text).toContain('Nível 3 — Obediência dos Ossos');
  expect(bones?.text).toContain('todas as transformações duram uma cena');

  const jade = orientReference('Shintai do Jade');
  expect(jade?.source).toContain('texto restaurado do OCR');
  expect(jade?.text).toContain('Tigre Branco (3 Yin, 1 Yang)');
  expect(jade?.text).toContain('(12 − Muralha local) × 8');

  const flesh = orientReference('Shintai da Carne');
  expect(flesh?.source).toContain('texto restaurado do OCR');
  expect(flesh?.text).toContain('A cabeça tem quatro Níveis de Vitalidade');
  expect(flesh?.text).toContain('Nível 5 — Dez Mil Formas');
});

test('verbetes restaurados preservam os finais de seção e o texto de cada opção', async () => {
  const { default: v1 } = await import('../data/v1BookExcerpts');
  const { revisedEbonyReference } = await import('../data/revisedEbonyReferences');
  expect(v1.Gangrel.text).toContain('Wanderers by nature');
  expect(v1.Gangrel.text).not.toContain('from madness comes insight');
  expect(v1.Malkaviano.text).toContain('from madness comes insight');
  expect(revisedEbonyReference('ebony', 'Atributos')?.text).toContain('novo novamente.');
  expect(otherReference('changeling2', 'Pontos de Bônus')?.text).toContain('15 pontos de bônus');
  expect(otherReference('changeling2', 'Tesouros')?.text).toContain('Forma Anciã');
  expect(otherReference('changeling2', 'Banalidade')?.text).toContain('refazer o milagre.');
  expect(otherReference('requiem1', 'Crúac')?.text).toContain('até o próximo nascer do sol');
  expect(otherReference('requiem1', 'Crúac', 'en')?.text).toContain('until the next sunrise');
  expect(otherReference('requiem1', 'Movimento Cartiano')?.text).toContain('arredondado para cima');
  expect(otherReference('requiem2', 'Movimento Cartiano')?.text).toContain('Lei Cartiana');
  expect(otherReference('requiem2', 'Movimento Cartiano')?.text).not.toContain('Feitiçaria Tebana');
  expect(otherReference('requiem2', 'Lacaios', 'en')?.text).not.toContain('Safe Place');
});

test('todos os Dons, Rituais e Cerimônias têm o texto consultável nos dois idiomas', async ({ page }) => {
  await page.goto('/');
  const ritualIds = await page.evaluate(async () => {
    const { BLOOD_RITUALS } = await import('/data/bloodRituals.ts');
    const { OBLIVION_CEREMONIES } = await import('/data/oblivionCeremonies.ts');
    return [...BLOOD_RITUALS, ...OBLIVION_CEREMONIES].map(ritual => ritual.id);
  });
  const { v5RitualReference, v5RitualRules } = await import('../data/v5RitualReference');

  for (const locale of ['pt', 'en']) {
    for (const gift of W5_GIFTS) {
      const entry = w5GiftReference(gift.id, locale);
      expect(entry?.description, gift.id).toBeTruthy();
      expect(entry?.system, gift.id).toBeTruthy();
      expect(entry?.system, gift.id).not.toContain('▁');
      if (locale === 'pt') expect(entry?.system, gift.id).not.toBe(w5GiftReference(gift.id, 'en')?.system);
    }
    for (const id of ritualIds) {
      const entry = v5RitualReference(id, locale);
      expect(entry?.text, id).toBeTruthy();
      expect(entry?.text, id).not.toContain('▁');
      expect(entry?.sourceUrl, id).toMatch(/#L\d+$/);
    }
  }

  expect(w5GiftReference('galliard-eyes-of-the-cobra', 'en')?.system).toContain('avoid attacks as normal');
  expect(w5GiftReference('galliard-song-of-serenity', 'en')?.system).toContain('minimum of 1');
  expect(v5RitualReference('v5-dagons-call', 'en')?.text).not.toContain('Wood splinters');
  expect(v5RitualReference('v5-essence-of-air', 'en')?.text).toContain('fly or hover');
  expect(v5RitualReference('v5-shaft-of-belated-dissolution', 'en')?.text).toContain('oak-wood fire');
  expect(v5RitualReference('v5-fr-bloodless-feast', 'en')?.text).not.toContain('CONVICTIONS OF THE BLOODLESS');
  expect(v5RitualReference('bully-witness-the-end', 'pt')?.community).toBe(true);
  expect(v5RitualReference(v5RitualRules('v5-warding-circle-against-ghouls', false), 'pt')?.text).toContain('raio');
});

test('a biblioteca V5 exibe ingredientes, sistema e fonte no verbete', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('whitewolf_locale', 'pt'));
  await page.goto('/');
  await page.getByRole('button', { name: /^Criar personagem/ }).click();
  await page.getByRole('button', { name: 'Vampiro', exact: true }).click();
  await page.getByLabel('Vampiro: A Máscara', { exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Consultar regras', exact: true }).click();
  await page.getByLabel('Categoria da consulta').selectOption('rituals');
  await page.getByRole('searchbox', { name: 'Buscar na consulta' }).fill('Blood Walk');
  await page.getByRole('button', { name: 'Informações: Caminhada pelo Sangue · nível 1' }).click();
  const detail = page.getByRole('dialog', { name: 'Caminhada pelo Sangue · nível 1' });
  await expect(detail).toContainText('Um cálice de prata');
  await expect(detail).toContainText('Laços de Sangue');
  await expect(detail.getByRole('link', { name: 'Vampire: The Masquerade, 5th Edition' })).toHaveAttribute('href', /Vapire5edenglish#L18469$/);
});

test('consultas da quinta edição usam passagens por jogo e as maldições têm verbetes bilíngues', async () => {
  const { Attribute, Skill, GameType } = await import('../types');
  const { ALTERNATIVE_BANES } = await import('../data/alternativeBanes');
  const { fifthEditionTrait, fifthEditionBane } = await import('../data/fifthEditionReferences');
  for (const id of [...Object.values(Attribute), ...Object.values(Skill)]) {
    for (const game of [GameType.Vampire, GameType.Werewolf]) {
      const pt = fifthEditionTrait(id, game, 'pt');
      const en = fifthEditionTrait(id, game, 'en');
      expect(pt?.text.length, id).toBeGreaterThan(150);
      expect(pt?.text, id).not.toBe(en?.text);
      expect(pt?.url, id).toMatch(/#L\d+$/);
    }
  }
  for (const bane of ALTERNATIVE_BANES) {
    expect(fifthEditionBane(bane.clan, 'pt')?.text.length, bane.clan).toBeGreaterThan(bane.summary.length);
    expect(fifthEditionBane(bane.clan, 'en')?.text.length, bane.clan).toBeGreaterThan(300);
  }
});

test('as consultas PT-BR conservam os limites corrigidos e o efeito crítico do ritual', async () => {
  const { v1Reference } = await import('../data/v1');
  const { v5RitualReference } = await import('../data/v5RitualReference');
  for (const clan of ['Brujah', 'Gangrel', 'Malkaviano', 'Ventrue']) {
    const range = (entry: ReturnType<typeof v1Reference>) => entry.source.match(/\d+–\d+$/)?.[0];
    expect(range(v1Reference(clan, 'pt')), clan).toBe(range(v1Reference(clan, 'en')));
  }
  expect(v1Reference('Gangrel', 'pt').text).not.toContain('da loucura vem');
  expect(v1Reference('Malkaviano', 'pt').text).toContain('da loucura vem');
  expect(orientReference('Artefato Mágico')?.text).toContain('um total de cinco níveis');
  expect(v5RitualReference('v5-pg-douse-the-fear', 'pt')?.text).toContain('dispensado de fazer testes de frenesi de terror');
});
