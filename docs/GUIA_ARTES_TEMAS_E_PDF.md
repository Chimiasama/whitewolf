# Guia de Artes, Temas Ilustrados e Fichas PDF Suntuosas

Este documento registra o padrão visual suntuoso, a arquitetura técnica e o plano de evolução de artes do **WhiteWolf Character Creator** (tanto na interface web/Android quanto na exportação de fichas em PDF A4).

Ele é a referência oficial para substituir os assets vetoriais/procedurais provisórios (gerados hoje por `scripts/generate_theme_assets.py` em Pillow) por **artes ilustradas ricas, pintadas e de alto impacto visual**, inspiradas nos conceitos de referência do *Forja 2024* (Dourado Filigrana, Tema da Floresta e Geleira Ancestral), mantendo o **`Padrão Limpo` (`limpo`)** minimalista como padrão inicial.

---

## 1. Diagnóstico Atual do Repositório

A arquitetura de **2 eixos** e todos os **16 temas** já estão implementados e verdes em CI:

| Componente | Caminho no repositório | Função atual |
| --- | --- | --- |
| Registro de temas | `lib/themePalette.ts` | `ColorMode` (`light` \| `dark`), `ThemeId` (16 IDs), `THEME_REGISTRY`, `THEME_LIST`, `migrateLegacyTheme`, `applyThemeToDocument` |
| Contexto e seletores | `lib/theme.tsx` | `ThemeProvider`, `useTheme`, `ThemeControl` (toggle Claro/Escuro + seletor + modal), `SheetThemeControl` (`localStorage['whitewolf_sheet_themes_v1']`) |
| Decoração de UI | `components/ui/ThemeDecorations.tsx` | `ThemeCornerStickers`, `ThemeStatBox`, `ThemeShieldBadge` |
| Telas principais | `components/StartScreen.tsx`, `components/CharacterSheet.tsx`, `components/ui/GothicFrame.tsx`, `App.tsx` | Aplicação de `theme-frame-host`, `theme-card`, `theme-frame-padded`, adesivos e sobrescrita por ficha |
| Estilos 2 eixos | `index.css` | Regras `[data-theme][data-mode]`, `body::before`/`body::after`, molduras duplas, `.theme-stat-box`, `.theme-shield-badge`, `.theme-sticker` (`pointer-events: none`) |
| PDF temático | `lib/pdfTheme.ts` | `loadPdfThemeImages`, `paintPdfPage` (cache de alias no `jsPDF` para embutir 1 vez por PDF + fallback sólido), `pdfThemeColors`, `drawThemedHeadingRule` |
| Gerador de PDF | `lib/characterPdf.ts`, `components/PdfButton.tsx` | Exportação híbrida (arte A4 no fundo + texto vetorial por cima) com seletor independente no modal de PDF |
| Assets atuais | `public/themes/<theme>/` | 90 arquivos provisórios (6 por tema × 15 temas ilustrados) gerados por `scripts/generate_theme_assets.py` |
| Teste E2E | `tests/themes_and_story.spec.ts` | Valida `limpo` padrão, 16 temas, Claro/Escuro, persistência, `pointer-events: none` nos adesivos e zero overflow em `390×844` |

### Os 16 temas registrados
- **Padrão minimalista:** `limpo` (**Padrão Limpo** — zero ornamentos, zero adesivos, zero textura pesada).
- **15 temas ilustrados:**
  1. `vampire` — Vampiro (*Noite Carmesim*)
  2. `werewolf` — Lobisomem (*Lua e Raízes*)
  3. `mage` — Mago (*Arcano Celeste*)
  4. `changeling` — Changeling (*Bosque Feérico*)
  5. `wraith` — Aparição (*Névoa Estígia*)
  6. `geist` — Geist (*Crepúsculo Funerário*)
  7. `demon` — Demônio (*Código Infernal*)
  8. `promethean` — Promethean (*Forja Alquímica*)
  9. `mummy` — Múmia (*Areias Eternas*)
  10. `hunter` — Caçador (*Vigília Noturna*)
  11. `beast` — Besta (*Fome Primordial*)
  12. `deviant` — Desviante (*Fratura Urbana*)
  13. `exalted` — Exaltado (*Alvorada Dourada*)
  14. `orient` — Oriente (*Lótus Carmesim*)
  15. `streetfighter` — Street Fighter (*Arena Urbana*)

> **Por que evoluir agora?** A base técnica funciona, mas as artes atuais em `public/themes/` são geométricas/procedurais (Pillow). O objetivo deste guia é elevar o visual para um padrão **suntuoso, ilustrado e editorial** — sem quebrar contraste, legibilidade, responsividade nem a arquitetura híbrida de PDF.

---

## 2. Padrão Visual Alvo (Referências Analisadas)

O padrão desejado combina a clareza de aplicativo do **`Padrão Limpo`** com a riqueza artesanal dos temas ilustrados (**Dourado Filigrana**, **Tema da Floresta** e **Geleira Ancestral**):

1. **Impacto imediato ao abrir:** ao escolher qualquer tema ilustrado, a tela deixa de parecer "cinza com cor de botão trocada". Ela ganha atmosfera, textura de papel/pedra/gelo/aquarela, molduras elaboradas, pequenos personagens/fauna/elementos nas quinas e ícones temáticos.
2. **Contraste entre `limpo` e ilustrado:**
   - No **`limpo`**: superfícies planas, neutras, minimalistas, foco total em leitura rápida.
   - Nos **ilustrados**: o miolo dos cards permanece limpo e legível, enquanto **bordas, quinas, brasões, cabeçalhos, botões e margens** carregam toda a suntuosidade.
3. **2 eixos estritamente independentes (`claro` / `escuro` × `tema`):**
   - **Modo Claro:** fundos claros/pergaminho/gelo/opala/areia, bordas naturais (ouro, madeira, pedra clara, ferro oxidado), sombras leves e artes de fundo mais visíveis.
   - **Modo Escuro:** superfícies escuras **matizadas com a cor do tema** (nunca cinza genérico), bordas luminosas suaves, brilho ambiental sutil e artes de fundo com opacidade/brilho reduzidos para preservar conforto e contraste.
4. **Molduras em 9-slice (`border-image`):**
   - Em vez de apenas `border: 1px solid`, cards principais e caixas de atributos podem usar **molduras pintadas reais** (filigrana dourada, galhos com musgo, cristal de gelo, pedra rúnica, ferro forjado, correntes, laca imperial) via `border-image-source` + `border-image-slice`, preservando o miolo liso.
5. **Brasões e escudos de destaque (ex.: Defesa, Força de Vontade, Humanidade, Reserva):**
   - Uma arte transparente **pintada em relevo/3D sutil** (escudo heráldico, medalhão de ferro, prisma arcano, selo de cera, placa de madeira/musgo, escudo rúnico de gelo) com o **número real renderizado em texto vetorial nítido por cima**.
6. **Adesivos / ornamentos nas quinas externas:**
   - Pequenas ilustrações transparentes apoiadas **sobre a borda externa** dos cards principais (ex.: morcegos, rosas, gárgulas, lobos, corujas, espíritos, lanternas, máscaras feéricas, serpentes, selos).
   - Sempre com **`pointer-events: none`**, `aria-hidden="true"` e **padding/espaço reservado** para jamais cobrir texto, botões, campos de formulário ou a última linha de listas.
   - Evitar duplicar adesivos quando já estiverem ancorados no card principal da ficha.
7. **Micro-detalhes suntuosos na UI:**
   - Marcadores temáticos (ex.: bolotas, flocos de neve, gotas de sangue, runas, chamas, elos de corrente) em listas de Perícias/Habilidades, Vantagens e salvamentos.
   - Checkboxes e abas ativas com acabamento do tema (sublinhado ornamental com ícone central).
   - Botões de topo (busca, paleta, PDF) com moldura temática discreta.
   - Barras segmentadas (ex.: abas de criação e filtros) com textura e borda do tema.

---

## 3. Regra de Ouro para PDFs A4 Pintados (Abordagem Híbrida)

Nos mockups de referência feitos inteiramente por imagem de IA, surgem erros típicos de texto (*"Máx.. Maxl."*, *"Failurles"*, *"Actural"*, *"Masttery"*, *"PPRE DO PDDOF..."*). Por isso, no nosso app a regra é **inegociável**:

- **ZERO texto dentro das imagens de fundo (`pdf-p1.jpg` e `pdf-extra.jpg`).**
- Todos os títulos, rótulos, valores, pontos/bolinhas, linhas e textos longos são desenhados **vetorialmente pelo `jsPDF`** em cima da arte.
- **Margens seguras obrigatórias:**
  - `pdf-p1.jpg` (Página 1 — mais rica e suntuosa): fauna, personagens, árvores, estalactites, pilares, chamas, runas e ornamentos principais devem ficar **estritamente nos 8–12% das bordas externas** (faixas laterais, topo e rodapé). O miolo (onde ficam atributos, habilidades, características, saúde e combate) deve ser pergaminho/papel claro e calmo, sem arte competindo com a leitura.
  - `pdf-extra.jpg` (Páginas extras — Grimório, poderes, rituais, histórico, notas): moldura **mais leve e ampla** (ornamentos contidos em ~5–6% das bordas) para maximizar espaço útil de texto longo.
- **Ornamentos vetoriais nos campos (`lib/pdfTheme.ts`):** além do fundo pintado, evoluir divisórias, cabeçalhos e molduras de seção com vetores finos e nítidos em qualquer DPI (vinhas, galhos, folhas, cristais, chamas, correntes, estrelas, divisas).
- **Desempenho e segurança:** manter o cache de alias no `jsPDF` (imagem embutida **uma única vez** por arquivo PDF) e fallback sólido caso a imagem falhe ao carregar.
- **Seletor independente no modal de PDF:** manter o comportamento atual — permitir exportar a ficha com qualquer tema (ex.: `vampire` ou `mage`) mesmo com o app no `Padrão Limpo`.

---

## 4. Contrato de Assets por Tema (`public/themes/<theme>/`)

Para compatibilidade imediata com o app atual e expansão progressiva sem quebrar nada:

### Arquivos obrigatórios (já carregados hoje pelo código)
| Arquivo | Dimensão recomendada | Formato | Regras |
| --- | --- | --- | --- |
| `bg-light.webp` | `1600×900` (ou `1920×1080`) | WebP | Textura/aquarela clara ambiental, centro limpo, vinheta suave |
| `bg-dark.webp` | `1600×900` (ou `1920×1080`) | WebP | Fundo escuro **matizado com a cor do tema**, contraste confortável, brilho sutil |
| `sticker-tl.webp` | `512×512` (exibido menor) | WebP RGBA | Fundo **100% transparente**, ornamento voltado para quina superior esquerda |
| `sticker-br.webp` | `512×512` (exibido menor) | WebP RGBA | Fundo **100% transparente**, ornamento voltado para quina inferior direita |
| `pdf-p1.jpg` | `1240×1754` (150 DPI) ou `2480×3508` (300 DPI) | JPEG | A4 retrato, **ZERO texto**, arte rica estritamente nas margens externas (8–12%) |
| `pdf-extra.jpg` | `1240×1754` ou `2480×3508` | JPEG | A4 retrato, **ZERO texto**, moldura leve (5–6%) para páginas de texto longo |

### Arquivos opcionais da evolução suntuosa (suportados em `lib/themePalette.ts` / `index.css`)
| Arquivo | Dimensão recomendada | Uso |
| --- | --- | --- |
| `sticker-tr.webp` / `sticker-bl.webp` | `512×512` WebP RGBA | Completar as 4 quinas externas em cards heróis / tela inicial / ficha |
| `frame-card.webp` | `512×512` WebP RGBA | Moldura **9-slice** (`border-image`) para cards principais (claro/escuro se necessário) |
| `frame-stat.webp` | `256×256` WebP RGBA | Moldura **9-slice** para caixas de atributos e estatísticas |
| `crest.webp` | `512×512` WebP RGBA | Escudo/brasão/selo **sem texto** para Defesa, Vontade, Humanidade ou Vida |
| `bullet.svg` | Vetor simples (`24×24`) | Marcador temático para habilidades, vantagens, testes e abas ativas |

> **Dica de acessibilidade e peso:** prefira WebP otimizado para UI e JPEG com boa compressão para fundos A4. Nunca duplique imagens pesadas entre páginas do PDF.

---

## 5. Direção de Arte dos 15 Temas Ilustrados

Use esta tabela como guia de identidade para que cada tema tenha personalidade inconfundível — no nível dos mockups de referência — sem parecer genérico:

| Tema | Paleta (Claro / Escuro) | Moldura (9-slice / PDF) | Brasão / Escudo | Adesivos de quina / Margens A4 | Marcador |
| --- | --- | --- | --- | --- | --- |
| `vampire` | Pergaminho-vinho / Obsidiana-ametista + ouro | Ferro forjado gótico, rosas e espinhos, filigrana latão | Escudo vitoriano de ferro e rubi | Morcegos, rosas carmesim, vitrais góticos, cálices, corvos | Gota/rosa |
| `werewolf` | Sálvia-musgo / Floresta noturna + prata lunar | Troncos retorcidos, raízes, musgo e runas prateadas | Escudo de madeira/pedra com lua e garras | Lobos, lua crescente, pinheiros, coruja, folhas e esporos | Lua/garra |
| `mage` | Lavanda-marfim / Safira cósmica + ouro | Astrolábio dourado, arcos arcanos e constelações | Selo/disco astral de ouro e safira | Astrolábio, coruja mística, grimório, cristais, runas flutuantes | Estrela/runa |
| `changeling` | Opala quente / Petróleo crepuscular + cobre | Vinhas de hera outonal, espinhos delicados e lanternas | Escudo de cobre/folhas com gemas turquesa | Fadas, máscaras feéricas, cogumelos, vagalumes, raposa/esquilo | Folha/bolota |
| `wraith` | Prata enevoada / Abismo estígio + ectoplasma | Arcos de correntes prateadas e pedra tumular | Medalhão de ferro/névoa com lanterna | Lanternas espectrais, correntes, névoa, corvo, âncora | Elo/chama |
| `geist` | Marfim-sálvia / Obsidiana-petróleo + jade | Gradil funerário ornamentado e latão envelhecido | Chave/medalhão de jade e bronze | Chaves antigas, lanternas verde-jade, velas, borboletas/espíritos | Chama jade |
| `demon` | Pergaminho âmbar / Grafite-obsidiana + cobre | Engrenagens, circuitos sagrados e selos partidos | Escudo mecânico de cobre e brasa | Engrenagens, sigilos geométricos, chamas douradas, penas sombrias | Losango |
| `promethean` | Areia-pedra / Ferro forjado + cobre e prata | Chapas rebitadas, costuras metálicas e alquimia | Cadinho/brasão de bronze forjado | Símbolos alquímicos, faíscas elétricas, costuras, frascos | Triângulo |
| `mummy` | Arenito dourado / Noite lápis-lazúli + ouro | Pedra esculpida, faixas douradas e motivos solares | Disco solar alado em ouro e lápis | Escaravelho, lótus, sol alado, colunas, areia | Sol/lótus |
| `hunter` | Papel-crônica / Aço-noite + âmbar | Cantoneiras metálicas, fita/couro e tachas de ferro | Escudo tático de ferro com vela/farol | Lamparina, mira, rosário/amuleto, livro de notas, bússola | Mira/cruz |
| `beast` | Terracota-ocre / Covil escuro + âmbar | Ossos estilizados, rocha áspera e marcas de garra | Medalhão de âmbar e obsidiana | Olhos primordiais, garras, chifres, criaturas de sombra, brasas | Garra |
| `deviant` | Ciano glacial / Grafite-contenção + ácido | Placas de contenção trincadas e vidro reforçado | Hexágono prismático fissurado | Prismas, fissuras luminosas, cabos, partículas elétricas | Hexágono |
| `exalted` | Marfim solar / Ébano-dourado + jade | Orichalcum esculpido, raios solares e jade | Disco/escudo solar de orichalcum | Lótus solar, raios, pássaros dourados, nuvens estilizadas | Lótus |
| `orient` | Papel de arroz / Tinta sumi + carmesim e ouro | Laca vermelha, bambu, nuvens e filetes dourados | Selo/carimbo imperial de laca e ouro | Leque imperial, cerejeira/lótus, carpa, dragão/nuvem | Pétala |
| `streetfighter` | Branco-aço / Noite urbana + carmesim e azul | Aço escovado, faixas diagonais de torneio | Brasão/emblema de arena com divisas | Faixas de energia, divisas, chamas, emblemas urbanos | Divisa |

---

## 6. Fases de Trabalho Recomendadas

### Fase 1 — Usabilidade e Skins Suntuosas do App (Claro e Escuro)
1. **Validar e aprovar 2 temas piloto** (ex.: **`vampire`** e **`werewolf`**, sendo `werewolf` o paralelo direto do mockup de *Floresta* e `vampire` o clássico gótico carmesim) antes de gerar todos os 15.
2. Evoluir `ThemeDecorations.tsx`, `themePalette.ts` e `index.css` para suportar:
   - molduras **9-slice** opcionais (`frame-card`, `frame-stat`) com fallback gracioso para a moldura CSS dupla já existente;
   - `crest.webp` dentro de `ThemeShieldBadge` com número real em texto vetorial nítido;
   - 4 adesivos de quina (`tl`, `tr`, `bl`, `br`) com `pointer-events: none` e padding seguro;
   - marcadores temáticos (`bullet.svg`) nas listas e abas.
3. Aplicar a identidade em **todas as telas**: Início (`StartScreen`), Assistente de Criação (`App.tsx` / criadores), Ficha (`CharacterSheet`), Listas/Compêndio e Abas internas — preservando o `Padrão Limpo` 100% minimalista.
4. Verificar **Modo Claro**, **Modo Escuro**, **zero overflow horizontal** no celular (`390×844`) e desktop, e garantir que nenhum adesivo cubra texto, botões ou listas.

### Fase 2 — PDFs A4 Pintados com Margens Seguras
1. Produzir `pdf-p1.jpg` (elaborado) e `pdf-extra.jpg` (mais leve/amplo) para os temas piloto — **estritamente SEM texto**.
2. Conferir visualmente um PDF exportado real (página 1 + páginas extras) verificando que:
   - nenhuma arte principal fica escondida atrás dos cards ou textos;
   - nenhum texto é cortado ou sobreposto por ornamentos;
   - o fallback sólido funciona se a imagem falhar;
   - o cache de alias no `jsPDF` evita duplicar a imagem por página.
3. Refinar `drawThemedHeadingRule` e bordas/cards vetoriais em `lib/pdfTheme.ts` e `lib/characterPdf.ts`.

### Fase 3 — Expansão para os Demais 13 Temas
1. Repetir o padrão aprovado em lotes de **2–3 temas por vez** (ex.: Lote A: `mage`, `changeling`, `wraith`; Lote B: `geist`, `demon`, `promethean`; Lote C: `mummy`, `hunter`, `beast`; Lote D: `deviant`, `exalted`, `orient`, `streetfighter`).
2. A cada lote: validar `npm run lint`, `npm run build`, Playwright (`tests/themes_and_story.spec.ts`, `tests/responsive_layout.spec.ts`, `tests/play_sheet_pdf.spec.ts`) e checar CI verde.

---

## 7. Checklist de Qualidade (Obrigatório Antes de Concluir Cada Lote)

- [ ] `limpo` permanece o tema padrão inicial, minimalista e sem ornamentos.
- [ ] Todo tema ilustrado tem paleta e fundo **próprios** para Modo Claro **e** Modo Escuro.
- [ ] Adesivos têm `pointer-events: none`, transparência limpa e padding reservado (zero texto/botão coberto).
- [ ] Artes A4 (`pdf-p1.jpg` e `pdf-extra.jpg`) têm **zero texto** e ornamentos principais estritamente fora da área de dados.
- [ ] PDF continua usando texto vetorial real e seletor independente do tema do app.
- [ ] Zero overflow horizontal em `390×844` (celular) e desktop.
- [ ] `npm run lint`, `npm run build`, testes Playwright e CI (**Web validation** + **Android APK Build**) verdes.
