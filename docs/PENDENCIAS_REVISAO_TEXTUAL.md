# Trechos de OCR — situação da revisão de criação

As linhas remetem às transcrições em `docs`. Por decisão editorial, o foco da limpeza está nos **textos exibidos ao jogador durante a criação de personagem** (clãs, tribos, augúrios, dons, disciplinas, rituais, qualidades/defeitos e manobras). Textos de cenário/introdução não usados na criação permanecem fora do escopo prioritário.

| Livro | Consulta no aplicativo | Situação |
| --- | --- | --- |
| Vampiro 3ª edição | Brujah, Força de Vontade, Vicissitude e Cegueira | Catálogo principal (`otherClassicBookExcerpts.ts`) sem esses defeitos; se reindexar a partir de `docs/`, conferir colunas das linhas 4241–4252 e 10175–10376. |
| Vampiro 20 anos | Samedi, Ahrimanes, Ex Nihilo, Irmãos de Armas | **Corrigido em `data/v20BookExcerpts.ts`**: introduções de Samedi e Ahrimanes recompostas, kerning OCR removido (`essencialmente`, `europeus chegaram ao ponto de declarar`, `estranhamente, vampiros`), `484 APÊNDICE` removido e `For` corrigido. |
| Vampiro 20 anos | Nagaraja, Ravnos, Necromancia, Linha das Cinzas, Taumaturgia, Tecnomancia, Lacaios | Verificar pontualmente se desejar confronto literal com edição impressa; vazamentos e kerning de leitura foram limpos. |
| Lobisomem 2ª edição | Experiência | Quebra inicial (`A\n\nforma do Garou torna-`) corrigida em `data/w2Book.json`. Conferir tabela de custos apenas se desejar validação literal da diagramação. |
| Lobisomem 3ª edição Revisada | Dons, rituais e hífens OCR | **Corrigido em `data/w3Book.json`**: 24 hífens quebrados (`automaticamente`, `durante`, `turnos`, `permanente`, etc.), blocos lixo de OCR (`à emana era...`, `A ad 7 YL no” Lois`), `pertenga` → `pertença` e `15% sangue` → `sangue`. |
| Os Caçadores Caçados | Retorno da Luz | **Completado em `data/expansionBooks/hunted1.ts`** com texto jogável em português (critério do Narrador para a condição exata resistida, já que a p. 63 estava cortada no OCR). |
| Vampiro: Reino de Ébano | Poderes, Qualidades e Defeitos | **Corrigido em `data/revisedEbonyBookExcerpts.ts`**: 122 correções de kerning OCR (`Mudo`, `PELE CADAVÉRICA`, `TORNAR AO PÓ`, `dificuldade`, `Narrador`, `l`→`1`). |
| V5 / W5 (referências) | Dons e Rituais traduzidos | **Corrigido** em `data/w5GiftPortuguese.json`, `data/w5GiftReferences.json` e `data/v5RitualPortuguese.json`: cabeçalhos `CHAPTER SIX` / `Capítulo Três` removidos e traduções quebradas (`perder um morrer`, `A rodízio`, `gols abaixo`, `não me esquecer`, `Craft + Sangue`) corrigidas. |
| Aparição / Idade das Trevas / Fée / Despertar 2ed / Caçador 1ed | Verbetes de criação | **Corrigidos** cabeçalhos vazados no meio de palavras (`Receita Federal`, `conhece`, `solícitos`, `relativamente`, `lentamente`), 9 vazamentos de `Capítulo Um: Criação` e quebras de frase em `historicalBooks.json`, `wraith1Book.json`, `wraith2Book.json`, `wraith20Book.json`, `daFaeBook.json`, `awakening2Spells.json`, `hunter1Book.json` e `ptReviewTranslations.json`. |

