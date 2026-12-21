export const camarillaCombinations: Record<string, { cost: number; needs: Record<string, number>; text: string }> = {
  'Estoicismo Rudimentar': {
    cost: 40, needs: { Fortitude: 8, Ofuscação: 4 },
    text: 'Enquanto exposto ao fogo ou à luz solar, gaste um ponto de sangue por hora. Nesse período, o dano dessas fontes passa a ser letal e pode ser absorvido normalmente. O efeito é involuntário.',
  },
  'Resistência do Mártir': {
    cost: 35, needs: { Auspícios: 4, Fortitude: 7 },
    text: 'Permite receber voluntariamente dano dirigido a alguém cujo sangue o vampiro já provou. Absorva normalmente a parcela transferida, até seu Vigor. O dano excedente permanece com o alvo original, que pode tentar absorvê-lo.',
  },
  'Evasão Inexpugnável': {
    cost: 42, needs: { Auspícios: 3, Rapidez: 7 },
    text: 'Gaste um ponto de sangue e teste Destreza + Esportes para interceptar ou evitar um projétil sólido. A dificuldade depende do projétil. Disparos de arma de fogo exigem dois sucessos à dificuldade 9 para serem apanhados.',
  },
};
