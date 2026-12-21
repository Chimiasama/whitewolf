import { expect, test } from '@playwright/test';
import { derived, evolvedKrewe, newOtherCharacter, parseOtherCharacter, rating, vigilAdvancement } from '../lib/otherClassic';
import { newExalted, parseExalted, solarCost, solarSkillNames } from '../lib/exalted';
import { ghostValues, newGhostCelebrant, newKrewe, parseKrewe } from '../lib/geistKrewe';

test('Réquiem usa Batidas e o custo de Disciplina do clã', () => {
  const c = newOtherCharacter('requiem2');
  c.lineage = 'Daeva';
  c.powers.Celeridade = 1;
  c.vigil.experience = [
    { type: 'award', points: 16, practical: false, note: 'Crônica', beats: true },
    { type: 'purchase', group: 'power', name: 'Celeridade', target: 2, practical: false, detail: '' },
  ];
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(restored)).toMatchObject({ regular: 0, beats: 1 });
  expect(rating(restored, 'powers', 'Celeridade')).toBe(2);
  expect(derived(restored).Defesa).toBe(3);
});

test('Despertar combina reservas na compra de Gnose e preserva Atos Arcanos', () => {
  const c = newOtherCharacter('awakening2');
  c.revised.path = 'Obrimos';
  c.revised.dots.Espaço = 1;
  c.vigil.experience = [
    { type: 'award', points: 3, practical: false, note: 'Sessões' },
    { type: 'award', points: 12, practical: false, note: 'Mistérios', beats: true, arcane: true },
    { type: 'purchase', group: 'potency', name: 'Gnose', target: 2, practical: false, detail: '', arcane: 2 },
    { type: 'purchase', group: 'freePraxis', name: 'Correspondência', target: 1, practical: false, detail: '' },
  ];
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(restored)).toMatchObject({ regular: 0, arcane: 0, arcaneBeats: 2 });
  expect(derived(restored)).toMatchObject({ Gnose: 2, Mana: 11 });
});

test('Exalted 3ª mantém graduações independentes e o custo da Habilidade de origem', () => {
  const c = newExalted('exalted3');
  c.casteSkills = ['Briga'];
  c.favored = ['Ofícios'];
  c.skillTracks = ['Ofícios · Forja', 'Ofícios · Ourivesaria', 'Artes Marciais · Tigre'];
  c.initial.skills = { 'Ofícios · Forja': 3, 'Ofícios · Ourivesaria': 1, 'Artes Marciais · Tigre': 2 };
  const loaded = parseExalted(c, c.edition);
  expect(solarSkillNames(loaded)).toEqual(expect.arrayContaining(c.skillTracks));
  expect(loaded.initial.skills).toEqual(c.initial.skills);
  expect(solarCost(loaded, 'skills', 'Ofícios · Ourivesaria')).toBe(1);
});

test('Geist registra celebrantes e calcula os valores de fantasma', () => {
  const c = newKrewe();
  c.ghosts = [{ ...newGhostCelebrant(), name: 'Nina', attributes: [2, 4, 3] }];
  const restored = parseKrewe(JSON.parse(JSON.stringify(c)));
  expect(ghostValues(restored.ghosts[0])).toMatchObject({ Posto: 2, Corpus: 8, Iniciativa: 7, Defesa: 2 });
});

test('Cobertura usa sua própria reserva e aplica apenas Vantagens da identidade ativa', () => {
  const c = newOtherCharacter('demon');
  c.immortal.covers = ['Bibliotecária', 'Jornalista'];
  c.merits.Gigante = 3;
  c.immortal.coverMerits.Gigante = 1;
  c.vigil.experience = [
    { type: 'award', points: 15, note: 'Vida da identidade', practical: false, beats: true, special: true },
    { type: 'purchase', group: 'cover', name: 'Bibliotecária', target: 8, practical: false, detail: '', special: true },
  ];
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(restored)).toMatchObject({ regular: 0, special: 0, specialBeats: 0 });
  expect(derived(restored).Tamanho).toBe(5);
  restored.immortal.activeCover = 1;
  expect(derived(restored).Tamanho).toBe(6);
});

test('Múmia 2ª aplica atributos e Integridade dos perfis secundários', () => {
  const c = newOtherCharacter('mummy2');
  c.immortal.secondaryProfile = 'Banhista de Sangue';
  c.immortal.sekhem = 1;
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(rating(restored, 'attributes', 'Presença')).toBe(2);
  expect(derived(restored)).toMatchObject({ Integridade: 5, Sekhem: 1 });
  restored.immortal.secondaryProfile = 'Sadikh';
  restored.immortal.patronSekhem = 7;
  expect(derived(restored)).toMatchObject({ 'Sekhem defensivo': 4, 'Força de Vontade': 3 });
});

test('Réquiem restaura Rituais gratuitos, Devoções e Escalas no histórico', () => {
  const c = newOtherCharacter('requiem2');
  c.lineage = 'Daeva';
  c.faction = 'Círculo da Anciã';
  c.merits['Status na facção'] = 1;
  c.powers = { Crúac: 2, Majestade: 1, Pesadelo: 1 };
  c.ritual = 'Rigor Mortis';
  c.vigil.experience = [
    { type: 'award', points: 3, note: 'Sessões', practical: false },
    { type: 'purchase', group: 'freeRitual', name: 'Cheval', target: 1, practical: false, detail: '' },
    { type: 'purchase', group: 'ritual', name: 'A Vitae da Hidra', target: 1, practical: false, detail: '' },
    { type: 'purchase', group: 'devotion', name: 'Contaminação Cruzada', target: 1, practical: false, detail: '' },
  ];
  expect(vigilAdvancement(parseOtherCharacter(JSON.parse(JSON.stringify(c))))).toMatchObject({ regular: 0 });

  c.faction = 'Ordo Dracul';
  c.coilMystery = 'Espiral do Ascendente';
  c.powers = { 'Espiral do Ascendente': 1 };
  c.ritual = '';
  c.vigil.experience = [
    { type: 'award', points: 3, note: 'Sessões', practical: false },
    { type: 'purchase', group: 'scale', name: 'Condicionamento para Vigília Diurna', target: 1, practical: false, detail: '' },
    { type: 'purchase', group: 'scale', name: 'Abraço em Massa', target: 1, practical: false, detail: '' },
  ];
  expect(vigilAdvancement(parseOtherCharacter(JSON.parse(JSON.stringify(c))))).toMatchObject({ regular: 0 });
});

test('Geist converte Atos coletivos e divide a compra de Sinergia entre reservas', () => {
  const c = newOtherCharacter('geist2');
  c.vigil.experience = [
    { type: 'award', points: 45, practical: false, note: 'Sessões', beats: true, players: 3 },
    { type: 'award', points: 32, practical: false, note: 'Sinergia do grupo', beats: true, players: 3, special: true },
    { type: 'purchase', group: 'potency', name: 'Sinergia', target: 2, practical: false, detail: '', synergy: 2 },
  ];
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(restored)).toMatchObject({ regular: 0, special: 0, beats: 0, specialBeats: 2 });
  expect(derived(restored).Sinergia).toBe(2);
});

test('A evolução da Krewe conserva custos e aumenta o limite de Atributos com a Esoteria', () => {
  const c = newOtherCharacter('geist2');
  c.revised.krewe.name = 'Vigília das Âncoras';
  c.revised.krewe.archetype = 'Fúrias';
  c.revised.krewe.attributes = [5, 2, 2];
  c.vigil.experience = [
    { type: 'award', points: 17, practical: false, note: 'Doutrinas', krewe: true },
    { type: 'award', points: 3, practical: false, note: 'Sessões' },
    { type: 'purchase', group: 'esotery', name: 'Esoteria', target: 2, practical: false, detail: '', kreweShare: 5 },
    { type: 'purchase', group: 'esotery', name: 'Esoteria', target: 3, practical: false, detail: '', kreweShare: 5 },
    { type: 'purchase', group: 'kreweAttribute', name: 'Poder', target: 6, practical: false, detail: '', kreweShare: 6 },
    { type: 'purchase', group: 'kreweMerit', name: 'Lugar Seguro', target: 2, practical: false, detail: '', kreweShare: 1 },
    { type: 'purchase', group: 'kreweRitual', name: 'Câmera do Morto', target: 1, practical: false, detail: '' },
  ];
  const restored = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(restored)).toMatchObject({ regular: 1, special: 0, krewe: 0 });
  expect(evolvedKrewe(restored)).toMatchObject({ esotery: 3, attributes: [6, 2, 2], learnedCeremonies: ['Câmera do Morto'] });
});

test('Destituídos 1ª usa XP por graduação e concede Dons e Ritos pelos aumentos', () => {
  const c = newOtherCharacter('forsaken1');
  c.lineage = 'Rahu';
  c.faction = 'Lobos Fantasmas';
  c.forsaken.renown = 'Glória';
  c.vigil.experience = [
    { type: 'award', points: 34, note: 'Sessões', practical: false },
    { type: 'purchase', group: 'renown', name: 'Pureza', target: 2, detail: '', practical: false },
    { type: 'purchase', group: 'classicFreeGift', name: 'Sintonia', target: 2, detail: '', practical: false },
    { type: 'purchase', group: 'classicGift', name: 'Camuflagem', target: 2, detail: '', practical: false },
    { type: 'purchase', group: 'ritualTraining', name: 'Rituais', target: 1, detail: '', practical: false },
    { type: 'purchase', group: 'classicFreeRite', name: 'Rito de Dedicação', target: 1, detail: '', practical: false },
  ];
  const loaded = parseOtherCharacter(JSON.parse(JSON.stringify(c)));
  expect(vigilAdvancement(loaded)).toMatchObject({ regular: 0, beats: 0 });
  expect(derived(loaded)).toMatchObject({ Pureza: 2, Rituais: 1 });
});

test('Demônio aceita Exploração com Embutido conhecido e rejeita categoria incompatível', () => {
  const c = newOtherCharacter('demon');
  c.immortal.powers[0] = { name: 'Conferir o Fundo', kind: 'Instrumental', prerequisite: '' };
  c.vigil.experience = [
    { type: 'award', points: 2, note: 'Sessão', practical: false },
    { type: 'purchase', group: 'embed', name: 'Exploração', target: 1, detail: 'Fogo Infernal', affinity: 'Conferir o Fundo', practical: false },
  ];
  expect(vigilAdvancement(c).regular).toBe(0);
  const purchase = c.vigil.experience[1];
  if (purchase.type !== 'purchase') throw new Error('Compra esperada');
  purchase.affinity = 'Matéria-Prima';
  expect(() => vigilAdvancement(c)).toThrow(/Embutido conhecido/);
  purchase.name = 'Embutido';
  expect(() => vigilAdvancement(c)).toThrow(/categoria correta/);
});
