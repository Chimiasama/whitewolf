import { firstMummyJudge } from './mummyJudges';
import { firstMummySoulPowers, mummySoulAffinities, mummyUtterances } from './mummyPowers';
import { demonCatalogEntry } from './demonCatalog';
import demonPowerTextsJson from './demonPowerTexts.json' with { type: 'json' };
import demonHeirsToHellJson from './demonHeirsToHell.json' with { type: 'json' };
import demonFlowersOfHellJson from './demonFlowersOfHell.json' with { type: 'json' };
import mummyPowerTextsJson from './mummyPowerTexts.json' with { type: 'json' };
import { demonIncarnations, mummyDecree, mummyGuild, mummyGuildAffinity1, type ImmortalEdition } from '../lib/immortalTemplates';

const demonPowerTexts = demonPowerTextsJson as Record<string, string>;
const demonHeirsToHell = demonHeirsToHellJson as Record<string, { first: number; last: number; text: string }>;
const demonFlowersOfHell = demonFlowersOfHellJson as Record<string, { first: number; last: number; text: string }>;
const mummyPowerTexts = mummyPowerTextsJson as {
  mummy1Soul: Record<string, string>;
  mummy2Soul: Record<string, { text: string; line?: number }>;
  mummy2Guild: Record<string, { guild: string; line: number; text: string }>;
  mummy1Utterances: Record<string, string>;
  mummy2Utterances: Record<string, string>;
};
const MUMMY1_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Mummy%20the%20Curse%201ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs';
const MUMMY2_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Mummy%20the%20Curse%202ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs';

const demonNotes: Record<string,string> = {
  'Criação de personagem': 'Priorize Atributos em 5/4/3 e Habilidades em 11/7/4. Além das três Especialidades básicas, escolha uma que possa ameaçar a Cobertura. Defina Virtude, Vício, três Aspirações, Encarnação, Agenda, Cobertura, quatro poderes e a forma demoníaca. Distribua dez pontos em Vantagens, Primum e Coberturas adicionais. A primeira Cobertura começa em 7 e o Éter inicial é igual a esse valor.',
  'Embutidos e Explorações': 'Escolha quatro poderes, com pelo menos um Embutido da categoria favorecida pela Encarnação. Um Embutido deve ser sua Primeira Chave. Cada Exploração deve ter como pré-requisito um Embutido apropriado que o personagem já possui, aprovado pelo Narrador.',
  'Forma demoníaca': 'Escolha três Modificações, duas Tecnologias, uma Propulsão e um Processo. O Primum 3 concede outra Modificação. A forma reflete a função desempenhada pelo personagem quando era anjo.',
  Comprometimentos: 'Com quem você compartilhou uma parte de si quando caiu?\n\nQuem suspeita que você não é humano, mas ainda não sabe?\n\nQuem poderia entregá-lo aos anjos agora, se quisesse?\n\nA quem você confiaria sua parte mais verdadeira se realmente precisasse?\n\nQuem acha que tem algo contra você, quando na verdade tem só uma ilusão?',
  Experiência: 'Atributo: 4. Habilidade: 2. Especialidade: 1. Vantagem: 1. Embutido ou Exploração: 2. Primum: 5. Força de Vontade permanente perdida: 1 para recomprar. Cobertura usa regras próprias de Experiência de Cobertura.',
  'Matéria-Prima': 'Embutido Cacofônico. Teste Manipulação + Ofícios para destruir um objeto e atrair outro de mesmo Tamanho por coincidência sobrenatural. Em caso de sucesso, o substituto chega em até uma hora.',
  'Ler Hostilidade': 'Embutido Instrumental. Teste Raciocínio + Lábia. Com sucesso, até o fim da cena o demônio reconhece a intenção hostil de quem entra e não é surpreendido por esses personagens.',
  'No Meu Bolso': 'Embutido Mundano. Teste Destreza + Furto para produzir das possibilidades da Cobertura um objeto que caiba razoavelmente no bolso.',
  'Nunca Estive Aqui': 'Embutido Mundano. Teste Manipulação + Furtividade menos a Determinação da testemunha. Em caso de sucesso, ela esquece a presença do demônio na cena anterior, sem perder outras lembranças dele.',
  'Desejo do Coração': 'Embutido Vocal. Teste Raciocínio + Empatia menos o Autocontrole do alvo. Com sucesso, descubra uma Aspiração por ponto de Primum, começando pelas de curto prazo. Se o Primum exceder o número de Aspirações, pode revelar Virtude ou Vício.',
  'Placas Blindadas': 'A forma tem armadura 3/2 em todo o corpo. As placas integram o corpo e aplicam −1 à Defesa e ao Deslocamento enquanto ativas.',
  Asas: 'O demônio pode voar. Ao voar, use fator de espécie 10 no cálculo do Deslocamento.',
};
const revisedJudges: Record<string, string> = {
  'Am-Khaibit': 'O Devorador de Sombras julga crimes contra a humanidade, em especial o assassinato em massa.',
  'Arem-Abfu': 'O Juiz Final julga crimes contra o cosmos, sobretudo quando a feitiçaria ou a ciência ultrapassa o lugar reservado à humanidade.',
  Kenemti: 'O Penitente condena a blasfêmia e a profanação do que é sagrado.',
  Nebha: 'A Chama julga a mentira e o engano.',
  'Neheb-Ka': 'Aquele que Une julga as faltas nascidas do orgulho e da arrogância humana.',
  'Unem-Besek': 'O Devorador de Entranhas julga a usurpação de terras, a privação de sustento e a ruptura do domínio legítimo.',
  'Usekh-Nemtet': 'O Primeiro Juiz julga aqueles que desafiam os Juízes na busca da imortalidade, inclusive os Ressurgidos.',
};
export function immortalReference(edition: ImmortalEdition, name: string) {
  const first = edition === 'mummy1';
  let source = edition === 'demon' ? 'Demon: The Descent · pp. 76–89 e 196' : first ? 'Mummy: The Curse 1ª edição · pp. 64–74' : 'Mummy: The Curse 2ª edição · pp. 93–102';
  let sourceUrl: string | undefined;
  let text = '';
  if (edition === 'demon') {
    const power = demonCatalogEntry(name);
    if (power) {
      source = `Demon: The Descent · transcrição em docs, linha ${power.line} · consulta em PT-BR`;
      sourceUrl = `https://github.com/Chimiasama/whitewolf/blob/main/docs/Demon%20the%20Descent%201ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs#L${power.line}`;
      const prerequisites = power.prerequisites?.length ? `\n\nEmbutidos sugeridos · ${power.prerequisites.join(', ')}. Outro Embutido pode servir com aprovação do Narrador.` : '';
      const detail = demonPowerTexts[power.name];
      text = [`Categoria · ${power.group} (${power.original}).`, detail ?? '', prerequisites.trim()].filter(Boolean).join('\n\n');
    } else if (Object.hasOwn(demonHeirsToHell, name)) {
      const entry = demonHeirsToHell[name];
      return { title: name, text: entry.text, source: `Demon: The Descent — Heirs to Hell · linhas ${entry.first}–${entry.last}`, language: 'pt-BR' as const };
    } else if (Object.hasOwn(demonFlowersOfHell, name)) {
      const entry = demonFlowersOfHell[name];
      return { title: name, text: entry.text, source: `Demon: The Descent — Flowers of Hell · linhas ${entry.first}–${entry.last}`, language: 'pt-BR' as const };
    } else if (Object.hasOwn(demonNotes, name)) {
      text = demonNotes[name];
    }
    if (Object.hasOwn(demonIncarnations, name)) text = `Categoria favorecida de Embutidos: ${demonIncarnations[name]}. Registre pelo menos um Embutido dessa categoria.`;
  } else {
    const judge = first ? firstMummyJudge(name) : undefined;
    if (judge) {
      source = `Mummy: The Curse 1ª edição · Juízes de Duat, linha ${judge.line}`;
      sourceUrl = `${MUMMY1_DOC_URL}#L${judge.line}`;
      const decree = judge.pillar ? `Pilar definidor: ${judge.pillar}. Afinidade inicial: ${judge.affinities[0]}.`
        : name === 'Arem-Abfu' ? 'Role um dado de dez faces e divida por dois, arredondando para cima, para obter o Decreto.'
        : 'O jogador escolhe o Decreto.';
      text = `${decree}\n\nAfinidades favorecidas: ${judge.affinities.join(', ')}.`;
    }
    if (!first && Object.hasOwn(revisedJudges, name)) {
      source = 'Mummy: The Curse 2ª edição · pp. 55–61 e 97';
      text = revisedJudges[name];
    }
    const utterance = mummyUtterances[first ? 'mummy1' : 'mummy2'].find(entry => entry.name === name);
    if (utterance) {
      source = `Mummy: The Curse ${first ? '1ª' : '2ª'} edição · transcrição em docs, linha ${utterance.line} · consulta em PT-BR`;
      sourceUrl = `${first ? MUMMY1_DOC_URL : MUMMY2_DOC_URL}#L${utterance.line}`;
      const header = 'Elocução.' + utterance.tiers.map((tier, index) =>
        `\n\nGrau ${index + 1} · ${tier.pillar} ${'●'.repeat(tier.dots)}`).join('');
      const detail = (first ? mummyPowerTexts.mummy1Utterances : mummyPowerTexts.mummy2Utterances)[utterance.name];
      text = detail ? `${header}\n\n${detail}` : header;
    }
    if (first && Object.hasOwn(firstMummySoulPowers, name)) {
      const power = firstMummySoulPowers[name];
      source = `Mummy: The Curse 1ª edição · Afinidades, linha ${power.line} · consulta em PT-BR`;
      sourceUrl = `${MUMMY1_DOC_URL}#L${power.line}`;
      const detail = mummyPowerTexts.mummy1Soul[name];
      text = [`Afinidade da Alma. Requisito para uso · ${power.pillar} ${'●'.repeat(power.minimum)}.`, detail ?? ''].filter(Boolean).join('\n\n');
    } else if (first && Object.hasOwn(mummyPowerTexts.mummy1Soul, name)) {
      const line = name === 'Glória Sepultada' ? 7885 : name === 'Cetro do Rei-Deus' ? 8068 : undefined;
      source = `Mummy: The Curse 1ª edição · Afinidades${line ? `, linha ${line}` : ''} · consulta em PT-BR`;
      if (line) sourceUrl = `${MUMMY1_DOC_URL}#L${line}`;
      text = `Afinidade da Alma comum a todos os Decretos.\n\n${mummyPowerTexts.mummy1Soul[name]}`;
    }
    if (!first) {
      const pillar = Object.entries(mummySoulAffinities).find(([, names]) => names.includes(name))?.[0];
      if (pillar) {
        const entry = mummyPowerTexts.mummy2Soul[name];
        const header = pillar === 'Todos' ? 'Afinidade da Alma comum a todos os Decretos.'
          : `Afinidade da Alma do Pilar ${pillar}. Exige pelo menos um círculo no Pilar para uso.`;
        text = [header, entry?.text ?? ''].filter(Boolean).join('\n\n');
        if (entry?.line) {
          source = `Mummy: The Curse 2ª edição · Afinidades da Alma, linha ${entry.line} · consulta em PT-BR`;
          sourceUrl = `${MUMMY2_DOC_URL}#L${entry.line}`;
        }
      } else if (Object.hasOwn(mummyPowerTexts.mummy2Guild, name)) {
        const guildAff = mummyPowerTexts.mummy2Guild[name];
        source = `Mummy: The Curse 2ª edição · Afinidade de Guilda (${guildAff.guild}), linha ${guildAff.line} · consulta em PT-BR`;
        sourceUrl = `${MUMMY2_DOC_URL}#L${guildAff.line}`;
        text = `Afinidade de Guilda (${guildAff.guild}).\n\n${guildAff.text}`;
      }
    }
    const decree = mummyDecree(name), guild = mummyGuild(name);
    if (decree) text = `Pilar definidor: ${decree.pillar}. Escolha entre ${decree.attributes.join(' e ')} para receber um ponto gratuito.${first ? '' : ` Afinidade gratuita: ${decree.affinity}.`}`;
    if (guild) text = `Receptáculo favorecido: ${guild.vessel}. ${first ? 'Afinidade gratuita: ' + mummyGuildAffinity1[name] : 'Escolha uma Afinidade de Guilda: ' + guild.affinities.join(', ')}.`;
    if (name === 'Criação de personagem') text = first
      ? 'Crie a base humana da primeira edição. Depois escolha Decreto, Juiz, Guilda, Atributo favorecido, Pilares, Afinidades e Elocuções. Distribua sete pontos de Vantagem. A Memória começa em três e o Sekhem normalmente começa em dez. A criação também concede 20 XP.'
      : 'Crie a base humana revisada com três Aspirações. Aplique Equilíbrio, Fardo, Decreto, Juiz, Guilda, Atributo favorecido, Pilares, Afinidades e Elocuções. Distribua dez pontos de Vantagem, além de Culto 1 e Tumba 1 gratuitos. A Memória começa em três e a criação concede dez Experiências.';
    if (name === 'Experiência') text = first
      ? 'Atributo: novo nível × 4. Habilidade: novo nível × 3. Especialidade: 3. Vantagem: novo nível × 2. Pilar definidor: novo nível × 2. Outro Pilar: novo nível × 3. Afinidade favorecida: 15. Outra Afinidade: 17. Elocução: 15. Memória: novo nível × 3.'
      : 'Atributo: 4. Habilidade: 2. Especialidade: 1. Vantagem: 1. Pilar definidor: 2. Outro Pilar: 3. Afinidade ou Elocução: 4. Memória: 3, somente com Experiência de Reminiscência.';
    if (name === 'Pilares') text = first
      ? 'Distribua nove pontos. Nenhum Pilar ultrapassa o do Decreto e no máximo um fica vazio. O quinto círculo custa dois pontos e exige pelo menos um ponto nos outros quatro Pilares. Cada três pontos de Vantagem compram um ponto adicional para a alocação.'
      : 'Distribua nove pontos entre Ab, Ba, Ka, Ren e Sheut. Cada Pilar pode ir de zero a cinco e nenhum pode superar o Pilar definidor do Decreto.';
    if (name === 'Afinidades e Elocuções') text = first
      ? 'Receba a Afinidade de Guilda e a Afinidade da Alma do Juiz e Decreto. Escolha outra Afinidade e uma Elocução com pré-requisitos cumpridos. Se todos os Pilares tiverem pontos, escolha uma segunda Elocução.'
      : 'Receba a Afinidade do Decreto. Escolha uma da Guilda, uma da Alma associada ao Pilar definidor e outra da Alma. Escolha duas Elocuções além da Elocução inata Sonhos dos Deuses Mortos.';
  }
  if (edition === 'demon' && ['Placas Blindadas','Asas'].includes(name) && !sourceUrl) source = 'Demon: The Descent · capítulo 3, forma demoníaca';
  return text ? { title:name, text, source, ...(sourceUrl ? { sourceUrl } : {}), language:'pt-BR' as const } : undefined;
}
