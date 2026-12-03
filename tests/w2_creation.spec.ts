import { expect, test } from '@playwright/test';
import { chooseClassic } from './classic-choice';
import {
  attributes, auspices, backgrounds, baseStat, checkW2, deformities, giftAllowed, gifts, newW2Character, parseW2,
  races, rituals, skillAllowed, skills, spentW2Bonus, tribeAllowed, tribes, w2Rating, w2Reference, w2Renown, w2Title,
} from '../lib/w2';

function peNaTerra() {
  const c = newW2Character();
  Object.assign(c, {
    name: 'Pé-na-Terra', concept: 'Peregrino', race: 'Lupino', auspice: 'Galliard', tribe: 'Peregrinos Silenciosos',
    order: { attributes: ['Físicos', 'Mentais', 'Sociais'], skills: ['Talentos', 'Perícias', 'Conhecimentos'] },
    attributes: { Força: 1, Destreza: 3, Vigor: 3, Percepção: 2, Raciocínio: 2, Inteligência: 1, Carisma: 3 },
    skills: { Briga: 3, Expressão: 3, Prontidão: 2, Manha: 1, Esquiva: 1, Esportes: 1, Empatia: 1, 'Impulso Primitivo': 1,
      Sobrevivência: 3, Furtividade: 3, 'Empatia com Animais': 3, Ocultismo: 2, Enigmas: 2, Ritos: 1 },
    backgrounds: { Parentes: 3, Rituais: 1, Fetiche: 1 },
    initialGifts: {
      race: 'Lupino/Sentidos Aguçados', auspice: 'Galliard/Comunicação com Animais',
      tribe: 'Peregrinos Silenciosos/Velocidade do Pensamento',
    },
    extraGifts: ['Peregrinos Silenciosos/Sentir a Wyrm'],
    rituals: ['Ritmos Ósseos', 'Hálito de Gaia'], fetishes: ['Fetiche · Flauta da Harmonia'], step: 4,
  });
  c.bonus.skills = { Lingüística: 1, Prontidão: 1 };
  c.bonus['Força de Vontade']['Força de Vontade'] = 4;
  return c;
}

test('a criação usa as prioridades, restrições, Renome e custos da segunda edição', () => {
  const c = peNaTerra();
  expect(checkW2(c)).toEqual([]);
  expect(parseW2({ ...c, complete: true })).toEqual({ ...c, complete: true });
  expect(w2Renown(c)).toEqual([2, 0, 1]);
  expect(w2Renown({ ...c, auspice: 'Philodox' })).toEqual([0, 3, 0]);
  expect(baseStat({ ...c, race: 'Impuro' }, 'Gnose')).toBe(3);
  expect(skillAllowed(c, 'Lingüística')).toBe(false);
  expect(w2Rating(c, 'skills', 'Lingüística')).toBe(1);
  expect(w2Rating(c, 'Força de Vontade', 'Força de Vontade')).toBe(7);
  expect(spentW2Bonus(c)).toBe(15);
  expect(tribeAllowed({ ...c, race: 'Hominídeo' }, 'Garras Vermelhas')).toBe(false);
  expect(giftAllowed(c, 'Lupino/Pés de Gato')).toBe(false);
  expect(giftAllowed(c, 'Uktena/Sentir Magia')).toBe(false);
  expect(checkW2({ ...c, tribe: 'Presas de Prata' }).join(' ')).toContain('Antecedentes');
  expect(checkW2({ ...c, race: 'Impuro' }).join(' ')).toContain('deformidade');
  expect(checkW2({ ...c, rituals: ['Ritual de Iniciação'] }).join(' ')).toContain('Rituais');
  expect(() => parseW2({ ...c, complete: true, attributes: { Força: 5 } })).toThrow();
});

test('as opções do livro têm consultas em português e Dons disponíveis por origem', () => {
  for (const name of [...Object.keys({ ...races, ...auspices, ...tribes }), ...Object.values(attributes).flat(), ...Object.values(skills).flat(),
    ...backgrounds, ...deformities, ...gifts.map(gift => gift.id), ...rituals.map(ritual => ritual.name)]) {
    const entry = w2Reference(name);
    expect(entry?.language, name).toBe('pt-BR');
    expect(entry?.text.trim().length, name).toBeGreaterThan(20);
  }
  for (const group of Object.keys({ ...races, ...auspices, ...tribes })) {
    expect(gifts.filter(gift => gift.group === group && gift.level === 1).length, group).toBeGreaterThanOrEqual(2);
  }
  expect(w2Reference('Fúrias Negras/Sentir a Wyrm')?.text).toContain('Sistema:');
  expect(w2Reference('Tabela de Experiência')?.text).toContain('Atributo nível corrente x 4');
});

test('abre o criador, consulta Dom, revisa, reabre e exporta o Garou', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Lobisomem', exact: true }).click();
  await expect(page.getByRole('radio', { name: 'Lobisomem: O Apocalipse', exact: true })).toBeVisible();
  await page.getByRole('radio', { name: w2Title }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await expect(page.getByRole('heading', { name: w2Title })).toBeVisible();
  await page.getByLabel('Nome', { exact: true }).fill('Garou de teste');
  await page.getByLabel('Conceito', { exact: true }).fill('Guardião');
  await chooseClassic(page, 'Raça', 'Lupino');
  await chooseClassic(page, 'Augúrio', 'Galliard');
  await chooseClassic(page, 'Tribo', 'Peregrinos Silenciosos');
  const navigation = page.getByRole('navigation', { name: 'Etapas de criação' });
  await navigation.getByRole('button', { name: 'Atributos', exact: true }).click();
  await page.getByLabel('Primária · 7 pontos').selectOption('Físicos');
  await page.getByRole('button', { name: 'Aumentar Força', exact: true }).click();
  await expect(page.getByRole('status', { name: 'Força', exact: true })).toHaveText('2');
  await navigation.getByRole('button', { name: 'Habilidades', exact: true }).click();
  await page.getByLabel('Primária · 13 pontos').selectOption('Perícias');
  await expect(page.getByRole('button', { name: 'Aumentar Condução', exact: true })).toBeDisabled();
  await navigation.getByRole('button', { name: 'Vantagens', exact: true }).click();
  await chooseClassic(page, 'Dom de Raça', 'Sentidos Aguçados');
  await chooseClassic(page, 'Dom de Augúrio', 'Comunicação com Animais');
  await chooseClassic(page, 'Dom de Tribo', 'Velocidade do Pensamento');
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'pe-na-terra.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(peNaTerra())),
  });
  const nav = page.getByRole('navigation', { name: 'Etapas de criação' });
  await nav.getByRole('button', { name: 'Vantagens' }).click();
  await expect(page.getByRole('button', { name: 'Aumentar Recursos', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Consultar Sentidos Aguçados', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Sistema:');
  await page.keyboard.press('Escape');
  await nav.getByRole('button', { name: 'Bônus', exact: true }).click();
  await expect(page.getByText('Pontos de bônus · 0 de 15 disponíveis')).toBeVisible();
  await nav.getByRole('button', { name: 'Revisão' }).click();
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await expect(page.getByRole('heading', { name: 'Pé-na-Terra' })).toBeVisible();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Abrir ficha Lobisomem.*Pé-na-Terra/ }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF' }).click()]);
  expect(download.suggestedFilename()).toBe('Pe-na-Terra-w2-ficha.pdf');
});
