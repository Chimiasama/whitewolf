import { Clan, Loresheet } from "../types";
import references from "./v5LoresheetReferences.json";
import supplementReferences from "./v5SupplementLoresheets.json";

/**
 * PT-BR corebook, pp. 382–406 (25 sheets), plus all 68 V5 supplement sheets
 * in v5SupplementLoresheets.json (Anarch, Camarilla, Fall of London, Forbidden
 * Religions, Cults of the Blood Gods, Let the Streets Run Red, Chicago by Night).
 * Total: 93 Loresheets (465 independent player benefits). IDs remain stable.
 */
const allLoresheets = [...references, ...supplementReferences];
export const V5_LORESHEETS: Loresheet[] = allLoresheets.map((sheet) => ({
  id: sheet.id,
  name: sheet.name,
  description: sheet.description,
  allowedClans: 'allowedClans' in sheet ? (sheet.allowedClans as Clan[] | undefined) : undefined,
  levels: sheet.levels,
}));

export const LORESHEET_PURCHASE_RULE =
  "Cada benefício é independente: você pode comprar o de 2 pontos sem comprar o de 1. Comprar os dois custa 3 pontos. Na criação, o custo sai do mesmo orçamento de Vantagens e Antecedentes; não há uma reserva extra para Fichas de Conhecimento. A compra não concede os demais benefícios da ficha. Algumas fichas exigem um clã específico. Fonte: Vampiro: A Máscara — Livro Básico, 5ª edição, p. 190. Após a criação, cada benefício custa seu valor em pontos × 3 XP (p. 152).";

/** Includes regional Low Clans Brujah/Tremere; classification remains a chronicle decision. */
export const LOW_CLAN_DISCIPLINES = ['animalism','auspex','celerity','dominate','fortitude','obfuscate','potence','presence','protean','bloodsorcery'];
