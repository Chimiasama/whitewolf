import { expect, test } from '@playwright/test';
import { classicNpcFamilies, npcInfluence, type ClassicNpcEdition, type NpcInfluence } from '../data/classicNpcRoles';
import { generateClassicNpc } from '../lib/classicNpc';

for (const edition of Object.keys(classicNpcFamilies) as ClassicNpcEdition[]) {
  test(`gera NPC utilizável em ${edition} para todos os papéis e graus de influência`, async () => {
    for (const [role] of classicNpcFamilies[edition].roles) {
      for (const scale of Object.keys(npcInfluence) as NpcInfluence[]) {
        const c = await generateClassicNpc(edition,role,scale,'pt');
        expect(c, role).toMatchObject({edition,complete:true,concept:`${role} · ${npcInfluence[scale]}`});
        expect(c.name).toBeTruthy();
        if (c.edition === 'sf20') expect(c.maneuvers.length).toBeGreaterThan(0);
      }
    }
  });
}

test('gera um caçador mortal na gaveta de Vampiro e reabre a ficha salva', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button',{name:'Criar NPC',exact:true}).click();
  await page.getByRole('button',{name:'Vampiro',exact:true}).click();
  const editions = page.getByRole('group',{name:'Edições de Vampiro'});
  await editions.getByRole('radio',{name:/Os Caçadores Caçados/}).check();
  await editions.getByRole('combobox',{name:'Papel narrativo',exact:true}).selectOption('Contato dos Assuntos Especiais');
  await editions.getByRole('combobox',{name:'Influência na história',exact:true}).selectOption('ancilla');
  await editions.getByRole('button',{name:'Gerar NPC',exact:true}).click();
  await expect(page.getByText('Contato dos Assuntos Especiais · Influente',{exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'Salvar PDF'})).toBeVisible();
  await page.getByRole('button',{name:'Voltar à tela inicial'}).click();
  await page.getByRole('button',{name:/Abrir ficha Os Caçadores Caçados/}).click();
  await expect(page.getByText('Contato dos Assuntos Especiais · Influente',{exact:true})).toBeVisible();
});
