import { expect, test } from '@playwright/test';

for (const [drawer, edition] of [
  ['Vampiro', 'Vampiro: A Máscara — V20'],
  ['Vampiro', 'Vampiros do Reino de Ébano'],
  ['Vampiro', /Vampiros do Oriente/],
  ['Crônicas das Trevas', /Réquiem.*2ª edição/],
  ['Crônicas das Trevas', /Crônicas das Trevas.*1ª edição/],
  ['Lobisomem', /Apocalipse.*3ª edição revisada/],
  ['Changeling', /Changeling: O Sonhar/],
  ['Mago', /Mago: A Ascensão/],
  ['Street Fighter', /Street Fighter RPG/],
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
    const generatedConcept = await concept.inputValue();
    expect(generatedConcept).not.toBe('Conceito escrito à mão');
    expect(generatedConcept.trim()).not.toBe('');
    await generate.click();
    await expect(concept).not.toHaveValue(generatedConcept);
    await expect(name).toHaveValue(generatedName);
    await name.fill('Nome escolhido à mão');
    await expect(name).toHaveValue('Nome escolhido à mão');
  });
}
