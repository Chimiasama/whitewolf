export type CaernTraitCategory = 'bawn' | 'spiritual' | 'amenity';

export interface W5CaernTrait {
  id: string;
  name: string;
  english: string;
  category: CaernTraitCategory;
  max: 1 | 5;
  description: string;
  page: string;
  line: number;
  sourceUrl: string;
}

const source = (line: number) =>
  `https://github.com/Chimiasama/whitewolf/blob/main/docs/Werewolf5ed#L${line}`;

export const CAERN_CATEGORY_LABELS: Record<CaernTraitCategory, string> = {
  bawn: 'Traços do Bawn (área ao redor)',
  spiritual: 'Traços de Poder Espiritual',
  amenity: 'Traços de Comodidade',
};

/** Official W5 Caern Traits (Werewolf: The Apocalypse 5th Edition, pp. 193–195). */
export const W5_CAERN_TRAITS: W5CaernTrait[] = [
  {
    id: 'abundance',
    name: 'Abundância',
    english: 'Abundance',
    category: 'bawn',
    max: 5,
    description:
      'O bawn ao redor do caern sustenta e protege bem a vida natural. Para cada ponto em Abundância, membros da matilha (ou lobisomens acolhidos por sua hospitalidade) adicionam 1 dado às paradas de Sobrevivência enquanto estiverem no caern ou no bawn. Pode ser adquirido múltiplas vezes.',
    page: '193–194',
    line: 13207,
    sourceUrl: source(13207),
  },
  {
    id: 'security',
    name: 'Segurança',
    english: 'Security',
    category: 'bawn',
    max: 5,
    description:
      'O bawn torna o caern especialmente defensável ou seguro. Para cada ponto em Segurança, adicione 1 dado às paradas para notar perigo enquanto estiver no caern ou no bawn (por exemplo, lama que retém rastros ou terreno elevado com boa visão de quem se aproxima). Pode ser adquirido múltiplas vezes.',
    page: '194',
    line: 13217,
    sourceUrl: source(13217),
  },
  {
    id: 'wellHidden',
    name: 'Bem Escondido',
    english: 'Well-Hidden',
    category: 'bawn',
    max: 5,
    description:
      'O bawn oculta bem o caern. Para cada ponto neste Traço, a Dificuldade para alguém que procura ativamente encontrar o caern aumenta em 1 (por exemplo, folhagem densa ou um corredor subterrâneo discreto). Pode ser adquirido múltiplas vezes.',
    page: '194',
    line: 13227,
    sourceUrl: source(13227),
  },
  {
    id: 'permissiveGauntlet',
    name: 'Película Permissiva',
    english: 'Permissive Gauntlet',
    category: 'spiritual',
    max: 5,
    description:
      'A Película é especialmente permeável neste caern. Para cada ponto em Película Permissiva, adicione 1 dado às paradas para atravessar a Película enquanto estiver no caern. Pode ser adquirido múltiplas vezes.',
    page: '194',
    line: 13242,
    sourceUrl: source(13242),
  },
  {
    id: 'riteFocus',
    name: 'Foco Ritual',
    english: 'Rite Focus',
    category: 'spiritual',
    max: 5,
    description:
      'O caern favorece a concentração para realizar Ritos. Para cada ponto em Foco Ritual, o mestre do rito recebe 1 dado comum (não de Fúria) extra ao realizar Ritos no caern. Pode ser adquirido múltiplas vezes.',
    page: '194',
    line: 13259,
    sourceUrl: source(13259),
  },
  {
    id: 'spiritGuardian',
    name: 'Espírito Guardião',
    english: 'Spirit Guardian',
    category: 'spiritual',
    max: 5,
    description:
      'Todo caern possui um espírito guardião vinculado a ele. Elevar este Traço aumenta o Poder do espírito guardião (de 1 até 5, desde pequenos espíritos até um Incarna menor). Quanto mais poderoso, maior também a responsabilidade da matilha em apaziguá-lo e honrá-lo. Pode ser adquirido múltiplas vezes.',
    page: '194',
    line: 13273,
    sourceUrl: source(13273),
  },
  {
    id: 'spiritualAttunement',
    name: 'Sintonia Espiritual',
    english: 'Spiritual Attunement',
    category: 'spiritual',
    max: 5,
    description:
      'Espíritos atendem aos Dons com mais eficácia ou disposição neste caern. Para cada ponto em Sintonia Espiritual, o jogador pode, uma vez por cena, adicionar esse número de dados ao teste para ativar um Dom enquanto o personagem estiver no caern. Pode ser adquirido múltiplas vezes.',
    page: '194–195',
    line: 13302,
    sourceUrl: source(13302),
  },
  {
    id: 'balmOfGaia',
    name: 'Bálsamo de Gaia',
    english: 'Balm of Gaia',
    category: 'amenity',
    max: 1,
    description:
      'O caern auxilia a recuperação física (fonte rejuvenescida, fauna abundante ou posto de primeiros socorros). Permite que cada Garou com acesso recupere 1 ponto de dano Agravado na Vitalidade ou 3 pontos de dano Superficial no início da sessão. Pode ser adquirido apenas uma vez por caern.',
    page: '195',
    line: 13319,
    sourceUrl: source(13319),
  },
  {
    id: 'ikonOfContemplation',
    name: 'Ícone de Contemplação',
    english: 'Ikon of Contemplation',
    category: 'amenity',
    max: 1,
    description:
      'O caern possui um marco que inspira e fortalece os Garou que meditam diante dele (troféu de inimigo, ruína sagrada ou talismã antigo). Permite recuperar 1 ponto adicional de Força de Vontade gasta ou danificada (Superficial) uma vez por sessão. Pode ser adquirido apenas uma vez por caern.',
    page: '195',
    line: 13328,
    sourceUrl: source(13328),
  },
  {
    id: 'kinBeacon',
    name: 'Farol de Parentes',
    english: 'Kin-Beacon',
    category: 'amenity',
    max: 1,
    description:
      'Lobisomens que ainda não sabem o que são sentem-se atraídos até este caern. Não possui sistema numérico fixo: o Narrador pode fazer Parentes aparecerem naturalmente no local em vez de exigir buscas em outros pontos. Pode ser adquirido apenas uma vez por caern.',
    page: '195',
    line: 13338,
    sourceUrl: source(13338),
  },
  {
    id: 'prestigious',
    name: 'Prestigioso',
    english: 'Prestigious',
    category: 'amenity',
    max: 5,
    description:
      'O caern tem história notável ou grande potencial para a nação Garou. Para cada ponto em Prestigioso, os membros do septo ou da matilha ligados ao caern tratam seu Renome como 1 ponto maior para fins de status entre outros lobisomens. Pode ser adquirido múltiplas vezes.',
    page: '195',
    line: 13357,
    sourceUrl: source(13357),
  },
];

export const W5_CAERN_TRAIT_MAP: Record<string, W5CaernTrait> = Object.fromEntries(
  W5_CAERN_TRAITS.map((trait) => [trait.id, trait]),
);

/** Cost reference (W5, p. 110): raising Caern Value to a new level costs New level × 5 XP collectively. */
export function caernNextLevelXp(currentValue: number): number | null {
  if (currentValue >= 5) return null;
  const next = Math.max(1, Math.min(5, Math.floor(currentValue) + 1));
  return next * 5;
}
