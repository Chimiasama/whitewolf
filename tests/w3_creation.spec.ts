import { expect, test } from '@playwright/test';
import { chooseClassic, choiceOptions, choiceTrigger } from './classic-choice';
import { attributeCap, backgroundAllowed, checkW2, fetishLevel, formRating, garouRules, garouTitles, garouVitalities,
  giftAllowed, newW2Character, parseW2, skillAllowed, tribeAllowed, w2Reference } from '../lib/w2';

test('a Revisada usa os catálogos, restrições e ajustes da própria edição', () => {
  const c = Object.assign(newW2Character('w3'), { race: 'Impuro', tribe: 'Cria de Fenris', deformities: ['Couro Duro', 'Sistema Imunológico Fraco'] });
  expect(attributeCap(c, 'Aparência')).toBe(1);
  expect(w2Reference('Impuro', 'w3')?.text).toContain('infringiram a Litania');
  expect(w2Reference('Impuro', 'w3')?.text).not.toContain('infrin- giram');
  expect(w2Reference('Impuro', 'w3')?.text).toContain('Parentes resignados mas dedicados');
  expect(garouVitalities(c)).not.toContain('Escoriado');
  expect(formRating(c, 'Forma Crinos', 'Manipulação')).toBe(0);
  expect(formRating({ ...c, attributes: { Manipulação: 3 } }, 'Forma Glabro', 'Manipulação')).toBe(2);
  expect(backgroundAllowed(c, 'Mentor')).toBe(true);
  expect(backgroundAllowed(c, 'Contatos')).toBe(false);
  expect(tribeAllowed(c, 'Garras Vermelhas')).toBe(true);
  expect(tribeAllowed(c, 'Portadores da Luz Interior')).toBe(false);
  expect(tribeAllowed({ ...c, stargazerApproved: true }, 'Portadores da Luz Interior')).toBe(true);
  expect(skillAllowed({ ...c, race: 'Lupino' }, 'Ofícios')).toBe(false);
  expect(skillAllowed({ ...c, race: 'Lupino' }, 'Medicina')).toBe(true);
  expect(giftAllowed({ ...c, race: 'Hominídeo' }, 'Hominídeo/Mestre do Fogo', 'race')).toBe(true);
  expect(giftAllowed({ ...c, race: 'Lupino' }, 'Lupino/Salto de Canguru', 'race')).toBe(false);
  expect(fetishLevel('Fetiche · Klaive', 'w3')).toBe(4);
  const rules = garouRules('w3');
  for (const name of [...Object.keys(rules.tribes), ...Object.values(rules.groups).flatMap(group => Object.values(group).flat()),
    ...rules.backgrounds, ...rules.deformities, ...rules.gifts.map(gift => gift.id), ...rules.rituals.map(ritual => ritual.name)]) {
    expect(w2Reference(name, 'w3')?.text.length, name).toBeGreaterThan(20);
  }
  expect(w2Reference('Ritmos Ósseos', 'w3')?.sourceUrl).toContain('Minor_Rites');
});

test('abre Revisada, consulta Dom próprio, reabre a ficha e salva PDF', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Lobisomem', exact: true }).click();
  await page.getByRole('radio', { name: garouTitles.w3, exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await chooseClassic(page, 'Raça', 'Hominídeo');
  await chooseClassic(page, 'Augúrio', 'Ragabash');
  await chooseClassic(page, 'Tribo', 'Andarilhos do Asfalto');
  await page.getByRole('navigation', { name: 'Etapas de criação' }).getByRole('button', { name: 'Vantagens' }).click();
  await choiceTrigger(page, 'Dom de Raça').click();
  await choiceOptions(page, 'Dom de Raça').getByRole('button', { name: 'Consultar Mestre do Fogo' }).click();
  await expect(page.getByRole('dialog')).toContainText('Lobisomem3edPTBR');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();

  const c = Object.assign(newW2Character('w3'), {
    name: 'Stuart', concept: 'Jornalista', race: 'Hominídeo', auspice: 'Ragabash', tribe: 'Andarilhos do Asfalto', step: 5,
    order: { attributes: ['Mentais', 'Sociais', 'Físicos'], skills: ['Talentos', 'Perícias', 'Conhecimentos'] },
    attributes: { Percepção: 3, Inteligência: 2, Raciocínio: 2, Carisma: 2, Manipulação: 2, Aparência: 1, Força: 1, Vigor: 1, Destreza: 1 },
    skills: { Briga: 3, Lábia: 3, Manha: 3, Esquiva: 2, Prontidão: 2, Ofícios: 3, Condução: 3, Furtividade: 3, Computador: 3, Rituais: 2 },
    backgrounds: { Recursos: 2, Ritos: 2, Fetiche: 1 }, renown: [1, 0, 2],
    initialGifts: { race: 'Hominídeo/Persuasão', auspice: 'Ragabash/Abrir Objetos', tribe: 'Andarilhos do Asfalto/Diagnosticar' },
    rituals: ['Ritual de Dedicação do Talismã', 'Ritmos Ósseos', 'Hálito de Gaia'], fetishes: ['Fetiche · Flauta da Harmonia'],
  });
  c.bonus.attributes = { Inteligência: 1, Carisma: 1 };
  c.bonus.skills = { Ofícios: 1, Computador: 1 };
  c.bonus['Força de Vontade'] = { 'Força de Vontade': 1 };
  expect(checkW2(parseW2(c))).toEqual([]);
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'stuart.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
  });
  await expect(page.getByLabel('Especialização de Rituais', { exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Especialização de Percepção', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Especialização de Ofícios', { exact: true })).toBeVisible();
  await page.getByLabel('Exemplos para Percepção', { exact: true }).selectOption('Atento a Detalhes');
  const specialty = page.getByLabel('Especialização de Percepção', { exact: true });
  await expect(specialty).toHaveValue('Atento a Detalhes');
  const specialtyField = page.locator('fieldset').filter({ has: specialty }).locator('div.space-y-1').filter({ has: specialty });
  await specialtyField.getByRole('button', { name: 'Sortear exemplo', exact: true }).click();
  await expect(specialty).not.toHaveValue('Atento a Detalhes');
  await specialty.fill('Leitura de rastros');
  await expect(specialty).toHaveValue('Leitura de rastros');
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Abrir ficha Lobisomem.*3ª edição revisada.*Stuart/ }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF' }).click()]);
  expect(download.suggestedFilename()).toBe('Stuart-w3-ficha.pdf');
});

test('a Revisada separa as graduações e restaura a consulta de experiência', () => {
  const rules = garouRules('w3');
  for (const name of [...Object.values(rules.groups).flatMap(group => Object.values(group).flat()),
    ...rules.backgrounds.filter(name => name !== 'Totem')]) {
    const paragraphs = w2Reference(name, 'w3')?.text.split('\n\n') ?? [];
    expect(paragraphs[0], name).not.toMatch(/^•/);
    expect(paragraphs.filter(p => /^•/.test(p)).map(p => p.match(/^•+/)?.[0].length), name).toEqual([1, 2, 3, 4, 5]);
  }
  const xp = w2Reference('Experiência', 'w3')?.text ?? '';
  expect(xp).toMatch(/Fim de cada capítulo[\s\S]*Heroísmo[\s\S]*Final de cada história[\s\S]*Sabedoria[\s\S]*Como usar os pontos de experiência/);
  expect(xp).toContain('dois XP por ponto de Totem');
  expect(w2Reference('Ritos', 'w3')?.text).toContain('••••• O personagem conhece cinco níveis de rituais.');
  expect(w2Reference('Rituais', 'w3')?.text).toContain('••••• Catedrático: Você é capaz de criar rituais originais.');
});
