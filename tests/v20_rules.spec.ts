import { expect, test } from '@playwright/test';
import { bonusGroups, evaluateXp, generationRules, newV20Character, parseV20Character, ratingTotal, rollStoryteller } from '../lib/v20';

test('V20 conta sucessos, especialidades e falhas críticas', () => {
  expect(rollStoryteller([1, 6], 6, false)).toEqual({ successes: 0, botch: false });
  expect(rollStoryteller([1, 5], 6, false)).toEqual({ successes: 0, botch: true });
  expect(rollStoryteller([1, 10], 6, true)).toEqual({ successes: 1, botch: false });
});

test('V20 preserva fichas antigas e rejeita graduações manipuladas', () => {
  const { xp, play, morality, ...old } = newV20Character();
  expect(parseV20Character({ ...old, schemaVersion: 1 }).xp).toEqual([]);
  expect(parseV20Character({ ...old, schemaVersion: 1, complete: true }).complete).toBe(false);
  expect(() => parseV20Character({ ...old, abilities: { Briga: 4 } })).toThrow();
  expect(() => parseV20Character({ ...old, gameType: 'Werewolf' })).toThrow();
  expect(() => parseV20Character({ ...old, complete: true })).toThrow();
});

test('V20 aplica custo do clã, de fora e de Caitiff, e evolução de Virtude mantém derivados', () => {
  const base = newV20Character();
  base.disciplines = { Potência: 2, Fortitude: 1 };
  base.virtues = { Consciência: 2, Autocontrole: 2, Coragem: 3 };
  base.xp = [
    { type: 'award', points: 100, note: 'Crônica' },
    { type: 'trait', category: 'Disciplinas', name: 'Potência', power: '' },
    { type: 'trait', category: 'Disciplinas', name: 'Fortitude', power: '' },
    { type: 'trait', category: 'Virtudes', name: 'Consciência', power: '' },
    { type: 'trait', category: 'Virtudes', name: 'Coragem', power: '' },
  ];
  const brujah = evaluateXp({ ...base, clan: 'Brujah' });
  expect(brujah.history.map(entry => entry.points)).toEqual([100, -10, -7, -6, -8]);
  expect(brujah.ratings.Humanidade.Humanidade).toBe(6);
  expect(brujah.ratings['Força de Vontade']['Força de Vontade']).toBe(4);
  expect(evaluateXp({ ...base, clan: 'Caitiff' }).history.map(entry => entry.points)).toEqual([100, -12, -6, -6, -8]);
  expect(() => evaluateXp({ ...base, xp: base.xp.slice(1) })).toThrow('Saldo insuficiente');
});

test('V20 limita Trilha inicial a 5 e usa a geração em jogo para os máximos', () => {
  const character = newV20Character();
  character.morality = 'Trilha do Sangue';
  character.conviction = true;
  character.virtues = { Convicção: 4, Autocontrole: 3 };
  const morality = bonusGroups(character).find(group => group.category === 'Humanidade')!;
  expect(ratingTotal(character, morality, 'Humanidade')).toBe(5);
  expect(generationRules(character)).toEqual({ generation: 13, bloodCapacity: 10, bloodPerTurn: 1, traitMax: 5 });
  expect(generationRules({ ...character, play: { ...character.play, generation: 7 } })).toEqual({ generation: 7, bloodCapacity: 20, bloodPerTurn: 4, traitMax: 6 });
});

test('V20 cobra poder alternativo pelo nível adquirido sem aumentar a Disciplina', () => {
  const character = newV20Character();
  character.clan = 'Brujah';
  character.disciplines = { Potência: 5 };
  character.play.generation = 7;
  character.xp = [
    { type: 'award', points: 100, note: 'Crônica' },
    { type: 'trait', category: 'Disciplinas', name: 'Potência', power: 'Dom do Ancião' },
    { type: 'power', discipline: 'Potência', level: 6, name: 'Segundo Dom' },
  ];
  const result = evaluateXp(character);
  expect(result.ratings.Disciplinas.Potência).toBe(6);
  expect(result.powers.map(item => item.name)).toEqual(['Dom do Ancião', 'Segundo Dom']);
  expect(result.balance).toBe(50);
  expect(() => evaluateXp({ ...character, play: { ...character.play, generation: 8 } })).toThrow('Limite');
});

test('V20 usa pré-requisitos distintos para Necromancia e Taumaturgia', () => {
  const character = newV20Character();
  character.clan = 'Giovanni';
  character.disciplines = { Necromancia: 3, Taumaturgia: 2 };
  character.magic = {
    Necromancia: { path: 'Linha do Sepulcro', ritual: '' },
    Taumaturgia: { path: 'Linha do Sangue', ritual: 'Defesa do Refúgio Sagrado' },
  };
  character.xp = [
    { type: 'award', points: 50, note: 'Crônica' },
    { type: 'path', art: 'Necromancia', name: 'Linha das Cinzas' },
    { type: 'path', art: 'Taumaturgia', name: 'Movimento da Mente' },
  ];
  const result = evaluateXp(character);
  expect(result.balance).toBe(36);
  expect(result.paths.Taumaturgia['Movimento da Mente']).toBe(1);
  expect(() => evaluateXp({ ...character, xp: [...character.xp, { type: 'path', art: 'Necromancia', name: 'Linha dos Ossos' }] })).toThrow('terceira trilha');
  expect(() => evaluateXp({ ...character, xp: [...character.xp, { type: 'path', art: 'Taumaturgia', name: 'Movimento da Mente' }] })).toThrow('limite');
});
