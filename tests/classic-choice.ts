import type { Page } from '@playwright/test';

export const choiceTrigger = (page: Page, field: string) => page.getByRole('button', { name: field, exact: true });
export const choiceOptions = (page: Page, field: string) => page.getByRole('group', { name: `Opções de ${field}`, exact: true });

export async function chooseClassic(page: Page, field: string, option: string) {
  const trigger = choiceTrigger(page, field);
  if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click();
  await choiceOptions(page, field).getByRole('button', { name: option, exact: true }).click();
}
