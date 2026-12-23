import { expect, test } from '@playwright/test';
import { W5_CAERN_TRAITS, caernNextLevelXp } from '../data/w5CaernTraits';

test('catálogo de Traços de Caern W5 possui os 11 traços oficiais em PT-BR sem asteriscos', () => {
  expect(W5_CAERN_TRAITS).toHaveLength(11);
  expect(new Set(W5_CAERN_TRAITS.map((t) => t.id)).size).toBe(11);
  for (const trait of W5_CAERN_TRAITS) {
    expect(trait.description.length, trait.name).toBeGreaterThan(100);
    expect(trait.description, trait.name).not.toMatch(/\*/);
    expect(trait.sourceUrl, trait.name).toMatch(/Werewolf5ed#L\d+$/);
  }
  expect(caernNextLevelXp(0)).toBe(5);
  expect(caernNextLevelXp(1)).toBe(10);
  expect(caernNextLevelXp(4)).toBe(25);
  expect(caernNextLevelXp(5)).toBeNull();
});

test('validação aceita registro individual de caern (valor, XP gasto e traços) e rejeita valores inválidos', async ({ page }) => {
  await page.goto('/');
  const result = await page.evaluate(async () => {
    const { oInitialCharacter } = await import('/constants.ts');
    const { parseCharacter } = await import('/lib/characterValidation.ts');
    const base = { ...oInitialCharacter, gameType: 'Werewolf' as const };
    const ok = parseCharacter({
      ...base,
      caernRecord: {
        name: 'Clareira da Neblina',
        value: 2,
        xpSpent: 10,
        traits: { abundance: 1, balmOfGaia: 1 },
      },
    });
    const rejects = (patch: any) => {
      try {
        parseCharacter({ ...base, caernRecord: patch });
        return false;
      } catch {
        return true;
      }
    };
    return {
      value: ok.caernRecord?.value,
      xpSpent: ok.caernRecord?.xpSpent,
      traits: ok.caernRecord?.traits,
      badValue: rejects({ value: 6 }),
      badXp: rejects({ xpSpent: -5 }),
      badTrait: rejects({ traits: { abundance: 6 } }),
    };
  });
  expect(result).toEqual({
    value: 2,
    xpSpent: 10,
    traits: { abundance: 1, balmOfGaia: 1 },
    badValue: true,
    badXp: true,
    badTrait: true,
  });
});
