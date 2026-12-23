import { vigilCatalogOrganization, vigilTactics } from './vigilCatalog';
import vigilPowerTextsJson from './vigilPowerTexts.json' with { type: 'json' };
import { professions, slasherTraits, undertakingOf, type VigilEdition } from '../lib/vigil';

type VigilPowerText = { line: number; text: string };
const vigilPowerTexts = vigilPowerTextsJson as {
  vigil1Endowments: Record<string, VigilPowerText>;
  vigil1Tactics: Record<string, VigilPowerText>;
  vigil2Endowments: Record<string, VigilPowerText>;
  vigil2Tactics: Record<string, VigilPowerText>;
};
const VIGIL1_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Hunter%20the%20Vigil%201ed%20(Cr%C3%B4nica%20das%20trevas)%20ingl%C3%AAs';
const VIGIL2_DOC_URL = 'https://github.com/Chimiasama/whitewolf/blob/main/docs/Hunter%20the%20Vigil%202ed%20(Cr%C3%B4nica%20das%20Trevas)%20ingl%C3%AAs';

const slasherRules: Record<string, [string, string]> = {
  Vingador: ['Aplica a Defesa inteira a cada ataque do turno que normalmente permita Defesa.', 'Determinação + Autocontrole para se afastar temporariamente da missão diante de outro objetivo.'],
  Lenda: ['Uma vez por cena, quando alguém cumpre uma das regras sobrenaturais da lenda, teste Atributo característico + Ocultismo. Use os sucessos para recuperar Força de Vontade, curar dano ou receber dados de bônus de uso único ligados ao objetivo da lenda.', 'Defina com o Narrador uma fraqueza específica associada à lenda. Repulsão ou banimento disparado por essa fraqueza ocorre sem teste de resistência.'],
  Bruto: ['Ignora penalidades de ferimentos. Quando a Vitalidade se enche com dano letal, um teste reflexivo de Vigor bem-sucedido o mantém ativo até sofrer mais um ferimento.', 'Testes de Percepção recebem −3 dados. Empates para perceber alguém escondido favorecem o outro personagem.'],
  Máscara: ['Dispensa sono e alimentação. Cada ataque bem-sucedido causa um único ponto de dano, mesmo se for sobrenatural. Danos incidentais seguem a regra normal.', 'Não lê nem produz linguagem significativa. Para compreender fala, teste Inteligência + Autocontrole.'],
  Sedutor: ['No primeiro encontro, dispute Presença + Habilidade Social contra Inteligência + Lábia. Se vencer, o alvo perde os benefícios de Bom Senso e Senso de Perigo contra o Sedutor e sofre −5 na Iniciativa contra ele.', 'Defina com o Narrador o gatilho que rompe a fachada social do personagem.'],
  Psicopata: ['Pode provocar uma distração sobrenatural com um turno de conversa. A regra não se aplica em combate nem diante de testemunhas que não sejam Slashers.', 'Uma tentativa malsucedida de encantar o alvo provoca obsessão.'],
  Incomum: ['Recebe Senso de Direção. Em território conhecido por pelo menos um mês, testes de orientação e outras ações previstas pelo Talento recebem +3. Em perseguições a pé nesse território, ignora penalidades de terreno.', 'A aparência incomum produz reações sociais hostis e atrai atenção.'],
  Mutante: ['Escolha manifestações sobrenaturais da mutação, como garras ou pele endurecida, e registre-as com o Narrador.', 'Falha automaticamente em testes sociais contra quem já viu seu rosto, salvo Intimidação. Registre também sua sensibilidade característica.'],
  Gênio: ['Teste Inteligência + Empatia para traçar um perfil. Quem dissimula motivações pode disputar com Manipulação + Lábia. Com sucesso, o Gênio vence empates em disputas contra o alvo e ganha a Iniciativa contra ele.', 'Variáveis imprevistas podem abalar seu controle.'],
  Maníaco: ['Após observar um personagem, dispute Inteligência + Determinação contra a Moralidade dele, ou contra Raciocínio + Lábia se ele estiver dissimulando seus hábitos. Uma vitória concede a regra de repetir oitos nas disputas contra ele. Uma derrota impõe −3 em novas tentativas contra ele.', 'A inquietação que o Maníaco provoca torna-se evidente em interações prolongadas.'],
};

export function vigilReference(edition: VigilEdition, title: string) {
  const slasher = edition === 'slasher';
  const second = edition === 'vigil2';
  let source = slasher ? 'Slasher · capítulo 2, pp. 88–116' : second ? 'Hunter: The Vigil 2ª edição · capítulo 3' : 'Hunter: The Vigil 1ª edição · capítulo 2, pp. 54–64';
  let sourceUrl: string | undefined;
  let text = '';
  if (title === 'Criação de personagem') text = slasher
    ? 'O suplemento usa a base humana da primeira edição. Distribua Atributos em 5/4/3 e Habilidades em 11/7/4. A Senda concede um Atributo característico inicial de 4 para Retalhador ou 5 para Flagelo. O quinto ponto do Retalhador custa dois da categoria. Escolha duas Habilidades da Senda com pelo menos dois pontos e dedique pelo menos uma das três Especialidades a uma delas. Distribua sete pontos de Vantagens. A Moralidade inicial vai de zero a quatro, sem conversão em experiência. O mesmo modelo pode representar um personagem de jogador, antagonista ou coadjuvante.'
    : second
      ? 'Escolha conceito, três Aspirações, Virtude, Vício e ao menos uma Pedra de Toque. Distribua Atributos em 5/4/3, Habilidades em 11/7/4 e três Especialidades. A célula pode escolher três Táticas favorecidas. Todos recebem Treinamento Profissional 1. Pacto ou conspiração concede Status 1, e conspiração concede dois Dons iniciais. Distribua sete pontos de Méritos. A Integridade inicial é 7. O livro também concede três Experiências para compras iniciais.'
      : 'Faça um mortal da primeira edição e aplique o modelo de caçador. A Profissão concede uma Especialidade adicional numa das duas Habilidades associadas. O patamar define a filiação: célula independente, pacto ou conspiração. Para começar filiado, compre pelo menos um ponto de Status na organização.';
  if (second && title === 'Treinamento Profissional') text = 'Escolha uma profissão e duas Habilidades profissionais.\n\n• Rede de contatos: receba dois pontos de Contatos ligados à área.\n\n•• Educação contínua: testes com Habilidades profissionais recebem a regra de repetir noves.\n\n••• Conhecimento amplo: escolha uma terceira Habilidade profissional e duas Especialidades no grupo.\n\n•••• Treinamento em serviço: ganhe um ponto em uma Habilidade profissional. Novos pontos comprados nessas Habilidades concedem uma Batida.\n\n••••• Rotina: gaste um ponto de Força de Vontade antes de um teste de Habilidade profissional para refazer os dados que falharam na primeira rolagem.';
  if (slasher && undertakingOf(title)) {
    const entry = undertakingOf(title)!;
    text = `${entry.prior ? `Flagelo derivado da Senda ${entry.prior}. Possui os Talentos e Fragilidades das duas Sendas.` : 'Retalhador.'}\n\nAtributos característicos possíveis: ${entry.attributes.join(', ')}.\n\nHabilidades da Senda: ${entry.skills.join(', ')}.\n\n${slasherTraits(title).map((trait, index) =>
      [trait, slasherRules[entry.prior && index < 2 ? entry.prior : title][index % 2]].join('\n\n')).join('\n\n')}`;
  }
  if (edition === 'vigil1' && Object.hasOwn(professions, title)) text = `Habilidades associadas à Profissão: ${professions[title].join(' e ')}. Escolha uma Especialidade adicional em uma delas.`;
  const organization = slasher ? undefined : vigilCatalogOrganization(edition, title);
  if (organization) {
    const entry = (second ? vigilPowerTexts.vigil2Endowments : vigilPowerTexts.vigil1Endowments)[title];
    source = entry
      ? `Hunter: The Vigil ${second ? '2ª' : '1ª'} edição · Dons, linha ${entry.line} · consulta em PT-BR`
      : second ? 'Hunter: The Vigil 2ª edição · Dons, pp. 102–124' : 'Hunter: The Vigil 1ª edição · Dons das conspirações';
    if (entry) sourceUrl = `${second ? VIGIL2_DOC_URL : VIGIL1_DOC_URL}#L${entry.line}`;
    text = `Dom da conspiração ${organization}.` + (entry ? `\n\n${entry.text}` : '');
  }
  if (vigilTactics[edition].some(name => name === title)) {
    const entry = (second ? vigilPowerTexts.vigil2Tactics : vigilPowerTexts.vigil1Tactics)[title];
    source = entry
      ? `Hunter: The Vigil ${second ? '2ª' : '1ª'} edição · Táticas, linha ${entry.line} · consulta em PT-BR`
      : second ? 'Hunter: The Vigil 2ª edição · Táticas, pp. 154–161' : 'Hunter: The Vigil 1ª edição · Táticas, pp. 211–228';
    if (entry) sourceUrl = `${second ? VIGIL2_DOC_URL : VIGIL1_DOC_URL}#L${entry.line}`;
    text = 'Tática da célula.' + (entry ? `\n\n${entry.text}` : '');
  }
  return text ? { title, text, source, ...(sourceUrl ? { sourceUrl } : {}), language: 'pt-BR' as const } : undefined;
}
