import entries from './w5GiftReferences.json' with { type: 'json' };

import portuguese from './w5GiftPortuguese.json' with { type: 'json' };

type GiftText = { description: string; system: string };
const translations: Record<string, GiftText> = portuguese;

type GiftEntry = GiftText & { line: number; fields: { Renown?: string; Cost: string; Action: string; Pool: string; Duration: string } };
const gifts: Record<string, string | GiftEntry> = entries;
const terms: Record<string, string> = {
  Honor: 'Honra', Glory: 'Glória', Wisdom: 'Sabedoria', Willpower: 'Força de Vontade',
  'Rage Checks': 'Checagens de Fúria', 'Rage Check': 'Checagem de Fúria', 'Rage check': 'Checagem de Fúria', Rage: 'Fúria',
  'One Rage Check per additional opponent': 'Uma Checagem de Fúria por oponente adicional',
  '1 or more Rage Checks': 'Uma ou mais Checagens de Fúria', 'Free (Shift cost still applies)': 'Grátis (o custo de mudar de forma ainda se aplica)',
  Free: 'Grátis', free: 'grátis', or: 'ou', vs: 'contra',
  'None (Wits + Survival to activate reflexively)': 'Nenhuma (Raciocínio + Sobrevivência para ativação reflexiva)',
  None: 'Nenhuma', Charisma: 'Carisma', Composure: 'Autocontrole', Resolve: 'Determinação',
  Occult: 'Ocultismo', Subterfuge: 'Subterfúgio', Wits: 'Raciocínio', Power: 'Poder',
  Insight: 'Intuição', Dexterity: 'Destreza', Intelligence: 'Inteligência', Manipulation: 'Manipulação',
  Stamina: 'Vigor', Survival: 'Sobrevivência', Strength: 'Força',
};
const actions: Record<string, string> = {
  Free: 'Livre', Full: 'Completa', Minor: 'Menor', 'Free / Full': 'Livre ou completa',
  'Free / minor': 'Livre ou menor', 'Full or free': 'Completa ou livre', 'Full scene': 'Cena inteira',
  'Full / minor': 'Completa ou menor', '—': '—',
};
const durations: Record<string, string> = {
  'A day or a night or until broken (see above)': 'Um dia, uma noite ou até ser rompido',
  'A night and a day': 'Uma noite e um dia',
  'A number of nights equal to the user’s Glory': 'Um número de noites igual à Glória do usuário',
  'A number of turns (or roughly ten seconds in a longer scene) equal to the Wisdom of the user.': 'Um número de turnos igual à Sabedoria do usuário (ou cerca de dez segundos numa cena mais longa)',
  Indefinitely: 'Indeterminada', 'Indefinitely or until oath is broken': 'Indeterminada ou até o juramento ser quebrado',
  Margin: 'Igual à margem', 'Margin number of turns or the user changes form': 'Turnos iguais à margem ou até o usuário mudar de forma',
  'Next brawl- or melee attack, or the scene ends': 'Até o próximo ataque de Briga ou Armas Brancas, ou o fim da cena',
  'One action': 'Uma ação', 'One attack': 'Um ataque', 'One day per dot of Glory of the user': 'Um dia por ponto de Glória do usuário',
  'One night': 'Uma noite', 'One question': 'Uma pergunta', 'One scene': 'Uma cena',
  'One scene / Margin number of turns': 'Uma cena ou turnos iguais à margem',
  'One scene or permanent': 'Uma cena ou permanente', 'One scene or until contact is broken.': 'Uma cena ou até interromper o contato',
  'One scene or until effect is broken or lapses': 'Uma cena ou até o efeito ser rompido ou expirar',
  'One scene or until effect is broken, such as by the victim reaching the user': 'Uma cena ou até o efeito ser rompido, por exemplo quando a vítima alcança o usuário',
  'One scene or until ended or destroyed': 'Uma cena ou até ser encerrado ou destruído',
  'One scene or until resisted.': 'Uma cena ou até resistir ao efeito',
  'One scene unless lowered earlier': 'Uma cena, salvo se for reduzido antes',
  'One session': 'Uma sessão', 'One story': 'Uma história', 'One turn': 'Um turno', 'One turn / one scene': 'Um turno ou uma cena',
  'One turn for each Willpower spent': 'Um turno por ponto de Força de Vontade gasto',
  'Until completion of the act, the scene ends, or the geas is lifted': 'Até concluir o ato, a cena terminar ou a obrigação ser suspensa',
  'Until exiting the Umbra': 'Até sair da Umbra', 'Until lapsed': 'Até expirar',
  'Until the death of the selected enemy or the sentence is revoked': 'Até a morte do inimigo escolhido ou a revogação da sentença',
  'Up to one scene': 'Até uma cena', 'Up to one session': 'Até uma sessão', '—': '—',
};
const labels = { Renown: 'Renome do Dom', Cost: 'Custo', Action: 'Ação', Pool: 'Parada', Duration: 'Duração' };
const termsPattern = new RegExp(`\\b(${Object.keys(terms).sort((a, b) => b.length - a.length).map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'g');

export function w5GiftReference(id: string, locale: string) {
  const item = Object.hasOwn(gifts, id) ? gifts[id] : undefined;
  const entry = typeof item === 'string' ? gifts[item] : item;
  if (!entry || typeof entry === 'string') return;
  const fields = Object.entries(entry.fields).map(([key, text]) => {
    const field = key as keyof typeof labels;
    if (locale !== 'pt') return [field, text];
    const value = field === 'Duration' ? durations[text] : field === 'Action' ? actions[text] :
      terms[text] ?? text.replace(termsPattern, term => terms[term]);
    return [labels[field], value];
  });
  const translated = locale === 'pt' ? translations[typeof item === 'string' ? item : id] : undefined;
  return { fields, description: translated?.description ?? entry.description, system: translated?.system ?? entry.system, sourceUrl: `https://github.com/Chimiasama/whitewolf/blob/main/docs/Werewolf5ed#L${entry.line}` };
}
