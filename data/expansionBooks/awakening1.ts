import { awakeningOrders, awakeningPaths, awakeningXp } from '../awakening1';
import bookData from './awakening1Catalog.json' with { type: 'json' };
import legaciesData from './awakening1Legacies.json' with { type: 'json' };
import imperialData from './awakening1Imperial.json' with { type: 'json' };
import tomeMysteriesData from './awakening1TomeMysteries.json' with { type: 'json' };

const book = 'Mago: O Despertar · 1ª edição';
const reference = (line: number, text: string) => ({ line, text, book });
const refs: Record<string, { line:number; text:string; book:string }> = { ...bookData.refs, ...legaciesData, ...imperialData, ...tomeMysteriesData };
Object.assign(refs, {
  Arcanos: reference(2803, 'O personagem recebe dois círculos num Arcano, dois círculos num segundo Arcano e um círculo num terceiro Arcano. Dois desses Arcanos precisam ser os Arcanos Regentes de sua Senda. Por último, o personagem recebe mais um círculo que ele poderá colocar onde quiser.'),
  Clássicos: reference(2825, 'Invista seis círculos em Clássicos. O índice de um Clássico é igual ao índice mais alto do Arcano necessário para lançá-lo. Nenhum dos Arcanos exigidos pelo Clássico pode ultrapassar o índice do personagem.'),
  Gnose: reference(2663, 'O Despertar concede um círculo de Gnose. Cada círculo adicional custa três dos sete pontos iniciais de Vantagens. Gnose 1, 2 e 3 permitem armazenar 10, 11 e 12 pontos de Mana, respectivamente, e gastar um ponto por turno por círculo de Gnose.'),
  Mana: reference(3192, 'O Mana é a forma fluida do Primórdio. Os magos o usam para magia improvisada fora dos Arcanos Regentes, feitiços simpáticos, efeitos que exigem Mana e restauração do Padrão. O Mana inicial é igual à Sabedoria.'),
  Sabedoria: reference(2548, 'A Moralidade do Desperto chama-se Sabedoria e começa em 7. Ela mede como o mago usa o poder que adquiriu.'),
  'Língua Sublime': reference(2672, 'As ordens ensinam a Língua Sublime atlante aos seus iniciados. Um membro de ordem recebe esta Vantagem de graça. Um apóstata precisa comprá-la.'),
  'Experiência': reference(2841, awakeningXp.map(([name, cost]) => `${name} · ${cost}`).join('\n\n')),
});
for (const [name, path] of Object.entries(awakeningPaths)) {
  const description = refs[name]?.text ?? '';
  refs[name] = reference(refs[name]?.line ?? 2758, `${description}\n\nArcanos Regentes · ${path.ruling.join(' e ')}\n\nArcano Inferior · ${path.inferior}\n\nAtributo de Resistência preferencial · ${path.resistance === 'Determinação' ? 'Perseverança' : path.resistance} +1`.trim());
}
for (const [name, skills] of Object.entries(awakeningOrders)) {
  const description = refs[name]?.text ?? '';
  refs[name] = reference(refs[name]?.line ?? 2774, name === 'Apóstata' ?
    'Um apóstata pratica magia sem filiação a uma ordem. Ele pode comprar Língua Sublime com suas Vantagens iniciais.' :
    `${description}\n\nEspecializações Clássicas · ${skills.join(', ')}. O bônus aplica-se ao uso dessas Habilidades em Clássicos; essas Especializações não consomem as três da base humana.`.trim());
}
export default { powers: bookData.powers, refs };
