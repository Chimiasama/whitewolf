// SF20, pp. 123 e 129. Os valores são modificadores das cartas do jogo.
type Weapon = [technique: string, speed: number, damage: number, movement: number | null];
export const weapons: Record<string, Weapon> = {
  Canivete: ['Faca', 2, 1, 0], 'Bagh Nakh': ['Faca', 1, 1, 0], Cassetete: ['Armas de Impacto', 1, 0, 1],
  Bokken: ['Espada', 1, 3, 0], 'Soco Inglês': ['Soco', 0, 1, 0], 'Arco Grande': ['Arquearia', 1, 2, 0],
  'Arco Pequeno': ['Arquearia', 2, 1, 0], Yumi: ['Arquearia', 0, 4, null], 'Espada Larga': ['Espada', -1, 4, 0],
  'Faca Borboleta': ['Espada', 0, 2, 0], Cestus: ['Soco', 0, 2, 0], Corrente: ['Corrente / Chicote', 0, 2, -2],
  Chakram: ['Arremesso', 1, 1, -3], Porrete: ['Armas de Impacto', 0, 2, 0], 'Faca de Combate': ['Faca', 0, 3, 0],
  'Espada Gancho': ['Espada', 0, 3, 0], Katana: ['Espada', 1, 3, 0], Katar: ['Faca', 2, 3, 0], Faca: ['Faca', 2, 1, 0],
  Kris: ['Faca', 2, 2, 0], Kusari: ['Corrente / Chicote', 0, 2, -1], Kusarigama: ['Corrente / Chicote', 0, 3, -2],
  Naginata: ['Lança', 0, 4, 0], Ninjato: ['Espada', 1, 2, 1], Nunchaku: ['Cabos Conectados', 1, 2, 0],
  Pata: ['Espada', -2, 3, 0], Rapieira: ['Esgrima', 2, 1, 1], Navalha: ['Faca', 2, 2, 0], Sabre: ['Espada', 1, 3, 0],
  'Sabre de exibição': ['Espada', 1, 1, 1], Sai: ['Faca', 1, 0, 0], 'Shikomi-Zue (madeira)': ['Bastão', 0, 1, 2],
  'Shikomi-Zue (lâmina)': ['Lança', 1, 2, 1], Shinai: ['Espada', 1, 3, 0], 'Machado Pequeno': ['Machado', 1, 2, 0],
  Shuko: ['Soco', 0, 1, 0], Shuriken: ['Arremesso', 2, -2, 0], Foice: ['Faca', 0, 3, 0], Lança: ['Lança', 0, 3, 1],
  Bastão: ['Bastão', 0, 2, 1], 'Corrente de Aço': ['Corrente / Chicote', -1, 3, null],
  'Faca de Botão': ['Faca', 2, 2, 0], 'Faca de Arremessar': ['Arremesso', 0, 0, 0],
  Tonfa: ['Armas de Impacto', 0, 1, 0], Wakizashi: ['Faca', 1, 2, 0], Chicote: ['Corrente / Chicote', -1, 2, null],
  Pistola: ['Armas de Fogo', 2, 3, null], Fuzil: ['Armas de Fogo', 0, 5, null], Escopeta: ['Armas de Fogo', 1, 2, null],
  'Pistola Pesada': ['Armas de Fogo', 2, 4, null], 'Fuzil de Assalto': ['Armas de Fogo', 1, 6, null],
};
