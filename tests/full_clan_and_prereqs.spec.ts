import { expect, test } from '@playwright/test';
import { solarCharms } from '../data/exaltedCharms';
import { fifthEditionAuspice, fifthEditionClan, fifthEditionTribe } from '../data/fifthEditionReferences';
import { newExalted, solarPowerIssue } from '../lib/exalted';
import { meritRequirement, newOtherCharacter } from '../lib/otherClassic';
import { Auspice, Clan, Tribe } from '../types';

test('todos os 16 clãs V5 possuem transcrição completa em PT-BR sem asteriscos', () => {
  for (const clan of Object.values(Clan)) {
    const entry = fifthEditionClan(clan);
    expect(entry, `Clã ausente: ${clan}`).toBeTruthy();
    expect(entry!.whoAre.length).toBeGreaterThan(250);
    expect(entry!.archetypes.length).toBeGreaterThan(150);
    expect(entry!.disciplines.length).toBeGreaterThan(100);
    expect(entry!.bane.length).toBeGreaterThan(100);
    expect(entry!.compulsion.length).toBeGreaterThan(50);
    expect(JSON.stringify(entry)).not.toMatch(/\*/);
  }
});

test('selecionar Ventrue na criação V5 exibe o texto completo do livro, Perdição e Compulsão', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: /Vampiro/i }).first().click();
  const v5Radio = page.getByRole('radio', { name: /5ª edição/i }).first();
  if (await v5Radio.isVisible()) await v5Radio.check();
  const startBtn = page.getByRole('button', { name: 'Começar criação' });
  if (await startBtn.isVisible()) await startBtn.click();

  // Navigate to Natureza step where Clan selection lives
  await page.getByRole('button', { name: /Natureza/i }).first().click();
  await page.getByRole('button', { name: 'Ventrue', exact: true }).click();

  await expect(page.getByText('Quem são (texto completo do livro)')).toBeVisible();
  await expect(page.getByText('Arquétipos do clã')).toBeVisible();
  await expect(page.getByText('Disciplinas do clã')).toBeVisible();

  await page.getByText('Quem são (texto completo do livro)').click();
  await expect(page.getByText(/Aos próprios olhos, apenas o Clã dos Reis/)).toBeVisible();

  await page.getByText('Perdição', { exact: true }).click();
  await expect(page.getByText(/Determinação \+ Percepção/)).toBeVisible();

  await page.getByText('Compulsão', { exact: true }).click();
  await expect(page.getByText(/não pode ser imposta sobrenaturalmente/)).toBeVisible();
});

test('Crônicas das Trevas 2e valida automaticamente pré-requisitos e exclusões de Vantagens', () => {
  const c = newOtherCharacter('darkness2');
  expect(meritRequirement(c, 'Flexibilidade nas Juntas')).toContain('Destreza 3');
  c.attributes.Destreza = 3;
  expect(meritRequirement(c, 'Flexibilidade nas Juntas')).toBeUndefined();

  expect(meritRequirement(c, 'Vontade de Ferro')).toContain('Determinação 4');
  c.attributes.Determinação = 4;
  expect(meritRequirement(c, 'Vontade de Ferro')).toBeUndefined();

  expect(meritRequirement(c, 'Boa Gestão do Tempo')).toContain('Acadêmicos 2 ou Ciência 2');
  c.skills.Ciência = 2;
  expect(meritRequirement(c, 'Boa Gestão do Tempo')).toBeUndefined();

  expect(meritRequirement(c, 'Pele de Aço')).toContain('Vigor 3');
  expect(meritRequirement(c, 'Pele de Aço')).toContain('Artes Marciais 2 ou Briga de Rua 2');
  c.attributes.Vigor = 3;
  c.merits['Artes Marciais'] = 2;
  expect(meritRequirement(c, 'Pele de Aço')).toBeUndefined();

  c.merits.Fama = 1;
  expect(meritRequirement(c, 'Anonimato')).toBe('remover Fama');
  delete c.merits.Fama;
  c.merits.Anonimato = 1;
  expect(meritRequirement(c, 'Fama')).toBe('remover Anonimato');

  expect(meritRequirement(c, 'Ligeiro')).toContain('Esportes 2');
  expect(meritRequirement(c, 'Médium')).toContain('Empatia 2');
  expect(meritRequirement(c, 'Mente de um Louco')).toContain('Empatia 3');
  c.attributes.Destreza = 1;
  expect(meritRequirement(c, 'Reflexos Rápidos')).toContain('Raciocínio 3 ou Destreza 3');
  c.attributes.Raciocínio = 3;
  expect(meritRequirement(c, 'Reflexos Rápidos')).toBeUndefined();
});

test('Exalted 2e possui 232 Encantos completos em PT-BR sem placeholders, asteriscos ou pré-requisitos quebrados', async () => {
  const { exaltedReference } = await import('../data/exaltedReferences');
  const meta2 = (await import('../data/exalted2CharmMeta.json', { with: { type: 'json' } })).default;
  const charms = solarCharms.exalted2;
  expect(charms).toHaveLength(232);
  expect(Object.keys(meta2)).toHaveLength(232);
  const names = new Set(charms.map(item => item.name));
  expect(names.size).toBe(232);
  for (const charm of charms) {
    expect(charm.text, `Placeholder em ${charm.name}`).not.toMatch(/^Exige [^.]+\.$/);
    expect(charm.text, `Asterisco em ${charm.name}`).not.toMatch(/\*/);
    const prereqs = typeof charm.prerequisite === 'string' ? [charm.prerequisite] : charm.prerequisite ?? [];
    for (const prereq of prereqs) {
      expect(names.has(prereq), `Pré-requisito ausente: ${charm.name} -> ${prereq}`).toBe(true);
    }
  }
  const e2 = newExalted('exalted2');
  expect(exaltedReference(e2, 'Não Há Vento')?.text).toContain('Tipo · Suplementar');
  expect(exaltedReference(e2, 'Forma do Herói Solar')?.text).toContain('Estilo do Herói Solar');
  expect(exaltedReference(e2, 'Forma da Serpente')?.text).toContain('Estilo da Serpente');
  expect(exaltedReference(e2, 'Técnica de Moldar o Caos')?.text).toContain('Caos Puro 1');
  expect(exaltedReference(e2, 'Olho do Sol Inconquistado')?.text).toContain('Essência × 2');
  expect(exaltedReference(e2, 'Fluxo de Essência (Armas Brancas)')?.text).toContain('poderes inatos');
  e2.initial.skills['Artes Marciais'] = 4;
  e2.charms.push(
    { name: 'Técnica dos Punhos de Ferro', kind: 'Encanto', skill: 'Artes Marciais', bonus: false },
    { name: 'Soco de Marreta', kind: 'Encanto', skill: 'Artes Marciais', bonus: false },
    { name: 'Técnica da Espiral do Dragão', kind: 'Encanto', skill: 'Artes Marciais', bonus: false },
  );
  expect(solarPowerIssue(e2, { name: 'Forma do Herói Solar', kind: 'Encanto', skill: 'Artes Marciais', bonus: false })).toBe('');
  expect(solarPowerIssue(e2, { name: 'Fluxo de Essência (Artes Marciais)', kind: 'Encanto', skill: 'Artes Marciais', bonus: false })).toContain('Artes Marciais 5');
});

test('Exalted 3e (24) e 2e (18) possuem feitiços com texto em PT-BR, zero asteriscos e link de origem', async () => {
  const { exaltedReference } = await import('../data/exaltedReferences');
  const { solarSorcerySpells, solarSorcerySpells2e } = await import('../data/exaltedSorcery');
  const e3 = newExalted('exalted3');
  const e2 = newExalted('exalted2');
  expect(solarSorcerySpells).toHaveLength(24);
  for (const spell of solarSorcerySpells) {
    const ref = exaltedReference(e3, spell.name);
    expect(ref, `Referência ausente: ${spell.name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto em ${spell.name}`).toBeGreaterThan(250);
    expect(ref!.text, `Sem metadados em ${spell.name}`).toContain('Duração ·');
    expect(ref!.text, `Sem palavras-chave em ${spell.name}`).toContain('Palavras-chave ·');
    expect(ref!.text, `Asterisco em ${spell.name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl em ${spell.name}`).toMatch(/Exalted%203ed%20ingl%C3%AAs#L\d+/);
  }
  expect(solarSorcerySpells2e).toHaveLength(18);
  for (const spell of solarSorcerySpells2e) {
    const ref = exaltedReference(e2, spell.name);
    expect(ref, `Referência 2e ausente: ${spell.name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto 2e em ${spell.name}`).toBeGreaterThan(100);
    expect(ref!.text, `Asterisco 2e em ${spell.name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl 2e em ${spell.name}`).toMatch(/Exalted%202ed%20ingl%C3%AAs#L\d+/);
  }
});

test('Exalted 3e possui os 11 estilos de Artes Marciais completos em PT-BR com link de origem', async () => {
  const { exaltedReference } = await import('../data/exaltedReferences');
  const e3 = newExalted('exalted3');
  const styles = ['Serpente', 'Tigre', 'Ponto Luminoso no Vazio', 'Ceifador Branco', 'Sombra Ébano', 'Grou', 'Rouxinol de Voz Prateada', 'Demônio Justo', 'Garra Negra', 'Cortesã da Pérola Sonhadora', 'Demônio de Aço'];
  for (const style of styles) {
    const ref = exaltedReference(e3, `Artes Marciais · ${style}`);
    expect(ref, `Estilo ausente: ${style}`).toBeTruthy();
    expect(ref!.text.length, `Descrição curta em ${style}`).toBeGreaterThan(300);
    expect(ref!.text, `Asterisco em ${style}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl em ${style}`).toMatch(/Exalted%203ed%20ingl%C3%AAs#L\d+/);
  }
});

test('Werewolf: The Forsaken 2e possui 138 Facetas e Ritos completos em PT-BR com link de origem', async () => {
  const { forsakenPowers } = await import('../lib/forsaken');
  const { forsakenReference } = await import('../data/forsakenReferences');
  expect(forsakenPowers).toHaveLength(138);
  for (const power of forsakenPowers) {
    const ref = forsakenReference('forsaken2', power.name);
    expect(ref, `Referência ausente: ${power.name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto em ${power.name}`).toBeGreaterThan(150);
    expect(ref!.text, `Asterisco em ${power.name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl em ${power.name}`).toMatch(/Werewolf%20the%20Forsaken%202ed.*#L\d+/);
  }
});

test('Lobisomem: Os Destituídos 1e possui 137 Dons e Ritos completos em PT-BR com link de origem', async () => {
  const { firstEditionGiftCatalog, firstEditionRiteCatalog } = await import('../data/forsaken1Powers');
  const { forsakenReference } = await import('../data/forsakenReferences');
  expect(firstEditionGiftCatalog).toHaveLength(110);
  expect(Object.keys(firstEditionRiteCatalog)).toHaveLength(27);
  for (const item of [...firstEditionGiftCatalog.map(g => g.name), ...Object.keys(firstEditionRiteCatalog)]) {
    const ref = forsakenReference('forsaken1', item);
    expect(ref, `Referência 1e ausente: ${item}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto 1e em ${item}`).toBeGreaterThan(140);
    expect(ref!.text, `Asterisco 1e em ${item}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl 1e em ${item}`).toMatch(/Lobisomem%20os%20Destitu%C3%ADdos%201ed.*#L\d+/);
  }
});

test('Demon: The Descent possui 170 poderes completos em PT-BR com link de origem', async () => {
  const { demonCatalog } = await import('../data/demonCatalog');
  const { immortalReference } = await import('../data/immortalReferences');
  expect(demonCatalog).toHaveLength(170);
  for (const power of demonCatalog) {
    const ref = immortalReference('demon', power.name);
    expect(ref, `Referência ausente: ${power.name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto em ${power.name}`).toBeGreaterThan(150);
    expect(ref!.text, `Asterisco em ${power.name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl em ${power.name}`).toMatch(/Demon%20the%20Descent%201ed.*#L\d+/);
  }
});

test('Mummy: The Curse 1e e 2e possuem Afinidades e Elocuções completas em PT-BR com link de origem', async () => {
  const { firstMummySoulPowers, mummySoulAffinities, mummyUtterances } = await import('../data/mummyPowers');
  const { mummyGuilds } = await import('../lib/immortalTemplates');
  const { immortalReference } = await import('../data/immortalReferences');

  for (const name of [...Object.keys(firstMummySoulPowers), 'Glória Sepultada', 'Cetro do Rei-Deus']) {
    const ref = immortalReference('mummy1', name);
    expect(ref, `Afinidade 1e ausente: ${name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto 1e em ${name}`).toBeGreaterThan(150);
    expect(ref!.text, `Asterisco 1e em ${name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl 1e em ${name}`).toMatch(/Mummy%20the%20Curse%201ed.*#L\d+/);
  }
  for (const utt of mummyUtterances.mummy1) {
    const ref = immortalReference('mummy1', utt.name);
    expect(ref, `Elocução 1e ausente: ${utt.name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto elocução 1e em ${utt.name}`).toBeGreaterThan(250);
    expect(ref!.text, `Asterisco elocução 1e em ${utt.name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl elocução 1e em ${utt.name}`).toMatch(/Mummy%20the%20Curse%201ed.*#L\d+/);
  }
  for (const name of Object.values(mummySoulAffinities).flat()) {
    const ref = immortalReference('mummy2', name);
    expect(ref, `Afinidade 2e ausente: ${name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto 2e em ${name}`).toBeGreaterThan(180);
    expect(ref!.text, `Asterisco 2e em ${name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl 2e em ${name}`).toMatch(/Mummy%20the%20Curse%202ed.*#L\d+/);
  }
  for (const guild of Object.values(mummyGuilds)) {
    for (const name of guild.affinities) {
      const ref = immortalReference('mummy2', name);
      expect(ref, `Afinidade de Guilda 2e ausente: ${name}`).toBeTruthy();
      expect(ref!.text.length, `Texto curto Guilda 2e em ${name}`).toBeGreaterThan(250);
      expect(ref!.text, `Asterisco Guilda 2e em ${name}`).not.toMatch(/\*/);
      expect(ref!.sourceUrl, `Sem sourceUrl Guilda 2e em ${name}`).toMatch(/Mummy%20the%20Curse%202ed.*#L\d+/);
    }
  }
  for (const utt of mummyUtterances.mummy2) {
    const ref = immortalReference('mummy2', utt.name);
    expect(ref, `Elocução 2e ausente: ${utt.name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto elocução 2e em ${utt.name}`).toBeGreaterThan(400);
    expect(ref!.text, `Asterisco elocução 2e em ${utt.name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl elocução 2e em ${utt.name}`).toMatch(/Mummy%20the%20Curse%202ed.*#L\d+/);
  }
});

test('Hunter: The Vigil 1e e 2e possuem Dons e Táticas completos em PT-BR com link de origem', async () => {
  const { vigilCatalogEndowments, vigilTactics } = await import('../data/vigilCatalog');
  const { vigilReference } = await import('../data/vigilReferences');

  const orgs2 = ['Força-Tarefa VALKYRIE', 'Malleus Maleficarum', 'A Lucifuge', 'Os Ascendentes', 'Conselho dos Ossos', 'VASCU', 'Grupo Cheiron'];
  for (const org of orgs2) {
    for (const name of vigilCatalogEndowments('vigil2', org)) {
      const ref = vigilReference('vigil2', name);
      expect(ref, `Dom 2e ausente: ${org} / ${name}`).toBeTruthy();
      expect(ref!.text.length, `Texto curto Dom 2e em ${name}`).toBeGreaterThan(220);
      expect(ref!.text, `Asterisco Dom 2e em ${name}`).not.toMatch(/\*/);
      expect(ref!.sourceUrl, `Sem sourceUrl Dom 2e em ${name}`).toMatch(/Hunter%20the%20Vigil%202ed.*#L\d+/);
    }
  }
  for (const name of vigilTactics.vigil2) {
    const ref = vigilReference('vigil2', name);
    expect(ref, `Tática 2e ausente: ${name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto Tática 2e em ${name}`).toBeGreaterThan(400);
    expect(ref!.text, `Asterisco Tática 2e em ${name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl Tática 2e em ${name}`).toMatch(/Hunter%20the%20Vigil%202ed.*#L\d+/);
  }
  const orgs1 = ['Força-Tarefa VALKYRIE', 'Malleus Maleficarum', 'A Lucifuge', 'Os Ascendentes', 'Grupo Cheiron'];
  for (const org of orgs1) {
    for (const name of vigilCatalogEndowments('vigil1', org)) {
      const ref = vigilReference('vigil1', name);
      expect(ref, `Dom 1e ausente: ${org} / ${name}`).toBeTruthy();
      expect(ref!.text.length, `Texto curto Dom 1e em ${name}`).toBeGreaterThan(250);
      expect(ref!.text, `Asterisco Dom 1e em ${name}`).not.toMatch(/\*/);
      expect(ref!.sourceUrl, `Sem sourceUrl Dom 1e em ${name}`).toMatch(/Hunter%20the%20Vigil%201ed.*#L\d+/);
    }
  }
  for (const name of vigilTactics.vigil1) {
    const ref = vigilReference('vigil1', name);
    expect(ref, `Tática 1e ausente: ${name}`).toBeTruthy();
    expect(ref!.text.length, `Texto curto Tática 1e em ${name}`).toBeGreaterThan(400);
    expect(ref!.text, `Asterisco Tática 1e em ${name}`).not.toMatch(/\*/);
    expect(ref!.sourceUrl, `Sem sourceUrl Tática 1e em ${name}`).toMatch(/Hunter%20the%20Vigil%201ed.*#L\d+/);
  }
});

test('todas as 11 tribos e 5 augúrios W5 possuem transcrição completa em PT-BR sem asteriscos', () => {
  for (const tribe of Object.values(Tribe)) {
    const entry = fifthEditionTribe(tribe);
    expect(entry, `Tribo ausente: ${tribe}`).toBeTruthy();
    expect(entry!.whoAre.length).toBeGreaterThan(250);
    expect(entry!.favor.length).toBeGreaterThan(100);
    expect(entry!.bane.length).toBeGreaterThan(100);
    expect(entry!.archetypes.length).toBeGreaterThan(150);
    expect(JSON.stringify(entry)).not.toMatch(/\*/);
  }
  for (const auspice of Object.values(Auspice)) {
    const entry = fifthEditionAuspice(auspice);
    expect(entry, `Augúrio ausente: ${auspice}`).toBeTruthy();
    expect(entry!.text.length).toBeGreaterThan(250);
    expect(entry!.moon.length).toBeGreaterThan(3);
    expect(JSON.stringify(entry)).not.toMatch(/\*/);
  }
});

test('selecionar tribo e augúrio na criação W5 exibe os textos completos do livro', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Lobisomem', exact: true }).click();
  await page.getByRole('radio', { name: 'Lobisomem: O Apocalipse', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();

  await page.getByRole('button', { name: /Natureza/i }).first().click();
  await page.getByRole('button', { name: 'Fúrias Negras', exact: true }).click();
  await expect(page.getByText(/Espírito Patrono: Górgona/)).toBeVisible();
  await page.getByText('Quem são (texto completo do livro)').click();
  await expect(page.getByText(/importância suprema à justiça/)).toBeVisible();

  await page.getByRole('tab', { name: 'Augúrio', exact: true }).click();
  await page.getByRole('button', { name: 'Ragabash', exact: true }).click();
  await expect(page.getByText(/Fase da lua: Lua Nova/)).toBeVisible();
  await page.getByText('Descrição completa do augúrio (livro)').click();
  await expect(page.getByText(/trapaceiros da sociedade Garou/)).toBeVisible();
});

test('Exalted 2e valida iniciações de Feitiçaria, círculos de feitiços e Excelências', () => {
  const c = newExalted('exalted2');
  c.initial.skills.Ocultismo = 4;
  c.initial.skills['Armas Brancas'] = 3;
  const spell1 = { name: 'Morte das Borboletas de Obsidiana', kind: 'Feitiço' as const, skill: 'Ocultismo', bonus: false };
  const spell2 = { name: 'Sangue de Óleo Fervente', kind: 'Feitiço' as const, skill: 'Ocultismo', bonus: false };
  const exc = { name: 'Primeira Excelência (Armas Brancas)', kind: 'Encanto' as const, skill: 'Armas Brancas', bonus: false };
  const mastery = { name: 'Maestria Infinita (Armas Brancas)', kind: 'Encanto' as const, skill: 'Armas Brancas', bonus: false };

  expect(solarPowerIssue(c, exc)).toBe('');
  expect(solarPowerIssue(c, mastery)).toContain('Armas Brancas 4');
  expect(solarPowerIssue(c, spell1)).toContain('iniciação');

  c.charms.push({ name: 'Feitiçaria do Círculo Terrestre', kind: 'Encanto', skill: 'Ocultismo', bonus: false });
  expect(solarPowerIssue(c, spell1)).toBe('');
  expect(solarPowerIssue(c, spell2)).toContain('Círculo Celestial');
  expect(solarPowerIssue(c, { name: 'Feitiçaria do Círculo Celestial', kind: 'Encanto', skill: 'Ocultismo', bonus: false })).toContain('Essência 4');
  c.bonus.secondary.Essência = 2;
  expect(solarPowerIssue(c, { name: 'Feitiçaria do Círculo Celestial', kind: 'Encanto', skill: 'Ocultismo', bonus: false })).toBe('');
  c.charms.push({ name: 'Feitiçaria do Círculo Celestial', kind: 'Encanto', skill: 'Ocultismo', bonus: false });
  expect(solarPowerIssue(c, spell2)).toBe('');
});

test('W5 Wyrmtide possui 8 Dons, 6 Talismãs e 3 Loresheets em PT-BR acessíveis na criação e na consulta', async ({ page }) => {
  const { W5_WYRMTIDE_GIFTS, W5_WYRMTIDE_LORESHEETS, W5_WYRMTIDE_TALISMANS } = await import('../data/w5Wyrmtide');
  expect(W5_WYRMTIDE_GIFTS).toHaveLength(8);
  expect(W5_WYRMTIDE_TALISMANS).toHaveLength(6);
  expect(W5_WYRMTIDE_LORESHEETS).toHaveLength(3);
  for (const sheet of W5_WYRMTIDE_LORESHEETS) {
    expect(sheet.levels.map(lv => lv.level)).toEqual([1, 2, 3, 4, 5]);
  }
  expect(JSON.stringify({ W5_WYRMTIDE_GIFTS, W5_WYRMTIDE_TALISMANS, W5_WYRMTIDE_LORESHEETS })).not.toMatch(/\*/);

  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Lobisomem', exact: true }).click();
  await page.getByRole('radio', { name: 'Lobisomem: O Apocalipse', exact: true }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByRole('button', { name: /Poderes/ }).click();

  await page.getByText(/Wyrmtide — Suplemento/).click();
  await expect(page.getByText('Rasgar a Pele (Nativo · Renome 1)')).toBeVisible();
  await expect(page.getByText(/Martelo do Rei Brennus/)).toBeVisible();
  await expect(page.getByText('Zelador de Banes', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Consultar regras' }).click();
  await page.getByLabel('Categoria da consulta').selectOption('wyrmtide');
  await page.getByLabel('Buscar na consulta').fill('Zhyzhak');
  await expect(page.getByText(/Ficha de Conhecimento · Zhyzhak/)).toBeVisible();
});

test('Exalted 3e possui 854/854 metadados PT-BR e 100% dos Encantos com efeito completo (769 overrides)', async () => {
  const { exaltedReference, solarMerits } = await import('../data/exaltedReferences');
  const { solarCharms } = await import('../data/exaltedCharms');
  const meta = (await import('../data/exalted3CharmMeta.json', { with: { type: 'json' } })).default;
  const texts = (await import('../data/exalted3CharmTexts.json', { with: { type: 'json' } })).default;
  expect(Object.keys(meta)).toHaveLength(854);
  expect(Object.keys(texts)).toHaveLength(769);
  const shortWithoutOverride = solarCharms.exalted3.filter(c => !(c.name in texts) && c.text.trim().length < 80);
  expect(shortWithoutOverride).toHaveLength(0);
  for (const name of Object.keys(texts)) {
    expect(texts[name as keyof typeof texts]).not.toMatch(/\*/);
  }
  const e3 = newExalted('exalted3');
  const ref3 = exaltedReference(e3, 'Método do Trabalhador Incansável');
  expect(ref3?.text).toContain('Tipo · Permanente');
  expect(ref3?.text).toContain('Duração · Permanente');
  expect(ref3?.text).toContain('Palavras-chave · Nenhuma');
  expect(ref3?.sourceUrl).toMatch(/Exalted%203ed%20ingl%C3%AAs#L\d+$/);

  expect(exaltedReference(e3, 'Técnica de Devorar Fantasmas')?.text).toContain('dano agravado contra espíritos');
  expect(exaltedReference(e3, 'Golpe Excelente')?.text).toContain('+1 sucesso automático');
  expect(exaltedReference(e3, 'Esquiva das Sete Sombras')?.text).toContain('desvia perfeitamente');
  expect(exaltedReference(e3, 'Placas Solares Gloriosas')?.text).toContain('+11 absorção');
  expect(exaltedReference(e3, 'Martelo do Trovão Celestial')?.text).toContain('derruba o alvo');
  expect(exaltedReference(e3, 'Chacram Solar Flamejante')?.text).toContain('criaturas noturnas');
  expect(exaltedReference(e3, 'Previsão do Visionário da Batalha')?.text).toContain('dois estratagemas');
  expect(exaltedReference(e3, 'Forma do Tigre')?.text).toContain('ataques de desgaste');
  expect(exaltedReference(e3, 'Técnica da Flecha Fantasma')?.text).toContain('flechas físicas');
  expect(exaltedReference(e3, 'Técnica de Moldar a Wyld')?.text).toContain('Wyld Profundo');
  expect(exaltedReference(e3, 'Represália da Alma')?.text).toContain('impede a morte');
  expect(exaltedReference(e3, 'Luvas de Anima Nula')?.text).toContain('Garra Infalível de Raiton');
  expect(exaltedReference(e3, 'Ação que Confere Ordem')?.text).toContain('baluarte da Criação');
  expect(exaltedReference(e3, 'Bênção das Profundezas Negras')?.text).toContain('nunca morre submerso');
  expect(exaltedReference(e3, 'Técnicas do Cavaleiro Mestre')?.text).toContain('três técnicas equestres');
  expect(exaltedReference(e3, 'Disciplina de Retecer Memórias')?.text).toContain('narrativa tão plausível');
  expect(exaltedReference(e3, 'Poder Marcante que Sustenta a Alma')?.text).toContain('Força de Vontade');
  expect(exaltedReference(e3, 'Fuzilaria que Varre o Convés')?.text).toContain('manobra de bordada');
  expect(exaltedReference(e3, 'Método do Fascínio Inquebrável')?.text).toContain('impede os ouvintes');
  expect(exaltedReference(e3, 'Presença Radiante Majestosa')?.text).toContain('Força de Vontade temporária');
  expect(exaltedReference(e3, 'Técnica do Milagre da Morsa')?.text).toContain('Artefato de 2 pontos');

  const e2 = newExalted('exalted2');
  const spellRef2 = exaltedReference(e2, 'Morte das Borboletas de Obsidiana');
  expect(spellRef2?.text).toContain('Círculo Terrestre');
  expect(spellRef2?.text).toContain('borboletas de obsidiana');

  expect(solarMerits['Reflexos Rápidos'].text).toContain('Exige Raciocínio 3');
  expect(solarMerits['Tolerância à Dor'].text).toContain('Exige Resistência 4');
  expect(solarMerits['Artista Marcial'].text).toContain('Exige Briga 1');
});

test('poderes expandidos V5 (34/34), rituais/cerimônias de suplementos (14/14) e ancião do Sabá (13/13) estão completos sem stubs ou asteriscos', async () => {
  const { NECROMANTIC_POWERS, ADDITIONAL_FORMULAE, SUPPLEMENT_DISCIPLINE_POWERS } = await import('../data/expandedPowers');
  const { BLOOD_RITUALS } = await import('../data/bloodRituals');
  const { OBLIVION_CEREMONIES } = await import('../data/oblivionCeremonies');
  const { v5RitualReference } = await import('../data/v5RitualReference');
  const { sabbatElderPowerNames, sabbatElderReference } = await import('../data/sabbatElderPowers');

  const supplementDisc = Object.values(SUPPLEMENT_DISCIPLINE_POWERS).flat();
  const v5Powers = [...NECROMANTIC_POWERS, ...ADDITIONAL_FORMULAE, ...supplementDisc];
  expect(NECROMANTIC_POWERS).toHaveLength(9);
  expect(ADDITIONAL_FORMULAE).toHaveLength(14);
  expect(supplementDisc).toHaveLength(11);
  expect(v5Powers).toHaveLength(34);
  for (const p of v5Powers) {
    expect(p.description.length, p.name).toBeGreaterThanOrEqual(80);
    expect(p.system.length, p.name).toBeGreaterThanOrEqual(150);
    expect(p.description + p.system, p.name).not.toMatch(/Confira custo|Consulte ingredientes|\*/i);
  }

  const newRitualIds = [
    'v5-cam-ishtars-touch',
    'v5-fol-unseen-underground',
    'v5-ltsrr-letter-ward',
    'v5-ltsrr-bloody-message',
    'v5-ltsrr-herd-ward',
    'v5-ltsrr-herd-ward-3',
    'v5-ltsrr-sleep-of-judas',
    'v5-sabbat-beelzebeatit',
    'v5-sabbat-communal-vigor',
    'v5-sabbat-galvanic-ruination',
    'v5-sabbat-simulacrum-gate',
  ];
  const newCeremonyIds = [
    'v5-ceremony-blinding-alloy-eye',
    'v5-ceremony-harrowhaunt',
    'v5-ceremony-befoul-vessel',
  ];
  for (const id of newRitualIds) {
    expect(BLOOD_RITUALS.some(r => r.id === id), id).toBe(true);
    const ref = v5RitualReference(id, 'pt');
    expect(ref, id).toBeTruthy();
    expect(ref!.text.length, id).toBeGreaterThanOrEqual(180);
    expect(ref!.text, id).not.toMatch(/\*/);
    expect(ref!.sourceUrl, id).toMatch(/docs\/.*#L\d+$/);
  }
  for (const id of newCeremonyIds) {
    expect(OBLIVION_CEREMONIES.some(c => c.id === id), id).toBe(true);
    const ref = v5RitualReference(id, 'pt');
    expect(ref, id).toBeTruthy();
    expect(ref!.text.length, id).toBeGreaterThanOrEqual(180);
    expect(ref!.text, id).not.toMatch(/\*/);
    expect(ref!.sourceUrl, id).toMatch(/docs\/Vampire5edSabat#L\d+$/);
  }

  const elderNames = [
    ...sabbatElderPowerNames('Demência', 6),
    ...sabbatElderPowerNames('Demência', 7),
    ...sabbatElderPowerNames('Demência', 9),
    ...sabbatElderPowerNames('Tenebrosidade', 6),
    ...sabbatElderPowerNames('Tenebrosidade', 7),
    ...sabbatElderPowerNames('Vicissitude', 6),
    ...sabbatElderPowerNames('Vicissitude', 8),
    ...sabbatElderPowerNames('Vicissitude', 10),
  ];
  expect(elderNames).toHaveLength(13);
  for (const name of elderNames) {
    const ref = sabbatElderReference(name);
    expect(ref, name).toBeTruthy();
    expect(ref!.text.length, name).toBeGreaterThanOrEqual(180);
    expect(ref!.text, name).not.toMatch(/\*/);
    expect(ref!.sourceUrl, name).toMatch(/O%20Guia%20do%20Jogadr.*#L\d+$/);
  }
});

