import { solarCharms } from './exaltedCharms';
import { exaltedBackgrounds, exaltedSkills, exaltedVirtues, isSolar2, type ExaltedCharacter } from '../lib/exalted';

export const solarMerits: Record<string, { dots: number[]; text: string }> = {
  Ambidestria: { dots: [1, 2], text: 'Remove a penalidade de −1 por usar a mão não dominante. No nível dois, os pés também são preênseis.' },
  Artefato: { dots: [2, 3, 4, 5], text: 'Um objeto de poder da Criação. Armas e armaduras de materiais mágicos normalmente começam em três pontos. Um artefato pode dar acesso a Evocações.' },
  Apoio: { dots: [2, 3, 4], text: 'Posição formal numa organização. O nível mede sua autoridade e acesso aos meios dela.' },
  Culto: { dots: [1, 2, 3, 4, 5], text: 'Pessoas que veneram o personagem. O nível mede a extensão da fé e o alcance de seus benefícios.' },
  'Senso de Perigo': { dots: [3], text: 'Um instinto incomum de perceber ameaças iminentes.' },
  'Senso de Direção': { dots: [1], text: 'Capacidade de manter a orientação mesmo sem marcos familiares.' },
  'Memória Eidética': { dots: [2], text: 'Capacidade de recordar com precisão detalhes de experiências anteriores.' },
  Familiar: { dots: [1, 2, 3], text: 'Companheiro animal com um vínculo especial com o personagem.' },
  Seguidores: { dots: [1, 2, 3], text: 'Pessoas leais ao personagem que o ajudam e acompanham.' },
  Gigante: { dots: [4], text: 'Exige Vigor 3. A estatura excepcional concede um nível adicional de Vitalidade −0 e impõe −3 aos testes de disfarce para se passar por alguém de menor estatura.' },
  'Pedra do Lar': { dots: [2, 4], text: 'Gema sobrenatural nascida de um santuário de Essência.' },
  Influência: { dots: [1, 2, 3, 4, 5], text: 'Renome ou influência social em um domínio da Criação.' },
  Idioma: { dots: [1], text: 'Cada aquisição representa um idioma adicional.' },
  Santuário: { dots: [3, 5], text: 'Estrutura erguida num foco de Essência para canalizar seu poder.' },
  Mentor: { dots: [1, 2, 3], text: 'Um mestre que compartilha conhecimento e orientação.' },
  'Artista Marcial': { dots: [4], text: 'Permite adquirir pontos em Artes Marciais e aprender os Encantos dos estilos para os quais o personagem se qualificar.' },
  Recursos: { dots: [1, 2, 3, 4, 5], text: 'Riqueza, renda e acesso a bens. O nível estabelece o que o personagem pode adquirir regularmente.' },
};
const skills: Record<string,string> = {
  Arquearia: 'Manejo de arcos e outras armas de projétil cobertas pela Habilidade.',
  'Artes Marciais': 'Treinamento em técnicas de combate. Na 3ª edição, exige o Mérito Artista Marcial e é comprada separadamente para cada estilo.',
  'Armas Brancas': 'Luta com espadas, lanças e outras armas de contato.',
  Arremesso: 'Uso de armas arremessadas, como facas e dardos.',
  Guerra: 'Comando, estratégia e tática em conflitos armados.',
  Integridade: 'Firmeza das convicções e resistência à influência que procura mudá-las.',
  Performance: 'Expressão artística diante de plateias por música, dança, atuação ou oratória.',
  Presença: 'Influência pessoal exercida diretamente por carisma, persuasão ou intimidação.',
  Resistência: 'Capacidade de suportar esforço, ferimentos e privações.',
  Sobrevivência: 'Orientação e sobrevivência em ambientes selvagens e trato com animais.',
  Ofícios: 'Construção, reparo e criação de objetos. Na 3ª edição, registra-se um Ofício separado por área de prática.',
  Investigação: 'Busca e interpretação de pistas e informações.',
  Erudição: 'Conhecimento acadêmico, tradição, história e teoria.',
  Medicina: 'Diagnóstico e tratamento de ferimentos e doenças.',
  Ocultismo: 'Conhecimento da Essência, dos espíritos e das artes sobrenaturais.',
  Esportes: 'Proezas físicas como correr, saltar e escalar.',
  Prontidão: 'Atenção ao ambiente e percepção de ameaças.',
  Esquiva: 'Movimento para evitar ataques e outros perigos.',
  Furto: 'Furtos, arrombamentos e conhecimento de artifícios criminosos.',
  Furtividade: 'Mover-se ou permanecer sem ser percebido.',
  Burocracia: 'Administração, comércio e funcionamento das instituições.',
  Linguística: 'Uso de idiomas, escrita e comunicação pela palavra escrita.',
  Cavalgar: 'Condução de montarias e combate montado.',
  Navegação: 'Condução de embarcações e manejo de sua tripulação.',
  Socialização: 'Etiqueta, costumes e percepção das relações sociais.',
  Briga: 'Combate desarmado sem recorrer a um estilo de Artes Marciais.',
};
const castes: Record<string, [string,string]> = {
  Aurora: ['Seu brilho inspira temor e imponência durante uma cena.', 'No auge da anima, aumenta a Iniciativa ao retornar à base depois de um ataque decisivo bem-sucedido. Pode restaurar Encantos de combate e movimento por dez partículas uma vez por dia e soma metade da Essência, arredondada para cima, a tentativas de intimidar.'],
  Zênite: ['A anima pode incinerar cadáveres e proteger o Solar contra criaturas das trevas.', 'Pode incinerar cadáveres e transmitir sentimentos do falecido, fortalecer um ataque decisivo contra uma criatura das trevas ou compelir um espírito a se materializar.'],
  Crepúsculo: ['Pode usar a anima como escudo.', 'Pode obter Dureza 5 por um turno, desaparecer até o próximo pôr do sol ou fazer um pacto com certos espíritos para torná-los familiares.'],
  Noite: ['Pode silenciar a manifestação da anima e envolver-se num manto que dificulta a detecção.', 'Pode tratar um gasto periférico como pessoal por um instante, ignorar penalidades de Furtividade e, no auge da anima, ocultar a própria identidade.'],
  Eclipse: ['Pode sancionar juramentos e invocar imunidade diplomática perante espíritos, demônios e o Povo Belo.', 'Pode consagrar juramentos, reivindicar imunidade diplomática e aprender poderes de entidades que possuam a palavra-chave Eclipse.'],
};
const attributes: Record<string,string> = {
  Força: 'Potência física para erguer, empurrar ou golpear.', Destreza: 'Agilidade, equilíbrio e coordenação.', Vigor: 'Resistência física a cansaço e trauma.',
  Carisma: 'Magnetismo pessoal e capacidade de inspirar.', Manipulação: 'Capacidade de conduzir decisões por meios indiretos.', Aparência: 'Impacto da apresentação e das características visíveis.',
  Percepção: 'Capacidade de notar detalhes.', Inteligência: 'Raciocínio analítico, aprendizado e memória.', Raciocínio: 'Rapidez para reagir e decidir sob pressão.',
};
const virtues = ['Empatia e disposição a perdoar.', 'Resistência emocional diante de dificuldades.', 'Autocontrole e clareza sob pressão.', 'Coragem diante de perigo.'];
const backgrounds = ['Amigos que prestam ajuda.', 'Dispositivo maravilhoso, geralmente da Primeira Era.', 'Posição e posto numa organização.', 'Fontes de informação em lugares úteis.', 'Mortais que veneram o personagem.', 'Companheiro animal.', 'Mortais que seguem o personagem.', 'Alcance do personagem na sociedade.', 'Local de poder e Essência.', 'Professor e conselheiro.', 'Dinheiro e bens materiais.'];

export function exaltedReference(c: ExaltedCharacter, name: string) {
  const second = isSolar2(c);
  const source = second ? 'Exalted 2ª edição · capítulos 2 e 3' : 'Exalted 3ª edição · capítulos 3 e 4';
  if (name === 'Experiência') return {
    title: name, language: 'pt-BR' as const, source: second ? 'Exalted 2ª edição · capítulo 6' : 'Exalted 3ª edição · pp. 177–178',
    text: second
      ? 'Atributo: nível atual × 4. Habilidade de Casta ou Favorecida: nível atual × 2, menos 1. Outra Habilidade: nível atual × 2. Habilidade nova: 3. Essência: nível atual × 8. Virtude: nível atual × 3. Força de Vontade: nível atual × 2. Encanto Solar: 8 se associado a uma Habilidade de Casta ou Favorecida e 10 nos demais casos. Feitiço: 8 com Ocultismo de Casta ou Favorecido e 10 nos demais casos. O livro também estabelece períodos de treinamento.'
      : 'Cada personagem recebe cinco pontos de experiência por sessão. Atributo: nível atual × 4. Habilidade de Casta ou Favorecida: nível atual × 2, menos 1. Outra Habilidade: nível atual × 2. Habilidade nova ou Especialização: 3. Mérito do tipo Comprado: novo nível × 3. Força de Vontade: 8. Encanto Solar: 8 para Habilidade de Casta ou Favorecida e 10 nos demais casos. Encantos de Artes Marciais usam Briga para o desconto e feitiços usam Ocultismo. Evocação: 10. A experiência Solar pode comprar outras características, mas não Encantos Solares.',
  };
  const charm = solarCharms[c.edition].find(item => item.name === name);
  if (charm) return { title: name, text: charm.text, source: `${second ? 'Exalted 2ª edição · capítulo 5' : 'Exalted 3ª edição · capítulo 6'} · consulta em PT-BR`, language: 'pt-BR' as const };
  const text = castes[name]?.[second ? 0 : 1] ?? attributes[name] ?? (exaltedSkills(c.edition).includes(name) ? skills[name] : undefined)
    ?? (second ? virtues[exaltedVirtues.indexOf(name)] ?? backgrounds[exaltedBackgrounds.indexOf(name)] : solarMerits[name]?.text);
  return typeof text === 'string' && text ? { title: name, text, source: source + ' · consulta em PT-BR', language: 'pt-BR' as const } : undefined;
}
