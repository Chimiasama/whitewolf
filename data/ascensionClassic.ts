export const ascensionTitles = {
  mage2: 'Mago: A Ascensão — 2ª edição',
  mage3: 'Mago: A Ascensão — 3ª edição Revisada',
  m20: 'Mago: A Ascensão — M20',
};
export type MageEdition = keyof typeof ascensionTitles;
export const isMageEdition = (value: unknown): value is MageEdition => typeof value === 'string' && Object.hasOwn(ascensionTitles,value);
export const classicMageEssences = ['Dinâmica','Padrão','Investigadora','Primordial'];
export const mageResonanceTypes = ['Dinâmica','Entrópica','Estática'];
export const classicMageSkills = {
  mage2: {
    Talentos: ['Prontidão','Esportes','Consciência','Briga','Esquiva','Interpretação','Instrução','Intuição','Intimidação','Manha','Lábia'],
    Perícias: ['Do','Condução','Etiqueta','Armas de Fogo','Liderança','Meditação','Armas Brancas','Pesquisa','Furtividade','Sobrevivência','Tecnologia'],
    Conhecimentos: ['Computador','Cosmologia','Cultura','Enigmas','Investigação','Direito','Linguística','Erudição','Medicina','Ciência','Ocultismo'],
  },
  mage3: {
    Talentos: ['Prontidão','Esportes','Consciência','Briga','Esquiva','Expressão','Intimidação','Liderança','Manha','Lábia'],
    Perícias: ['Ofícios','Condução','Etiqueta','Armas de Fogo','Meditação','Armas Brancas','Atuação','Furtividade','Sobrevivência','Tecnologia'],
    Conhecimentos: ['Acadêmicos','Computador','Cosmologia','Enigmas','Investigação','Direito','Linguística','Medicina','Ocultismo','Ciências'],
  },
};
export const classicMageBackgrounds = {
  mage2: ['Aliados','Arcanum','Avatar','Biblioteca','Capela','Destino','Familiar','Influência','Mentor','Nodo','Recursos','Santuário','Sonho','Talismã'],
  mage3: ['Aliados','Arcano','Avatar','Biblioteca','Contatos','Destino','Influência','Mentor','Nodo','Recursos','Sonhos','Maravilha'],
};
export const classicTraditions: Record<string, string[]> = {
  'Adeptos da Virtualidade': ['Correspondência'],
  'Irmandade de Akasha': ['Mente'],
  'Coro Celestial': ['Primórdio'],
  'Culto do Êxtase': ['Tempo'],
  Eutanatos: ['Entropia'],
  'Ordem de Hermes': ['Forças'],
  'Oradores dos Sonhos': ['Espírito'],
  'Filhos do Éter': ['Matéria'],
  Verbena: ['Vida'],
};
export const revisedMageArchetypes = ['Arquiteto','Autocrata','Bon Vivant','Caçador de Emoções','Celebrante','Comediante','Competidor','Conformista','Criança','Diretor','Esperto','Excêntrico','Fanático','Galante','Juiz','Mártir','Masoquista','Monstro','Pedagogo','Penitente','Perfeccionista','Ranzinza','Rebelde','Samaritano','Sobrevivente','Solitário','Tradicionalista','Trapaceiro','Valentão','Visionário'];
export const secondMageArchetypes = ['Arquiteto','Vanguarda','Bon Vivant','Valentão','Samaritano','Conformista','Esperto','Crítico','Ranzinza','Excêntrico','Diretor','Fanático','Comediante','Juiz','Solitário','Mártir','Rebelde','Sobrevivente','Tradicionalista','Visionário'];
