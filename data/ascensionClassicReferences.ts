import { ascensionTitles, classicTraditions, type MageEdition } from './ascensionClassic';
import { secondEditionExcerpts } from './ascensionSecondExcerpts';
import { revisedTraitReference } from './ascensionRevisedTraits';
import revisedExcerpts from './ascensionRevisedExcerpts.json' with { type: 'json' };
import revisedTraditions from './ascensionRevisedTraditions.json' with { type: 'json' };
import revisedSpheres from './ascensionRevisedSpheres.json' with { type: 'json' };
import revisedAbilities from './ascensionRevisedAbilities.json' with { type: 'json' };
import secondTraditions from './ascensionSecondTraditions.json' with { type: 'json' };
import secondSpheres from './ascensionSecondSpheres.json' with { type: 'json' };
import secondExtras from './ascensionSecondExtras.json' with { type: 'json' };
import { m20Reference } from './m20References';

type ClassicReferenceEntry = { title: string; text: string; details?: string[]; language: 'pt-BR'; source: string; sourceUrl: string };
const allRevisedExcerpts: Record<string, ClassicReferenceEntry> = {
  ...(revisedExcerpts as Record<string, ClassicReferenceEntry>),
  ...(revisedTraditions as Record<string, ClassicReferenceEntry>),
  ...(revisedSpheres as Record<string, ClassicReferenceEntry>),
  ...(revisedAbilities as Record<string, ClassicReferenceEntry>),
};
const allSecondExcerpts: Record<string, ClassicReferenceEntry> = {
  ...(secondTraditions as Record<string, ClassicReferenceEntry>),
  ...(secondSpheres as Record<string, ClassicReferenceEntry>),
  ...(secondExtras as Record<string, ClassicReferenceEntry>),
};

const common: Record<string, string> = {
  'Força': 'A Força mede o poder muscular do personagem para erguer objetos, empurrar, puxar e causar dano em ações físicas.',
  Destreza: 'A Destreza mede a agilidade, a precisão e a coordenação física.',
  Vigor: 'O Vigor mede resistência, saúde e capacidade de suportar esforço ou ferimentos.',
  Arcanum: 'Uma habilidade mística de evitar atenções e até mesmo redirecioná-las.',
  Arcano: 'Habilidade mística de se mover despercebido entre as Massas.',
  Avatar: 'A força da alma mística. Seu nível determina a quantidade de Quintessência inicial.',
  Padrão: 'A Essência Padrão consolida a magia em realidade, estabiliza os elementos existentes e constrói fundações metodicamente.',
  Vanguarda: 'Você precisa ser o primeiro a fazer qualquer coisa.',
  Crítico: 'As coisas sempre podem ser melhores. Mostre como.',
  'Esfera de Afinidade': 'A Tradição indica o treinamento básico do mago na Esfera de especialidade. O personagem recebe um círculo inicial nela.',
  'Pontos de bônus': 'Atributo: 5. Habilidade: 2. Antecedente: 1. Arete: 4. Força de Vontade: 1. Esfera: 7. Quintessência: 1 ponto de bônus por quatro de Quintessência.',
  Ressonância: 'Escolha um traço adjetivo para um dos três tipos de Ressonância: Dinâmica, Entrópica ou Estática. Registre um círculo nesse tipo. A Ressonância reflete como as emoções e as motivações influenciam a magia do personagem.',
};
const second: Record<string,string> = {
  Prontidão: "Seus sentidos aguçados estão em alerta. Com a Prontidão, você aprendeu a manter um olho aberto em cada direção, ouvindo e observando, à espera de coisas inesperadas movendo-se furtivamente pelos cantos. É raro alguém ou alguma coisa pegá-lo de surpresa.\n\n• Amador: Você é capaz de encontrar praticamente qualquer coisa que esteja procurando.\n\n• • Experiente: Você percebe tudo que acontece ao seu redor, seja isso óbvio ou sutil.\n\n• • • Competente: Os problemas têm dificuldade para escaparem dos seus sentidos.\n\n• • • • Especialista: Você raramente baixa a sua guarda.\n\n• • • • • Mestre: Olhos na nuca.\n\nPossuído por: Guarda-costas, Caçadores, Detetives, Militares, Repórteres, Ladrões\n\nEspecializações Sugeridas: Paranóia, Perceber Emboscadas, Vigilância",
  Dó: "Dó, traduzido como \"o caminho,\" é a forma mais básica de arte marcial. Mas o Dó envolve muito mais do que apenas lutar. Colocando de uma forma simples, o Dó permite que o corpo de uma pessoa alcance o maior potencial possível através da concentração mental e psíquica. Os Irmãos de Akasha são os únicos professores de Dó e de todas as suas técnicas, e exigem que seus alunos demonstrem grande disciplina e dedicação. Os membros desta Tradição aprenderam que a integração total entre mente, corpo e realidade revela habilidades que de outra maneira nunca seriam desenvolvidas. Os estudantes que desejem aprender tanto a filosofia quanto os estilos de luta do Dó têm de procurar os Irmãos de Akasha para seu aprendizado. (Para as particularidades do Dó, veja o parágrafo \"Combate\" no Capítulo Dez.)\n\nNo momento de sua criação os personagens podem comprar no máximo dois pontos de Dó; níveis mais altos só podem ser conseguidos através de experiência e treinamento. Enquanto progride pelos níveis do Dó, o estudante normalmente adiciona o nome do animal associado a um nível em particular ao seu próprio nome; estes nomes são mencionados apenas dentro da Irmandade de Akasha. Cada passo traz uma iluminação maior e um entendimento conceitual, até que o estudante alcance um nível de cognição no qual ele pode se considerar novamente humano, capaz de utilizar o maior potencial possível de seu corpo.\n\n• Inseto (gafanhoto, louva-a-deus, formiga): Você é um iniciante nos ensinamentos do Dó e aprendeu noções básicas sobre as técnicas corretas de respiração e como movimentar seus membros com uma certa eficiência.\n\n• • Réptil (lagarto, cobra, iguana): Você começou a entender seu corpo como uma unidade e a se tornar uno com esta unidade.\n\n• • • Quatro Patas (tigre, javali, cavalo): Percebendo que há um potencial escondido dentro de cada um, você vê a corrente de energia que existe sob sua forma física e é capaz de utilizá-la.\n\n• • • • Bípede (macaco, urso, gorila): Você pode exercer uma força física espantosa através dos movimentos mais simples.\n\n• • • • • Humanidade Verdadeira: um Mestre Honorável ou Aquele Que é Verdadeiramente Iluminado. Sua mente está em paz; você sabe que todas as coisas têm forças e fraquezas e podem ser destruídas assim como construídas. Você não se preocupa tanto com aquilo que pode ser feito, e sim com aquilo que deve ser feito.",
  'Criação de personagem': 'Distribua Atributos em 7/5/3 e Habilidades em 13/9/5, com máximo três por Habilidade na distribuição inicial. Escolha sete pontos de Antecedentes e cinco pontos de Esferas, além do círculo da Tradição. Órfãos e Vazios escolhem a Esfera do círculo inicial. Comece com Arete 1, Força de Vontade 5 e Quintessência igual ao Avatar.\n\nUse 15 pontos de bônus para aumentar características já compradas. Esferas iniciais não passam de Arete nem de três pontos. Escolha o foco de cada Esfera.',
  Experiência: 'Habilidade nova: 3. Esfera nova: 10. Força de Vontade e Conhecimento: nível atual. Talento e Perícia: nível atual × 2. Atributo: nível atual × 4. Esfera da Tradição: nível atual × 7. Outra Esfera e Arete: nível atual × 8.',
  Instrução: 'A capacidade de ensinar a outra pessoa aquilo que o mago sabe. A Habilidade do instrutor é empregada nas regras de aprendizado quando ele atua como professor.',
  Interpretação: 'A capacidade de apresentar-se diante de um público e expressar-se por atuação, música, dança ou outras artes performáticas.',
  Intuição: 'A disposição para perceber relações, impressões e pressentimentos mesmo quando faltam informações explícitas.',
  Cultura: 'Conhecimento das tradições, costumes e estilos de vida de culturas e grupos sociais.',
  Santuário: 'Um espaço que você tem para si mesmo, um local de poder.',
  Talismã: 'Um item mágiko que o personagem possui. Equipamento mágiko é comprado com este Antecedente.',
  Sonho: 'Contato com o subconsciente cósmico, que pode revelar coisas que você nunca aprendeu.',
};
const revised: Record<string,string> = {
  'Criação de personagem': 'Priorize Atributos em 7/5/3 e Habilidades em 13/9/5. Distribua sete pontos de Antecedentes. Comece com Arete 1, Força de Vontade 5 e Quintessência igual ao Avatar. Gaste 15 pontos de bônus. Distribua cinco pontos de Esferas mais o ponto da especialidade da Tradição, ou seis pontos livres para personagens sem especialidade. Registre um círculo inicial de Ressonância e um foco por Esfera.',
  Experiência: 'Habilidade nova: 3. Esfera nova: 10. Força de Vontade: novo nível. Habilidade: novo nível × 2. Atributo: novo nível × 4. Esfera de especialidade: novo nível × 7. Outra Esfera e Arete: novo nível × 8. Antecedente: novo nível × 3.',
  Acadêmicos: 'Formação acadêmica geral, usada para situar informações e avaliar obras, ideias e acontecimentos.',
  Atuação: 'Expressão artística diante de plateia, incluindo interpretação, dança, canto e música.',
  Maravilha: 'Um Talismã, Dispositivo ou Fetiche que produz efeitos próprios. Muitos magos usam Maravilhas como focos.',
};
const levels: Record<string, string[]> = {
  Correspondência: ['Percepções espaciais imediatas','Sentir e tocar o espaço','Perfurar o espaço, lacrar passagens e ter percepção multilocal','Dilacerar o espaço e multilocalizar a si mesmo','Alterar localidades e multilocalização'],
  Entropia: ['Sentir destino e sorte','Controlar probabilidade','Afetar padrões previsíveis','Afetar a vida','Afetar o pensamento'],
  Forças: ['Perceber forças','Controlar forças menores','Transmutar forças menores','Controlar forças maiores','Transmutar forças maiores'],
  Vida: ['Sentir vida','Alterar padrões simples e curar a si mesmo','Alterar a si mesmo, curar outros seres e transformar ou criar padrões simples','Alterar padrões de vida complexos e transformar a si mesmo','Transformar e criar padrões de vida complexos'],
  Matéria: ['Percepção da matéria','Transmutação básica','Alterar formas','Transmutação complexa','Alterar propriedades'],
  Mente: ['Sentir pensamentos e emoções e capacitar a si mesmo','Ler pensamentos superficiais e impor impulsos mentais','Elo mental e caminhar pelos sonhos','Controlar mentes conscientes e projeção astral','Controlar o subconsciente'],
  Primórdio: ['Sentidos etéreos','Tecer forças odílicas e abastecer padrões','Canalizar Quintessência','Extrair energia fundamental','Alterar o fluxo'],
  Espírito: ['Visão e sentido espiritual','Tocar espíritos e manipular a Película','Perfurar a Película e despertar ou acalmar espíritos','Dilacerar ou selar a Película e prender espíritos','Criar e manipular efêmera'],
  Tempo: ['Sentido temporal','Visão do passado e do futuro','Contração e dilatação temporal','Determinismo temporal','Viagem temporal e imunidade temporal'],
};
const revisedLevels: Record<string,string[]> = {
  Primórdio: ['Sentidos etéreos','Abastecer padrões e tecer forças odílicas','Canalizar Quintessência','Extrair energia fundamental de matéria e forças','Extrair energia fundamental da vida'],
  Espírito: ['Sentidos espirituais','Tocar espíritos e manipular a Película','Perfurar a Película','Dilacerar ou reparar a Película e prender espíritos','Forjar efêmera'],
  Tempo: ['Sentido temporal','Visão temporal','Contrair ou dilatar o tempo','Determinismo temporal','Viagem temporal e imunidade temporal'],
};
export function ascensionReference(edition: MageEdition, name: string) {
  if (edition === 'm20') return m20Reference(name);
  if (edition === 'mage2' && Object.hasOwn(allSecondExcerpts, name)) {
    return allSecondExcerpts[name];
  }
  if (edition === 'mage2' && Object.hasOwn(secondEditionExcerpts, name)) {
    return { title: name, text: secondEditionExcerpts[name], language: 'pt-BR' as const, source: `${ascensionTitles.mage2} · capítulo de criação · trecho revisado do OCR` };
  }
  const trait = edition === 'mage3' ? revisedTraitReference(name) : '';
  if (trait) return { title: name, text: trait, language: 'pt-BR' as const, source: `${ascensionTitles.mage3} · apêndice · referência de regra` };
  if (edition === 'mage3' && Object.hasOwn(allRevisedExcerpts, name)) {
    return allRevisedExcerpts[name];
  }
  const notes = edition === 'mage2' ? second : revised;
  const sphere = Object.hasOwn(classicTraditions, name) ? classicTraditions[name][0] : undefined;
  const sphereLevels = Object.hasOwn(levels, name) ? (edition === 'mage3' && Object.hasOwn(revisedLevels, name) ? revisedLevels[name] : levels[name]) : undefined;
  if (sphereLevels) return { title: name, language: 'pt-BR' as const, source: `${ascensionTitles[edition]} · capítulo de Mágika · consulta por graduação`,
    text: sphereLevels.map((entry, index) => `${'•'.repeat(index + 1)} ${entry}`).join('\n\n') };
  const text = Object.hasOwn(notes, name) ? notes[name] : Object.hasOwn(common, name) ? common[name]
    : sphere ? `Esfera de especialidade: ${sphere}. O treinamento da Tradição fornece o primeiro círculo nessa Esfera.` : undefined;
  if (text) return { title: name, text, source: `${ascensionTitles[edition]} · capítulos de criação e características`, language: 'pt-BR' as const };
  const entry = m20Reference(name);
  return { ...entry, source: entry.source + ' · referência de terminologia' };
}
