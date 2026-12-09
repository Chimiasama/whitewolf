import { expect, test } from '@playwright/test';
import { canChooseInitiated, newWraith, parseWraith, wraithBooks, wraithIssues, wraithKnownArts, wraithPathos, wraithReference, wraithXp } from '../lib/wraith';
import { wraithEditions, wraithTitles } from '../lib/wraithEditions';

function character(edition: typeof wraithEditions[number]) {
  const c = newWraith(edition);
  c.name = 'Ana das Sombras';
  c.concept = 'Bibliotecária';
  c.nature = 'Arquiteto';
  c.demeanor = 'Visionário';
  c.attributes = { Força: 3, Destreza: 3, Vigor: 1, Carisma: 2, Manipulação: 2, Aparência: 1, Percepção: 1, Inteligência: 1, Raciocínio: 1 };
  const [talents, skills, knowledge] = Object.values(wraithBooks[edition].skills);
  c.skills = Object.fromEntries([
    ...talents.slice(0, 5).map((name, i) => [name, i === 4 ? 1 : 3]),
    ...skills.slice(0, 3).map(name => [name, 3]),
    ...knowledge.slice(0, 2).map((name, i) => [name, 3 - i]),
  ]);
  c.arcs = { Argos: 3, Habitar: 2 };
  c.backgrounds = { Status: 4, Memoriam: 3 };
  c.passions = ['Proteger minha irmã', 'Encontrar o culpado'].map(text => ({ text, emotion: 'Amor', points: 5, bonus: 0 }));
  c.fetters = ['Biblioteca', 'Relógio'].map(text => ({ text, emotion: '', points: 5, bonus: 0 }));
  c.step = 6;
  return c;
}

test('cada edição tem catálogo próprio e consultas nos trechos do respectivo livro em português', () => {
  expect(wraithBooks.wr1.skills.Talentos).toContain('Sensitividade');
  expect(wraithBooks.wr2.skills.Talentos).toContain('Consciência');
  expect(wraithBooks.wr20.skills.Talentos).not.toContain('Esquiva');
  expect(wraithBooks.wr20.arcanoi.map(arc => arc.name)).toContain('Mnemosine');
  expect(wraithBooks.wr2.arcanoi.map(arc => arc.name)).not.toContain('Mnemosine');
  for (const edition of wraithEditions) {
    const c = character(edition);
    expect(wraithIssues(c)).toEqual([]);
    expect(wraithPathos(c)).toBe(8);
    expect(wraithReference(edition, 'Argos')?.text.length).toBeGreaterThan(200);
    for (const arc of wraithBooks[edition].arcanoi) {
      expect(arc.arts).toHaveLength(edition === 'wr20' ? 10 : 5);
      for (const art of arc.arts) {
        const entry = wraithReference(edition, art.ref);
        expect(entry?.text.length, art.ref).toBeGreaterThan(100);
        expect(entry?.language).toBe('pt-BR');
      }
    }
    c.complete = true;
    expect(parseWraith(c)).toMatchObject({ edition, complete: true });
  }
});

test('preserva os custos de aprendizado básico da 2ª edição e a escolha de artes iniciadas da WR20', () => {
  const second = character('wr2');
  second.bonus = { basic: { Castigar: 1 } };
  second.xp = [{ award: 10, note: 'Sessão' }, { group: 'arcs', name: 'Castigar' }];
  expect(wraithXp(second).balance).toBe(7);
  expect(wraithXp(second).rating.arcs.Castigar).toBe(1);
  const anniversary = character('wr20');
  anniversary.guildStatus = { Arautos: 4 };
  expect(canChooseInitiated(anniversary, 'Habitar', 2)).toBe(true);
  expect(canChooseInitiated(anniversary, 'Habitar', 3)).toBe(false);
  anniversary.initiated = ['Argos · Envolver'];
  expect(wraithKnownArts(anniversary).map(art => art.name)).toContain('Envolver');
  expect(wraithKnownArts(anniversary).map(art => art.name)).not.toContain('Visão do Clima');
  const initiated = wraithBooks.wr20.arcanoi[0].arts.find(art => art.initiated && art.level === 4)!;
  anniversary.xp = [{ award: 20, note: 'Sessão' }, { group: 'arcs', name: 'Argos', initiated: initiated.ref }];
  expect(wraithKnownArts(anniversary)).toContainEqual(initiated);
  expect(wraithXp(anniversary).balance).toBe(11);
});

test('abre as três edições, consulta a referência, finaliza, exporta e reabre a ficha', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Aparição', exact: true }).click();
  for (const title of Object.values(wraithTitles)) await expect(page.getByRole('radio', { name: title, exact: true })).toBeVisible();
  await page.getByRole('radio', { name: wraithTitles.wr1, exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await expect(page.getByRole('heading', { name: wraithTitles.wr1 })).toBeVisible();
  await page.getByRole('button', { name: 'Natureza', exact: true }).click();
  await page.getByRole('button', { name: 'Consultar Arquiteto', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Aparição O Limbo 1ed ptbr');
  await page.keyboard.press('Escape');
  await page.getByRole('navigation', { name: 'Etapas de criação' }).getByRole('button', { name: 'Habilidades', exact: true }).click();
  const increase = page.getByRole('button', { name: 'Aumentar Sensitividade', exact: true });
  for (let point = 0; point < 3; point++) await increase.click();
  await expect(increase).toBeDisabled();
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  const c = character('wr20');
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'ana.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
  });
  await expect(page.getByRole('heading', { name: wraithTitles.wr20 })).toBeVisible();
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await expect(page.getByRole('heading', { name: 'Ana das Sombras', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Consultar Argos · Visão do Clima', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Aparição o Limbo 20 anos ptbr');
  await page.keyboard.press('Escape');
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF' }).click()]);
  expect(file.suggestedFilename()).toMatch(/wr20-ficha\.pdf$/);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Abrir ficha Aparição.*20º Aniversário.*Ana das Sombras/ }).click();
  await expect(page.getByRole('heading', { name: 'Ana das Sombras', exact: true })).toBeVisible();
});
