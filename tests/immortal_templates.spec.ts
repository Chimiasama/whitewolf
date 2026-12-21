import { expect, test } from '@playwright/test';
import { creationIssues, derived, effectiveMerits, mummyExperienceSpent, newOtherCharacter, parseOtherCharacter, rating, spentMerits, vigilAdvancement } from '../lib/otherClassic';
import { demonFormSlots, firstMummyJudgeGrant, immortalSummary, mummyUtteranceCount, pillarCost, selectFirstMummyJudge } from '../lib/immortalTemplates';

test('Múmia mantém as diferenças de Pilares, Afinidades e XP', () => {
  const first = newOtherCharacter('mummy1');
  const second = newOtherCharacter('mummy2');
  for (const c of [first,second]) {
    Object.assign(c.immortal, { decree:'Nesrem', favored:'Vigor', guild:'Tef-Aabhi', judge:'Am-Khaibit', pillars:{ Ka:3, Ab:2, Ba:2, Ren:1, Sheut:1 } });
    c.attributes.Vigor = 3;
    c.immortal.experience.attributes.Vigor = 1;
    c.immortal.experience.merits['Status na Guilda'] = 1;
  }
  expect(rating(first,'attributes','Vigor')).toBe(6);
  expect(derived(second)).toMatchObject({ Memória:3,Sekhem:10,Vitalidade:11 });
  expect(mummyExperienceSpent(first)).toBe(26);
  expect(mummyExperienceSpent(second)).toBe(5);
  expect(effectiveMerits(parseOtherCharacter(first))['Status na Guilda']).toBe(1);
  expect(spentMerits(second)).toBe(0);
  expect(pillarCost('mummy1',5)).toBe(6);
  expect(pillarCost('mummy2',5)).toBe(5);
  first.immortal.pillars.Sheut = 0;
  expect(mummyUtteranceCount(first.edition,first.immortal)).toBe(1);
  expect(mummyUtteranceCount(second.edition,second.immortal)).toBe(2);
  expect(immortalSummary('mummy2',second.immortal)).toContainEqual(['Elocuções','Sonhos dos Deuses Mortos']);
});

test('Demônio compra Primum e Coberturas, valida a Primeira Chave e amplia a forma', () => {
  const c = newOtherCharacter('demon');
  Object.assign(c.immortal,{ primum:3,covers:['Marina','Sandra'],incarnation:'Guardião',agenda:'Integrador',firstKey:'Ler Hostilidade' });
  c.immortal.powers[0] = { name:'Ler Hostilidade',kind:'Instrumental',prerequisite:'' };
  expect(spentMerits(c)).toBe(7);
  expect(demonFormSlots(3)).toEqual([4,2,1,1]);
  expect(derived(parseOtherCharacter(c))).toMatchObject({ Cobertura:7,Primum:3,'Éter inicial':7,'Éter máximo':12 });
  expect(creationIssues(c).some(message => message.includes('quatro poderes distintos'))).toBe(true);
});

test('Múmia 2 e Demônio estão na gaveta e o modelo atualizado aparece na ficha', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', {name:'Criar personagem',exact:true}).click();
  await page.getByRole('button', {name:'Crônicas das Trevas',exact:true}).click();
  await expect(page.getByRole('radio',{name:'Demônio: A Descida'})).toBeVisible();
  await page.getByRole('radio',{name:'Múmia: A Maldição — 2ª edição'}).check();
  await page.getByRole('button',{name:'Começar criação'}).click();
  await page.getByRole('button',{name:'Vantagens',exact:true}).click();
  await page.getByLabel('Decreto',{exact:true}).selectOption('Nesrem');
  await page.getByLabel('Guilda',{exact:true}).selectOption('Tef-Aabhi');
  await page.getByLabel('Atributo favorecido',{exact:true}).selectOption('Vigor');
  await expect(page.getByText('Afinidade gratuita de Decreto: Touro Guardião.')).toBeVisible();
  await page.getByRole('button',{name:'Revisão',exact:true}).click();
  await expect(page.getByText('Sonhos dos Deuses Mortos',{exact:true})).toBeVisible();
});

test('Múmia 1ª vincula o Decreto ao Juiz, concede a Afinidade e aplica o desconto', () => {
  const c = newOtherCharacter('mummy1');
  Object.assign(c.immortal, selectFirstMummyJudge(c.immortal, 'Am-Khaibit', 3));
  expect(c.immortal.decree).toBe('Ashem');
  expect(firstMummyJudgeGrant(c.immortal)).toBe('Criatura da Noite');
  expect(selectFirstMummyJudge(c.immortal, 'Arem-Abfu', 1).decree).toBe('Kheru');
  expect(selectFirstMummyJudge(c.immortal, 'Usekh-Nemtet', 7).decree).toBe('Ashem');
  c.immortal.pillars.Sheut = 3;
  c.vigil.experience = [{ type: 'purchase', group: 'affinity', name: 'Afinidade', target: 1, practical: false, detail: 'Lenda Eterna' }];
  expect(vigilAdvancement(parseOtherCharacter(c)).regular).toBe(5);
});
