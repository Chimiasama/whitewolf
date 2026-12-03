const sourceLabels: Record<string, string> = {
  "Idioma": "Idiomas",
  "Sentido de Perigo": "Senso do Perigo",
  "Sentido do Invisível": "Sexto Sentido",
  "Motorista Acrobático": "Ás do Volante",
  "Esquiva com Armamento": "Esquiva [Armamento]",
  "Esquiva com Briga": "Esquiva [Briga]",
  "Estômago de Ferro": "Estômago de Avestruz",
  "Pés Ligeiros": "Ligeiro",
  "Cura Rápida": "Recuperação Rápida",
  "Precisão em Combate": "Refinamento em Combate",
  "Vigor de Ferro": "Resistência Férrea",
  "Recomeço Rápido": "Segunda Chance",
  "Aparência Marcante": "Aparência Surpreendente",
  "Inspirador": "Fonte de Inspiração",
  "Frequentador de Bares": "Habitué",
  "Lacaios": "Servidor",
  "Especialidades": "Especializações",
  "Determinação": "Perseverança",
  "Ciência": "Ciências",
  "Acadêmicos": "Erudição",
  "Computador": "Informática",
  "Furtividade": "Dissimulação",
  "Empatia com Animais": "Trato com Animais",
  "Lábia": "Astúcia",
};

export function darkness1Label(name: string) {
  return Object.hasOwn(sourceLabels, name) ? sourceLabels[name] : name;
}
