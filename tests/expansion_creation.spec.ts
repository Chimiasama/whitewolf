import { expect, test } from '@playwright/test';
import { expansionEditions, expansionTitles } from '../lib/expansionEditions';
import {
  affiliationOptions, chronicleEdition, expansionAttributes, expansionBook, loadExpansionBook, expansionBudgets,
  expansionDerived, expansionIssues, expansionSkills, expansionSpecialties, lineageOptions, natureOptions, newExpansion, parseExpansion,
  powerProblem, primaryPath, expansionMerits,
} from '../lib/expansions';

test.beforeAll(async () => { await Promise.all(expansionEditions.map(loadExpansionBook)); });

function character(edition: typeof expansionEditions[number]) {
  const c = newExpansion(edition);
  c.name = 'Ana';
  c.concept = 'Pesquisadora';
  c.lineage = lineageOptions(edition)[0] ?? '';
  c.affiliation = affiliationOptions(edition)[0] ?? '';
  c.nature = natureOptions(edition)[0];
  c.demeanor = natureOptions(edition, true)[0];
  const budgets = expansionBudgets(edition);
  for (const group of ['attributes', 'skills'] as const) {
    const groups = group === 'attributes' ? expansionAttributes(edition) : expansionSkills(edition);
    c.order[group].forEach((category, index) => {
      let remaining = budgets[group][index];
      for (const name of groups[category]) {
        if (!remaining) break;
        c[group][name] = Math.min(remaining, 3);
        remaining -= c[group][name];
      }
    });
  }
  c.advantages = { Aliados: 3, Contatos: chronicleEdition(edition) ? 4 : 2 };
  if (chronicleEdition(edition)) {
    const skill = Object.keys(c.skills)[0];
    c.specialties = ['Pesquisa de campo', 'Análise forense', 'Arquivos'].map(name => ({ skill, name }));
  }

  const book = expansionBook(edition);
  if (edition === 'hunted1') {
    c.motivation = 'Proteger sua família';
    c.method = 'Investigação';
    c.powers = { Consciência:3, Autocontrole:3, Coragem:1 };
  } else if (edition === 'awakening1') {
    c.powers = { Sorte:2, Tempo:2, Espaço:1, Mente:1 };
    c.selected = book.powers.filter(power => ['Sorte','Tempo'].includes(power.group) && power.level === 1).slice(0,6).map(power => power.id);
  } else if (edition === 'hunter1') {
    c.powers = { Zelo: 3 };
    c.selected = book.powers.filter(p => p.group === 'Defesa' && !p.optional && p.level <= 2).map(p => p.id);
  } else if (edition === 'daFae') {
    c.powers = { Aurora: 2 };
    c.echoes = ['O ferro me fere.'];
    c.minorAspects = ['Olhos brilhantes', 'Voz melodiosa'];
  } else if (edition === 'lost1') {
    c.variant = 'Dorso Largo';
    c.selected = book.powers.filter(p => p.group === 'Fumaça').map(p => p.id);
  } else if (edition === 'promethean1') {
    c.affiliation = 'Ferrum';
    c.selected = book.powers.filter(p => p.level === 1 && ['Corporeum', 'Alquimicus'].includes(p.group)).slice(1).map(p => p.id);
  } else {
    c.variant = 'Medalhão';
    c.powers = { Ossário: 3 };
    c.keys = ['Paixão', 'Quietude'];
    c.selected = book.powers.filter(p => p.level === 1).slice(0, 3).map(p => p.id);
  }
  return c;
}

for (const edition of expansionEditions) {
  test(`cria e reabre uma ficha válida de ${expansionTitles[edition]}`, () => {
    const c = character(edition);
    const book = expansionBook(edition);
    expect(expansionIssues(c)).toEqual([]);
    expect(parseExpansion({ ...c, complete: true })).toMatchObject({ edition, complete: true });
    for (const power of book.powers) {
      expect(book.refs[power.id]?.text.length, power.id).toBeGreaterThan(20);
    }
  });
}

test('aplica os efeitos iniciais dos modelos e recalcula as bênçãos ao trocar de kith', () => {
  const lost = character('lost1');
  lost.advantages = { 'Pés Ligeiros': 2 };
  lost.beastSpecialty = 'Lobos';
  const speed = expansionDerived(lost).Deslocamento;
  lost.variant = 'Corredor Veloz';
  expect(expansionDerived(lost).Deslocamento).toBe(speed + 2);
  expect(expansionSpecialties(lost)).toContainEqual({ skill: 'Empatia com Animais', name: 'Lobos' });
  expect(lost.specialties).toHaveLength(3);

  lost.lineage = 'Noturnos';
  lost.variant = 'Mão de Navalha';
  expect(expansionDerived(lost).Deslocamento).toBe(speed);
  expect(expansionSpecialties(lost).slice(3)).toEqual([{ skill: 'Armamento', name: 'Facas' }]);
  lost.lineage = 'Sábios';
  lost.variant = 'Soldado';
  expect(expansionSpecialties(lost).slice(3)).toEqual([{ skill: 'Armamento', name: 'Armas com lâmina (não cumulativa)' }]);

  const oldDraft = newExpansion('lost1');
  const { beastSpecialty: _unused, ...legacy } = oldDraft;
  expect(parseExpansion(legacy).beastSpecialty).toBe('');

  const geist = character('geist1');
  geist.reserves = { Psique: 2 };
  geist.advantages = { 'Assombração · Resíduos': 2 };
  expect(expansionDerived(geist)).toMatchObject({ Psique: 3, Sinergia: 7, 'Plasma inicial': 8 });

  const promethean = character('promethean1');
  expect(expansionDerived(promethean)).toMatchObject({ Azoth: 1, Humanidade: 7, 'Pyros inicial': 7 });
});

test('aplica as restrições de aquisição específicas e identifica a origem dos Limiares', () => {
  const hunter = newExpansion('hunter1');
  hunter.lineage = 'Defensor';
  hunter.powers = { Zelo: 3 };
  const secondary = expansionBook('hunter1').powers.find(p => p.group === 'Vingança' && p.level === 1 && !p.optional)!;
  expect(powerProblem(hunter, secondary, [])).toContain('Caminho Primário');
  hunter.lineage = 'Desgarrado';
  hunter.optional = true;
  expect(expansionSkills('hunter1',true).Perícias).toContain('Armadilhas');
  expect(expansionMerits(hunter)).toHaveProperty('Companheiro Animal');
  expect(natureOptions('hunter1',false,true)).toContain('Vigilante');
  expect(primaryPath(hunter)).toBe('Desviante');
  const alternate = expansionBook('hunter1').powers.find(p => p.group === 'Desviante' && p.level === 1)!;
  expect(expansionBook('hunter1').refs[alternate.id].book).toContain('Companheiro');
  expect(powerProblem({ ...hunter, optional: false }, alternate, [])).toContain('Companheiro');
  const lost = newExpansion('lost1');
  const higher = expansionBook('lost1').powers.find(p => p.group === 'Fumaça' && p.level === 2)!;
  expect(powerProblem(lost, higher, [])).toContain('cláusula anterior');
});

test('exibe os novos jogos nas gavetas e abre a consulta pelo nome da opção', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Caçador', exact: true }).click();
  await page.getByRole('radio', { name: expansionTitles.hunter1 }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: 'Credo', exact: true }).click();
  await page.getByRole('button', { name: /Consultar Defensor/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Defensor');
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem' }).click();
  await page.getByRole('button', { name: 'Changeling', exact: true }).click();
  await expect(page.getByRole('radio', { name: expansionTitles.daFae })).toBeVisible();
  await page.getByRole('button', { name: 'Crônicas das Trevas', exact: true }).click();
  for (const edition of ['lost1', 'promethean1', 'geist1'] as const) {
    await expect(page.getByRole('radio', { name: expansionTitles[edition] })).toBeVisible();
  }
});


test('mostra as bênçãos de Os Perdidos na ficha e exporta o modelo', async ({ page }) => {
  const c = { ...character('lost1'), variant: 'Corredor Veloz', beastSpecialty: 'Lobos', step: 5 };
  const speed = expansionDerived({ ...c, variant: 'Dorso Largo' }).Deslocamento;
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'perdido.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
  });
  await expect(page.locator('.classic-sheet-identity > div').filter({ has: page.getByText('Deslocamento', { exact: true }) }).getByText(String(speed + 2), { exact: true })).toBeVisible();
  await expect(page.locator('em').filter({ hasText: /^Lobos$/ })).toBeVisible();
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF' }).click()]);
  expect(file.suggestedFilename()).toMatch(/lost1-ficha\.pdf$/);
});

test('importa a criação de Prometeu, finaliza e exporta o PDF', async ({ page }) => {
  await page.goto('/');
  const c = { ...character('promethean1'), step: 5 };
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'prometeu.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)),
  });
  await expect(page.getByRole('heading', { name: expansionTitles.promethean1 })).toBeVisible();
  await page.getByRole('button', { name: 'Finalizar ficha' }).click();
  await expect(page.getByRole('button', { name: 'Editar criação' })).toBeVisible();
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar PDF' }).click()]);
  expect(file.suggestedFilename()).toMatch(/promethean1-ficha\.pdf$/);
});

test('preserva Chaves, protege o rascunho e reúne fichas salvas na biblioteca', async ({ page }) => {
  await page.setViewportSize({width:360,height:800});
  await page.goto('/');
  await page.getByRole('button', {name:'Criar personagem'}).click();
  await page.getByRole('button', {name:'Crônicas das Trevas',exact:true}).click();
  await page.getByRole('radio', {name:expansionTitles.geist1}).check();
  await page.getByRole('button', {name:'Começar criação'}).click();
  const navigation = page.getByRole('navigation', {name:'Etapas de criação'});
  async function selectThreshold() {
    await page.getByRole('button', {name:'Limiar',exact:true}).click();
    await page.getByRole('button', {name:'Destroçados',exact:true}).click();
  }
  await page.getByLabel('Nome', {exact:true}).fill('Lia');
  await expect(page.getByRole('button', {name:'Limiar',exact:true})).toHaveCount(0);
  await navigation.getByRole('button', {name:'Modelo e Vantagens',exact:true}).click();
  await selectThreshold();
  await page.getByText('Chaves · 0/2',{exact:true}).click();
  await page.getByRole('checkbox', {name:/Paixão/}).check();
  await page.getByRole('checkbox', {name:/Quietude/}).check();
  await navigation.getByRole('button',{name:'Conceito',exact:true}).click();
  await expect(page.getByRole('button', {name:'Limiar',exact:true})).toHaveCount(0);
  await navigation.getByRole('button', {name:'Modelo e Vantagens',exact:true}).click();
  await selectThreshold();
  await page.getByText('Chaves · 2/2',{exact:true}).click();
  await expect(page.getByRole('checkbox', {name:/Paixão/})).toBeChecked();
  await expect(page.getByRole('checkbox', {name:/Quietude/})).toBeChecked();

  await page.getByText('Méritos · 0/7',{exact:true}).click();
  const help = await page.getByRole('button',{name:'Consultar Bom Senso',exact:true}).boundingBox();
  expect(help?.width).toBeGreaterThanOrEqual(24);
  expect(help?.width).toBeLessThan(44);
  await page.getByRole('button',{name:'Voltar à tela inicial'}).click();
  await page.getByRole('button',{name:'Abrir personagens salvos'}).click();
  const library = page.getByRole('dialog');
  await library.getByLabel('Estado').selectOption('draft');
  await page.setViewportSize({ width: 320, height: 800 });
  const saved = library.getByRole('button', { name: /Continuar personagem.*Geist.*Lia/ });
  await expect(saved.locator('strong')).toHaveText('Geist 1ed');
  await expect(saved).toHaveText('Geist 1edLia');
  const remove = library.getByRole('button', { name: /Excluir ficha.*Geist.*Lia/ });
  await expect(remove).toHaveCSS('white-space', 'nowrap');
  await expect(remove).toHaveCSS('font-size', '12.8px');
  await library.getByRole('button',{name:/Continuar personagem.*Geist.*Lia/}).click();
  await navigation.getByRole('button',{name:'Conceito',exact:true}).click();
  await page.evaluate(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Armazenamento cheio','QuotaExceededError'); };
  });
  await page.getByLabel('Nome',{exact:true}).fill('Lia sem salvar');
  await page.getByRole('button',{name:'Voltar à tela inicial'}).click();
  await page.getByRole('dialog',{name:'Rascunho sem salvar'}).getByRole('button',{name:'Continuar editando'}).click();
  await expect(page.getByLabel('Nome',{exact:true})).toHaveValue('Lia sem salvar');
});
