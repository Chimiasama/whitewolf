import { solarHorsemanTechniques } from '../data/exaltedCharms';
import { expect, test } from '@playwright/test';
import { generateClassicNpc } from '../lib/classicNpc';
import { newExalted, parseExalted, solarBonus, solarIssues, solarPowerIssue, solarSecondary, solarWounds } from '../lib/exalted';

test('as edições derivam suas reservas e os custos de forma independente', () => {
  const second = newExalted('exalted2');
  second.initial.virtues = { Valor: 3, Convicção: 2 };
  second.bonus.secondary.Essência = 2;
  expect(solarSecondary(second)).toMatchObject({ essence: 4, willpower: 7, personal: 19, peripheral: 44 });
  expect(solarBonus(second)).toBe(14);
  const third = newExalted('exalted3');
  third.bonus.attributes.Percepção = 1;
  third.bonus.secondary['Força de Vontade'] = 1;
  expect(solarSecondary(third)).toMatchObject({ essence: 1, willpower: 6, personal: 13, peripheral: 33 });
  expect(solarBonus(third)).toBe(5);
  third.initial.advantages.Gigante = 4;
  third.initial.attributes.Vigor = 4;
  third.charms.push({ name: 'Técnica do Corpo de Boi', skill: 'Resistência', kind: 'Encanto', bonus: false });
  expect(solarWounds(third)).toHaveLength(11);
});

test('o NPC Solar mantém prioridades de sua edição e marca o que falta revisar', async () => {
  const raw = await generateClassicNpc('exalted3', 'Erudito da Primeira Era', 'neonate', 'pt');
  const c = parseExalted(raw, 'exalted3');
  expect(c.caste).toBe('Crepúsculo');
  expect(c.supernal).toBe('Ocultismo');
  expect(c.initial.skills.Ocultismo).toBe(3);
  expect(solarIssues(c)).toEqual(['Selecione quinze poderes iniciais.']);
});

test('abre Exalted pelas gavetas, guarda o rascunho e exporta a ficha', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Criar personagem', exact: true }).click();
  await page.getByRole('button', { name: 'Exalted', exact: true }).click();
  await page.getByRole('radio', { name: /Exalted — 3ª edição/ }).check();
  await page.getByRole('button', { name: 'Começar criação' }).click();
  await page.getByLabel('Nome do personagem').fill('Lótus de Bronze');
  await page.getByLabel('Casta Solar').selectOption('Crepúsculo');
  await page.getByRole('button', { name: /Consultar Crepúsculo/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Dureza 5');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Revisão', exact: false }).first().click();
  await expect(page.getByText('Lótus de Bronze', { exact: true })).toBeVisible();
  const pdf = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exportar PDF' }).click();
  expect((await pdf).suggestedFilename()).toMatch(/\.pdf$/);
  await page.getByRole('button', { name: 'Voltar à tela inicial' }).click();
  await page.getByRole('button', { name: /Continuar personagem Exalted — 3ª edição Lótus de Bronze/ }).click();
  await expect(page.getByText('Lótus de Bronze', { exact: true })).toBeVisible();
});

test('Exalted 3ª exige o estilo correto e os dois Encantos anteriores da Forma da Serpente', () => {
  const c = newExalted('exalted3');
  c.skillTracks = ['Artes Marciais · Serpente', 'Artes Marciais · Tigre'];
  c.initial.skills = { Briga: 1, 'Artes Marciais · Serpente': 4, 'Artes Marciais · Tigre': 4 };
  c.initial.advantages['Artista Marcial'] = 4;
  const form = { name: 'Forma da Serpente', kind: 'Encanto' as const, skill: 'Artes Marciais · Serpente', bonus: false };
  c.charms = [{ ...form, name: 'Esquiva da Serpente' }];
  expect(solarPowerIssue(c, form)).toContain('Técnica da Cobra Atacante');
  c.charms.push({ ...form, name: 'Técnica da Cobra Atacante' });
  expect(solarPowerIssue(c, form)).toBe('');
  expect(solarPowerIssue(c, { ...form, skill: 'Artes Marciais · Tigre' })).toContain('estilo Serpente');
});

test('Exalted 3ª guarda o feitiço de controle gratuito e exige Essência real nos círculos superiores', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Ocultismo = 5;
  c.supernal = 'Ocultismo';
  const terrestrial = { name: 'Feitiçaria do Círculo Terrestre', kind: 'Encanto' as const, skill: 'Ocultismo', bonus: false };
  const spell = { name: 'Mensageiro Infalível', kind: 'Feitiço' as const, skill: 'Ocultismo', bonus: true };
  expect(solarPowerIssue(c, spell)).toContain('iniciação');
  c.charms = [terrestrial];
  c.sorcery.Terrestre = { spell: spell.name, ritual: 'Pacto com Mara' };
  const restored = parseExalted(JSON.parse(JSON.stringify(c)), 'exalted3');
  expect(restored.sorcery).toEqual(c.sorcery);
  expect(solarBonus(restored)).toBe(0);
  expect(solarPowerIssue(restored, spell)).toContain('controle gratuito');
  expect(solarPowerIssue(restored, { ...terrestrial, name: 'Feitiçaria do Círculo Celestial' })).toContain('Essência 3');
});

test('Prontidão aceita duas técnicas sensoriais distintas para liberar Olho Desperto', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Prontidão = 4;
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Prontidão', bonus: false });
  const eye = charm('Olho Desperto');
  c.charms = [charm('Prana da Acuidade Sensorial'), charm('Técnica da Visão Aguçada')];
  expect(solarPowerIssue(c, eye)).toContain('2 Encantos');
  c.charms.push(charm('Técnica do Paladar e Olfato Aguçados'));
  expect(solarPowerIssue(c, eye)).toBe('');
});

test('Resistência exige as duas técnicas anteriores para liberar Pele de Adamante', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Resistência = 5;
  c.supernal = 'Resistência';
  const known = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Resistência', bonus: false });
  const technique = known('Técnica da Pele de Adamante');
  c.charms = [known('Prana do Corpo de Diamante')];
  expect(solarPowerIssue(c, technique)).toContain('Corpo de Caldeirão de Ferro');
  c.charms.push(known('Corpo de Caldeirão de Ferro'));
  expect(solarPowerIssue(c, technique)).toBe('');
});

test('Meditação do Mestre Cirurgião aceita um Encanto anterior de Medicina', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Medicina = 5;
  c.supernal = 'Medicina';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Medicina', bonus: false });
  const meditation = charm('Meditação do Mestre Cirurgião');
  expect(solarPowerIssue(c, meditation)).toContain('Técnica do Diagnóstico Impecável');
  c.charms = [charm('Técnica do Diagnóstico Impecável')];
  expect(solarPowerIssue(c, meditation)).toBe('');
});

test('Guerra exige os dois Encantos anteriores para liberar Previsão do Visionário da Batalha', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Guerra = 5;
  c.supernal = 'Guerra';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Guerra', bonus: false });
  const foresee = charm('Previsão do Visionário da Batalha');
  c.charms = [charm('General do Sol Onividente')];
  expect(solarPowerIssue(c, foresee)).toContain('Gênio do Senhor da Guerra Transcendente');
  c.charms.push(charm('Gênio do Senhor da Guerra Transcendente'));
  expect(solarPowerIssue(c, foresee)).toBe('');
});

test('Cavalgar concede três técnicas gratuitas e cobra um ponto de bônus pela quarta', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Cavalgar = 1;
  const charm = { name: 'Técnicas do Cavaleiro Mestre', kind: 'Encanto' as const, skill: 'Cavalgar', bonus: false };
  expect(solarPowerIssue(c, charm)).toContain('três técnicas');
  c.charms = [{ ...charm, techniques: solarHorsemanTechniques.slice(0, 3) }];
  expect(solarBonus(c)).toBe(0);
  c.charms[0].techniques!.push(solarHorsemanTechniques[3]);
  const restored = parseExalted(JSON.parse(JSON.stringify(c)), 'exalted3');
  expect(solarPowerIssue(restored, restored.charms[0])).toBe('');
  expect(solarBonus(restored)).toBe(1);
});

test('Navegação aceita qualquer um dos dois Encantos de entrada para a Perseverança', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Navegação = 5;
  c.supernal = 'Navegação';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Navegação', bonus: false });
  const perseverance = charm('Perseverança do Viajante Indomável');
  expect(solarPowerIssue(c, perseverance)).toContain('Exige 1');
  for (const name of ['Método do Lobo do Mar', 'Vantagem do Marinheiro Imortal']) {
    c.charms = [charm(name)];
    expect(solarPowerIssue(c, perseverance)).toBe('');
  }
});

test('Burocracia exige as duas técnicas anteriores do Espírito do Vendedor Irresistível', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Burocracia = 5;
  c.supernal = 'Burocracia';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Burocracia', bonus: false });
  const seller = charm('Espírito do Vendedor Irresistível');
  c.charms = [charm('Técnica do Comprador Perspicaz')];
  expect(solarPowerIssue(c, seller)).toContain('Olhar que Avalia o Consumidor');
  c.charms.push(charm('Olhar que Avalia o Consumidor'));
  expect(solarPowerIssue(c, seller)).toBe('');
});

test('Linguística valida a graduação e o Encanto exigido na recompra de Caligrafia', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Linguística = 5;
  const known = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Linguística', bonus: false });
  const caligraphy = known('Caligrafia Fluente e Elegante');
  c.charms = [caligraphy, { ...caligraphy }];
  expect(solarPowerIssue(c, caligraphy)).toContain('Essência 3');
  c.supernal = 'Linguística';
  expect(solarPowerIssue(c, caligraphy)).toContain('Disciplina do Pincel Impecável');
  c.charms.push(known('Disciplina do Pincel Impecável'));
  expect(solarPowerIssue(c, caligraphy)).toBe('');
});

test('Sobrevivência exige os três Encantos anteriores do Método do Predador Mortal', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Sobrevivência = 5;
  c.supernal = 'Sobrevivência';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Sobrevivência', bonus: false });
  const predator = charm('Método do Predador Mortal');
  c.charms = [charm('Ordem de Execução dos Dentes Rubros'), charm('Virtude da Fera Lendária')];
  expect(solarPowerIssue(c, predator)).toContain('Vigor da Garra Carmesim');
  c.charms.push(charm('Vigor da Garra Carmesim'));
  expect(solarPowerIssue(c, predator)).toBe('');
});

test('Retecer Memórias exige cinco Encantos distintos de Performance com Essência mínima 2', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Performance = 5;
  c.supernal = 'Performance';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Performance', bonus: false });
  const recollection = charm('Disciplina de Retecer Memórias');
  c.charms = ['Meditação que Atrai a Quietude', 'Transe da Visão em Fuga', 'Penúltima Unidade da Forma',
    'Poder Marcante que Sustenta a Alma', 'Exercício da Apresentação Magistral'].map(charm);
  expect(solarPowerIssue(c, recollection)).toContain('Exige 5 Encantos');
  c.charms.push(charm('Estilo da Presença Cênica Inigualável'));
  expect(solarPowerIssue(c, recollection)).toBe('');
});

test('Socialização distingue Encantos de Essência 3 ou mais para o Amigo de um Amigo', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Socialização = 5;
  c.supernal = 'Socialização';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Socialização', bonus: false });
  const friend = charm('Método do Amigo de um Amigo');
  c.charms = ['Prana do Rosto Encantador', 'Método de Ver e Ser Visto', 'Conhecer o Preço da Alma',
    'Domínio das Boas Maneiras'].map(charm);
  expect(solarPowerIssue(c, friend)).toContain('Exige 4 Encantos');
  c.charms.push(charm('Compreender a Corte'));
  expect(solarPowerIssue(c, friend)).toBe('');
});

test('Ocultismo valida os Encantos anteriores na cadeia de percepção sobrenatural', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Ocultismo = 3;
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Ocultismo', bonus: false });
  const eye = charm('Olho Aguçado para o Sobrenatural');
  c.charms = [charm('Olhar que Detecta Espíritos')];
  expect(solarPowerIssue(c, eye)).toContain('Técnica de Percepção Sobrenatural');
  c.charms.push(charm('Técnica de Percepção Sobrenatural'));
  expect(solarPowerIssue(c, eye)).toBe('');
});

test('Briga exige a segunda compra de Punhos de Adamante para Punhos de Oricalco', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Briga = 5;
  c.supernal = 'Briga';
  const charm = (name: string) => ({ name, kind: 'Encanto' as const, skill: 'Briga', bonus: false });
  const adamant = charm('Punhos de Batalha de Adamante');
  const orichalcum = charm('Punhos de Batalha de Oricalco');
  c.charms = [charm('Golpe Feroz'), charm('Sepultamento do Punho Ardente'), adamant];
  expect(solarPowerIssue(c, orichalcum)).toContain('2 compras de Punhos de Batalha de Adamante');
  c.charms.push(adamant);
  expect(solarPowerIssue(c, adamant)).toBe('');
  expect(solarPowerIssue(c, orichalcum)).toBe('');
});

test('Erudição conta apenas Encantos adicionais distintos e aplica o mínimo de Linguística', () => {
  const c = newExalted('exalted3');
  c.initial.skills.Erudição = 5;
  c.supernal = 'Erudição';
  const charm = (name: string, skill = 'Erudição') => ({ name, skill, kind: 'Encanto' as const, bonus: false });
  const sleeper = charm('Despertar o Adormecido');
  const tome = charm('Gesto que Cria Tomos');
  c.charms = [charm('Compreensão da Relíquia Sagrada'), charm('Poder Além da Razão'), charm('Poder Além da Razão'),
    charm('Método da Inscrição Mental', 'Linguística')];
  expect(solarPowerIssue(c, sleeper)).toContain('mais 2 Encantos distintos de Erudição');
  c.charms.push(charm('Método de Ceder Essência'));
  expect(solarPowerIssue(c, sleeper)).toBe('');
  c.charms.push(charm('Técnica de Moldar a Wyld'));
  expect(solarPowerIssue(c, tome)).toContain('Linguística 5');
  c.initial.skills.Linguística = 5;
  expect(solarPowerIssue(c, tome)).toBe('');
});

test('Ofícios valida o pré-requisito repetido sem exigir cópia extra dos demais', () => {
  const c = newExalted('exalted3');
  const skill = 'Ofícios · Ferraria';
  c.skillTracks = [skill];
  c.initial.skills[skill] = 5;
  c.supernal = 'Ofícios';
  const charm = (name: string) => ({ name, skill, kind: 'Encanto' as const, bonus: false });
  const focus = charm('Foco da Obra-Prima Suprema');
  const vision = charm('Visão que Renova a Inspiração');
  c.charms = [charm('Kata da Forja de Essência'), focus];
  expect(solarPowerIssue(c, vision)).toContain('2 compras de Foco da Obra-Prima Suprema');
  c.charms.push(focus);
  expect(solarPowerIssue(c, vision)).toBe('');
  const emergence = charm('Emergência da Alma do Dragão');
  c.charms = [charm('Sabedoria que Ecoa as Eras'), emergence];
  expect(solarPowerIssue(c, emergence)).toBe('');
  c.charms.push(emergence);
  expect(solarPowerIssue(c, emergence)).toContain('Essência real');
});
