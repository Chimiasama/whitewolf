import type { ExaltedEdition } from '../lib/exalted';

type Charm = { name: string; skill: string; minimum: number; essence: number; prerequisite?: string; text: string };
const ox = 'Técnica do Corpo de Boi';
const arrow = 'Flecha Sábia';
const spirit = 'Olhar que Detecta Espíritos';
export const solarCharms: Record<ExaltedEdition, Charm[]> = {
  exalted2: [
    { name: ox, skill: 'Resistência', minimum: 1, essence: 1,
      text: 'Permanente. Pode ser adquirido até o nível de Resistência. Cada compra concede um nível −0, dois níveis −1, ou um nível −1 e dois níveis −2, à escolha do jogador.' },
  ],
  exalted3: [
    { name: ox, skill: 'Resistência', minimum: 1, essence: 1,
      text: 'Permanente. Pode ser adquirido até o nível de Resistência. Cada compra acrescenta um nível −1 e um −2 com Vigor 1–2, um −1 e dois −2 com Vigor 3–4, ou um −0, um −1 e um −2 com Vigor 5.' },
    { name: 'Meditação de Cura do Corpo', skill: 'Resistência', minimum: 2, essence: 1, prerequisite: ox,
      text: 'Custa 10 partículas. Após uma hora de repouso, teste Vigor + Resistência para acelerar a cura por um dia de repouso por um fator de Essência × sucessos, ou some os sucessos à técnica de tratamento citada no livro.' },
    { name: arrow, skill: 'Arquearia', minimum: 2, essence: 1,
      text: 'Custa uma partícula. Reduz em um o bônus defensivo de cobertura leve ou pesada, ou em um a Defesa de alvo descoberto. Após mirar, permite tratar cobertura total como +3 de Defesa se existir uma abertura para a flecha.' },
    { name: 'Visão sem Olhos', skill: 'Arquearia', minimum: 3, essence: 1, prerequisite: arrow,
      text: 'Custa uma partícula. Permite um ataque sem penalidades de condições visuais como breu ou neblina. Outras penalidades continuam aplicáveis.' },
    { name: 'Postura da Garça Graciosa', skill: 'Esportes', minimum: 1, essence: 1,
      text: 'Custa três partículas. Durante a cena, o Solar mantém equilíbrio perfeito em superfícies estreitas ou frágeis sem precisar testar Destreza + Esportes.' },
    { name: spirit, skill: 'Ocultismo', minimum: 1, essence: 1,
      text: 'Custa três partículas. Durante uma cena, permite enxergar espíritos imateriais.' },
    { name: 'Técnica de Percepção Sobrenatural', skill: 'Ocultismo', minimum: 2, essence: 1, prerequisite: spirit,
      text: 'Sem custo. A proximidade de um espírito ou do Povo Belo provoca um sinal sensorial. Some metade de Ocultismo, arredondada para cima, em sucessos num teste de Prontidão para perceber a criatura.' },
    { name: 'Meditação da Presença Harmoniosa', skill: 'Presença', minimum: 2, essence: 1,
      text: 'Por cinco partículas, concede três dados à influência social fora de Furtividade por uma cena. Reduz em um o custo em partículas de Encantos de influência social, até o mínimo de um. Por sete partículas, a duração passa a ser indefinida.' },
  ],
};

export const solarOxBody = ox;
