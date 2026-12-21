// Lobisomem: Os Destituídos, capítulo 2, pp. 104–165. Os nomes dos Dons seguem as listas do capítulo e o índice remissivo.
export const firstEditionGifts: Record<string, readonly string[]> = {
  Clima: ['Convocar a Brisa', 'Nevoeiro Silente', 'Geada Fatal', 'Dilúvio', 'Raio e Trovão'],
  Conhecimento: ['Conhecer o Nome', 'Bênção do Viajante', 'Conhecer o Caminho', 'Perspicácia', 'Comunhão com o Terreno'],
  Dissimulação: ['Rastros Nublados', 'Camuflagem', 'Sombra Veloz', 'Corpo de Sombras', 'Desvanecer'],
  Dominância: ['Rosnado de Alerta', 'Sentença de Luna', 'Voz de Comando', 'Domar a Rebeldia', 'Titereiro da Alma'],
  Elementos: ['Convocar a Água', 'Manipular a Terra', 'Comandar o Fogo', 'Invocar a Ira do Vento', 'Lamento do Rio'],
  Evasão: ['Língua Solta', 'Areia nos Olhos', 'Fingir-se de Morto', 'Névoa da Guerra', 'Olhos nas Costas'],
  Força: ['Golpe Esmagador', 'Salto Possante', 'Laceração do Ferro', 'Potência Selvagem', 'Força Lendária'],
  Fúria: ['Máscara de Fúria', 'Apurar a Fúria', 'Sorver a Fúria', 'Fúria Reacesa', 'Fúria Exacerbada'],
  Inspiração: ['As Palavras Certas', 'Camaradagem', 'Líder de Verdade', 'Túnica Espiritual', 'Canção do Vitorioso'],
  Intuição: ['Rastro da Maldade', 'Odor da Mácula', 'Leitura da Alma', 'Sonho de Ecos Distantes', 'Contemplação de Presságios'],
  'Lua Cheia': ['Lucidez', 'Sintonia', 'Mandíbulas Mortais', 'Blindagem de Fúria', 'Fúria de Luna'],
  'Lua Crescente': ['Olhos em Dois Mundos', 'Leitura Espiritual', 'Manto de Dromo', 'Nas Entrelinhas', 'Portões Escancarados'],
  'Lua Gibosa': ['Percepção Coletiva', 'Resistência à Dor', 'Clamor Entusiástico', 'Comunicação Tácita', 'Brado de Glória'],
  'Lua Nova': ['Sinal de Fraqueza', 'Escapulir-se', 'Distractes', 'Adaptação', 'Caminhada Espectral'],
  'Mãe Luna': ['Transformação Parcial', 'Ladrão de Peles', 'Presas de Prata', 'Alimária', 'Forma Primitiva'],
  'Meia-Lua': ['Odor Verdadeiro', 'Rosnado Imperioso', 'Aura de Trégua', 'Alimentar a Fúria', 'Unir ou Separar'],
  Modelagem: ['Endireitar', 'Arruinar', 'Despedaçar', 'Esculpir', 'Condensar ou Expandir'],
  Morte: ['Percepção da Morte', 'Faca Espectral', 'Testemunha Morta', 'Palavra do Repouso Eterno', 'Vingança dos Assassinados'],
  Natureza: ['Falar com Animais', 'Crescimento Vegetal', 'Comunhão com a Floresta', 'Passeio Feral', 'Vingança da Natureza'],
  'Pai Lobo': ['Chamariz Lupino', 'Rapidez de Pai Lobo', 'Dilaceração Brutal', 'Uivo Primitivo', 'Alcateia Espiritual'],
  Proteção: ['Proteção contra Predadores', 'Proteção contra Seres Humanos', 'Proteção contra a Tecnologia', 'Proteção contra a Sombra', 'Proteção do Sono Espiritual'],
  Tecnologia: ['Rebimboca da Parafuseta', 'Anoitecer', 'Traição do Ferro', 'Maschinegeist', 'Criar Tecnologia'],
};

export const firstEditionRites = [
  'Rastro Compartilhado', 'Rito de Dedicação', 'Rito da Marca Espiritual', 'Rito de Renúncia', 'Rito Fúnebre', 'Banimento de Seres Humanos',
];

export const firstEditionGiftCatalog = Object.entries(firstEditionGifts).flatMap(([group, names]) =>
  names.map((name, index) => ({ group, name, level: index + 1 })));

export const firstEditionRiteCatalog: Record<string, number> = {
  ...Object.fromEntries(firstEditionRites.map(name => [name, 1])),
  'Banimento de Espíritos': 2, 'Bênção da Caçada Espiritual': 2, 'Consagração da Pedra de Toque': 2,
  'Convocação de Gafaretes': 2, 'Convocação de Seres Humanos': 2, 'Fortalecimento das Comarcas': 2,
  'Rito de Contrição': 2, 'Rito de Dormência': 2, 'Sangue Purificado': 2, 'Caçada Sagrada': 3,
  'Confinamento de Espíritos': 3, 'Confinamento de Seres Humanos': 3, 'Convocação de Jagretes': 3,
  'Despertar do Espírito': 3, 'Rito de Cura': 3, 'Rito de Iniciação': 3,
  'Rito do Amor da Lua': 3, 'Rito do Rincão Escolhido': 4, 'Rito dos Fetiches': 4, 'Laceração do Dromo': 5, 'Recolhimento da Sombra': 5,
};
