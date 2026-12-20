type Ideas = readonly (readonly [string, string])[];

export const extraConcepts = {
  exalted: [
    ['Guardiã de um santuário que desperta ao amanhecer', 'Guardian of a shrine that wakes at dawn'],
    ['Diplomata que jurou reconciliar duas cidades em guerra', 'Diplomat sworn to reconcile two warring cities'],
    ['Cartógrafa que mapeia rotas esquecidas da Primeira Era', 'Cartographer mapping lost routes of the First Age'],
  ],
  forsaken: [
    ['Guarda que passou pela Primeira Transformação durante a ronda', 'Guard who first Changed while on patrol'],
    ['Agente ambiental que vigia um locus à beira do rio', 'Park ranger who watches a locus by the river'],
    ['Técnica de rádio que ouve os espíritos do bairro', 'Radio technician who hears the spirits of the neighborhood'],
    ['Mediador que precisa renegociar as fronteiras da alcateia', 'Mediator renegotiating their pack’s borders'],
  ],
  wraith: [
    ['Arquivista que encontrou o próprio nome no livro dos mortos', 'Archivist who found their own name in the book of the dead'],
    ['Mensageira que atravessa a Tempestade para proteger um Grilhão', 'Messenger crossing the Tempest to protect a Fetter'],
    ['Músico que quer terminar a partitura que deixou em vida', 'Musician hoping to finish a score they left behind in life'],
    ['Investigadora que desconfia das circunstâncias da própria morte', 'Investigator who suspects the circumstances of her own death'],
    ['Mecânico que se recusa a abandonar a oficina da família', 'Mechanic who refuses to abandon the family workshop'],
    ['Professora que tenta orientar uma antiga aluna nas Terras da Pele', 'Teacher trying to guide a former student in the Skinlands'],
  ],
  ghoul: [
    ['Arquivista que conhece o verdadeiro nome do vampiro a quem serve', 'Archivist who knows the true name of the vampire they serve'],
    ['Motorista cujo dominador desapareceu há uma semana', 'Driver whose domitor vanished a week ago'],
    ['Restauradora que guarda um retrato capaz de desmentir a história de sua família', 'Restorer keeping a portrait that disproves her family history'],
    ['Ex-criada que negocia o próximo mês de vitae em troca de um favor antigo', 'Former retainer bargaining an old favor for another month of vitae'],
  ],
  victorian: [
    ['Tipógrafa que recebe anúncios de óbito escritos antes das mortes', 'Typesetter receiving obituaries written before the deaths'],
    ['Fotógrafo de retratos que usa o estúdio depois do último bonde', 'Portrait photographer using the studio after the last tram'],
    ['Médica que encontra o mesmo nome nos registros de três gerações', 'Physician finding the same name in three generations of records'],
    ['Curador que reconhece o próprio Senhor em uma coleção de miniaturas antigas', 'Curator recognizing their sire in a collection of antique miniatures'],
  ],
  hunted: [
    ['Paramédica que percebeu que as mesmas vítimas voltavam toda lua nova', 'Paramedic who saw the same victims return each new moon'],
    ['Vigia de museu que sobreviveu a um plantão sem amanhecer', 'Museum guard who survived a shift without sunrise'],
    ['Jornalista que cruzou décadas de fotos e encontrou o mesmo rosto', 'Journalist who found the same face in decades of photographs'],
    ['Herdeiro de uma pensão cujos hóspedes nunca aparecem de dia', 'Heir to a boarding house whose guests never appear by day'],
    ['Advogada que investiga quem apagou os registros da irmã', 'Lawyer investigating who erased her sister’s records'],
    ['Coveiro que começou a receber cartas de um homem que enterrou', 'Gravedigger receiving letters from a man he buried'],
  ],
  hunter: [
    ['Motorista de ônibus que ouviu a Voz no fim da linha', 'Bus driver who heard the Voice at the end of the route'],
    ['Professora que descobriu que a turma desenhava o mesmo monstro', 'Teacher whose students all drew the same monster'],
    ['Enfermeiro que usa a Segunda Visão para encontrar sobreviventes', 'Nurse using Second Sight to find survivors'],
    ['Estudante que tenta unir caçadores divididos sobre uma testemunha', 'Student trying to unite hunters divided over a witness'],
    ['Mecânica que busca quem mais recebeu a mensagem que salvou sua vida', 'Mechanic looking for others who received the message that saved her life'],
    ['Defensora pública que se recusa a condenar tudo que vê pela Segunda Visão', 'Public defender who refuses to condemn everything Second Sight reveals'],
  ],
  awakening: [
    ['Astrônoma que encontrou a própria assinatura no céu durante o Despertar', 'Astronomer who found her signature in the sky during her Awakening'],
    ['Restaurador que procura a Torre que viu atrás de uma pintura', 'Restorer searching for the Watchtower he saw behind a painting'],
    ['Apóstata que mantém um oratório no último andar de um cinema', 'Apostate keeping a sanctum above a cinema'],
    ['Arquivista do Mysterium que investiga um livro que muda de autor', 'Mysterium archivist investigating a book that changes its author'],
    ['Engenheira que encontrou um Sacrário sob a estação de metrô', 'Engineer who found a Hallow beneath a subway station'],
    ['Professor recém-desperto que tenta manter os alunos longe de um mistério', 'Newly Awakened teacher keeping his students away from a Mystery'],
  ],
  darkMage: [
    ['Copista de mosteiro que percebeu que certas letras mudavam o mundo', 'Monastery scribe who learned that certain letters could change the world'],
    ['Parteira que aprendeu os segredos de sua sociedade numa noite sem lua', 'Midwife who learned her society’s secrets on a moonless night'],
    ['Peregrino que carrega um mapa de lugares que só existem nas orações', 'Pilgrim with a map of places that exist only in prayer'],
    ['Aprendiz de vidreiro que procura a mestre desaparecida numa feira', 'Glassmaker’s apprentice searching for a master who vanished at a fair'],
  ],
  daFae: [
    ['Mensageira feérica presa a um juramento feito diante de uma ponte', 'Fae messenger bound by an oath made at a bridge'],
    ['Guardião de um pomar cuja colheita pertence a duas Cortes', 'Keeper of an orchard whose harvest belongs to two Courts'],
    ['Músico que tenta recuperar o nome prometido a uma fada', 'Musician trying to recover a name promised to a faerie'],
    ['Peregrina que oferece abrigo aos viajantes perdidos entre eras', 'Pilgrim offering shelter to travelers lost between ages'],
  ],
  lost: [
    ['Fugitiva de Arcádia que encontra a própria sósia na fila da padaria', 'Arcadian fugitive who meets her fetch in line at the bakery'],
    ['Jardineiro que mantém aberta uma rota segura pela Sebe', 'Gardener maintaining a safe route through the Hedge'],
    ['Veterana da Corte que esconde cartas vindas do antigo cativeiro', 'Court veteran hiding letters from her former captivity'],
    ['Cozinheiro que guarda lembranças dos Perdidos em receitas', 'Cook keeping the memories of the Lost in recipes'],
  ],
  promethean: [
    ['Criado que aprende a reconhecer afeto restaurando móveis de família', 'Created learning to recognize affection by restoring family furniture'],
    ['Viajante que segue cartões-postais de alguém que nunca encontrou', 'Traveler following postcards from someone they have never met'],
    ['Artífice que anota cada pequeno gesto humano em um caderno', 'Artisan documenting small human gestures in a notebook'],
    ['Criada que deixou para trás a primeira pessoa que lhe deu um nome', 'Created who left behind the first person who gave her a name'],
  ],
  geist: [
    ['Médica que voltou da própria morte com um acompanhante insistente', 'Doctor who returned from her own death with a persistent companion'],
    ['Fotógrafa que ajuda mortos a reconhecer os lugares que abandonaram', 'Photographer helping the dead recognize the places they left behind'],
    ['Músico que paga sua segunda chance conduzindo velórios esquecidos', 'Musician paying for a second chance by leading forgotten funerals'],
    ['Investigador que precisa negociar com seu geist para entrevistar fantasmas', 'Investigator negotiating with his geist to interview ghosts'],
  ],
} satisfies Record<string, Ideas>;

export const identityDetails = {
  motivation: [
    ['Descobrir quem fez desaparecer a única testemunha que acreditou em mim.', 'Find who made the only witness who believed me disappear.'],
    ['Impedir que outra família passe pelo que aconteceu com a minha.', 'Keep another family from going through what mine did.'],
    ['Provar que a morte da minha mentora não foi um acidente.', 'Prove my mentor’s death was no accident.'],
    ['Cumprir a promessa feita a quem me acolheu quando perdi tudo.', 'Keep a promise to the person who took me in when I lost everything.'],
    ['Voltar para casa com uma resposta que eu consiga contar em voz alta.', 'Go home with an answer I can say out loud.'],
  ],
  method: [
    ['Método investigativo. Cruzo depoimentos, arquivos e horários antes de agir.', 'Investigative method. I compare testimony, records, and timelines before acting.'],
    ['Método protetivo. Acompanho os ameaçados e organizo uma rede de apoio.', 'Protective method. I look after those in danger and organize a support network.'],
    ['Método científico. Registro o que observo e procuro explicações testáveis.', 'Scientific method. I record observations and look for testable explanations.'],
    ['Método místico. Procuro sinais em relatos antigos e consulto quem preserva essas tradições.', 'Mystical method. I look for signs in old accounts and consult the people who keep those traditions.'],
    ['Método social. Converso com vizinhos e comparo histórias até descobrir o que ficou de fora.', 'Social method. I talk to neighbors and compare accounts to learn what was left out.'],
  ],
  residence: [
    ['Apartamento sobre uma padaria que abre antes do amanhecer.', 'Apartment above a bakery that opens before sunrise.'],
    ['Casa de família com um quarto dos fundos convertido em escritório.', 'Family home with a back room converted into an office.'],
    ['Quarto alugado numa pensão perto da estação rodoviária.', 'Rented room in a boarding house near the bus station.'],
    ['Pequena casa geminada, com a varanda voltada para o pátio dos vizinhos.', 'Small row house with a porch overlooking the neighbors’ courtyard.'],
  ],
  haven: [
    ['Arquivo no subsolo de um teatro fechado para reforma.', 'Basement archive in a theater closed for renovation.'],
    ['Antiga estação de bombeamento junto ao canal.', 'Old pumping station by the canal.'],
    ['Ateliê sem janelas nos fundos de uma galeria de arte.', 'Windowless studio behind an art gallery.'],
    ['Cripta de família sob uma capela desativada.', 'Family crypt beneath a deconsecrated chapel.'],
  ],
  chronicle: [
    ['A Cidade que Esqueceu o Sol', 'The City That Forgot the Sun'],
    ['Depois do Último Trem', 'After the Last Train'],
    ['Cartas de um Lugar Fechado', 'Letters from a Closed Place'],
    ['Os Nomes que a Chuva Apagou', 'Names Washed Away by Rain'],
    ['A Última Luz da Rua', 'The Last Light on the Street'],
  ],
  school: [
    ['Academia Maré Alta', 'High Tide Academy'],
    ['Centro de Treino Três Pontes', 'Three Bridges Training Center'],
    ['Escola do Pátio de Pedra', 'Stone Courtyard School'],
    ['Clube Horizonte', 'Horizon Club'],
    ['Ginásio Linha do Trem', 'Rail Line Gym'],
  ],
  team: [
    ['Guarda da Maré', 'Tideguard'],
    ['Punhos do Horizonte', 'Horizon Fists'],
    ['Equipe Vento Norte', 'North Wind Team'],
    ['Circuito de Ferro', 'Iron Circuit'],
    ['Falcões da Aurora', 'Dawn Falcons'],
    ['Clube das Três Pontes', 'Three Bridges Club'],
  ],
  pack: [
    ['Guardiões da Nascente', 'Keepers of the Spring'],
    ['Rastros do Vendaval', 'Tracks of the Gale'],
    ['Vigias da Mata de Pedra', 'Watchers of the Stonewood'],
    ['Dentes da Alvorada', 'Dawnfangs'],
  ],
  circle: [
    ['Vigília das Velas Gastas', 'Vigil of Spent Candles'],
    ['Círculo da Estação Vazia', 'Circle of the Empty Station'],
    ['Testemunhas do Silêncio', 'Witnesses to Silence'],
    ['Os da Última Travessia', 'Those of the Last Crossing'],
  ],
  life: [
    ['Cuidava da biblioteca do bairro e guardava as dedicatórias dos livros devolvidos.', 'Ran the neighborhood library and saved inscriptions from returned books.'],
    ['Consertava relógios e sempre deixava o da oficina cinco minutos adiantado.', 'Repaired clocks and always kept the shop clock five minutes fast.'],
    ['Trabalhava no turno da madrugada para passar as tardes com a filha.', 'Worked the night shift to spend afternoons with their daughter.'],
  ],
  death: [
    ['Morreu na noite em que o último bonde deixou de circular.', 'Died the night the last streetcar stopped running.'],
    ['Foi a única pessoa que não saiu de um navio antes de uma tempestade.', 'Was the only person who did not leave a ship before a storm.'],
    ['Morreu antes que alguém conseguisse entregar o recado que havia escrito.', 'Died before anyone could deliver the message they wrote.'],
  ],
  regret: [
    ['Deixou uma carta de desculpas sem enviar.', 'Left an apology letter unsent.'],
    ['Tomou o silêncio de um amigo como prova de que ele não se importava.', 'Mistook a friend’s silence for proof they did not care.'],
    ['Vendeu a casa da família sem abrir a caixa que ficou no sótão.', 'Sold the family home without opening the box in the attic.'],
  ],
  court: [
    ['Corte do Pavilhão da Chuva', 'Court of the Rain Pavilion'],
    ['Corte da Ponte de Jade', 'Court of the Jade Bridge'],
    ['Corte dos Sete Sinos', 'Court of the Seven Bells'],
  ],
  wu: [
    ['Wu das Lanternas do Porto', 'Wu of the Harbor Lanterns'],
    ['Wu do Rio que Retorna', 'Wu of the Returning River'],
    ['Wu da Lua entre Pinheiros', 'Wu of the Moon Among Pines'],
  ],
  appearance: [
    ['Olhar atento e um casaco remendado muitas vezes.', 'An attentive gaze and a coat mended many times.'],
    ['Cabelo curto, mãos marcadas pelo trabalho e um broche antigo.', 'Short hair, work-worn hands, and an antique brooch.'],
    ['Uma cicatriz discreta atravessa a sobrancelha esquerda.', 'A faint scar crosses the left eyebrow.'],
  ],
  aspiration: [
    ['Descobrir quem enviou a última carta sem assinatura.', 'Find out who sent the last unsigned letter.'],
    ['Fazer as pazes com alguém que ainda espera uma explicação.', 'Make peace with someone still waiting for an explanation.'],
    ['Recuperar um lugar seguro antes que ele seja vendido.', 'Reclaim a safe place before it is sold.'],
    ['Encontrar uma testemunha disposta a contar sua versão.', 'Find a witness willing to tell their side.'],
    ['Entregar de volta um objeto que nunca deveria ter saído de casa.', 'Return an object that should never have left home.'],
  ],
  mortalAspiration: [
    ['Retomar o café de domingo com a irmã antes que ela desista de me convidar.', 'Resume Sunday coffee with my sister before she stops inviting me.'],
    ['Comparecer à formatura de quem me pediu para ficar na primeira fila.', 'Attend the graduation of someone who asked me to sit in the front row.'],
    ['Ajudar um velho vizinho a reencontrar o filho que perdeu de vista.', 'Help an old neighbor reconnect with his estranged son.'],
  ],
  geistBond: [
    ['Um espectro com cheiro de chuva. A Chave da Vida é a mão de quem me puxou de volta.', 'A ghost smelling of rain. The Key of Life is the hand that pulled me back.'],
    ['Uma figura de luvas brancas, sempre à espera. A Chave da Vida é o primeiro som que ouvi ao voltar.', 'A waiting figure in white gloves. The Key of Life is the first sound I heard on returning.'],
    ['Um passageiro que nunca chega ao destino. A Chave da Vida é a lembrança da última despedida.', 'A passenger who never arrives. The Key of Life is the memory of a last goodbye.'],
  ],
  paradigm: [
    ['O mundo é uma obra inacabada. A magia altera os padrões que seus autores deixaram à mostra.', 'The world is an unfinished work. Magic alters the patterns its makers left visible.'],
    ['Uma promessa sincera deixa marcas na realidade, mesmo quando ninguém mais se lembra dela.', 'A sincere promise leaves a mark on reality, even if nobody remembers it.'],
    ['Tudo ganha forma pela repetição. Mude o hábito e a realidade aprende outro caminho.', 'Repetition gives everything form. Change the habit and reality learns another path.'],
  ],
  practice: [
    ['Cerimônias guiadas por correspondências entre sons, materiais e estações do ano.', 'Ceremonies guided by correspondences between sounds, materials, and seasons.'],
    ['Meditação em movimento. Repito um gesto até perceber o que muda ao meu redor.', 'Meditation in motion. I repeat a gesture until I notice what changes around me.'],
    ['Experimentos registrados em cadernos, com pequenas variações a cada tentativa.', 'Experiments recorded in notebooks, with small variations on each attempt.'],
  ],
  instrument: [
    ['Caderno de capa dura com diagramas feitos à mão', 'Hardcover notebook with hand-drawn diagrams'],
    ['Pêndulo de latão herdado de uma professora', 'Brass pendulum inherited from a teacher'],
    ['Gravador portátil com fitas numeradas', 'Portable recorder with numbered tapes'],
    ['Linha vermelha com nós que indicam etapas de um ritual', 'Red thread whose knots mark the steps of a ritual'],
  ],
  coterie: [
    ['Os da Porta Lateral', 'The Side Door Assembly'],
    ['Mesa da Madrugada', 'The Midnight Table'],
    ['Vigília do Canal', 'Canal Vigil'],
    ['Círculo dos Inquilinos', 'The Tenants’ Circle'],
  ],
  territory: [
    ['O entorno da velha estação, da passagem sob os trilhos até o mercado.', 'The old station district, from the underpass to the market.'],
    ['Uma faixa de terra junto ao rio, delimitada por duas pontes.', 'A strip of land by the river, bounded by two bridges.'],
    ['Um bairro de oficinas que fecha cedo e volta a funcionar antes da aurora.', 'A district of workshops that closes early and opens before dawn.'],
  ],
  publicMask: [
    ['Restauradora de obras que só recebe clientes com hora marcada.', 'Art restorer who receives clients by appointment only.'],
    ['Funcionário de um depósito que troca turnos para evitar o expediente diurno.', 'Warehouse worker who swaps shifts to avoid daytime hours.'],
    ['Proprietária discreta de um cinema de sessões noturnas.', 'Discreet owner of a cinema with late-night screenings.'],
  ],
  sireRelationship: [
    ['Nos encontramos uma vez por mês e falamos de tudo, exceto do Abraço.', 'We meet once a month and talk about everything except the Embrace.'],
    ['O último favor que pedi deixou uma dívida que nenhum de nós sabe como cobrar.', 'My last request left a debt neither of us knows how to collect.'],
    ['Meu Senhor me escreve usando o nome que eu tinha em vida.', 'My sire writes to me using the name I had in life.'],
  ],
  debts: [
    ['Prometi guardar uma chave até que a pessoa certa viesse buscá-la.', 'I promised to keep a key until the right person came for it.'],
    ['Uma amiga emprestou o refúgio quando eu mais precisei. Ainda espero que ela me peça algo em troca.', 'A friend loaned me a haven when I needed it most. I am still waiting for her to ask for something back.'],
    ['Devo uma apresentação a alguém que nenhum dos meus aliados quer conhecer.', 'I owe an introduction to someone none of my allies want to meet.'],
  ],
  caern: [
    ['Nascente escondida sob as raízes de uma figueira.', 'Spring hidden under a fig tree’s roots.'],
    ['Trecho do rio onde a neblina permanece mesmo depois do nascer do sol.', 'Stretch of river where mist lingers after sunrise.'],
    ['Clareira aberta pela queda de uma árvore antiga.', 'Clearing opened by the fall of an ancient tree.'],
  ],
  patron: [
    ['O espírito de uma ponte, que exige que ninguém seja deixado para trás num cruzamento.', 'The spirit of a bridge, which demands nobody be left behind at a crossing.'],
    ['Uma coruja de penas cinzentas que pede silêncio antes de cada viagem.', 'A gray-feathered owl that asks for silence before each journey.'],
    ['Um espírito de chuva que se lembra de todos os lugares por onde a matilha passou.', 'A rain spirit that remembers every place the pack has visited.'],
  ],
  spiritRelations: [
    ['Um espírito do rio sempre pede notícias das pessoas a jusante.', 'A river spirit always asks for news of the people downstream.'],
    ['A matilha prometeu devolver ao bosque os pertences dos viajantes perdidos.', 'The pack promised to return lost travelers’ belongings to the grove.'],
    ['O espírito da antiga pedreira nos observa, esperando que a promessa feita ali seja cumprida.', 'The old quarry spirit watches us, waiting for a promise made there to be kept.'],
  ],
  personalTaboo: [
    ['Nunca aceitar abrigo sem oferecer ajuda em troca.', 'Never accept shelter without offering help in return.'],
    ['Não levar nada da margem do rio depois de escurecer.', 'Take nothing from the riverbank after dark.'],
    ['Nunca atravessar a ponte da nascente sem dizer meu nome.', 'Never cross the bridge at the spring without saying my name.'],
  ],
  resonance: [
    ['Fleumática · a tranquilidade que sobra depois de uma longa espera.', 'Phlegmatic · the calm that remains after a long wait.'],
    ['Sanguínea · entusiasmo de quem acabou de reencontrar alguém querido.', 'Sanguine · the excitement of someone who just met an old friend.'],
    ['Melancólica · saudade despertada por uma música ouvida na rua.', 'Melancholic · longing stirred by a song heard in the street.'],
    ['Colérica · indignação de quem acaba de testemunhar uma injustiça.', 'Choleric · the outrage of someone who just witnessed an injustice.'],
  ],
  haranoTriggers: [
    ['Visitar um lugar que a matilha jurou proteger e encontrar só ruínas.', 'Visiting a place the pack swore to protect and finding only ruins.'],
    ['Ouvir um cântico de que apenas os membros da antiga matilha se lembravam.', 'Hearing a song only the old pack remembered.'],
    ['Descobrir que a pessoa que acreditava na nossa causa desistiu dela.', 'Learning that someone who believed in our cause has given up on it.'],
  ],
  haugloskTriggers: [
    ['Perder tempo discutindo enquanto um lugar querido fica cada vez mais ameaçado.', 'Losing time arguing while a beloved place is increasingly threatened.'],
    ['Ver um aliado quebrar um pacto e chamar isso de concessão necessária.', 'Watching an ally break a pact and call it a necessary compromise.'],
    ['Ouvir que os danos ao território da matilha são o preço inevitável do progresso.', 'Hearing that damage to the pack’s territory is the inevitable price of progress.'],
  ],
  notes: [
    ['Carrego uma fotografia dobrada no bolso. A pessoa que a tirou pediu que eu voltasse antes do fim do mês. Desde então, ninguém atende à porta dela.', 'I carry a folded photograph in my pocket. The person who took it asked me to come back before the end of the month. Nobody answers their door now.'],
    ['Antes de tudo mudar, eu fazia o mesmo trajeto todos os dias. Ainda passo pelo antigo ponto de encontro, mesmo sabendo que uma das pessoas não vai aparecer.', 'Before everything changed, I took the same route each day. I still pass the old meeting place, knowing one of us will not show up.'],
    ['Uma pessoa do meu passado me reconhece mesmo quando uso outro nome. Quero descobrir por que ela continua guardando esse segredo.', 'Someone from my past recognizes me even under another name. I want to learn why they keep my secret.'],
  ],
} satisfies Record<string, Ideas>;

export const settingNotes = {
  masquerade: [
    ['Meu Senhor me ensinou a reconhecer a hora de ir embora pelo som da rua. Na primeira noite em que fiz o contrário, encontrei alguém da minha antiga vida à porta do refúgio.', 'My sire taught me to tell when to leave by the sound of the streets. The first night I did otherwise, I found someone from my old life at the haven door.'],
    ['Ainda pago o aluguel do lugar onde morava antes do Abraço. A proprietária deixa as chaves sob o mesmo vaso, embora eu não a visite há anos.', 'I still pay rent on the place where I lived before the Embrace. The landlord leaves the keys under the same pot, though I have not visited in years.'],
    ['Guardo a primeira carta que recebi depois do Abraço. Foi escrita por alguém que sabia de tudo e, mesmo assim, me pediu para voltar.', 'I keep the first letter I received after the Embrace. It was written by someone who knew everything and still asked me to come back.'],
  ],
  requiem: [
    ['Meu primeiro acordo no domínio foi guardar um refúgio durante o sono de outra pessoa. Despertei na noite seguinte com uma cópia da chave dentro do bolso.', 'My first agreement in the domain was to guard a haven while someone slept. The next night I woke with a copy of the key in my pocket.'],
    ['Minha antiga família ainda conta uma versão da noite em que sumi. Em cada aniversário, alguém inventa um novo detalhe que chega perigosamente perto da verdade.', 'My old family still tells a version of the night I vanished. Each birthday, somebody adds a detail that comes dangerously close to the truth.'],
  ],
  garou: [
    ['A primeira vez que ouvi meu nome de feito, pensei que falavam de outra pessoa. Hoje carrego comigo uma pedra da nascente onde a matilha me acolheu.', 'The first time I heard my deed name, I thought they were speaking of someone else. I carry a stone from the spring where the pack took me in.'],
    ['Nossa matilha prometeu cuidar da margem do rio. O primeiro a nos cobrar foi um espírito que lembrava de quando ali ainda cresciam árvores.', 'Our pack promised to protect the riverbank. The first to hold us to it was a spirit who remembered when trees still grew there.'],
  ],
  m20: [
    ['Meu Avatar se manifesta quando algo quebra. Passei anos confundindo as pequenas falhas com azar, até reconhecer a mesma sequência em cada uma delas.', 'My Avatar appears when something breaks. For years I mistook small failures for bad luck until I recognized the same sequence in all of them.'],
    ['Aprendi minha prática com alguém que chamava magia de trabalho de oficina. Ainda guardo a ferramenta que ela me mandou consertar sozinho.', 'I learned my practice from someone who called magic workshop work. I still keep the tool she told me to repair on my own.'],
  ],
  wraith: [
    ['Em vida, deixei uma carta dentro do relógio parado da cozinha. Desde a morte, vejo pessoas abrirem a caixa e fecharem sem olhar atrás do mecanismo.', 'In life I put a letter inside the stopped kitchen clock. Since dying I have watched people open the case and close it without looking behind the mechanism.'],
    ['O primeiro rosto que encontrei depois da morte foi o de alguém que eu tinha esquecido. Ao me reconhecer, pediu uma resposta que eu ainda não tenho.', 'The first face I met after death belonged to someone I had forgotten. When they recognized me, they asked for an answer I still do not have.'],
  ],
  hunted: [
    ['A primeira pista foi um bilhete escondido no forro do casaco da minha irmã. Anotei cada versão da história que ouvi naquela rua. Todas terminavam com as luzes do prédio se apagando.', 'The first clue was a note in my sister’s coat lining. I wrote down each account I heard on that street. They all ended with the building’s lights going out.'],
    ['A pessoa que me mostrou o primeiro vampiro me fez prometer que eu cuidaria dos sobreviventes. Hoje mantenho uma mesa livre na cozinha para quem precisar falar.', 'The person who showed me my first vampire made me promise to care for survivors. I now keep a place at my kitchen table for anyone who needs to talk.'],
  ],
  awakening: [
    ['No meu Despertar, uma Torre apareceu onde devia estar a saída do metrô. Copiei meu nome num vidro embaçado. Agora procuro o mesmo símbolo nas estações da cidade.', 'During my Awakening, a Watchtower stood where the subway exit should have been. I copied my name onto fogged glass. I now look for the same symbol at stations across the city.'],
    ['Meu primeiro feitiço só fez um relógio parado voltar a funcionar. Desde então, ele toca uma vez por dia, sempre um minuto antes de alguém bater à porta do oratório.', 'My first spell only restarted a stopped clock. Ever since, it chimes once a day, always a minute before someone knocks on the sanctum door.'],
  ],
  sf20: [
    ['Aprendi a lutar num ginásio emprestado, entre turnos de trabalho. Levo a velha faixa de treino para todo torneio. Foi o primeiro presente da equipe que me acolheu.', 'I learned to fight at a borrowed gym between work shifts. I bring my old training belt to every tournament. It was the first gift from the team that took me in.'],
    ['Depois da última derrota, o técnico me pediu que assistisse à luta ao lado do adversário. Voltei ao circuito com uma parceria de treino que ninguém esperava.', 'After my last defeat, my coach asked me to watch the bout alongside my opponent. I returned to the circuit with an unexpected training partner.'],
  ],
} satisfies Record<string, Ideas>;
