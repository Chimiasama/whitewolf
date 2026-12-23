import { expect, test } from '@playwright/test';

for (const [drawer, edition] of [
  ['Vampiro', 'Vampiro: A Máscara — V20'],
  ['Vampiro', 'Vampiros do Reino de Ébano'],
  ['Vampiro', /Vampiros do Oriente/],
  ['Crônicas das Trevas', /Réquiem.*2ª edição/],
  ['Crônicas das Trevas', /Crônicas das Trevas.*1ª edição/],
  ['Lobisomem', /Apocalipse.*3ª edição revisada/],
  ['Changeling', /Changeling: O Sonhar — 2ª edição/],
  ['Changeling', /Changeling: O Sonhar — 20º Aniversário/],
  ['Mago', /Mago: A Ascensão — M20/],
  ['Street Fighter', /Street Fighter RPG/],
  ['Vampiro', /Os Caçadores Caçados/],
  ['Crônicas das Trevas', /Mago: O Despertar — 1ª edição/],
  ['Crônicas das Trevas', /Geist: Os Devoradores de Pecados — 1ª edição/],
  ['Mago', /Mago.*Idade das Trevas/],
  ['Aparição', /Aparição.*20/],
] as const) {
  test(`sorteia nome e conceito separadamente em ${edition}`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Criar personagem' }).click();
    await page.getByRole('button', { name: drawer, exact: true }).click();
    await page.getByRole('radio', { name: edition, exact: typeof edition === 'string' }).check();
    await page.getByRole('button', { name: 'Começar criação' }).click();
    const name = page.getByLabel('Nome', { exact: true });
    const concept = page.getByLabel('Conceito', { exact: true });
    await concept.fill('Conceito escrito à mão');
    await page.getByRole('button', { name: 'Gerar nome', exact: true }).click();
    const generatedName = await name.inputValue();
    expect(generatedName.trim()).not.toBe('');
    await expect(concept).toHaveValue('Conceito escrito à mão');

    const generate = page.getByRole('button', { name: 'Gerar conceito', exact: true });
    await generate.click();
    await expect(concept).toHaveValue('Conceito escrito à mão');
    await page.getByRole('button', { name: 'Usar sugestão', exact: true }).click();
    const generatedConcept = await concept.inputValue();
    expect(generatedConcept).not.toBe('Conceito escrito à mão');
    expect(generatedConcept.trim()).not.toBe('');
    await generate.click();
    await expect(concept).toHaveValue(generatedConcept);
    await page.getByRole('button', { name: 'Usar sugestão', exact: true }).click();
    await expect(concept).not.toHaveValue(generatedConcept);
    await expect(name).toHaveValue(generatedName);
    await name.fill('Nome escolhido à mão');
    await expect(name).toHaveValue('Nome escolhido à mão');
  });
}


for (const [drawer, edition, field, suggestion] of [
  ['Vampiro', /Os Caçadores Caçados/, 'Método', 'Sugerir método'],
  ['Street Fighter', /Street Fighter RPG/, 'Equipe', 'Sugerir equipe'],
] as const) {
  test(`permite sortear e escolher ${field.toLowerCase()} sem sobrescrever a ficha`, async ({ page }) => {
    await page.setViewportSize({width:360,height:800});
    await page.goto('/');
    await page.getByRole('button', {name:'Criar personagem'}).click();
    await page.getByRole('button', {name:drawer, exact:true}).click();
    const group = page.getByRole('group', {name:`Edições de ${drawer}`});
    await group.getByRole('radio', {name:edition}).check();
    await group.getByRole('button', {name:'Começar criação'}).click();
    const input = page.getByLabel(field,{exact:true});
    const generate = page.getByRole('button',{name:suggestion,exact:true});
    await input.fill('Texto manual');
    await generate.click();
    const suggestionContainer = page.getByRole('button',{name:'Usar sugestão',exact:true}).locator('../..');
    const first = await suggestionContainer.getByRole('status').innerText();
    await generate.click();
    await expect(suggestionContainer.getByRole('status')).not.toHaveText(first);
    await expect(input).toHaveValue('Texto manual');
    await page.getByRole('button',{name:'Fechar sugestão',exact:true}).click();
    await expect(input).toHaveValue('Texto manual');
    await generate.click();
    const chosen = await suggestionContainer.getByRole('status').innerText();
    await page.getByRole('button',{name:'Usar sugestão',exact:true}).click();
    await expect(input).toHaveValue(chosen);
  });
}
