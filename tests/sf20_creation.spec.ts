import { expect, test } from '@playwright/test';
import { advancement, budget, cards, creation, freeMoves, grant, maneuvers, newFighter, parseFighter, powerCost, styles, unmet } from '../lib/sf20';

const move = (name: string) => maneuvers.find(item => item.name === name)!;

function fixture() {
  return {
    ...newFighter(), name: 'Lia', concept: 'Lutadora de torneio', style: 'Karatê Shotokan',
    attributeOrder: ['Físicos', 'Mentais', 'Sociais'], attributes: { Força: 3, Destreza: 3, Vigor: 1, Raciocínio: 3, Inteligência: 2, Carisma: 3 },
    skillOrder: ['Talentos', 'Perícias', 'Conhecimentos'],
    skills: { Prontidão: 3, Perspicácia: 3, Intimidação: 3, Condução: 3, Liderança: 3, Furtividade: 1, Arena: 3, Investigação: 1 },
    backgrounds: { Sensei: 3, Recursos: 2 }, techniques: { Soco: 3, Chute: 2, Esportes: 2, Foco: 1 },
    bonus: { techniques: { Soco: 1 }, power: { power: 1 }, health: { health: 2 } },
    honor: 2, glory: 1, maneuvers: [move('Jump').id, move('Power Uppercut').id, move('Dragon Punch').id],
    combos: [{ moves: ['jab', move('Dragon Punch').id], dizzy: true }],
    step: 6,
  };
}

test('SF20 indexa o capítulo de poderes e distingue variantes e custos de estilos', () => {
  expect(styles).toHaveLength(27);
  expect(maneuvers).toHaveLength(193);
  expect(new Set(maneuvers.map(item => item.id)).size).toBe(193);
  expect(maneuvers.filter(item => item.name === 'Flight')).toHaveLength(2);
  expect(maneuvers.filter(item => item.name === 'Push')).toHaveLength(2);
  const fighter = fixture();
  expect(powerCost(fighter, move('Dragon Punch'))).toBe(4);
  expect(powerCost({ ...fighter, style: 'Boxe' }, move('Dragon Punch'))).toBeUndefined();
  expect(powerCost({ ...fighter, style: 'Jeet Kune Dô', formerStyle: 'Karatê Shotokan' }, move('Dragon Punch'))).toBe(4);
  expect(unmet(fighter, move('Dragon Punch'), [])).toEqual(['Jump', 'Power Uppercut']);
  expect(unmet(fighter, move('Dragon Punch'), fighter.maneuvers)).toEqual([]);
});

test('SF20 valida os orçamentos, aplica pré-requisitos e calcula as cartas', () => {
  const fighter = fixture();
  expect(creation(fighter)).toMatchObject({ issues: [], powerLeft: 0 });
  const complete = parseFighter({ ...fighter, complete: true });
  const list = cards(complete);
  expect(list.find(card => card.id === 'jab')).toMatchObject({ speed: '6', damage: '7', movement: '2' });
  expect(creation({ ...fighter, maneuvers: fighter.maneuvers.slice(1) }).issues).toContain('Revise a compra de Dragon Punch.');
  expect(() => parseFighter({ ...complete, bonus: { techniques: { Soco: 3 } } })).toThrow();
});

test('SF20 aplica origens, exceções de estilo e compras com XP', () => {
  const fighter = fixture();
  const hybrid = { ...fighter, origin: 'Híbrido Animal' };
  expect(budget(hybrid, 'attributes', 'Físicos', 0)).toBe(9);
  expect(grant(hybrid, 'techniques', 'Esportes')).toBe(1);
  expect(grant({ ...fighter, origin: 'Cibernético' }, 'health', 'health')).toBe(12);
  expect(freeMoves({ ...fighter, style: 'Jiu Jitsu' })).toEqual([move('Throw').id, move('Breakfall').id]);
  const air = maneuvers.find(item => item.name === 'Flight' && item.requirements.includes('Elemental'))!;
  expect(powerCost({ ...fighter, origin: 'Elemental', element: 'Ar', backgrounds: { Elemental: 3 } }, air)).toBe(2);
  expect(powerCost({ ...fighter, origin: 'Elemental', element: 'Terra', backgrounds: { Elemental: 3 } }, air)).toBeUndefined();
  const grantXp = { award: 40, note: 'Torneio' };
  const progressed = advancement({ ...fighter, xp: [grantXp, { category: 'techniques', name: 'Soco' }, { category: 'techniques', name: 'Foco' }, { maneuver: move('Flaming Dragon Punch').id }] });
  expect(progressed.ratings.techniques.Soco).toBe(5);
  expect(progressed.history.map(item => item.points)).toEqual([40, -12, -3, -16]);
});

test('abre Street Fighter na tela inicial e retoma a criação no celular', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 750 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('radio', { name: /Street Fighter RPG — 20 Anos/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Lia SF20');
  await page.getByLabel('Estilo', { exact: true }).selectOption('Karatê Shotokan');
  await page.getByRole('navigation', { name: 'Etapas SF20' }).getByRole('button', { name: 'Manobras e Combos' }).click();
  await page.getByLabel('Buscar manobra').fill('Dragon Punch');
  await expect(page.getByRole('button', { name: 'Comprar Dragon Punch', exact: true })).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Continuar personagem SF20.*Lia SF20/ }).click();
  await expect(page.getByRole('heading', { name: 'Manobras e Combos', exact: true })).toBeVisible();
});

test('finaliza uma ficha SF20, mostra as cartas, compra Técnica com XP e baixa PDF', async ({ page }) => {
  await page.goto('/');
  await page.locator('input[accept=".json"]').setInputFiles({ name: 'lia-sf20.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture())) });
  await page.getByRole('button', { name: 'Finalizar ficha SF20' }).click();
  await page.getByText('Cartas de combate', { exact: true }).click();
  await expect(page.getByRole('heading', { name: /Dragon Punch · p\./ })).toBeVisible();
  await page.getByText('Evolução com XP · 0 disponíveis').click();
  await page.getByLabel('XP recebido').fill('20');
  await page.getByLabel('Origem do XP').fill('Torneio');
  await page.getByRole('button', { name: 'Registrar XP' }).click();
  await page.getByLabel('Característica de XP').selectOption('Soco');
  await page.getByRole('button', { name: 'Comprar com XP' }).click();
  await expect(page.getByText('Evolução com XP · 8 disponíveis')).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Salvar PDF SF20' }).click();
  expect((await download).suggestedFilename()).toBe('Lia-sf20-ficha.pdf');
});

test('SF20 registra equipamento e calcula cartas com a Técnica correspondente', () => {
  const fighter = fixture();
  const armed = { ...fighter, equipment: 'Katana', techniques: { ...fighter.techniques, Chute: 1, Espada: 1 } };
  expect(creation(armed).issues).toEqual([]);
  expect(cards(armed).find(card => card.name === 'Katana · Jab')).toMatchObject({ speed: '7', damage: '7', movement: '2' });
  expect(creation({ ...fighter, equipment: 'Katana' }).issues).toContain('Distribua pelo menos um ponto na Técnica do equipamento escolhido.');
});
