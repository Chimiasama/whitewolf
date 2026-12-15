import { byId, powerCost } from '../lib/sf20';
import { total as mageTotal } from '../lib/m20';
import { chosenExpansionPowers } from '../lib/expansions';
import { clanDisciplines } from '../lib/v20';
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
        if (c.edition === 'sf20') {
          expect(c.maneuvers.length).toBeGreaterThan(0);
          for (const id of c.maneuvers) {
            const move = byId[id];
            expect(c.techniques[move.category],move.name).toBeGreaterThan(0);
            expect(powerCost(c,move)).toBeDefined();
          }
          if (c.style === 'Boxe') expect(c.techniques.Foco ?? 0).toBe(0);
        }
        if (c.edition === 'm20') {
          expect(mageTotal(c,'spheres',c.affinity)).toBe(Math.max(...Object.keys(c.spheres).map(name => mageTotal(c,'spheres',name))));
          if (c.group === 'Adeptos da Virtualidade') expect(c.instruments).toContain('Computador portátil');
        }
        if (c.edition === 'w2' || c.edition === 'w3') {
          if (role === 'Rastreador da Umbra') expect(c.race).toBe('Lupino');
          if (c.race === 'Lupino') {
            expect(c.skills.Sobrevivência).toBeGreaterThan(1);
            for (const name of ['Tecnologia','Computador','Ciência','Ciências','Armas de Fogo','Condução']) {
              expect((c.skills[name] ?? 0) + (c.bonus.skills[name] ?? 0),name).toBe(0);
            }
            expect(c.initialGifts.race).toMatch(/^Lupino[/:]/);
          }
        }
        if (c.edition === 'lost1') {
          const groups = chosenExpansionPowers(c).map(power => power.group);
          const themes = {Bestiais:['Bestas','Guarida'], Belíssimos:['Vanglória','Separação'], Noturnos:['Trevas','Sombra e Espírito']};
          expect(new Set(groups)).toEqual(new Set(themes[c.lineage]));
        }
        if (c.edition === 'v20' || c.edition === 'v3') {
          expect(clanDisciplines(c)).toEqual(expect.arrayContaining(Object.keys(c.disciplines)));
        }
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
