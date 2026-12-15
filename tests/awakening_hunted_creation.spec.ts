import { expect, test } from '@playwright/test';
import { chooseClassic } from './classic-choice';
import {
  awakeningRoteValid, expansionAttributes, expansionBonus, expansionBudgets, expansionDerived, expansionIssues,
  expansionSkills, expansionValue, loadExpansionBook, newExpansion, parseExpansion,
} from '../lib/expansions';
import { clanDisciplines, creationIssues, newV20Character, parseV20Character, vampireRules } from '../lib/v20';

function fillBase(character: ReturnType<typeof newExpansion>) {
  for (const group of ['attributes','skills'] as const) {
    const groups: Record<string, readonly string[]> = group === 'attributes' ? expansionAttributes(character.edition) : expansionSkills(character.edition);
    character.order[group].forEach((name,index) => {
      let remaining = expansionBudgets(character.edition)[group][index];
      for (const trait of groups[name]) {
        const value = Math.min(3,remaining);
        character[group][trait] = value;
        remaining -= value;
      }
    });
  }
}

test('o Despertar aplica o modelo depois da base humana e preserva os clássicos', async ({ page }) => {
  await loadExpansionBook('awakening1');
  const c = newExpansion('awakening1');
  Object.assign(c, {
    name:'Júlia', concept:'Detetive', lineage:'Mastigos', affiliation:'Guardiões do Véu', nature:'Justiça', demeanor:'Orgulho',
    powers:{ Espaço:2, Mente:2, Vida:1, Sorte:1 }, reserves:{ Gnose:1 }, advantages:{ Aliados:4 }, step:3,
  });
  fillBase(c);
  c.specialties = Object.keys(c.skills).filter(name => c.skills[name] > 0).slice(0,3).map(skill => ({skill,name:'Pesquisa'}));
  c.customRotes = [
    { name:'Clássico um', requirements:{ Espaço:2, Mente:1 } },
    { name:'Clássico dois', requirements:{ Mente:2 } },
    { name:'Clássico três', requirements:{ Espaço:2 } },
  ];
  expect(awakeningRoteValid(c,{name:'Prova',requirements:{ Matéria:1 }})).toBe(false);
  expect(expansionValue(c,'attributes','Determinação')).toBe(2 + (c.attributes.Determinação ?? 0));
  expect(expansionDerived(c)).toMatchObject({Gnose:2,Sabedoria:7,'Mana inicial':7,'Reserva de Mana':11,'Língua Sublime':1});
  expect(expansionIssues(c)).toEqual([]);
  expect(parseExpansion({...c,complete:true}).customRotes).toEqual(c.customRotes);
  expect(expansionIssues({...c,powers:{ Espaço:1,Mente:1,Vida:2,Sorte:2 }})).not.toEqual([]);
  await page.goto('/');
  await page.getByRole('button',{name:'Criar personagem', exact:true}).click();
  const group = page.getByRole('group',{name:'Edições de Crônicas das Trevas'});
  await page.getByRole('button',{name:'Crônicas das Trevas', exact:true}).click();
  await group.getByRole('radio',{name:'Mago: O Despertar — 1ª edição',exact:true}).check();
  await group.getByRole('button',{name:'Começar criação'}).click();
  const nav = page.getByRole('navigation');
  await nav.getByRole('button',{name:'Modelo e Vantagens'}).click();
  await chooseClassic(page,'Senda','Mastigos');
  await expect(page.getByText('Resistência preferencial · Perseverança +1')).toBeVisible();
  await page.getByRole('button',{name:'Voltar à tela inicial'}).click();
  await page.locator('input[type=file]').first().setInputFiles({
    name:'mago.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify({...c,step:5})),
  });
  await page.getByRole('button',{name:'Finalizar ficha'}).click();
  const [pdf] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button',{name:'Salvar PDF'}).click(),
  ]);
  expect(pdf.suggestedFilename()).toMatch(/awakening1-ficha\.pdf$/);
});

test('Caçadores Caçados cria um mortal com Humanidade, Virtudes e Númina de bônus', async ({ page }) => {
  await loadExpansionBook('hunted1');
  const c = newExpansion('hunted1');
  Object.assign(c,{name:'Rosa',concept:'Investigadora',motivation:'Dever',method:'Investigação', powers:{Consciência:3,Autocontrole:3,Coragem:1}});
  fillBase(c);
  c.advantages = { Aliados:3, Recursos:2 };
  c.bonus.reserves = { Telepatia:1, Clarividência:1 };
  expect(expansionBonus(c)).toBe(0);
  expect(expansionDerived(c)).toMatchObject({Humanidade:8,'Força de Vontade':2,Vitalidade:7});
  expect(expansionIssues(c)).toEqual([]);
  expect(parseExpansion({...c,complete:true})).toMatchObject({edition:'hunted1',motivation:'Dever'});
  await page.goto('/');
  await page.getByRole('button',{name:'Criar personagem',exact:true}).click();
  await page.getByRole('button',{name:'Vampiro',exact:true}).click();
  const group = page.getByRole('group',{name:'Edições de Vampiro'});
  await group.getByRole('radio',{name:/Os Caçadores Caçados/}).check();
  await group.getByRole('button',{name:'Começar criação'}).click();
  await expect(page.getByLabel('Motivação',{exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'Clã',exact:true})).toHaveCount(0);
});

test('Filhos de Osíris retêm as Disciplinas do clã de origem e precisam de Bardo e Humanidade 8', () => {
  for (const edition of ['v1','v2'] as const) {
    const c = newV20Character(edition);
    Object.assign(c,{clan:'Filhos de Osíris',osirisOrigin:'Brujah',disciplines:{ Bardo:1 }});
    expect(clanDisciplines(c)).toEqual(['Bardo','Rapidez','Potência','Presença']);
    expect(creationIssues(c)).toContain('Filhos de Osíris exigem Humanidade 8 na criação.');
    expect(parseV20Character(c).osirisOrigin).toBe('Brujah');
  }
  expect(vampireRules('v3').clans).not.toHaveProperty('Filhos de Osíris');
});
