// Traduções em Português do Brasil (idioma único da interface).
export const oPt = {
  "app": {
    "title": "Criador de Personagens",
    "subtitle": "Dê vida ao seu personagem no Mundo das Trevas",
    "vampire": "Vampiro: A Máscara",
    "werewolf": "Lobisomem: O Apocalipse"
  },
  "buttons": {
    "next": "Próximo",
    "back": "Voltar",
    "jumpToSheet": "Ir para a Ficha",
    "close": "Fechar",
    "expandAll": "Expandir Tudo",
    "collapseAll": "Recolher Tudo",
    "save": "Salvar",
    "activate": "Ativar",
    "load": "Carregar",
    "export": "Exportar JSON",
    "import": "Importar JSON",
    "reset": "Reiniciar",
    "add": "Adicionar",
    "cancel": "Cancelar",
    "confirm": "Confirmar",
    "delete": "Excluir",
    "print": "Imprimir Ficha",
    "backToGameSelection": "Voltar para Seleção de Jogo"
  },
  "storage": {
    "title": "Armazenamento de Personagens",
    "saveMode": "Salvar Personagem",
    "loadMode": "Carregar Personagem",
    "enterName": "Nome do Personagem",
    "savedCharacters": "Personagens Salvos",
    "noSaves": "Nenhum personagem salvo encontrado.",
    "overwriteWarning": "Personagem com este nome já existe. Sobrescrever?",
    "deleteConfirm": "Tem certeza que deseja excluir este personagem?",
    "saveSuccess": "Personagem salvo com sucesso.",
    "saveError": "Falha ao salvar o personagem.",
    "loadSuccess": "Personagem carregado com sucesso.",
    "loadError": "Falha ao carregar o personagem.",
    "deleteSuccess": "Personagem '{{name}}' excluído.",
    "importSuccess": "Personagem importado do JSON.",
    "importError": "Arquivo JSON inválido.",
    "namePlaceholder": "Meu Personagem"
  },
  "errors": {
    "image": {
      "invalidFileType": "Tipo de arquivo inválido. Apenas imagens JPEG, PNG e WEBP são permitidas.",
      "fileTooLarge": "O arquivo excede o limite de 6MB.",
      "canvasError": "Falha ao processar a imagem.",
      "loadError": "Falha ao carregar a imagem.",
      "readError": "Falha ao ler o arquivo.",
      "generic": "Falha ao processar a imagem."
    }
  },
  "gameSelection": {
    "title": "Selecione o Jogo",
    "subtitle": "Escolha o cenário que deseja explorar.",
    "vampireDesc": "A Besta interior ruge. Sobreviva à noite no Mundo das Trevas.",
    "werewolfDesc": "Quando você irá enfurecer? Lute contra a Wyrm e salve Gaia."
  },
  "steps": {
    "gameSelectionStep": "Jogo",
    "concept": "Conceito",
    "clan": "Clã",
    "tribe": "Tribo",
    "auspice": "Augúrio",
    "attributes": "Atributos",
    "skills": "Habilidades",
    "finishingTouches": "Toques Finais",
    "sheet": "Ficha Final",
    "creationMethod": "Método de Criação"
  },
  "xpLevels": {
    "fledgling": {
      "vampire": "Recruta",
      "werewolf": "Filhote"
    },
    "neonate": {
      "vampire": "Neonato",
      "werewolf": "Cliath"
    },
    "ancilla": {
      "vampire": "Ancilla",
      "werewolf": "Adren"
    }
  },
  "creationMethod": {
    "title": "Método de Criação",
    "subtitle": "Como você deseja construir seu personagem?",
    "manual": "Criação Manual",
    "manualDesc": "Escolha cada detalhe do seu personagem passo a passo.",
    "random": "Geração Aleatória",
    "randomDesc": "Deixe o destino decidir. Gere um personagem completo instantaneamente.",
    "randomLevel": "Aleatório {{level}}",
    "randomFledglingDesc": {
      "vampire": "0 XP • 13ª Ger",
      "werewolf": "Inspiração narrativa"
    },
    "randomNeonateDesc": {
      "vampire": "15 XP • 12ª Ger",
      "werewolf": "Sem orçamento de XP"
    },
    "randomAncillaDesc": {
      "vampire": "35 XP • 11ª Ger",
      "werewolf": "Sem orçamento de XP"
    }
  },
  "auspices": {
    "ragabash": {
      "name": "Ragabash",
      "description": "Malandros e questionadores das tradições. Transformados sob a lua nova, têm liberdade para contestar o senso comum."
    },
    "theurge": {
      "name": "Theurge",
      "description": "Místicos e videntes com aptidão para interagir com o mundo espiritual. Transformados sob a lua crescente."
    },
    "philodox": {
      "name": "Philodox",
      "description": "Juízes e árbitros responsáveis por mediar conflitos e interpretar a Litania. Transformados sob a meia-lua."
    },
    "galliard": {
      "name": "Galliard",
      "description": "Contadores de histórias e guardiões dos saberes orais e da lei. Transformados sob a lua gibosa."
    },
    "ahroun": {
      "name": "Ahroun",
      "description": "Guerreiros e combatentes predispostos à ferocidade e liderança em tempos de guerra. Transformados sob a lua cheia."
    }
  },
  "tribes": {
    "blackfuries": {
      "name": "Fúrias Negras",
      "description": "Defensoras da justiça e combatentes da opressão.",
      "favor": "Opor ao Poder: +1 dado para se opor ao poder ou saltar obstáculos.",
      "bane": "Corrigir Injustiça: Se permitir injustiça, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Procurado",
        "Socorrista",
        "Músico",
        "Batedor"
      ]
    },
    "bonegnawers": {
      "name": "Roedores de Ossos",
      "description": "Especialistas em segredos urbanos e sobrevivência nas margens.",
      "favor": "Achar o Oculto: +1 dado para achar algo perdido.",
      "bane": "Ajudar Desvalidos: Se ignorar quem precisa, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Cronista da Gazeta",
        "Técnico de Som",
        "Nosso Amigo",
        "Motorista de Aplicativo"
      ]
    },
    "childrenofgaia": {
      "name": "Filhos de Gaia",
      "description": "Buscam entender Gaia e curar o mundo.",
      "favor": "Intuição: +1 dado para descobrir algo sobre alguém.",
      "bane": "Honestidade: Se mentir para ganho pessoal, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Curandeiro",
        "Negociante",
        "Viajante",
        "Minerador"
      ]
    },
    "fiandeirosdevidro": {
      "name": "Fiandeiros de Vidro",
      "description": "Místicos que tecem os fios do mundo espiritual na realidade física.",
      "favor": "Tecelagem Espiritual: +1 dado para interagir com espíritos.",
      "bane": "Equilíbrio Frágil: Se falhar na harmonia espiritual, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Umbramante",
        "Buscador"
      ]
    },
    "andarilhosdoasfalto": {
      "name": "Andarilhos do Asfalto",
      "description": "Mestres da tecnologia e ciência na selva urbana.",
      "favor": "Abordagem Estruturada: +1 dado em Tecnologia ou Ciência.",
      "bane": "Teia da Aranha: Se destruir máquinas complexas, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Urbanista",
        "Investigador"
      ]
    },
    "criadefenris": {
      "name": "Cria de Fenris (Culto)",
      "description": "Guerreiros ferozes que sucumbiram ao fanatismo e sede de sangue.",
      "favor": "Força Implacável: +1 dado em rolagens de dano.",
      "bane": "Sede de Sangue: Se mostrar misericórdia, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Berserker",
        "Fanático"
      ]
    },
    "redtalons": {
      "name": "Garras Vermelhas",
      "description": "Lobos que lutam para retomar territórios da expansão humana.",
      "favor": "Combatente Implacável: +1 dado em Briga (Vida < metade).",
      "bane": "Abominar Complexidade: Usar tecnologia recupera apenas 1 de Vontade.",
      "archetypes": [
        "Caçador",
        "Devorador"
      ]
    },
    "shadowlords": {
      "name": "Senhores das Sombras",
      "description": "Estrategistas que valorizam força e astúcia.",
      "favor": "Explorar Fraqueza: +1 dado em Intimidação ou Lábia.",
      "bane": "Orgulho: Se derrotado por menor Renome, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Boiardo",
        "Assassino"
      ]
    },
    "silentstriders": {
      "name": "Peregrinos Silenciosos",
      "description": "Viajantes e mensageiros que portam notícias e segredos.",
      "favor": "Passagem Rápida: +1 dado em Atletismo ou Furtividade.",
      "bane": "Ritual aos Mortos: Se ignorar a morte, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Mensageiro",
        "Embaixador"
      ]
    },
    "silverfangs": {
      "name": "Presas de Prata",
      "description": "A linhagem nobre dos Garou, líderes tradicionais.",
      "favor": "Liderar pelo Exemplo: +1 dado em Persuasão ou Liderança.",
      "bane": "Honra: Se agir desonradamente, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Nobre",
        "Celebridade"
      ]
    },
    "wendigo": {
      "name": "Wendigo (Galopantes do Fantasma)",
      "description": "Rastreadores inigualáveis e caçadores das terras geladas.",
      "favor": "Inexorável: +1 dado em perseguições.",
      "bane": "Caça Fresca: Se não comer caça do dia, recupera apenas 1 de Vontade.",
      "archetypes": [
        "Andarilho",
        "Gaúcho"
      ]
    }
  },
  "summary": {
    "title": "Resumo e Progresso",
    "readySubtitle": "Todos os campos básicos estão preenchidos.",
    "incompleteSubtitle": "Complete as seções abaixo.",
    "missing_concept": "Nome, Conceito, Ambição ou Desejo faltando.",
    "missing_clan": "Clã não selecionado.",
    "error_attributes": "Atributos devem somar 22.",
    "error_skills": "A distribuição de habilidades deve seguir uma das três trilhas.",
    "missing_predator": "Tipo de Predador não selecionado.",
    "error_disciplines": "Selecione pelo menos 2 pontos em Disciplinas.",
    "error_advantages": "Gaste 7 pontos em Vantagens.",
    "error_flaws": "Escolha 2 pontos em Defeitos."
  },
  "validation": {
    "title": "Pendências antes de avançar",
    "missingField": "Preencha: {{field}}.",
    "selectGame": "Selecione Vampiro ou Lobisomem.",
    "selectClan": "Selecione um clã.",
    "selectTribe": "Selecione uma tribo.",
    "selectAuspice": "Selecione um augúrio.",
    "attributeTotal": "Os atributos somam {{current}}; eles devem somar {{expected}}.",
    "skillPath": "As habilidades devem seguir uma das trilhas de criação suportadas.",
    "advantages": "As vantagens somam {{current}}; gaste pelo menos {{expected}} pontos.",
    "flaws": "Os defeitos somam {{current}}; escolha pelo menos {{expected}} pontos.",
    "specialty": "Adicione pelo menos uma especialização.",
    "predator": "Selecione um Tipo de Predador.",
    "disciplines": "Ajuste as Disciplinas para respeitar as regras de criação e bônus do Predador.",
    "gifts": "Os Dons somam {{current}}; eles devem somar {{expected}} pontos.",
    "giftsShape": "Os Dons devem ser distribuídos em três Dons diferentes, com 1 ponto cada."
  },
  "common": {
    "selectPlaceholder": "Selecione...",
    "selectAttrPlaceholder": "Selecione Atributo",
    "selectSkillPlaceholder": "Selecione Habilidade",
    "selectDiscPlaceholder": "Selecione Disciplina...",
    "unnamed": "Sem nome",
    "unknown": "Desconhecido",
    "none": "Nenhum",
    "notDefined": "Não definido",
    "keyAttributes": "Atributos Chave",
    "keySkills": "Habilidades Chave",
    "moreInfo": "Mais informações",
    "noClanSelected": "Nenhum clã selecionado.",
    "selectClanToSeeDetails": "Selecione um Clã para ver detalhes",
    "selectTribeToSeeDetails": "Selecione uma Tribo para ver detalhes",
    "selectAuspiceToSeeDetails": "Selecione um Augúrio para ver detalhes",
    "noneListed": "Nenhum listado.",
    "skill": "Habilidade",
    "available": "Disponível",
    "assigned": "Atribuído",
    "clear": "Limpar",
    "value": "Valor",
    "poolDistribution": "Reserva de Pontos",
    "poolLegend": "Esferas brilhantes disponíveis. Escuras já atribuídas.",
    "managePowers": "Gerenciar Poderes",
    "paintMode": "Pintando {{value}}",
    "paintInstruction": "Clique nos atributos ou habilidades para atribuir o valor ativo.",
    "confirm": "Confirmar",
    "randomIdentity": "Identidade Aleatória",
    "specialty": "Especialização",
    "specialtyPlaceholder": "ex: Parkour",
    "resetWarning": "Tem certeza que deseja reiniciar todos os dados do personagem? Isso não pode ser desfeito.",
    "resetSuccess": "Personagem reiniciado para o padrão.",
    "generateSuccess": "Personagem gerado com sucesso!"
  },
  "concept": {
    "title": "Conceito Principal",
    "subtitle": "Quem você era? Quem você é agora?",
    "name": "Nome",
    "sire": "Senhor",
    "sirePlaceholder": "Quem te transformou?",
    "mentorPlaceholder": "Quem te ensinou os costumes da alcatéia?",
    "concept": "Conceito",
    "conceptPlaceholder": "ex: Ativista desiludido",
    "ambition": "Ambição",
    "ambitionPlaceholder": "Objetivo de longo prazo",
    "desire": "Desejo",
    "desirePlaceholder": "Objetivo de curto prazo",
    "portrait": "Retrato",
    "portraitPlaceholder": "Enviar Foto",
    "changePortrait": "Mudar Foto"
  },
  "clan": {
    "title": "Escolha sua Linhagem"
  },
  "clans": {
    "brujah": {
      "name": "Brujah",
      "description": "Rebeldes e agitadores.",
      "bane": "Temperamento explosivo.",
      "compulsion": "Rebelião."
    },
    "gangrel": {
      "name": "Gangrel",
      "description": "Nômades e sobreviventes.",
      "bane": "Traços animais ao entrar em frenesi.",
      "compulsion": "Impulsos Ferozes."
    },
    "malkavian": {
      "name": "Malkavian",
      "description": "Videntes e lunáticos.",
      "bane": "Perturbação permanente.",
      "compulsion": "Ilusão."
    },
    "nosferatu": {
      "name": "Nosferatu",
      "description": "Párias terrivelmente deformados.",
      "bane": "Monstruosidade física.",
      "compulsion": "Criptofilia."
    },
    "toreador": {
      "name": "Toreador",
      "description": "Artistas obcecados pela beleza.",
      "bane": "Fixação estética extrema.",
      "compulsion": "Fixação Estética."
    },
    "tremere": {
      "name": "Tremere",
      "description": "Bruxos do sangue.",
      "bane": "Facilidade em ser laçado.",
      "compulsion": "Perfeccionismo."
    },
    "ventrue": {
      "name": "Ventrue",
      "description": "Aristocratas e reis.",
      "bane": "Preferência alimentar rara.",
      "compulsion": "Arrogância."
    },
    "banuhaqim": {
      "name": "Banu Haqim",
      "description": "Juízes e assassinos.",
      "bane": "Vício em sangue de vampiro.",
      "compulsion": "Julgamento."
    },
    "theministry": {
      "name": "O Ministério",
      "description": "Corruptores e libertadores.",
      "bane": "Vulnerabilidade a luzes fortes.",
      "compulsion": "Transgressão."
    },
    "lasombra": {
      "name": "Lasombra",
      "description": "Social Darwinistas das sombras.",
      "bane": "Sem reflexo.",
      "compulsion": "Ambição."
    },
    "ravnos": {
      "name": "Ravnos",
      "description": "Mestres da desorientação, os Trapaceiros preferem não lutar por algo que podem obter por métodos mais sutis.",
      "bane": "O fogo solar que incinerou seu fundador arde no Sangue do clã, irrompendo da sua carne caso se estabeleçam por muito tempo.",
      "compulsion": "Destino Tentador."
    },
    "salubri": {
      "name": "Salubri",
      "description": "Renomados por sua sabedoria e erudição, os Salubri são agora pouco mais do que uma desprezada nota de rodapé. Todo Salubri ostenta um terceiro olho na testa.",
      "bane": "Eles são caçados e seu Vitae é particularmente viciante para outros vampiros. Seu terceiro olho chora sangue sempre que usam um poder de Disciplina.",
      "compulsion": "Empatia Afetiva."
    },
    "tzimisce": {
      "name": "Tzimisce",
      "description": "Para os Tzimisce, possuir é tudo. Eles almejam conquistar e dominar o objeto da sua possessividade, vigiando-o com ciúmes comparável ao de um dragão.",
      "bane": "Os Tzimisce são enraizados: todo Tzimisce deve escolher uma posse específica e passar seu dia de sono cercado por ela.",
      "compulsion": "Cobiça."
    },
    "caitiff": {
      "name": "Caitiff",
      "description": "Vampiros sem clã.",
      "bane": "Evitados pela sociedade.",
      "compulsion": "Falta de Raízes."
    },
    "thinblood": {
      "name": "Sangue-Ralo",
      "description": "Quase humanos.",
      "bane": "Diversas debilidades.",
      "compulsion": "Isolamento."
    }
  },
  "lore": {
    "concept": "O Abraço não é um presente. Quem era você antes da escuridão?",
    "intro": "O Sangue é a Vida... e a Maldição.",
    "attributes": "Somos mais fortes, mas a Besta espreita.",
    "skills": "Imortalidade oferece tempo para mestria.",
    "finishing": "Somos definidos por como sobrevivemos."
  },
  "attributes": {
    "title": "Distribua Atributos",
    "subtitle": "Atribua valores da Reserva de Pontos aos seus atributos.",
    "list": {
      "Strength": "Força",
      "Dexterity": "Destreza",
      "Stamina": "Vigor",
      "Charisma": "Carisma",
      "Manipulation": "Manipulação",
      "Composure": "Autocontrole",
      "Intelligence": "Inteligência",
      "Wits": "Raciocínio",
      "Resolve": "Determinação"
    }
  },
  "skills": {
    "title": "Distribua Habilidades",
    "subtitle": "Clique nas Habilidades para atribuir valores da reserva de pontos.",
    "paths": {
      "title": "Trilha de Habilidades",
      "detected": "Trilha Detectada: {{path}}",
      "none": "Nenhuma trilha válida detectada",
      "multiple": "Trilhas Válidas: {{paths}}",
      "jackOfAllTrades": "Pau pra Toda Obra",
      "balanced": "Equilibrado",
      "specialist": "Especialista"
    },
    "list": {
      "Athletics": "Atletismo",
      "Brawl": "Briga",
      "Craft": "Ofícios",
      "Drive": "Condução",
      "Firearms": "Armas de Fogo",
      "Larceny": "Ladroagem",
      "Melee": "Armas Brancas",
      "Stealth": "Furtividade",
      "Survival": "Sobrevivência",
      "Animal Ken": "Empatia com Animais",
      "Etiquette": "Etiqueta",
      "Insight": "Sagacidade",
      "Intimidation": "Intimidação",
      "Leadership": "Liderança",
      "Performance": "Performance",
      "Persuasion": "Persuasão",
      "Streetwise": "Manha",
      "Subterfuge": "Subterfúgio",
      "Academics": "Erudição",
      "Awareness": "Percepção",
      "Finance": "Finanças",
      "Investigation": "Investigação",
      "Medicine": "Medicina",
      "Occult": "Ocultismo",
      "Politics": "Política",
      "Science": "Ciência",
      "Technology": "Tecnologia"
    }
  },
  "finishingTouches": {
    "title": "Toques Finais",
    "disciplines": {
      "title": "Disciplinas",
      "subtitle": "Selecione os pontos e gerencie os poderes.",
      "selectPowers": "Selecionar Poderes",
      "powersSelected": "{{count}}/{{total}} Selecionados"
    },
    "gifts": {
      "subtitle": "Escolha seus Dons iniciais baseados em sua Tribo e Augúrio. Aloque 3 pontos no total."
    },
    "predatorType": {
      "title": "Tipo de Predador"
    },
    "advantages": {
      "title": "Vantagens"
    },
    "flaws": {
      "title": "Defeitos"
    },
    "touchstones": "Pilares e Convicções",
    "touchstonesPlaceholder": "Descreva as pilares e convicções do seu personagem..."
  },
  "characterSheet": {
    "name": "Nome",
    "clan": "Clã",
    "tribe": "Tribo",
    "auspice": "Augúrio",
    "sire": "Senhor",
    "mentor": "Mentor",
    "concept": "Conceito",
    "ambition": "Ambição",
    "desire": "Desejo",
    "clanBane": "Perdição",
    "clanCompulsion": "Compulsão",
    "predatorType": "Predador",
    "generation": "Geração",
    "bloodPotency": "Potência de Sangue",
    "attributes": {
      "physical": "Físicos",
      "social": "Sociais",
      "mental": "Mentais"
    },
    "skills": {
      "physical": "Físicas",
      "social": "Sociais",
      "mental": "Mentais"
    },
    "disciplines": "Disciplinas",
    "gifts": "Dons",
    "vitals": "Sinais Vitais",
    "hunger": "Fome",
    "humanity": "Humanidade",
    "willpower": "Vontade",
    "health": "Vitalidade",
    "rage": "Fúria",
    "renown": "Renome",
    "glory": "Glória",
    "honor": "Honra",
    "wisdom": "Sabedoria",
    "gloryCredo": "Hei de ser valoroso, confiável, generoso, proteger os fracos e exterminar a Wyrm.",
    "honorCredo": "Hei de ser respeitoso, leal, justo, manter a palavra e aceitar todos os desafios justos.",
    "wisdomCredo": "Hei de aprender, ponderar, ser prudente, ser misericordioso, pensar antes de agir e ouvir antes de pensar.",
    "harano": "Harano",
    "hauglosk": "Hauglosk",
    "tribeBane": "Interdição da Tribo",
    "haranoDesc": "Desespero e desistência de servir a Gaia.",
    "haugloskDesc": "Fanatismo e perda de compaixão.",
    "desperateRage": "Fúria Desesperada",
    "desperateRageDesc": "Preencha um quadrado de Harano para elevar sua Fúria a 5. Uma vez por sessão.",
    "unrelentingWillpower": "Força de Vontade Implacável",
    "unrelentingWillpowerDesc": "Preencha um quadrado de Hauglosk para curar todo o dano à sua Força de Vontade. Uma vez por sessão.",
    "vexame": "Vexame",
    "vexameDesc": "Redução temporária de Renome por contrariar credos.",
    "rituals": "Rituais",
    "talismans": "Talismãs",
    "specialAbilities": "Habilidades Especiais",
    "advantages": "Vantagens",
    "flaws": "Defeitos",
    "specialties": "Especializações",
    "touchstones": "Pilares"
  },
  "compendium": {
    "level": "Nível",
    "lvl": "Nvl",
    "print": "Imprimir",
    "system": "Sistema",
    "dots": "pontos",
    "passive": "Passivo",
    "noCost": "Sem custo",
    "cost": "Custo",
    "requirements": "Requisitos",
    "dotsIncluded": "pontos inclusos",
    "dotsPenalty": "pontos de penalidade",
    "advantage": "Vantagem",
    "flaw": "Defeito",
    "predator": "Predador",
    "grantedBenefits": "Benefícios Concedidos",
    "potentialCosts": "Custos Potenciais",
    "favor": "Favor",
    "bane": "Perdição",
    "rouseCheck": "Checagem de Sangue",
    "oneRouseCheck": "1 Checagem de Sangue"
  },
  "predatorTypes": {
    "alleycat": {
      "name": "Vira-lata",
      "description": "Você caça por emboscadas e violência física nas ruas."
    },
    "bagger": {
      "name": "Sacoleiro",
      "description": "Você obtém sangue de armazenamento a frio ou cenas de crime."
    },
    "consensualist": {
      "name": "Consensualista",
      "description": "Você só se alimenta daqueles que permitem explicitamente."
    },
    "farmer": {
      "name": "Fazendeiro",
      "description": "Você se recusa a se alimentar de humanos, subsistindo de animais."
    },
    "osiris": {
      "name": "Osíris",
      "description": "Você lidera um culto ou círculo social que oferece sangue livremente."
    },
    "sandman": {
      "name": "Sandman",
      "description": "Você se alimenta de vítimas enquanto elas dormem."
    },
    "siren": {
      "name": "Sereia",
      "description": "Você usa sedução e beleza para encantar suas presas."
    },
    "businessowner": {
      "name": "Dono de Negócio",
      "description": "Você possui um negócio ou o controla nos bastidores, providenciando funcionários e clientes para se alimentar."
    },
    "confidant": {
      "name": "Confidente",
      "description": "Pessoas o procuram em busca de conselhos ou terapia, e você abre as veias delas em troca."
    },
    "corporateleech": {
      "name": "Sanguessuga Corporativo",
      "description": "Você frequenta edifícios corporativos, alimentando-se de trabalhadores desatentos e manipulando das sombras."
    },
    "eattherich": {
      "name": "Coma os Ricos",
      "description": "Você tem acesso à alta sociedade, fingindo trabalhar para eles ou como um antigo membro."
    },
    "hideandeat": {
      "name": "Esconda-se e Coma",
      "description": "Você espera pacientemente por sua presa em bairros, parques ou carros, desaparecendo antes que percebam."
    },
    "kidnapper": {
      "name": "Sequestrador",
      "description": "Você captura sua presa e a mantém para alimentação até que expirem ou possam ser liberados com segurança."
    },
    "labrat": {
      "name": "Rato de Laboratório",
      "description": "Você dirige uma clínica ou instalação experimental onde as pessoas voluntariamente doam sangue por dinheiro."
    },
    "hospitalhunter": {
      "name": "Caçador de Hospital",
      "description": "Você flui pelos corredores do hospital como um anjo amaldiçoado ou espectro da morte, alimentando-se de vítimas fáceis."
    },
    "localhaunt": {
      "name": "Assombração Local",
      "description": "Você é o monstro por trás de um conto popular, capitalizando rumores de perigo para caçar os curiosos."
    },
    "lurkerinthecrowd": {
      "name": "Espreitador na Multidão",
      "description": "Você escolhe alvos em multidões e se alimenta antes que alguém perceba, preferindo nunca se destacar."
    },
    "manicpixiepredator": {
      "name": "Predador Maníaco",
      "description": "Você prepara sua comida com relacionamentos curtos, mas apaixonados, deixando-os perdidos e com saudades."
    },
    "onlinepredator": {
      "name": "Predador Online",
      "description": "Você caça pela internet, encontrando informações de identificação ou cultivando relacionamentos."
    },
    "opportunist": {
      "name": "Oportunista",
      "description": "Você atrai clientes desesperados ou ingênuos através de negócios falsos ou contas em redes sociais."
    },
    "packhunter": {
      "name": "Caçador de Alcatéia",
      "description": "Você caça cercado por feras que o aceitam como um dos seus, perseguindo a presa."
    },
    "payforblood": {
      "name": "Pague por Sangue",
      "description": "Caçar é apenas mais uma transação para você; você tem os meios para que o sangue chegue até você."
    },
    "streetfeeder": {
      "name": "Alimentador de Rua",
      "description": "Você conhece bem as ruas da cidade, acalmando as vítimas em situações vulneráveis em áreas perigosas."
    },
    "watcherfromthewater": {
      "name": "Observador da Água",
      "description": "Você caça em corpos d'água, esperando indefinidamente por mergulhadores, pescadores ou marinheiros."
    },
    "wolfinsheepsclothing": {
      "name": "Lobo em Pele de Cordeiro",
      "description": "Você finge ser um alvo fácil em locais estratégicos, invertendo a dinâmica com potenciais predadores."
    },
    "noAdvantages": "Nenhuma vantagem estática concedida.",
    "noFlaws": "Nenhum defeito estático obrigatório.",
    "specialties": {
      "seduction": "Sedução",
      "stickups": "Assaltos",
      "grappling": "Agarrar",
      "blackMarket": "Mercado Negro",
      "lockpicking": "Arrombamento",
      "phlebotomy": "Flebotomia",
      "vessels": "Vasos",
      "animal": "Animal Específico",
      "hunting": "Caça",
      "specificTradition": "Tradição Específica",
      "anesthetics": "Anestésicos",
      "breakIn": "Invasão",
      "deals": "Acordos",
      "moneyLaundering": "Lavagem de Dinheiro",
      "empathy": "Empatia",
      "psychology": "Psicologia",
      "corporate": "Corporativo",
      "extortion": "Extorsão",
      "media": "Mídia",
      "stalking": "Perseguição",
      "ambushes": "Emboscadas",
      "security": "Segurança",
      "experiments": "Experimentos",
      "diagnosis": "Diagnóstico",
      "condolence": "Condolências",
      "frighten": "Assustar",
      "chasing": "Corrida",
      "blendingIn": "Misturar-se",
      "escaping": "Fuga",
      "riskTaking": "Correr Riscos",
      "insecurities": "Inseguranças",
      "doxing": "Doxing",
      "internetSubculture": "Subcultura da Internet",
      "selling": "Vendas",
      "desire": "Desejo",
      "carnivores": "Carnívoros",
      "packTactics": "Táticas de Alcatéia",
      "feedingHabits": "Hábitos Alimentares",
      "followTheMoney": "Siga o Dinheiro",
      "highCrimeAreas": "Áreas de Alta Criminalidade",
      "swimming": "Natação",
      "water": "Água",
      "feigningWeakness": "Fingir Fraqueza",
      "hiddenWeapon": "Arma Oculta"
    }
  },
  "disciplines": {
    "animalism": {
      "name": "Animalismo",
      "description": "A habilidade de se comunicar e controlar animais.",
      "powers": {
        "bondFamulus": {
          "name": "Famulus Enlaçado",
          "description": "Forme um vínculo místico com um animal companheiro.",
          "system": "Sem custo. O vínculo leva uma cena."
        },
        "senseTheBeast": {
          "name": "Sentir a Besta",
          "description": "Detecta a presença da Besta em outros.",
          "system": "Determinação + Animalismo vs Autocontrole + Subterfúgio."
        },
        "feralWhispers": {
          "name": "Sussurros Selvagens",
          "description": "Comunica-se e emite comandos simples para animais.",
          "system": "Carisma + Empatia com Animais. Custo: Uma Checagem de Sangue."
        },
        "feralFrenzy": {
          "name": "Frenesi Feral",
          "description": "Incita frenesi em animais próximos.",
          "system": "Manipulação + Animalismo vs Dificuldade. Custo: Uma Checagem de Sangue."
        },
        "huntTheBeast": {
          "name": "Caçar a Besta",
          "description": "Rastreia um alvo pelo cheiro de sua Besta.",
          "system": "Determinação + Animalismo vs Autocontrole + Subterfúgio. Custo: Uma Checagem de Sangue."
        },
        "animalSucculence": {
          "name": "Suficiência Animal",
          "description": "Extrai mais nutrição do sangue animal.",
          "system": "Passivo. Sangue animal sacia 1 de Fome adicional."
        },
        "quellTheBeast": {
          "name": "Subjugar a Besta",
          "description": "Intimida e acalma a Besta em outros.",
          "system": "Carisma + Animalismo vs Determinação + Autocontrole."
        },
        "unlivingHive": {
          "name": "Enxame Não Vivo",
          "description": "Estende poderes de Animalismo a enxames de insetos.",
          "system": "Passivo. Permite insetos como famuli."
        },
        "howlOfRage": {
          "name": "Uivo de Fúria",
          "description": "Como Centelha de Fúria, mas usando Animalismo.",
          "system": "Manipulação + Animalismo. Custo: Uma Checagem de Sangue."
        },
        "markPrey": {
          "name": "Marcar Presa",
          "description": "Marca um alvo como prey para outros vampiros.",
          "system": "Carisma + Animalismo vs Autocontrole + Determinação. Custo: Uma Checagem de Sangue."
        },
        "subsumeTheSpirit": {
          "name": "Subjugar o Espírito",
          "description": "Possui o corpo de um animal companheiro.",
          "system": "Manipulação + Animalismo. Custo: Uma Checagem de Sangue."
        },
        "packFrenzy": {
          "name": "Frenesi de Alcatéia",
          "description": "Espalha um frenesi entre membros dispostos.",
          "system": "Raciocínio + Animalismo. Custo: Uma Checagem de Sangue."
        },
        "animalDominion": {
          "name": "Domínio Animal",
          "description": "Controla um enxame ou bando inteiro de animais.",
          "system": "Carisma + Animalismo. Custo: Uma Checagem de Sangue."
        },
        "drawingOutTheBeast": {
          "name": "Expulsar a Besta",
          "description": "Transfere seu próprio frenesi para outro alvo.",
          "system": "Raciocínio + Animalismo vs Autocontrole + Determinação."
        },
        "subsumeTheServant": {
          "name": "Subjugar o Servo",
          "description": "Transfere a mente para um ghoul com seu sangue.",
          "system": "Manipulação + Animalismo. Custo: Duas Checagens de Sangue."
        }
      }
    },
    "auspex": {
      "name": "Auspícios",
      "description": "Sentidos sobrenaturais e percepção extra-sensorial.",
      "powers": {
        "heightenedSenses": {
          "name": "Sentidos Aguçados",
          "description": "Aguça seus sentidos mundanos a níveis sobre-humanos.",
          "system": "Sem custo. Adiciona nível aos testes de percepção."
        },
        "senseTheUnseen": {
          "name": "Sentir o Invisível",
          "description": "Detecta entidades ou poderes sobrenaturais ocultos.",
          "system": "Raciocínio + Auspícios vs Ofuscação ou dificuldade."
        },
        "lieDetector": {
          "name": "Detector de Mentiras",
          "description": "Sabe quando estão mentindo para você.",
          "system": "Passivo. Soma nível em testes de Sagacidade."
        },
        "readOpponent": {
          "name": "Ler Oponente",
          "description": "Lê intenções e pistas físicas sutis de oponentes.",
          "system": "Raciocínio + Auspícios vs Força + Subterfúgio. Custo: Uma Checagem de Sangue."
        },
        "premonition": {
          "name": "Premonição",
          "description": "Recebe visões breves e crípticas do futuro próximo.",
          "system": "Determinação + Auspícios. Custo: Uma Checagem de Sangue (opcional)."
        },
        "obeah": {
          "name": "Obeah",
          "description": "O vampiro acalma um alvo emocionalmente agitado, restaurando-lhe um mínimo de equilíbrio.",
          "system": "Autocontrole + Auspícios contra Dificuldade 2 e restaura uma quantidade de níveis de dano Superficial à Força de Vontade igual à margem de sucesso. Custo: Uma Checagem de Sangue."
        },
        "implantDream": {
          "name": "Implantar Sonho",
          "description": "Implanta um sonho a ser vivido quando o alvo dormir.",
          "system": "Determinação + Dominação vs Autocontrole + Inteligência. Custo: Uma Checagem de Sangue."
        },
        "decipher": {
          "name": "Decifrar",
          "description": "Entende qualquer língua ou código lendo a intenção.",
          "system": "Inteligência + Auspícios. Custo: Uma Checagem de Sangue."
        },
        "senseStrengthsAndWeaknesses": {
          "name": "Sentir Forças e Fraquezas",
          "description": "Avalia a aura para traços físicos e mentais.",
          "system": "Inteligência + Auspícios vs Autocontrole + Subterfúgio. Custo: Uma Checagem de Sangue."
        },
        "scryTheSoul": {
          "name": "Perscrutar a Alma",
          "description": "Lê a aura e as emoções de um alvo.",
          "system": "Inteligência + Auspícios vs Autocontrole + Subterfúgio."
        },
        "shareTheSenses": {
          "name": "Compartilhar Sentidos",
          "description": "Vê e ouve através dos sentidos de outro.",
          "system": "Determinação + Auspícios. Custo: Uma Checagem de Sangue."
        },
        "psychicBacklash": {
          "name": "Recuo Psíquico",
          "description": "Causa recuo mental em quem tenta controlar você.",
          "system": "Sempre que defender de manipulação mental. Custo: Uma Checagem de Sangue."
        },
        "scanTheRoom": {
          "name": "Vistoriar o Recinto",
          "description": "Investigação minuciosa de um local em momentos.",
          "system": "Raciocínio + Investigação + nível. Custo: Uma Checagem de Sangue."
        },
        "spiritsTouch": {
          "name": "Toque do Espírito",
          "description": "Lê impressões psíquicas deixadas em objetos.",
          "system": "Determinação + Auspícios. Número de sucessos define os detalhes."
        },
        "clairvoyance": {
          "name": "Clarividência",
          "description": "Projeta seus sentidos para um local distante.",
          "system": "Inteligência + Auspícios. Custo: Uma Checagem de Sangue."
        },
        "possession": {
          "name": "Possessão",
          "description": "Assume o controle do corpo de um mortal.",
          "system": "Determinação + Auspícios vs Determinação + Inteligência. Custo: Duas Checagens de Sangue."
        },
        "telepathy": {
          "name": "Telepatia",
          "description": "Lê pensamentos profundos ou projeta sua voz em mentes.",
          "system": "Determinação + Auspícios vs Autocontrole + Subterfúgio. Custo: Uma Checagem de Sangue."
        },
        "relievingTheBestialSoul": {
          "name": "Aliviando a Alma Bestial",
          "description": "Este poder compartilha uma porção da serenidade moral do vampiro com um Membro arrependido.",
          "system": "O vampiro passa uma cena isolado com o alvo e rola Autocontrole + Auspícios vs. A Humanidade do alvo. Para cada sucesso na margem, o vampiro pode remover uma Mácula do alvo, ou erguer um “escudo” psicológico. Custo: Duas Checagens de Sangue, ganha uma Mácula."
        },
        "telekinesis": {
          "name": "Telecinese",
          "description": "Move objetos ou pessoas com a mente.",
          "system": "Determinação + Feitiçaria de Sangue vs Força + Atletismo. Custo: Uma Checagem de Sangue."
        }
      }
    },
    "celerity": {
      "name": "Celeridade",
      "description": "Velocidade, graça e reflexos sobrenaturais.",
      "powers": {
        "catsGrace": {
          "name": "Graça Felina",
          "description": "Equilíbrio e graça preternaturais.",
          "system": "Passivo. Imune a dano de queda de baixas alturas."
        },
        "rapidReflexes": {
          "name": "Reflexos Rápidos",
          "description": "O mundo desacelera para você.",
          "system": "Passivo. Sem penalidade para realizar uma ação menor."
        },
        "fleetness": {
          "name": "Rapidez",
          "description": "Move-se com velocidade ofuscante.",
          "system": "Adiciona nível a testes de Destreza fora de combate. Custo: Uma Checagem de Sangue."
        },
        "controlMomentum": {
          "name": "Controlar Impulso",
          "description": "Redireciona o ataque de um agressor para outro alvo.",
          "system": "Destreza ou Força + Celeridade vs Destreza + Atletismo. Custo: Uma Checagem de Sangue."
        },
        "blink": {
          "name": "Piscadela",
          "description": "Move-se tão rápido que parece desaparecer.",
          "system": "Move-se para um alvo instantaneamente. Custo: Uma Checagem de Sangue."
        },
        "traversal": {
          "name": "Travessia",
          "description": "Corre por paredes ou líquidos em rajadas curtas.",
          "system": "Destreza + Atletismo. Custo: Uma Checagem de Sangue."
        },
        "combatTempest": {
          "name": "Tempestade de Combate",
          "description": "Enfrenta múltiplos oponentes sem penalidades.",
          "system": "Passivo enquanto ativo. Custo: Uma Checagem de Sangue."
        },
        "speedIsPower": {
          "name": "Velocidade é Poder",
          "description": "Soma impulso a uma única ação de força.",
          "system": "Soma metade da Celeridade em ação de Força. Custo: Uma Checagem de Sangue."
        },
        "draughtOfElegance": {
          "name": "Elegância Direto da Fonte",
          "description": "Compartilha sua velocidade através do seu sangue.",
          "system": "O consumidor ganha Celeridade nível 1. Custo: Uma Checagem de Sangue."
        },
        "unerringAim": {
          "name": "Mira Infalível",
          "description": "Precisão estranha com armas à distância.",
          "system": "A ação de Mirar torna-se instantânea. Custo: Uma Checagem de Sangue."
        },
        "furiousFrenzy": {
          "name": "Frenesi Furioso",
          "description": "Múltiplas ações por turno durante Frenesi.",
          "system": "Duas ações por turno. Qualquer Crítico é Crítico Bestial. Após frenesi, dano Superficial total. Custo: Grátis."
        },
        "longDistanceJourney": {
          "name": "Jornada de Longa Distância",
          "description": "Mantém altas velocidades para viagens longas.",
          "system": "Vigor + Celeridade vs Dificuldade 3. Custo: Uma Checagem de Sangue."
        },
        "lightningStrike": {
          "name": "Golpe Relâmpago",
          "description": "Ataca mais rápido do que um alvo pode reagir.",
          "system": "O alvo não pode se defender a menos que seja sobrenatural. Custo: Uma Checagem de Sangue."
        },
        "splitSecond": {
          "name": "Fração de Segundo",
          "description": "Reage a eventos que acabaram de acontecer.",
          "system": "Refaz os últimos segundos de ação. Custo: Uma Checagem de Sangue."
        }
      }
    },
    "dominate": {
      "name": "Dominação",
      "description": "O poder de controlar mentes através do contato visual.",
      "powers": {
        "cloudMemory": {
          "name": "Nublar Memória",
          "description": "Apaga os últimos minutos de memória.",
          "system": "Carisma + Dominação vs Raciocínio + Determinação."
        },
        "compel": {
          "name": "Compelir",
          "description": "Emite um comando imediato de ação única.",
          "system": "Carisma + Dominação vs Inteligência + Determinação."
        },
        "mesmerize": {
          "name": "Hipnotizar",
          "description": "Implanta sugestões hipnóticas complexas.",
          "system": "Manipulação + Dominação vs Inteligência + Determinação."
        },
        "dementation": {
          "name": "Demência",
          "description": "Estilhaça a sanidade de um alvo.",
          "system": "Manipulação + Dominação vs Autocontrole + Inteligência."
        },
        "favorDoDomitor": {
          "name": "Favor do Domitor",
          "description": "Enquanto condicionado por Favor do Domitor, um servo ligado a um vampiro por um Laço de Sangue descobre ser muito mais difícil agir contra seu mestre.",
          "system": "Rolagens de Desafio para servos teimosos são feitas com uma penalidade de três dados. Custo: Uma Checagem de Sangue."
        },
        "declareWeakness": {
          "name": "Declarar Fraqueza",
          "description": "Convence um alvo de que ele é fraco em um atributo.",
          "system": "Manipulação + Dominação vs Autocontrole + Inteligência. Custo: Uma Checagem de Sangue."
        },
        "implantDream": {
          "name": "Implantar Sonho",
          "description": "Implanta um sonho a ser vivido quando o alvo dormir.",
          "system": "Determinação + Dominação vs Autocontrole + Inteligência. Custo: Uma Checagem de Sangue."
        },
        "theForgetfulMind": {
          "name": "A Mente Esquecida",
          "description": "Reescreve permanentemente memórias de longo prazo.",
          "system": "Manipulação + Dominação vs Inteligência + Determinação."
        },
        "submergedDirective": {
          "name": "Diretiva Submersa",
          "description": "Comandos são acionados por uma palavra-chave mais tarde.",
          "system": "Melhoria passiva para Hipnotizar."
        },
        "objectCommand": {
          "name": "Comando de Objeto",
          "description": "Imprime um comando mental em um objeto.",
          "system": "Manipulação + Dominação vs Inteligência + Determinação. Custo: Uma Checagem de Sangue."
        },
        "rationalize": {
          "name": "Racionalizar",
          "description": "Vítimas acreditam que seus comandos foram ideias delas mesmas.",
          "system": "Melhoria passiva."
        },
        "mentalConditioning": {
          "name": "Condicionamento Mental",
          "description": "Quebra barreiras mentais pelo uso repetido.",
          "system": "Ganha brechas na mente da vítima. Custo: Uma Checagem de Sangue."
        },
        "massManipulation": {
          "name": "Manipulação em Massa",
          "description": "Domina múltiplos alvos simultaneamente.",
          "system": "Usa poderes em grupos. Custo: Uma Checagem de Sangue."
        },
        "terminalDecree": {
          "name": "Decreto Terminal",
          "description": "Comanda alvos a se ferirem ou morrerem.",
          "system": "Supera a autopreservação. Sem custo adicional."
        },
        "energyVampire": {
          "name": "Vampiro de Energia",
          "description": "Drena energia mental através da conversa.",
          "system": "Manipulação + Dominação vs Autocontrole + Determinação. Custo: Uma Checagem de Sangue."
        }
      }
    },
    "fortitude": {
      "name": "Fortitude",
      "description": "Resistência física e mental sobrenatural.",
      "powers": {
        "resilience": {
          "name": "Resiliência",
          "description": "Aumenta sua reserva de vitalidade física.",
          "system": "Passivo. Adiciona nível à Vitalidade."
        },
        "unswayableMind": {
          "name": "Mente Inabalável",
          "description": "Resiste a todas as formas de manipulação mental.",
          "system": "Passivo. Adiciona nível às paradas de dados de resistência."
        },
        "eternalVigilance": {
          "name": "Vigilância Eterna",
          "description": "Resiste aos efeitos do sono diurno.",
          "system": "Passivo. Soma nível em testes para ficar acordado."
        },
        "toughness": {
          "name": "Tenacidade",
          "description": "Subtrai dano de golpes físicos recebidos.",
          "system": "Subtrai nível do dano superficial recebido. Custo: Uma Checagem de Sangue."
        },
        "enduringBeasts": {
          "name": "Bestas Resistentes",
          "description": "Compartilha resistência com animais influenciados.",
          "system": "Vigor + Animalismo vs Dificuldade 3. Custo: Uma Checagem de Sangue."
        },
        "valeren": {
          "name": "Valeren",
          "description": "O vampiro projeta sua Fortitude para fora, ordenando que o poder do seu Sangue repare o corpo ferido de outro vampiro.",
          "system": "O vampiro testa Inteligência + Fortitude contra Dificuldade 2 e cura uma quantidade de níveis de dano Superficial à Vitalidade igual à margem do teste. Custo: Uma Checagem de Sangue."
        },
        "mentalVault": {
          "name": "Cofre Mental",
          "description": "Armazena e protege informações importantes para recordação perfeita.",
          "system": "Passivo. Bônus para proteger memórias de poderes mentais."
        },
        "defyBane": {
          "name": "Desafiar Perdição",
          "description": "Resiste ao fogo e à luz solar por um curto período.",
          "system": "Rebaixa Agravado para Superficial. Custo: Uma Checagem de Sangue."
        },
        "fortifyTheInnerFacade": {
          "name": "Fortificar a Fachada Interior",
          "description": "Esconde seus pensamentos e aura de Auspícios.",
          "system": "Passivo. Contesta leitores com Determinação + Fortitude."
        },
        "returnToSender": {
          "name": "Devolver ao Remetente",
          "description": "Expulsa violentamente objetos estranhos como estacas ou balas.",
          "system": "Vigor + Fortitude vs Destreza + Atletismo. Custo: Uma Checagem de Sangue."
        },
        "sleepLikeStone": {
          "name": "Sono de Pedra",
          "description": "Fortifica a forma enquanto em torpor.",
          "system": "Passivo. Trata todo dano como superficial em torpor."
        },
        "draughtOfEndurance": {
          "name": "Dose de Resistência",
          "description": "Compartilha sua resistência através do seu sangue.",
          "system": "O consumidor ganha Fortitude nível 1. Custo: Uma Checagem de Sangue."
        },
        "fleshOfMarble": {
          "name": "Carne de Mármore",
          "description": "Torna-se essencialmente invulnerável por um momento.",
          "system": "Ignora a primeira fonte de dano por turno. Custo: Uma Checagem de Sangue."
        },
        "prowessFromPain": {
          "name": "Poder Vindo da Dor",
          "description": "Ganha poder enquanto seu corpo é quebrado.",
          "system": "Quando ativado, ignora penalidades de dano à Vitalidade, incluindo Debilitação física. Cada nível de dano superficial ou agravado na Vitalidade permite aumentar um Atributo Físico em um ponto, até Surto de Sangue + 6 por Atributo; características derivadas não mudam. Custo: Uma Checagem de Sangue. Duração: Uma cena."
        }
      }
    },
    "obfuscate": {
      "name": "Ofuscação",
      "description": "O poder de desaparecer da vista e dos sentidos.",
      "powers": {
        "cloakOfShadows": {
          "name": "Manto de Sombras",
          "description": "Torna-se invisível enquanto estiver perfeitamente parado.",
          "system": "Sem custo. Requer sombras ou cobertura."
        },
        "silenceOfDeath": {
          "name": "Silêncio da Morte",
          "description": "Silencia todo som que você faz.",
          "system": "Sem custo. Zona de silêncio ao redor do usuário."
        },
        "unseenPassage": {
          "name": "Passagem Oculta",
          "description": "Move-se enquanto permanece invisível.",
          "system": "Raciocínio + Ofuscação. Detecção requer Auspícios."
        },
        "chimerstry": {
          "name": "Quimerismo",
          "description": "O vampiro é capaz de criar breves, porém vívidas alucinações, distraindo e atraindo a atenção daqueles afetados.",
          "system": "O vampiro testa Manipulação + Ofuscação vs. Autocontrole + Raciocínio. Custo: Uma Checagem de Sangue."
        },
        "ghostInTheMachine": {
          "name": "Fantasma na Máquina",
          "description": "Seus poderes funcionam contra câmeras e microfones.",
          "system": "Melhoria passiva."
        },
        "maskOfAThousandFaces": {
          "name": "Máscara de Mil Faces",
          "description": "Assume uma aparência mundana diferente.",
          "system": "Manipulação + Performance. Custo: Uma Checagem de Sangue."
        },
        "fataMorgana": {
          "name": "Fata Morgana",
          "description": "O vampiro pode criar alucinações elaboradas, fazendo com que quaisquer alvos na sua vizinhança vejam, ouçam e sintam o que ele quiser.",
          "system": "O usuário realiza um teste de Manipulação + Ofuscação contra uma Dificuldade igual a 1 mais o número de sentidos afetados pela alucinação. Custo: Uma Checagem de Sangue."
        },
        "shapeAura": {
          "name": "Moldar Aura",
          "description": "Mascara sua verdadeira essência e dá leituras falsas.",
          "system": "Manipulação + Ofuscação vs Autocontrole + Percepção. Custo: Uma Checagem de Sangue."
        },
        "duplicate": {
          "name": "Duplicata",
          "description": "Cria uma duplicata que espelha movimentos.",
          "system": "Autocontrole + Ofuscação. Custo: Uma Checagem de Sangue."
        },
        "conceal": {
          "name": "Ocultar",
          "description": "Encobre um objeto inanimado.",
          "system": "Inteligência + Ofuscação vs Dificuldade. Custo: Uma Checagem de Sangue."
        },
        "vanish": {
          "name": "Desaparecer",
          "description": "Desaparece instantaneamente, mesmo sendo observado.",
          "system": "Raciocínio + Ofuscação vs Raciocínio + Percepção. Custo: Uma Checagem de Sangue."
        },
        "hiddenBlade": {
          "name": "Lâmina Oculta",
          "description": "Foca a ofuscação em uma única arma.",
          "system": "Raciocínio + Ofuscação vs Raciocínio + Percepção. Custo: Uma Checagem de Sangue."
        },
        "cloakTheGathering": {
          "name": "Ocultar o Grupo",
          "description": "Estende sua invisibilidade para um grupo.",
          "system": "Esconde outros com você. Custo: Uma Checagem de Sangue."
        },
        "impostorsGuise": {
          "name": "Disfarce do Impostor",
          "description": "Imita perfeitamente uma pessoa específica.",
          "system": "Manipulação + Performance. Custo: Uma Checagem de Sangue."
        },
        "fadingMemory": {
          "name": "Memória Desvanecente",
          "description": "Mascara a própria memória de sua presença.",
          "system": "Determinação + Ofuscação vs Dificuldade. Custo: Uma Checagem de Sangue."
        }
      }
    },
    "potence": {
      "name": "Potência",
      "description": "Força sobrenatural e força destrutiva.",
      "powers": {
        "lethalBody": {
          "name": "Corpo Letal",
          "description": "Ataques desarmados tornam-se tão mortais quanto armas.",
          "system": "Passivo. Causa dano Agravado a mortais."
        },
        "soaringLeap": {
          "name": "Salto Vertiginoso",
          "description": "Salta distâncias incríveis.",
          "system": "Sem custo. Aumenta a distância de salto significativamente."
        },
        "prowess": {
          "name": "Poderio",
          "description": "Adiciona mais força a cada golpe.",
          "system": "Passivo. Adiciona nível ao dano de Força."
        },
        "brutalFeed": {
          "name": "Alimentação Brutal",
          "description": "Drena sangue com velocidade violenta em combate.",
          "system": "Força + Briga. Sacie a Fome instantaneamente."
        },
        "sparkOfRage": {
          "name": "Centelha de Fúria",
          "description": "Acende o frenesi naqueles ao seu redor.",
          "system": "Manipulação + Presença. Custo: Uma Checagem de Sangue."
        },
        "uncannyGrip": {
          "name": "Pegada Sobrenatural",
          "description": "Grip and burrow extremities into almost any surface.",
          "system": "Sucedo automático para escalar. Custo: Uma Checagem de Sangue."
        },
        "fastballSpecial": {
          "name": "Especial Fastball",
          "description": "Arremessa aliados ou inimigos no combate.",
          "system": "Força + Potência. Custo: Uma Checagem de Sangue."
        },
        "draughtOfMight": {
          "name": "Dose de Poder",
          "description": "Compartilha sua força através do seu sangue.",
          "system": "O consumidor ganha Potência nível 1. Custo: Uma Checagem de Sangue."
        },
        "earthshock": {
          "name": "Terremoto",
          "description": "Golpeia o chão para criar uma onda de choque.",
          "system": "Força + Briga. Derruba alvos próximos. Custo: Uma Checagem de Sangue."
        },
        "fistOfCaine": {
          "name": "Punho de Caim",
          "description": "Projeta sua força em um golpe físico distante.",
          "system": "Ataca à distância com parada de combate corpo a corpo. Custo: Uma Checagem de Sangue."
        }
      }
    },
    "presence": {
      "name": "Presença",
      "description": "O poder de influenciar emoções e comandar a atenção.",
      "powers": {
        "awe": {
          "name": "Temor",
          "description": "Atrai e mantém a atenção dos outros.",
          "system": "Manipulação + Presença. Sem custo."
        },
        "daunt": {
          "name": "Intimidar",
          "description": "Projeta uma aura de ameaça aterrorizante.",
          "system": "Passivo. Adiciona nível a Intimidação."
        },
        "lingeringKiss": {
          "name": "Beijo Indelével",
          "description": "Torna sua mordida viciante para a vítima.",
          "system": "Passivo. A vítima fica obcecada pelo seu Beijo."
        },
        "subtleMessages": {
          "name": "Mensagens Subtis",
          "description": "Muda sutilmente o estado emocional de um alvo.",
          "system": "Manipulação + Presença vs Autocontrole + Raciocínio. Custo: Uma Checagem de Sangue."
        },
        "dreadGaze": {
          "name": "Olhar Aterrorizante",
          "description": "Instila terror esmagador com um olhar.",
          "system": "Carisma + Presença vs Autocontrole + Determinação."
        },
        "entrancement": {
          "name": "Transe",
          "description": "Torna um alvo completamente apaixonado por você.",
          "system": "Carisma + Presença vs Autocontrole + Determinação. Custo: Uma Checagem de Sangue."
        },
        "throneRoom": {
          "name": "Sala do Trono",
          "description": "Arranja um espaço para amplificar a influência.",
          "system": "Ofícios + Presença. Custo: Uma Checagem de Sangue."
        },
        "obsession": {
          "name": "Obsessão",
          "description": "Cria um senso de obsessão em um alvo em direção a um foco.",
          "system": "Manipulação + Presença vs Inteligência + Autocontrole. Custo: Uma Checagem de Sangue."
        },
        "irresistibleVoice": {
          "name": "Voz Irresistível",
          "description": "Usa poderes de Presença apenas através da voz.",
          "system": "Passivo. Não requer mais contato visual."
        },
        "summon": {
          "name": "Convocar",
          "description": "Compele alguém que você conheceu a vir até você.",
          "system": "Manipulação + Presença. Custo: Uma Checagem de Sangue."
        },
        "twistWords": {
          "name": "Distorcer Palavras",
          "description": "Usa as palavras de um oponente contra ele diante de uma audiência.",
          "system": "Sagacidade + Presença vs Social. Custo: Uma Checagem de Sangue."
        },
        "hideousLaughter": {
          "name": "Gargalhada Atroz",
          "description": "Instila uma gargalhada paralisante e histérica.",
          "system": "Carisma + Presença vs Autocontrole + Raciocínio. Custo: Uma Checagem de Sangue."
        },
        "majesty": {
          "name": "Majestade",
          "description": "Irradia uma aura de autoridade divina absoluta.",
          "system": "Alvos não podem agir contra você. Custo: Uma Checagem de Sangue."
        },
        "starMagnetism": {
          "name": "Magnetismo Estelar",
          "description": "Sua Presença é tão forte que afeta as pessoas até via mídia.",
          "system": "Passivo. Funciona via TV, fotos, etc."
        },
        "mindPrison": {
          "name": "Prisão Mental",
          "description": "Prende uma pessoa em uma realidade falsa de sonho.",
          "system": "Determinação + Presença vs Inteligência + Determinação. Custo: Duas Checagens de Sangue."
        }
      }
    },
    "protean": {
      "name": "Proteanismo",
      "description": "A Disciplina da mudança de forma.",
      "powers": {
        "eyesOfTheBeast": {
          "name": "Olhos da Besta",
          "description": "Vê na escuridão total.",
          "system": "Sem custo. Olhos brilham em vermelho."
        },
        "weightOfTheFeather": {
          "name": "Peso Pena",
          "description": "Torna-se quase sem peso.",
          "system": "Sem custo. Cai com segurança de qualquer altura."
        },
        "shedSkin": {
          "name": "Troca de Pele",
          "description": "Desprende a pele danificada para parecer intocado fisicamente.",
          "system": "Realizado durante o descanso. Custo: Uma Checagem de Sangue."
        },
        "feralWeapons": {
          "name": "Armas Selvagens",
          "description": "Cresce garras e presas cruéis.",
          "system": "Ataques desarmados causam dano Agravado. Custo: Uma Checagem de Sangue."
        },
        "vicissitude": {
          "name": "Vicissitude",
          "description": "Este poder permite que o vampiro exija que sua própria carne o obedeça.",
          "system": "Teste Determinação + Proteanismo. Cada sucesso permite uma alteração. Custo: Uma Checagem de Sangue."
        },
        "earthMeld": {
          "name": "Fusão com a Terra",
          "description": "Mergulha na terra para segurança.",
          "system": "Deve ser solo natural. Custo: Uma Checagem de Sangue."
        },
        "shapechange": {
          "name": "Mudança de Forma",
          "description": "Transforma-se em um animal predador.",
          "system": "Vigor + Proteanismo. Custo: Uma Checagem de Sangue."
        },
        "fleshCrafting": {
          "name": "Modelagem de Carne",
          "description": "Estendendo sua maestria sobre a carne para corpos de terceiros.",
          "system": "Determinação + Proteanismo vs Vigor + Determinação. Custo: Uma Checagem de Sangue."
        },
        "toolsOfNature": {
          "name": "Ferramentas da Natureza",
          "description": "Mimetiza características fisiológicas complexas de animais.",
          "system": "Raciocínio + Proteanismo vs Dificuldade. Custo: Uma Checagem de Sangue."
        },
        "metamorphosis": {
          "name": "Metamorfose",
          "description": "Assume formas mais variadas ou monstruosas.",
          "system": "Melhoria passiva para Mudança de Forma."
        },
        "horrificForm": {
          "name": "Forma Hedionda",
          "description": "Assume uma forma monstruosa completa, visão da Besta encarnada.",
          "system": "Concede alterações livres de Vicissitude. Custo: Uma Checagem de Sangue."
        },
        "swarmForm": {
          "name": "Forma de Enxame",
          "description": "Transforma-se instantaneamente em um enxame de pequenas criaturas.",
          "system": "Vigor + Proteanismo. Custo: Uma Checagem de Sangue."
        },
        "traverseTheEarth": {
          "name": "Atravessar a Terra",
          "description": "Viaja através da terra natural enquanto fundido.",
          "system": "Velocidade de caminhada através da terra. Custo: Uma Checagem de Sangue."
        },
        "mistForm": {
          "name": "Forma de Névoa",
          "description": "Transforma-se em uma nuvem viva de vapor.",
          "system": "Vigor + Proteanismo. Custo: Uma Checagem de Sangue."
        },
        "theUnfetteredHeart": {
          "name": "Coração Vagante",
          "description": "Seus órgãos internos se movem para evitar estacas.",
          "system": "Passivo. Mais difícil de estacar o usuário."
        },
        "oneWithTheEarth": {
          "name": "Um com a Terra",
          "description": "Experimenta estímulos da área próxima enquanto fundido.",
          "system": "Como Fusão com a Terra, mais estímulos sensoriais. Custo: Duas Checagens de Sangue."
        }
      }
    },
    "bloodsorcery": {
      "name": "Feitiçaria de Sangue",
      "description": "Magia antiga alimentada pelo sangue de Caim.",
      "powers": {
        "corrosiveVitae": {
          "name": "Vitae Corrosiva",
          "description": "Transforma seu sangue em um ácido poderoso.",
          "system": "Uma Checagem de Sangue. Derrete material não-vivo."
        },
        "aTasteForBlood": {
          "name": "Um Gosto por Sangue",
          "description": "Aprende os traços de um alvo provando seu sangue.",
          "system": "Sem rolagem. Aprende Clã, Geração, etc."
        },
        "extinguishVitae": {
          "name": "Extinguir Vitae",
          "description": "Faz o sangue de outro vampiro tornar-se inerte.",
          "system": "Inteligência + Feitiçaria de Sangue. Custo: Uma Checagem de Sangue."
        },
        "bloodObject": {
          "name": "Objeto de Sangue",
          "description": "Solidifica sangue em formas simples.",
          "system": "Ofícios + Feitiçaria de Sangue. Custo: Uma ou mais Checagens de Sangue."
        },
        "bloodTendrils": {
          "name": "Tentáculos de Sangue",
          "description": "Manipula sangue em tentáculos maleáveis.",
          "system": "Raciocínio + Feitiçaria de Sangue. Custo: Uma Checagem de Sangue."
        },
        "bloodOfPotency": {
          "name": "Sangue Potente",
          "description": "Aumenta temporariamente sua Potência de Sangue.",
          "system": "Uma Checagem de Sangue. Ganha +1 de Potência de Sangue."
        },
        "scorpionsTouch": {
          "name": "Picada de Escorpião",
          "description": "Transforma seu sangue em uma toxina paralisante.",
          "system": "Uma Checagem de Sangue. Aplicado via toque/ferida."
        },
        "diluteTheLine": {
          "name": "Diluir a Linhagem",
          "description": "Diminui a Potência de Sangue de outro vampiro.",
          "system": "Inteligência + Feitiçaria de Sangue vs Determinação + Vigor. Custo: Uma Checagem de Sangue."
        },
        "healersBane": {
          "name": "Perdição do Curandeiro",
          "description": "Corrompe as propriedades de cura do sangue de outro.",
          "system": "Determinação + Feitiçaria de Sangue vs Vigor + Ocultismo. Custo: Uma Checagem de Sangue."
        },
        "theftOfVitae": {
          "name": "Roubo de Vitae",
          "description": "Extrai sangue diretamente de um alvo para você.",
          "system": "Raciocínio + Feitiçaria de Sangue. Custo: Uma Checagem de Sangue."
        },
        "crimsonFury": {
          "name": "Fúria Carmesim",
          "description": "Leva quem bebe seu sangue ao Frenesi.",
          "system": "Manipulação + Feitiçaria de Sangue vs Autocontrole + Vigor. Custo: Uma Checagem de Sangue."
        },
        "curseOfTheSlowBlood": {
          "name": "Maldição do Sangue Lento",
          "description": "Exige Checagens de Sangue adicionais para dons.",
          "system": "Determinação + Feitiçaria de Sangue vs Vigor + Autocontrole. Custo: Uma Checagem de Sangue."
        },
        "baalsCaress": {
          "name": "Carícia de Baal",
          "description": "Cobre sua arma com sangue fervente e mortal.",
          "system": "A arma causa dano Agravado. Custo: Uma Checagem de Sangue."
        },
        "cauldronOfBlood": {
          "name": "Caldeirão de Sangue",
          "description": "Ferve o sangue dentro das veias de uma vítima.",
          "system": "Determinação + Feitiçaria de Sangue vs Vigor + Fortitude. Dano Agravado massivo."
        },
        "telekinesis": {
          "name": "Telecinese",
          "description": "Move objetos ou pessoas com a mente.",
          "system": "Determinação + Feitiçaria de Sangue vs Força + Atletismo. Custo: Uma Checagem de Sangue."
        }
      }
    },
    "oblivion": {
      "name": "Olvido",
      "description": "Comando sobre o abismo e as sombras.",
      "powers": {
        "shadowCloak": {
          "name": "Manto de Sombras",
          "description": "Envolve-se em escuridão para auxiliar a furtividade.",
          "system": "Sem custo. Adiciona nível a Furtividade."
        },
        "oblivionsSight": {
          "name": "Visão do Olvido",
          "description": "Vê na escuridão absoluta e detecta fantasmas.",
          "system": "Uma Checagem de Sangue por cena."
        },
        "armsOfAhriman": {
          "name": "Braços de Ahriman",
          "description": "Convoca tentáculos de sombra para atacar ou agarrar.",
          "system": "Destreza + Olvido. Custo: Uma Checagem de Sangue."
        },
        "shadowCast": {
          "name": "Projeção Sombria",
          "description": "Projeta sua sombra independentemente.",
          "system": "Manipulação + Olvido. Sem custo."
        },
        "abyssalPulse": {
          "name": "Pulso Abissal",
          "description": "Desativa equipamentos eletrônicos em uma área.",
          "system": "Raciocínio + Olvido vs Dificuldade. Custo: Uma Checagem de Sangue."
        },
        "witnessTheEnd": {
          "name": "Testemunhar o Fim",
          "description": "Projeta uma visão do fim eventual do alvo.",
          "system": "Manipulação + Olvido vs Autocontrole + Determinação. Custo: Uma Checagem de Sangue."
        },
        "touchOfOblivion": {
          "name": "Toque do Olvido",
          "description": "Murcha carne e osso com um toque frio.",
          "system": "Força + Olvido vs Vigor + Fortitude. Uma Checagem de Sangue."
        },
        "shadowPuppet": {
          "name": "Fantoche de Sombra",
          "description": "Controla a sombra de outro e mimetiza ações.",
          "system": "Determinação + Olvido vs Determinação + Autocontrole. Custo: Uma Checagem de Sangue."
        },
        "stygianShroud": {
          "name": "Mortalha Estígia",
          "description": "Cria uma nuvem de privação sensorial absoluta.",
          "system": "Determinação + Olvido. Custo: Uma Checagem de Sangue."
        },
        "tenebrousAvatar": {
          "name": "Avatar Tenebroso",
          "description": "Transforma-se em uma sombra viva.",
          "system": "Vigor + Olvido. Custo: Duas Checagens de Sangue."
        }
      }
    },
    "thinbloodalchemy": {
      "name": "Alquimia Sangue-Ralo",
      "description": "A química improvisada dos sangue-ralo.",
      "powers": {
        "farReach": {
          "name": "Longo Alcance",
          "description": "Telecinese simples via vapores alquímicos.",
          "system": "Inteligência + Alquimia. Uma Checagem de Sangue."
        },
        "haze": {
          "name": "Neblina",
          "description": "Cria campo de névoa para obscurecer silhueta.",
          "system": "Penalidade para ataques à distância. Custo: Uma Checagem de Sangue."
        },
        "profaneHierosGamos": {
          "name": "Hieros Gamos Profano",
          "description": "Muda o gênero ou aparência física.",
          "system": "Permanente até ser realizado novamente. Custo: Processo de cozimento."
        },
        "envelop": {
          "name": "Envolver",
          "description": "Névoa que se agarra à vítima e a cega.",
          "system": "Raciocínio + Alquimia vs Vigor + Sobrevivência. Custo: Uma Checagem de Sangue."
        },
        "defractionate": {
          "name": "Defracionar",
          "description": "Elixir homeopático para atualizar sangue fracionado.",
          "system": "Rolagem de destilação determina bolsas. Custo: Processo de cozimento."
        },
        "airborneMomentum": {
          "name": "Momento Aéreo",
          "description": "Poção que permite voo limitado ou flutuação.",
          "system": "Força + Alquimia vs Destreza + Atletismo. Custo: Uma Checagem de Sangue."
        },
        "awakenTheSleeper": {
          "name": "Despertar o Adormecido",
          "description": "Elixir que pode despertar um vampiro do Torpor.",
          "system": "Sucessos determinam limite de Potência de Sangue. Custo: Processo de cozimento."
        }
      }
    },
    "ragabashgifts": {
      "name": "Dons de Ragabash",
      "description": "Dons da Lua Nova, focados em trapaça e subversão.",
      "powers": {
        "blurOfTheMilkyEye": {
          "name": "Borrão do Olhar Enevoado",
          "description": "Torne-se um borrão para os sentidos.",
          "system": "Raciocínio + Furtividade. Passivo."
        },
        "liarsFace": {
          "name": "Rosto do Mentiroso",
          "description": "Suas mentiras são impossíveis de detectar.",
          "system": "Manipulação + Subterfúgio. Passivo."
        }
      }
    },
    "theurgegifts": {
      "name": "Dons de Theurge",
      "description": "Dons da Lua Crescente, focados em espíritos e na Umbra.",
      "powers": {
        "senseWyrm": {
          "name": "Sentir a Wyrm",
          "description": "Detecta a presença da Wyrm.",
          "system": "Inteligência + Ocultismo. Sem custo."
        },
        "spiritSpeech": {
          "name": "Fala dos Espíritos",
          "description": "Comunica-se com espíritos.",
          "system": "Carisma + Intuição. Sem custo."
        }
      }
    },
    "philodoxgifts": {
      "name": "Dons de Philodox",
      "description": "Dons da Meia-Lua, focados em equilíbrio e julgamento.",
      "powers": {
        "kingOfTheBeasts": {
          "name": "Rei das Feras",
          "description": "Comanda animais com autoridade.",
          "system": "Carisma + Empatia com Animais. Sem custo."
        },
        "truthOfGaia": {
          "name": "Verdade de Gaia",
          "description": "Sente se alguém está mentindo.",
          "system": "Inteligência + Intuição vs Manipulação + Subterfúgio."
        }
      }
    },
    "galliardgifts": {
      "name": "Dons de Galliard",
      "description": "Dons da Lua Gibosa, focados em saber e inspiração.",
      "powers": {
        "callOfTheWyld": {
          "name": "Chamado do Selvagem",
          "description": "Comunica-se a longas distâncias uivando.",
          "system": "Vigor + Performance. Sem custo."
        },
        "mindspeak": {
          "name": "Fala Mental",
          "description": "Projeta pensamentos nas mentes de outros.",
          "system": "Manipulação + Empatia. Custo: 1 teste de Fúria."
        }
      }
    },
    "ahroungifts": {
      "name": "Dons de Ahroun",
      "description": "Dons da Lua Cheia, focados em combate e liderança.",
      "powers": {
        "fallingTouch": {
          "name": "Toque de Queda",
          "description": "Derruba um oponente com um toque.",
          "system": "Destreza + Medicina. Custo: 1 teste de Fúria."
        },
        "senseSilver": {
          "name": "Sentir Prata",
          "description": "Detecta a presença de prata.",
          "system": "Percepção + Instinto Primitivo. Passivo."
        }
      }
    },
    "blackfuriesgifts": {
      "name": "Dons das Fúrias Negras",
      "description": "Dons das Fúrias Negras, focados em justiça e natureza.",
      "powers": {
        "breathOfTheWyld": {
          "name": "Sopro do Selvagem",
          "description": "Incita uma multidão à ação.",
          "system": "Carisma + Liderança. Custo: 1 teste de Fúria."
        },
        "heightenedSenses": {
          "name": "Sentidos Aguçados",
          "description": "Aguça todos os sentidos.",
          "system": "Passivo. Adiciona nível aos testes de percepção."
        }
      }
    },
    "bonegnawersgifts": {
      "name": "Dons dos Roedores de Ossos",
      "description": "Dons dos Roedores de Ossos, focados em sobrevivência urbana.",
      "powers": {
        "cooking": {
          "name": "Cozinhar",
          "description": "Transforma qualquer coisa em comida comestível.",
          "system": "Inteligência + Sobrevivência. Sem custo."
        },
        "scentOfSweetSuccess": {
          "name": "Cheiro do Sucesso Doce",
          "description": "Sabe exatamente o que dizer para ter sucesso.",
          "system": "Manipulação + Etiqueta. Passivo."
        }
      }
    },
    "childrenofgaiagifts": {
      "name": "Dons dos Filhos de Gaia",
      "description": "Dons dos Filhos de Gaia, focados em cura e paz.",
      "powers": {
        "dazzle": {
          "name": "Ofuscar",
          "description": "Sobrecarrega um alvo com beleza e luz.",
          "system": "Carisma + Performance vs Compostura + Determinação."
        },
        "resistPain": {
          "name": "Resistir à Dor",
          "description": "Ignora penalidades por ferimentos.",
          "system": "Passivo. Ignora penalidades por uma cena."
        }
      }
    },
    "fiandeirosdevidrogifts": {
      "name": "Dons dos Fiandeiros de Vidro",
      "description": "Dons dos Fiandeiros de Vidro, focados em espíritos e na Umbra.",
      "powers": {
        "spiritSpeech": {
          "name": "Fala dos Espíritos",
          "description": "Comunica-se com espíritos.",
          "system": "Carisma + Intuição. Sem custo."
        },
        "umbralTether": {
          "name": "Vínculo Umbral",
          "description": "Cria um link para retornar da Umbra.",
          "system": "Inteligência + Ocultismo. Sem custo."
        }
      }
    },
    "andarilhosdoasfaltogifts": {
      "name": "Dons dos Andarilhos do Asfalto",
      "description": "Dons dos Andarilhos do Asfalto, focados em tecnologia.",
      "powers": {
        "controlSimpleMachine": {
          "name": "Controlar Máquina Simples",
          "description": "Manipula dispositivos mecânicos.",
          "system": "Manipulação + Tecnologia. Sem custo."
        },
        "plugAndPlay": {
          "name": "Conectar e Usar",
          "description": "Interface com qualquer dispositivo eletrônico.",
          "system": "Inteligência + Tecnologia. Passivo."
        }
      }
    },
    "criadefenrisgifts": {
      "name": "Dons da Cria de Fenris",
      "description": "Dons da Cria de Fenris, focados em combate e brutalidade.",
      "powers": {
        "resistPain": {
          "name": "Resistir à Dor",
          "description": "Ignora penalidades por ferimentos.",
          "system": "Passivo. Ignora penalidades por uma cena."
        },
        "furiousStrike": {
          "name": "Pancada Furiosa",
          "description": "Concentra Fúria nos golpes.",
          "system": "Soma Glória a uma parada de Briga. Custo: 1 checagem de Fúria."
        }
      }
    },
    "wendigogifts": {
      "name": "Dons dos Wendigo",
      "description": "Dons dos Wendigo, focados em rastreamento e frio.",
      "powers": {
        "beastSpeech": {
          "name": "Fala das Feras",
          "description": "Fala com qualquer animal.",
          "system": "Carisma + Empatia com Animais. Sem custo."
        },
        "tracklessStep": {
          "name": "Passo Sem Rastro",
          "description": "Não deixa rastro para trás.",
          "system": "Destreza + Furtividade. Passivo."
        }
      }
    },
    "redtalonsgifts": {
      "name": "Dons dos Garras Vermelhas",
      "description": "Dons dos Garras Vermelhas, focados no selvagem e predadores.",
      "powers": {
        "beastLife": {
          "name": "Vida das Feras",
          "description": "Comunica-se e lidera animais.",
          "system": "Carisma + Empatia com Animais. Sem custo."
        },
        "hiddenKiller": {
          "name": "Assassino Oculto",
          "description": "Oculta as evidências de uma matança.",
          "system": "Inteligência + Furtividade. Passivo."
        }
      }
    },
    "shadowlordsgifts": {
      "name": "Dons dos Senhores das Sombras",
      "description": "Dons dos Senhores das Sombras, focados em dominância e sombras.",
      "powers": {
        "auraOfConfidence": {
          "name": "Aura de Confiança",
          "description": "Projeta auto-segurança absoluta.",
          "system": "Manipulação + Subterfúgio. Passivo."
        },
        "fatalFlaw": {
          "name": "Falha Fatal",
          "description": "Sente a fraqueza de um alvo.",
          "system": "Percepção + Intuição. Sem custo."
        }
      }
    },
    "silverfangsgifts": {
      "name": "Dons dos Presas de Prata",
      "description": "Dons dos Presas de Prata, focados em liderança e nobreza.",
      "powers": {
        "falconsGrasp": {
          "name": "Garra do Falcão",
          "description": "Seu aperto é inquebrável.",
          "system": "Força + Briga. Passivo."
        },
        "senseWyrm": {
          "name": "Sentir a Wyrm",
          "description": "Detecta a presença da Wyrm.",
          "system": "Inteligência + Ocultismo. Sem custo."
        }
      }
    },
    "silentstridersgifts": {
      "name": "Dons dos Peregrinos Silenciosos",
      "description": "Dons dos Peregrinos Silenciosos, focados em viagens e mensagens.",
      "powers": {
        "speedOfThought": {
          "name": "Velocidade do Pensamento",
          "description": "Dobra sua velocidade de movimento.",
          "system": "Passivo. Dobra velocidade terrestre."
        },
        "messengersFortitude": {
          "name": "Fortitude do Mensageiro",
          "description": "Viaja por dias sem descanso.",
          "system": "Vigor + Atletismo. Sem custo."
        }
      }
    },
    "innategifts": {
      "name": "Dons Inatos",
      "description": "Dons disponíveis para todos os Garou.",
      "powers": {
        "disconcertingGaze": {
          "name": "Olhar Desconcertante",
          "description": "Estabelece dominância no topo da cadeia alimentar.",
          "system": "Carisma + Honra vs Autocontrole + Determinação. Alvo se encolhe ou demonstra submissão."
        },
        "eyesOfTheOwl": {
          "name": "Olhos da Coruja",
          "description": "Enxerga na escuridão completa.",
          "system": "Enxerga em escuridão natural. Bônus de Sabedoria para resistir a trevas sobrenaturais."
        },
        "furiousStrike": {
          "name": "Pancada Furiosa",
          "description": "Concentra Fúria nos golpes.",
          "system": "Soma Glória a uma parada de Briga. Custo: 1 checagem de Fúria."
        },
        "catsFeet": {
          "name": "Pés de Gato",
          "description": "Equilíbrio e agilidade sobrenaturais.",
          "system": "Sucesso automático em equilíbrio. Imune a dano de queda (10x Honra em metros)."
        },
        "haresLeap": {
          "name": "Salto da Lebre",
          "description": "Salta grandes distâncias.",
          "system": "Força + Glória. 3m horizontal ou 2m vertical por sucesso."
        },
        "twilightSenses": {
          "name": "Sentidos Crepusculares",
          "description": "Sintonia com o reino físico e a Umbra simultaneamente.",
          "system": "Inteligência + Sabedoria. Interage com habitantes de ambos os mundos."
        },
        "skinLaceration": {
          "name": "Pele Dilacerada",
          "description": "Sacrifique vitalidade para transformação.",
          "system": "Sacrifique Vitalidade em vez de checagens de Fúria para transformação."
        },
        "lycanthropeBite": {
          "name": "Mordida do Licantropo",
          "description": "Mordida torna a vítima agressiva.",
          "system": "Teste Manipulação + Glória vs Autocontrole + Determinação."
        },
        "urbanHunter": {
          "name": "Caçador Urbano",
          "description": "Bônus para rastreamento em cidades.",
          "system": "Adiciona metade de Sabedoria a testes de rastreamento em ambientes urbanos."
        },
        "corruptedMemories": {
          "name": "Memórias Corrompidas",
          "description": "Substitui memórias de si mesmo em outros.",
          "system": "Teste Inteligência + Sabedoria vs Raciocínio + Determinação."
        },
        "cuttingWords": {
          "name": "Palavras Cortantes",
          "description": "Angústia mental causa sangramento.",
          "system": "Teste Manipulação + Honra vs Autocontrole + Inteligência."
        },
        "hungryTeeth": {
          "name": "Dentes Famintos",
          "description": "Morda espíritos para absorver essência.",
          "system": "Dano bônus contra espíritos; recupera Força de Vontade ao matar."
        },
        "wyrmSpeech": {
          "name": "Fala-da-Wyrm",
          "description": "Voz como arma contra espíritos.",
          "system": "Teste Carisma + Glória vs Autocontrole + Determinação."
        },
        "mouthFullOfTeeth": {
          "name": "Boca Cheia de Dentes",
          "description": "Multiplica dentes para dano extra.",
          "system": "Dano bônus que diminui a cada mordida."
        }
      }
    },
    "werewolfRituals": {
      "abjuration": {
        "name": "Ritual de Abjuração",
        "description": "Purifica pessoa, lugar ou objeto de possessão espiritual."
      },
      "confinement": {
        "name": "Ritual de Confinamento",
        "description": "Prende um espírito a um local ou objeto específico."
      },
      "patronage": {
        "name": "Ritual de Apadrinhamento",
        "description": "Adota um Espírito Padroeiro para a alcateia."
      },
      "seekKin": {
        "name": "Ritual de Buscar Parentes",
        "description": "Localiza um Garou emergente antes que ele faça mal."
      },
      "livingCaern": {
        "name": "Ritual do Caern Vivente",
        "description": "Revigora e renova a ligação espiritual de um Caern."
      },
      "social": {
        "ceremonyForDead": {
          "name": "Cerimônia pelos Falecidos",
          "description": "Homenageia aqueles que morreram recentemente."
        },
        "conquest": {
          "name": "Ritual de Conquista",
          "description": "Homenageia as provações e a posição de uma Garou."
        },
        "winterWolf": {
          "name": "Ritual do Lobo do Inverno",
          "description": "Fim solene para quem está velho ou ferido demais para lutar."
        }
      }
    },
    "werewolfTalismans": {
      "spiritCatcher": {
        "name": "Apanhador de Espíritos",
        "description": "Impede um espírito de sair de perto do garou."
      },
      "windWhistle": {
        "name": "Apito para Vento",
        "description": "Suscita rajada de vento para cobrir rastros."
      },
      "klaive": {
        "name": "Klaive",
        "description": "Adaga de prata usada no combate ritualístico."
      },
      "tearOfGaia": {
        "name": "Lágrima de Gaia",
        "description": "Fósseis raros que podem reduzir Harano ou Hauglosk."
      },
      "heraldHorn": {
        "name": "Chifre do Arauto",
        "description": "Convoca membros da alcateia e indica caminhos seguros."
      },
      "kingBrennusHammer": {
        "name": "Martelo do Rei Brennus",
        "description": "Martelo de guerra ancestral, letal contra Dançarinos da Espiral Negra."
      },
      "heatStone": {
        "name": "A Pedra do Calor",
        "description": "Pedra radioativa que inibe qualquer forma de cura."
      },
      "assassinCrown": {
        "name": "A Coroa do Assassino",
        "description": "Aumenta a Fúria e impede a perda do lobo."
      },
      "ironAxe": {
        "name": "O Machado de Ferro",
        "description": "Sacrifique vitalidade para causar dano extra."
      },
      "boneScourge": {
        "name": "O Flagelo de Osso",
        "description": "Chicote que inflige dano à Força de Vontade."
      }
    }
  },
  "advantages": {
    "businessowner_background": { "name": "Antecedente de Dono de Negócio", "desc": "Três pontos em Antecedente de Dono de Negócio" },
    "supportive_presence": { "name": "Presença de Apoio", "desc": "Presença de Apoio (•)" },
    "power_behind_throne": { "name": "Poder Atrás do Trono", "desc": "Poder Atrás do Trono (•••)" },
    "base_haven_cell": { "name": "Refúgio Base + Cela", "desc": "Refúgio Base (••) + Cela (•)" },
    "mask_cobbler_online": { "name": "Máscara (••) + Zerado/Sapateiro (•)", "desc": "Máscara (••) + Zerado (•) ou Sapateiro (•)" },
    "resources_influence": { "name": "Recursos/Influência", "desc": "Gaste três pontos entre Recursos ou Influência (•••)" },
    "resources": {
      "name": "Recursos",
      "description": "Representa seu acesso a dinheiro e bens materiais, permitindo contornar pequenos obstáculos financeiros."
    },
    "allies": {
      "name": "Aliados",
      "description": "Uma pessoa ou grupo disposto a te ajudar com recursos, informações ou proteção quando você precisar."
    },
    "contacts": {
      "name": "Contatos",
      "description": "Uma rede de pessoas que pode fornecer informações úteis ou abrir portas em uma área específica."
    },
    "fame": {
      "name": "Fama",
      "description": "Você é uma figura pública reconhecível, o que pode abrir portas, mas também atrai atenção indesejada."
    },
    "haven": {
      "name": "Refúgio",
      "description": "Um local seguro e confortável para descansar durante o dia, longe de olhares curiosos."
    },
    "herd": {
      "name": "Rebanho",
      "description": "Um grupo de mortais que fornece sangue a você voluntariamente e com regularidade."
    },
    "influence": {
      "name": "Influência",
      "description": "Você tem influência sobre uma instituição ou círculo social mortal, podendo mover os fios por trás das cortinas."
    },
    "beautiful": {
      "name": "Belo",
      "description": "Sua aparência marcante te dá uma vantagem em situações sociais."
    },
    "calmheart": { "name": "Coração Calmo", "description": "Sua calma inabalável te torna resistente a sucumbir ao frenesi causado pelo medo." },
    "daredevil": { "name": "Temerário", "description": "Sua bravura imprudente diante do perigo te dá um impulso quando o risco compensa." },
    "codeofhonor": { "name": "Código de Honra", "description": "Você vive segundo um código pessoal rígido, extraindo força de vontade ao segui-lo." },
    "fastlearner": { "name": "Aprendizado Rápido", "description": "Você aprende novas habilidades e conhecimentos muito mais rápido que a maioria, reduzindo o custo de aprendizado." },
    "focused": { "name": "Focado", "description": "Você consegue bloquear distrações e se dedicar totalmente a uma única tarefa." },
    "headstrong": { "name": "Obstinado", "description": "Sua teimosia extrema torna mais difícil te manipular ou intimidar." },
    "highhumanity": { "name": "Humanidade Elevada", "description": "Sua conexão incomumente forte com sua moralidade mortal te ajuda a resistir à Besta." },
    "ironwill": { "name": "Vontade de Ferro", "description": "Sua força de vontade te torna altamente resistente a Dominação e outros poderes que afetam a mente." },
    "jackofalltrades": { "name": "Faz-tudo", "description": "Sua competência ampla, ainda que superficial, permite tentar quase qualquer coisa com algum sucesso." },
    "expertinstructor": { "name": "Instrutor Especialista", "description": "Você se destaca ao ensinar outras pessoas, ajudando-as a aprender habilidades mais rápido sob sua orientação." },
    "remorseful": { "name": "Arrependido", "description": "Seu remorso genuíno pelos seus atos monstruosos mantém sua humanidade firme." },
    "loremaster": { "name": "Mestre de Sabedoria", "description": "Você dedicou anos a um corpo de conhecimento específico. Adicione dois dados a testes de Acadêmicos ou Investigação ao pesquisar ou recordar informações sobre o assunto escolhido." },
    "totalrecall": { "name": "Memória Fotográfica", "description": "Você se lembra, em detalhes perfeitos, de tudo o que já leu, viu ou ouviu." },
    "crackdriver": { "name": "Motorista de Elite", "description": "Uma habilidade excepcional ao volante permite realizar manobras que outros motoristas nem sonhariam em tentar." },
    "lightsleeper": { "name": "Sono Leve", "description": "Você acorda instantaneamente e alerta ao menor distúrbio durante seu sono diurno." },
    "sharpsenses": { "name": "Sentidos Aguçados", "description": "Um dos seus sentidos é sobrenaturalmente aguçado, permitindo notar o que os outros deixam passar." },
    "slippery": { "name": "Escorregadio", "description": "Você tem talento para escapar de situações difíceis e evitar ser capturado." },
    "skillaptitude": { "name": "Aptidão em Habilidade", "description": "Você tem talento natural para uma habilidade específica, superando o que seu treino sugeriria." },
    "tough": { "name": "Resistente", "description": "Seu corpo aguenta mais castigo do que a maioria antes de começar a falhar." },
    "unstakeable": { "name": "Inestacável", "description": "Sua fisiologia única te torna resistente à paralisia causada por uma estaca no coração." },
    "claninfiltrator": { "name": "Infiltrado de Clã", "description": "Você se infiltra de forma convincente em um clã rival ou seita hostil." },
    "inspiringpresence": { "name": "Presença Inspiradora", "description": "Suas palavras e presença inspiram os outros, fortalecendo sua determinação em momentos difíceis." },
    "prestigioussire": { "name": "Senhor Prestigiado", "description": "Seu Senhor é reconhecido entre os Kindred, e essa reputação reflete bem sobre você." },
    "socialengineer": { "name": "Engenheiro Social", "description": "Você é habilidoso em manipular situações sociais para direcionar os resultados a seu favor." },
    "stalwartloyalty": { "name": "Lealdade Inabalável", "description": "Aqueles leais a você permanecem firmes mesmo sob pressão para traí-lo." },
    "underestimated": { "name": "Subestimado", "description": "Sua aparência discreta faz com que os outros te subestimem como ameaça, para o azar deles." },
    "aftermealglow": { "name": "Brilho Pós-Refeição", "description": "Após se alimentar até a saciedade, você irradia por um breve momento uma vitalidade sedutora." },
    "alchemyexpert": { "name": "Especialista em Alquimia", "description": "Você dominou a criação de poções e tinturas alquímicas." },
    "animalaffinity": { "name": "Afinidade Animal", "description": "Os animais ficam naturalmente calmos e cooperativos perto de você." },
    "apexpredator": { "name": "Predador Ápice", "description": "Seus instintos predatórios são afiados como navalha ao caçar presas." },
    "berserker": { "name": "Berserker", "description": "Uma vez que o frenesi te domina, você se torna uma força de destruição ainda mais aterrorizante." },
    "bloodhealer": { "name": "Curandeiro de Sangue", "description": "Sua vitae tem um efeito curativo incomumente potente quando usada em outras pessoas." },
    "delaydestruction": { "name": "Adiar Destruição", "description": "Você consegue se agarrar à não-vida um pouco mais que a maioria antes que a morte final o alcance." },
    "dangersense": { "name": "Sentido de Perigo", "description": "Um sexto sentido instintivo te avisa momentos antes que o perigo aconteça." },
    "demonicpact": { "name": "Pacto Demoníaco", "description": "Você fez um pacto com um poder infernal, ganhando ajuda sobrenatural a um custo alto." },
    "diablerist": { "name": "Diabolista", "description": "Por ter praticado diabolismo contra outro vampiro, resquícios do poder dele permanecem em você." },
    "disciplinecompetence": { "name": "Competência em Disciplina", "description": "Você alcançou um domínio incomum sobre uma Disciplina, levando seus limites além do que a maioria consegue." },
    "efficienteater": { "name": "Alimentador Eficiente", "description": "Você extrai sustento de muito menos sangue do que a maioria dos vampiros precisa para saciar a Fome." },
    "fasteater": { "name": "Alimentador Rápido", "description": "Você consegue se alimentar até a saciedade em uma fração do tempo que os outros levam." },
    "fasthealer": { "name": "Cura Rápida", "description": "Seu corpo cicatriza ferimentos mais rápido do que é comum até para um vampiro." },
    "friendtofae": { "name": "Amigo das Fadas", "description": "Você conquistou a simpatia das fadas, que preferem ajudá-lo em vez de atormentá-lo." },
    "holyaura": { "name": "Aura Sagrada", "description": "Uma aura inquietante, quase sagrada, envolve você, perturbando outras criaturas sobrenaturais." },
    "improvedghouls": { "name": "Carniçals Aprimorados", "description": "Os carniçais que você cria são incomumente capazes, mais fortes e resistentes que a maioria." },
    "magicresistance": { "name": "Resistência Mágica", "description": "Sua constituição sobrenatural torna mais difícil que feitiçaria e rituais te afetem." },
    "memoriamdweller": { "name": "Habitante de Memória", "description": "Você navega pelo reino da memória e dos sonhos com uma facilidade incomum." },
    "obscure": { "name": "Obscuro", "description": "Você tem um talento incomum para passar despercebido e ficar longe dos olhos do público." },
    "powerfulvitae": { "name": "Vitae Poderosa", "description": "Seu sangue carrega uma potência incomum, tornando-o mais valioso e eficaz quando usado por outros." },
    "risingsun": { "name": "Sol Nascente", "description": "Você se adaptou para suportar um pouco mais de exposição ao sol do que a maioria da sua espécie." },
    "spiritmentor": { "name": "Mentor Espiritual", "description": "Um espírito ou entidade sobrenatural te orienta e aconselha a partir de além do mundo físico." },
    "thaumaturgictraining": { "name": "Treinamento Taumatúrgico", "description": "Você recebeu instrução formal nas artes da feitiçaria de sangue." },
    "truebond": { "name": "Vínculo Verdadeiro", "description": "Você compartilha um Vínculo de Sangue incomumente profundo e resiliente com outra pessoa." },
    "truefaith": { "name": "Fé Verdadeira", "description": "Sua fé inabalável te concede proteção sobrenatural contra as forças das trevas." },
    "truesight": { "name": "Visão Verdadeira", "description": "Você consegue perceber auras sobrenaturais, disfarces e ilusões que enganam o olho nu." },
    "mysticalitem": { "name": "Item Místico", "description": "Você possui um item mágico menor com uma propriedade sobrenatural útil, ainda que limitada." },
    "businessowner": { "name": "Dono de Negócio" },
    "powerbehindthrone": { "name": "Poder Atrás do Trono" },
    "supportivepresence": { "name": "Presença de Apoio" },
    "bloodhound": {
      "name": "Sabujo de Sangue",
      "description": "Seus sentidos permitem detectar doenças, drogas e contaminação sobrenatural no sangue ou na presa antes de se alimentar."
    },
    "safehouse": {
      "name": "Aparelho",
      "hidden": "Escondido: -2 dados para ser localizado.",
      "secure": "Seguro: +2 dados para resistir a entradas não autorizadas."
    },
    "caern": {
      "name": "Caern",
      "access": "Acesso: Permissão para usar um Caern específico.",
      "awakened": "Desperto: Parte de uma fratria com um Caern potente."
    },
    "job": {
      "name": "Emprego",
      "basic": "Básico: Fornece um álibi ou disfarce.",
      "confirmed": "Confirmado: Colegas corroboram seu disfarce."
    },
    "linguistics": {
      "name": "Linguística",
      "desc": "Cada ponto permite fluência em um idioma adicional."
    },
    "moon": {
      "refreshed": "Revigorado pela Lua: Recupera 1 de Vontade ao uivar para a lua.",
      "stoked": "Atiçado pela Lua: Ganha +1 de Fúria ao uivar para a lua."
    },
    "visual": {
      "goodwolfy": "Lupino Bonzinho: Sua forma lupina parece um cachorro.",
      "stunning": "Deslumbrante: +2 dados em testes Sociais apropriados.",
      "imposingGlabro": "Glabro Imponente: Sua forma glabro é mais musculosa e definida. Sem penalidade Social."
    },
    "metamorphosis": {
      "name": "Metamorfose",
      "lunaResilience": "Resiliência de Luna: Ganha duas caixas de Vitalidade adicionais nas formas Glabro e Hispo."
    },
    "supernatural": {
      "name": "Sobrenatural",
      "formMastery": "Domínio Sobre as Formas: Estende o uso de um Dom para a forma hominídea ou lupina."
    },
    "heritage": {
      "name": "Herança Selvagem",
      "thickSkin": "Pele Espessa: Sua Vitalidade é 4 + Vigor, em vez de 3 + Vigor."
    },
    "mask": {
      "name": "Máscara",
      "zeroed": "Zerado: Registros reais apagados.",
      "cobbler": "Sapateiro: Pode criar Máscaras."
    },
    "spiritpact": {
      "name": "Pacto Espiritual",
      "companion": "Acompanhante: O espírito pode segui-lo em toda parte.",
      "host": "Hospedeiro: O espírito tem um corpo físico."
    },
    "talisman": {
      "name": "Talismã",
      "desc": "Posse de um item espiritualmente importante (Klaive, etc)."
    },
    "heraldHorn": {
      "name": "Chifre do Arauto",
      "desc": "Convoca membros da alcateia e indica caminhos seguros."
    },
    "kingBrennusHammer": {
      "name": "Martelo do Rei Brennus",
      "desc": "Martelo de guerra ancestral, letal contra Dançarinos da Espiral Negra."
    },
    "heatStone": {
      "name": "A Pedra do Calor",
      "desc": "Pedra radioativa que inibe qualquer forma de cura."
    },
    "assassinCrown": {
      "name": "A Coroa do Assassino",
      "desc": "Aumenta a Fúria e impede a perda do lobo."
    },
    "ironAxe": {
      "name": "O Machado de Ferro",
      "desc": "Sacrifique vitalidade para causar dano extra."
    },
    "boneScourge": {
      "name": "O Flagelo de Osso",
      "desc": "Chicote que inflige dano à Força de Vontade."
    }
  },
  "flaws": {
    "enemy": {
      "name": "Inimigo",
      "description": "Alguém deseja ativamente sua morte, ruína ou exposição, e agirá para isso."
    },
    "addiction": {
      "name": "Vício",
      "description": "Você é dependente de uma substância ou comportamento que o prejudica quando privado dele."
    },
    "darksecret": {
      "name": "Segredo Sombrio",
      "description": "Você esconde um segredo que o destruiria, ou pior, se algum dia viesse à tona."
    },
    "haunted": {
      "name": "Assombrado",
      "description": "Um fantasma ou espírito vingativo o persegue, causando problemas nos momentos mais inoportunos."
    },
    "shunned": {
      "name": "Evitado",
      "description": "Você é rejeitado por uma comunidade ou grupo que antes o aceitava."
    },
    "amnesia": { "name": "Amnésia", "description": "Grandes partes da sua memória, possivelmente toda a sua vida mortal, desapareceram." },
    "curiosity": { "name": "Curiosidade", "description": "Uma curiosidade insaciável o obriga a investigar mistérios mesmo quando isso é imprudente." },
    "impatient": { "name": "Impaciente", "description": "Você tem dificuldade em esperar por qualquer coisa, agindo com frequência de forma precipitada." },
    "paranoia": { "name": "Paranoia", "description": "Você enxerga ameaças e conspirações em todo lugar, mesmo onde não existem." },
    "routine": { "name": "Rotina", "description": "Você é uma criatura de hábitos, ficando inseguro e menos eficaz quando tirado da sua rotina." },
    "morbidfascination": { "name": "Fascínio Mórbido", "description": "Você é atraído pela morte, sangue e sofrimento de um jeito que perturba os outros." },
    "nightmares": { "name": "Pesadelos", "description": "Seu sono diurno é atormentado por visões que o deixam abalado e sem descanso de verdade." },
    "sadist": { "name": "Sadista", "description": "Você sente prazer genuíno com o sofrimento alheio." },
    "vengeful": { "name": "Vingativo", "description": "Ofensas e traições se acumulam dentro de você até que possa fazer o responsável pagar." },
    "weakwilled": { "name": "Vontade Fraca", "description": "Sua determinação cede facilmente diante de manipulação, ameaças ou coerção sobrenatural." },
    "softhearted": { "name": "Coração Mole", "description": "Você tem dificuldade em agir com crueldade, mesmo quando sua não-vida depende disso." },
    "bluntedfangs": { "name": "Presas Rombas", "description": "Suas presas são rombudas ou malformadas, tornando a mordida desajeitada e desastrada." },
    "childlike": { "name": "Infantil", "description": "Feito vampiro ainda jovem, seu corpo ficou preso permanentemente na aparência de uma criança." },
    "fleshofthecorpse": { "name": "Carne de Cadáver", "description": "Seu corpo parece e tem a textura nítida de um cadáver, incomodando quem o toca." },
    "fragile": { "name": "Frágil", "description": "Seu corpo é incomumente frágil, quebrando e machucando com mais facilidade que a maioria da sua espécie." },
    "stenchofdeath": { "name": "Odor da Morte", "description": "Um odor permanente de decomposição gruda em você, denunciando sua presença e incomodando os mortais próximos." },
    "weakstomach": { "name": "Estômago Fraco", "description": "Alimentar-se de qualquer coisa que não seja sangue fresco e saudável revira seu estômago violentamente." },
    "mistakenidentity": { "name": "Identidade Trocada", "description": "Você é constantemente confundido com outra pessoa, com consequências que nem sempre consegue controlar." },
    "notorioussire": { "name": "Senhor Notório", "description": "A má fama do seu Senhor é conhecida, e isso influencia como outros Kindred o tratam." },
    "oathbreaker": { "name": "Quebrador de Juramento", "description": "Você quebrou um juramento ou promessa sagrada, e a notícia dessa traição se espalhou." },
    "outsider": { "name": "Forasteiro", "description": "Você vem de fora da sociedade local e tem dificuldade em ser plenamente aceito nela." },
    "brash": { "name": "Impetuoso", "description": "Você age antes de pensar, muitas vezes falando ou agindo de forma precipitada em situações tensas." },
    "conflictingloyalties": { "name": "Lealdades Conflitantes", "description": "Você está dividido entre duas facções ou pessoas, e escolher uma arrisca trair a outra." },
    "dull": { "name": "Monótono", "description": "Você carece de imaginação ou perspicácia, tendo dificuldade em situações que exigem esperteza." },
    "hunted": { "name": "Caçado", "description": "Um caçador ou organização poderoso e determinado está ativamente atrás de você." },
    "intolerance": { "name": "Intolerância", "description": "Uma pessoa, grupo ou coisa específica provoca em você uma reação irracional e incontrolável." },
    "markedfordeath": { "name": "Marcado para Morrer", "description": "Algo em você o marca como presa para predadores ou caçadores sobrenaturais." },
    "overconfident": { "name": "Superconfiante", "description": "Você superestima constantemente suas próprias habilidades, muitas vezes para o seu próprio prejuízo." },
    "twistedupbringing": { "name": "Criação Distorcida", "description": "Sua criação mortal deixou uma visão de mundo distorcida que influencia suas escolhas." },
    "angrybeast": { "name": "Besta Enraivecida", "description": "Sua Besta está mais próxima da superfície que a da maioria, mais fácil de irritar e mais difícil de conter." },
    "appetizingblood": { "name": "Sangue Apetitoso", "description": "Seu sangue é incomumente atraente para outros vampiros, tornando-o um alvo tentador." },
    "beaconofunholy": { "name": "Farol do Profano", "description": "Sua presença antinatural é facilmente detectada por quem é sensível ao sobrenatural." },
    "cannotembrace": { "name": "Incapaz de Abraçar", "description": "Você é fisicamente incapaz de gerar um Abraço, não importa o quanto deseje." },
    "cursed": { "name": "Amaldiçoado", "description": "Uma maldição paira sobre você, trazendo azar para você ou para quem está perto." },
    "eeriepresence": { "name": "Presença Sinistra", "description": "Mortais e animais sentem instintivamente que algo está errado com você e reagem com desconforto." },
    "deathskiss": { "name": "Beijo da Morte", "description": "Sua mordida deixa marcas visíveis e reveladoras, difíceis de esconder ou justificar." },
    "deepsleeper": { "name": "Sono Profundo", "description": "Você dorme tão profundamente durante o dia que quase nada consegue acordá-lo antes do anoitecer." },
    "disciplineinept": { "name": "Inépcia em Disciplina", "description": "Uma de suas Disciplinas é incomumente difícil de dominar." },
    "frigidaura": { "name": "Aura Gélida", "description": "Um frio antinatural o envolve, incomodando quem está por perto." },
    "magicsusceptibility": { "name": "Suscetibilidade Mágica", "description": "Você é incomumente vulnerável a feitiçaria, rituais e outros efeitos mágicos." },
    "grimwounds": { "name": "Ferimentos Sombrios", "description": "Seus ferimentos parecem muito mais grotescos e graves do que realmente são." },
    "repulsivetoanimals": { "name": "Repulsivo para Animais", "description": "Os animais reagem à sua presença com medo ou agressividade, recusando-se a se aproximar." },
    "taintofcorruption": { "name": "Mácula da Corrupção", "description": "Uma contaminação sobrenatural gruda em você, perceptível por quem é sensível a esse tipo de coisa." },
    "taintedblood": { "name": "Sangue Maculado", "description": "Há algo errado com sua vitae, tornando-a perigosa ou desagradável para outros beberem." },
    "thirstforinnocence": { "name": "Sede de Inocência", "description": "Você deseja acima de tudo o sangue dos inocentes, uma fome difícil de resistir." },
    "weakblood": { "name": "Sangue Fraco", "description": "Sua vitae é fraca e diluída, menos potente e útil que a de outros vampiros." },
    "curseditem": { "name": "Item Amaldiçoado", "description": "Você carrega, ou está ligado a, um item que traz azar aonde quer que vá." },
    "obviouspredator": { "name": "Predador Óbvio" },
    "despised": { "name": "Desprezado" },
    "feeding": {
      "name": "Defeito de Alimentação",
      "description": "Você sofre uma complicação ligada à forma como, ou de quem, precisa se alimentar."
    },
    "substanceAbuse": {
      "incurable": "Vício Incurável: -2 dados quando não usa a substância.",
      "dependency": "Dependência: -1 dado quando não usa a substância."
    },
    "caernPariah": {
      "name": "Pária de Caern",
      "description": "Persona non grata em caerns locais."
    },
    "illiterate": {
      "name": "Analfabeto",
      "description": "Não sabe ler nem escrever. Erudição/Ciência limitados a 1."
    },
    "folkloric": {
      "bane": "Perdição Folclórica: Sofre dano Agravado de uma fonte específica (Água benta, etc).",
      "taboo": "Tabu Folclórico: Deve gastar Vontade para superar uma aversão específica.",
      "sign": "Sinal Folclórico: Indicador físico de sua natureza (-1 Social)."
    },
    "croneCurse": {
      "name": "Maldição da Anciã",
      "description": "Envelheceu rápido ou transformou-se tarde. -1 caixa de Vitalidade."
    },
    "moonSlave": {
      "name": "Escravo da Lua",
      "description": "Deve mudar de forma ao ver a lua pela primeira vez."
    },
    "visualFlaw": {
      "repulsive": "Repulsivo: -2 dados em testes Sociais.",
      "ugly": "Feio: -1 dado em testes Sociais."
    },
    "infamy": {
      "name": "Infâmia",
      "description": "Famoso por algo terrível."
    },
    "infamousPartner": {
      "name": "Parceiro Infame",
      "description": "Associado possui Infâmia."
    },
    "suspect": {
      "name": "Suspeito",
      "description": "Biometria em bancos de dados de inteligência."
    },
    "recurringError": {
      "name": "Erro Recorrente",
      "description": "Registros mostram você como morto ou em lista de vigilância."
    },
    "adversary": {
      "name": "Adversário",
      "description": "Um Garou rival que lhe deseja mal."
    },
    "conditionalPact": {
      "name": "Pacto Condicional",
      "description": "Deve realizar/evitar atos para manter o favor do espírito."
    },
    "destitute": {
      "name": "Destituído",
      "description": "Sem dinheiro ou casa."
    },
    "wyrmMarked": {
      "name": "Carne Marcada pela Wyrm",
      "description": "Suas formas sobrenaturais sugerem influência da Wyrm. Penalidade Social."
    },
    "moonBane": {
      "name": "Mau Agouro da Lua",
      "description": "Suplicar a Luna para restaurar Fúria é incerto. Exige checagem de Fúria."
    },
    "hellHound": {
      "name": "Cão do Inferno",
      "description": "Formas hispo e lupina impõem Delírio como se estivesse em Crinos."
    },
    "wolfMan": {
      "name": "Homem-Lobo",
      "description": "Forma crinos se aproxima mais do lado humano. Impede mordida, mas reduz Delírio."
    },
    "routine_flaw": { "name": "Rotina", "desc": "Defeito de Rotina (••)" },
    "conflicting_loyalties": { "name": "Lealdades Conflitantes", "desc": "Lealdades Conflitantes (••)" },
    "dull_flaw": { "name": "Monótono", "desc": "Monótono (•)" },
    "dark_secret_corporate": { "name": "Segredo Sombrio", "desc": "Segredo Sombrio (•)" },
    "angry_beast_flaw": { "name": "Besta Enraivecida", "desc": "Besta Enraivecida (••)" },
    "obvious_predator_flaw": { "name": "Predador Óbvio", "desc": "Predador Óbvio (••)" },
    "sadistic_flaw": { "name": "Sadista", "desc": "Sadista (••)" },
    "addiction_labrat": { "name": "Vício", "desc": "Vício (•)" },
    "frigid_aura_flaw": { "name": "Aura Gélida", "desc": "Aura Gélida (••)" },
    "eerie_presence_flaw": { "name": "Presença Sinistra", "desc": "Presença Sinistra (••)" },
    "outsider_flaw_p": { "name": "Forasteiro", "desc": "Forasteiro (••)" },
    "cannot_embrace_flaw": { "name": "Incapaz de Abraçar", "desc": "Incapaz de Abraçar (••)" },
    "paranoia_flaw_p": { "name": "Paranoia", "desc": "Paranoia (••)" },
    "overconfident_flaw_p": { "name": "Superconfiante", "desc": "Superconfiante (••)" },
    "brash_flaw_p": { "name": "Impetuoso", "desc": "Impetuoso (•)" },
    "deep_sleeper_flaw": { "name": "Sono Profundo", "desc": "Sono Profundo (•)" },
    "despised_flaw_p": { "name": "Desprezado", "desc": "Desprezado (••)" },
    "destitute_flaw_p": { "name": "Destituído", "desc": "Destituído (•)" },
    "no_haven_flaw": { "name": "Sem Refúgio", "desc": "Sem Refúgio (•)" },
    "deaths_kiss_flaw": { "name": "Beijo da Morte", "desc": "Beijo da Morte (••)" },
    "wyrmTouched": {
      "name": "Tocado pela Wyrm",
      "description": "A Wyrm cravou-se profundamente em sua alma.",
      "calamity": "Wyrm da Calamidade: +1 na Dificuldade para resistir ao Frenesi.",
      "soulEater": "Wyrm da Devoradora-de-Almas: Deve realizar teste de Harano ao final de cada sessão.",
      "corruption": "Wyrm da Corrupção: Deve realizar teste de Hauglosk ao final de cada sessão."
    }
  },
  "loresheets": {
    "title": "Fichas de Conhecimento",
    "subtitle": "As Fichas de Conhecimento fazem o personagem evoluir 'para os lados', não 'para cima', oferecendo benefícios expressivos com seus próprios riscos.",
    "watcherOfMalditos": {
      "name": "Vigia dos Malditos",
      "description": "Guardiões de espíritos aprisionados.",
      "level1": {
        "name": "Canário",
        "description": "Sexto sentido para Malditos.",
        "system": "+2 dados em testes de Investigação relacionados a Malditos."
      },
      "level2": {
        "name": "Construtor de Celas",
        "description": "Prepara prisões adequadas para Malditos.",
        "system": "+1 dado normal ao usar o Ritual de Confinamento."
      },
      "level3": {
        "name": "Sabedoria do Vazio",
        "description": "Consulta um Maldito poderoso aprisionado.",
        "system": "Soma o Poder do espírito a um teste de conhecimento uma vez por sessão."
      },
      "level4": {
        "name": "Mapa do Vigia dos Malditos",
        "description": "Mapa com localização de Malditos aprisionados na região.",
        "system": "Possui um mapa indicando as localizações."
      },
      "level5": {
        "name": "Rotina de Vigia",
        "description": "Conforto nos sussurros do prisioneiro.",
        "system": "Recupera Força de Vontade Agravada ao conversar com o Maldito uma vez por crônica."
      }
    },
    "theSkinner": {
      "name": "O Esfolador",
      "description": "Uma massa de peles de lobo que caça Garou.",
      "level1": {
        "name": "Aviso Prévio",
        "description": "Sensível à presença do Esfolador.",
        "system": "+2 dados em testes de Percepção para detectar emboscadas."
      },
      "level2": {
        "name": "Rede de Apoio",
        "description": "Contato com pessoas prejudicadas pelo Esfolador.",
        "system": "Ganha Aliados (••••)."
      },
      "level3": {
        "name": "A Perdição do Esfolador",
        "description": "Arma capaz de destruir o Esfolador.",
        "system": "Arma inflige dano Agravado contra Luas Usurpadas."
      },
      "level4": {
        "name": "Estudioso Estranho",
        "description": "Conhecimento sobre outras criaturas sobrenaturais.",
        "system": "+2 dados contra criaturas não-Garou/espírito uma vez por sessão."
      },
      "level5": {
        "name": "Dilacerar Pele",
        "description": "Habilidade em manipular a maldição deles.",
        "system": "Impede Lua Usurpada de se metamorfosear por uma sessão uma vez por sessão."
      }
    },
    "zhyzhak": {
      "name": "Zhyzhak",
      "description": "A campeã dos Dançarinos da Espiral Negra.",
      "level1": {
        "name": "Pele Mais Espessa",
        "description": "Tolerância à dor.",
        "system": "1 ponto de armadura contra lâminas em forma hominídea."
      },
      "level2": {
        "name": "História de Vitória",
        "description": "Vitórias acumuladas.",
        "system": "+4 dados em testes de Carisma uma vez por sessão."
      },
      "level3": {
        "name": "Intruso do Destino",
        "description": "Quebrando destinos.",
        "system": "Impede ou distorce uma profecia uma vez por crônica."
      },
      "level4": {
        "name": "Usos Mais Mortais",
        "description": "Transforma itens em armas.",
        "system": "Sofre 1 dano Agravado de Vontade para causar dano Agravado com armas improvisadas."
      },
      "level5": {
        "name": "Físico à Altura",
        "description": "Reflexos para acompanhar o monstro.",
        "system": "-2 dados para oponentes em forma Crinos contra você."
      }
    },
    "saboteurs": {
      "name": "Sabotadores",
      "description": "Um movimento focado em aleijar as operações do Pentex Group e compartilhar informações sobre subsidiárias.",
      "level1": {
        "name": "Demagogo",
        "description": "Você sabe despertar a ira da massa trabalhadora.",
        "system": "Uma vez por história, sempre que tentar levar uma multidão humana a agir com violência, some dois dados à parada."
      },
      "level2": {
        "name": "Incendiário",
        "description": "Você leva jeito para botar fogo em construções usando materiais de obra.",
        "system": "Com 2-7 dias de preparo, desencadeie um incêndio estrutural em um momento escolhido sem estar presente."
      },
      "level3": {
        "name": "Festa de Arromba",
        "description": "Realize um evento para atrair a atenção pública para uma causa.",
        "system": "Uma vez por história, sua Fama aumenta em 3 até o fim da sessão."
      },
      "level4": {
        "name": "Delegante",
        "description": "Expert em jogar a culpa nos outros.",
        "system": "+2 dados para convencer alguém de que outra pessoa é responsável. -1 dado em testes Sociais contra lobisomens na mesma cena."
      },
      "level5": {
        "name": "Rastro Documental",
        "description": "Encontre documentos que ligam a Pentex a uma transgressão específica.",
        "system": "Uma vez por crônica, encontre documentos incriminatórios. A Pentex saberá que foi você (ou você pode dedurar outro Sabotador)."
      }
    },
    "projectTwilight": {
      "name": "Projeto Crepúsculo",
      "description": "Esquadrões da morte federais e organizações governamentais que caçam lobisomens.",
      "level1": {
        "name": "Procedimento Indevido",
        "description": "Faça sumir uma prova pequena, mas relevante.",
        "system": "Uma vez por história, remova uma prova menor (foto, arquivo, teste de DNA)."
      },
      "level2": {
        "name": "Álibi Perfeito",
        "description": "Apresente prova falsa de sua localização em papel timbrado federal.",
        "system": "Uma vez por história, forneça um álibi federal confidencial para seu paradeiro."
      },
      "level3": {
        "name": "Bravura Indébita",
        "description": "Reivindique a autoria da execução de uma grande ameaça.",
        "system": "Uma vez por história, +3 dados em um teste Social relevante. -1 dado em outros testes Sociais na mesma cena."
      },
      "level4": {
        "name": "Aviso",
        "description": "Aviso prévio de ações do Projeto Crepúsculo.",
        "system": "Uma vez por crônica, saiba detalhes de ações diretas planejadas contra sua alcateia."
      },
      "level5": {
        "name": "O Telefone Vermelho",
        "description": "Alguém bem posicionado na organização lhe deve um favor.",
        "system": "Uma vez por crônica, ganhe 5 dados para distribuir em operações envolvendo organizações caçadoras. Falha atrai um inimigo sistêmico."
      }
    },
    "umbralTraveler": {
      "name": "Viajante Umbrático",
      "description": "Especialistas em explorar o reino espiritual dinâmico e misterioso.",
      "level1": {
        "name": "Pegadas de Prata",
        "description": "Deixe um rastro de pegadas prateadas na Umbra que só você enxerga.",
        "system": "A Dificuldade de passar da Umbra para o mundo físico com o Ritual da Travessia é reduzida em 1."
      },
      "level2": {
        "name": "A Música da Teia",
        "description": "Atraia aranhas-do-padrão dedilhando suas teias.",
        "system": "Uma vez por cena, atraia a atenção de uma aranha-do-padrão dedilhando teias espirituais."
      },
      "level3": {
        "name": "Iniciado no Mundo Inferior",
        "description": "Enxergue fantasmas na Umbra ou no mundo físico.",
        "system": "Você enxerga 'fantasmas', a menos que usem poderes sobrenaturais específicos para se esconder."
      },
      "level4": {
        "name": "Alimento Espiritual",
        "description": "Sustentado pelo mundo espiritual.",
        "system": "Sofra apenas dano Superficial à Vitalidade quando falhar em gastar Vontade para permanecer na Umbra."
      },
      "level5": {
        "name": "Segredo Ctônico",
        "description": "Guardião de um segredo umbrático monumental.",
        "system": "Você conhece um segredo maior (localização da casa de um espírito poderoso, etc). O espírito sabe que você sabe."
      }
    },
    "renegadeFenrir": {
      "name": "Fenrir Renegado",
      "description": "Garou que romperam o pacto com Lobo quando a Seita de Fenris sucumbiu ao hauglosk.",
      "level1": {
        "name": "Lambe-botas",
        "description": "Encontre propósito em seguir líderes despóticos.",
        "system": "Uma vez por sessão, recupere 1 de Vontade após rerrolar em conflito seguindo ordens de um Garou de Renome superior."
      },
      "level2": {
        "name": "Sequaz Repudiado",
        "description": "Garou respeitados fizeram de você um exemplo.",
        "system": "Seu Renome é tratado como 1 ponto a menos em interações sociais. Em falha no teste de Fúria para Perder o Lobo, role um dado extra; se tiver êxito, mantenha 1 de Fúria."
      },
      "level3": {
        "name": "Indômito",
        "description": "Intrépido mesmo após renunciar a Lobo.",
        "system": "+2 dados para resistir a medo sobrenatural. Se usado, -1 dado para resistir ao frenesi na cena."
      },
      "level4": {
        "name": "Ira Direcionada",
        "description": "A aspereza de Fenris segue forte em seu íntimo.",
        "system": "Uma vez por cena, tenha sucesso automático em teste de Fúria para ativar Dom, mas some um resultado Brutal à parada."
      },
      "level5": {
        "name": "Uivo Derradeiro",
        "description": "Presenciou os efeitos do hauglosk diretamente.",
        "system": "Uma vez por crônica, ao marcar o último quadrado de hauglosk, faça teste de Fúria. Se falhar, desmarque o quadrado."
      }
    },
    "theBlackSpiral": {
      "name": "A Espiral Negra",
      "description": "Conhecimento sobre o horrível Labirinto e a tribo afiliada à Wyrm.",
      "level1": {
        "name": "Glifo da Espiral Negra",
        "description": "Conheça as verdadeiras nuances do glifo da Wyrm.",
        "system": "Pode usar o glifo como isca ou para enganar. -2 dados em paradas Sociais com Garou que sabem desta habilidade (exceto alcateia)."
      },
      "level2": {
        "name": "Más Companhias",
        "description": "Contato com um Dançarino da Espiral Negra, fomor ou vampiro.",
        "system": "Uma vez por história, compartilhe info com contato associado à Wyrm. Renome reduzido em 2 até o fim da sessão."
      },
      "level3": {
        "name": "Espiral Encistada",
        "description": "Conheça tocas de Dançarinos que desfiguram o mundo.",
        "system": "Pode usar um refúgio de Dançarinos como Aparelho e ficar Zerado enquanto se esconder ali."
      },
      "level4": {
        "name": "Corpo Fechado",
        "description": "Um espírito da Wyrm se recusa a feri-lo.",
        "system": "Um espírito específico da Wyrm não o ferirá devido a um pacto secreto. Se visto, causa grande suspeita."
      },
      "level5": {
        "name": "A Solução do Labirinto",
        "description": "Tente desprogramar um Dançarino da Espiral Negra.",
        "system": "Uma vez por história, tente limpar um Dançarino da influência de Morcego através de isolamento e testes."
      }
    }
  }
};
