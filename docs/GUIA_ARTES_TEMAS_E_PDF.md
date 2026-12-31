# Documento Mestre — Alinhamento Visual, Temas Ilustrados & Fichas PDF Pintadas (Whitewolf)

> **Status:** Roadmap Oficial Consolidado — **Onda 0** (`d75faa6`), **Onda 1** (`14917e2`) e **toda a fundação de código dos 28 temas** concluídas. O que resta agora depende exclusivamente de **cota de geração de imagem** (artes pintadas A4, 4 cantos RGBA, `crest.webp` e ilustrações de conteúdo).  
> **Escopo:** Elevar o app **Whitewolf Character Creator** (*Vampiro: A Máscara*, *Lobisomem*, *Mago*, *Changeling*, *Wraith*, *Caçador*, *Demônio* e demais linhas do Mundo das Trevas / Crônicas das Trevas) ao padrão de **acabamento editorial, suntuosidade, tipografia e PDF A4 pintado** do **`Forja-2024`** — indo além, com identidade 100% voltada para horror pessoal, gótico-punk e ocultismo.

| Onda | Descrição | Status | Commit / Verificação |
| :-: | --- | --- | --- |
| **Doc** | Auditoria real dos 2 repos, catálogo de 20 temas, riscos e prompts | ✅ Concluída | `f1686f3` |
| **Onda 0** | Fundação técnica (12 PDFs tematizados, `addThemedPage`, rodapé protegido, `var(--title-font)`, wrapper hero, 9-slice limpa, remoção de 4 órfãos) | ✅ Concluída | `d75faa6` · `lint` ✅ · `build` ✅ · 13/13 Playwright ✅ |
| **Onda 1** | Tipografia offline (`@fontsource` OFL + PT-BR) e contadores temáticos (`data-marker` / `.theme-dot`) | ✅ Concluída | `14917e2` · `lint` ✅ · `build` ✅ · 13/13 Playwright ✅ |
| **Código Onda 2/3** | Otimização `vampire/bg-dark.webp` (611 KB → **26 KB**), registro completo dos **28 temas** (`limpo` + 19 oficiais + 8 legados), 12 novos ornamentos vetoriais de PDF e variante CSS `mage` Tecnocracia | ✅ Concluída | `lint` ✅ · `build` ✅ · 13/13 Playwright ✅ |
| **Onda 2 (Artes)** | 5 temas flagships (`vampire`, `camarilla`, `werewolf`, `mage`, `inquisition`) — A4 pintado + 4 cantos RGBA | ⏳ Aguardando cota de imagem | — |
| **Onda 3 (Artes)** | Artes pintadas para o restante do catálogo de 20 temas (+ 8 extras opcionais) | ⏳ Aguardando cota de imagem | — |
| **Onda 4 (Artes)** | Artes de conteúdo (clãs, tribos, tradições, molduras, selos de cera) | ⏳ Aguardando cota de imagem | — |

---

## 1. Diagnóstico Real dos Dois Repositórios

### 1.1 Stack real do `whitewolf`
- **Frontend:** React `19.2`, TypeScript `5.8`, Vite `6.4`, Tailwind CSS `3.4`.
- **Mobile nativo:** Capacitor `8` (`@capacitor/android`, `@capacitor/filesystem`, `@capacitor/share`), `applicationId "com.vampire.charactercreator"`, `versionCode 1`, `versionName "1.0"`.
- **PDF:** `jspdf` `4.2.1` com fonte Unicode embarcada em `public/fonts/DejaVuSans.ttf` (`752 KB`, cobre acentuação PT-BR).
- **Fontes empacotadas hoje:** **apenas 2 famílias** (`@fontsource/inter` `latin-400`/`latin-600` e `@fontsource/cinzel` `latin-700`, importadas em `index.tsx`).
- **Testes & CI:** Playwright (`npm test`, ex.: `tests/themes_and_story.spec.ts`, `tests/responsive_layout.spec.ts`, `tests/play_sheet_pdf.spec.ts`), `tsc --noEmit` (`npm run lint`), `vite build` (`npm run build`). Workflows em `.github/workflows/web-validation.yml` e `.github/workflows/android-apk.yml` (este último gera apenas `assembleDebug`).

### 1.2 Comparativo direto: `Forja-2024` vs `whitewolf`

| Pilar | `Forja-2024` (referência) | `whitewolf` (estado real hoje) | Diagnóstico / Gap |
| --- | --- | --- | --- |
| **2 eixos independentes (Claro/Escuro × Tema)** | `html.dark` × `html[data-palette]` com CSS separado por modo e superfícies escuras matizadas | `html[data-mode]` × `html[data-theme]` em `lib/themePalette.ts` + `lib/theme.tsx` + override por ficha (`whitewolf_sheet_themes_v1`) | **Paridade estrutural atingida.** Falta revisar contraste e atmosfera real dos fundos (principalmente `bg-dark.webp`). |
| **Adesivos de canto transparentes** | 4 arquivos independentes RGBA (`corner-tl/tr/bl/br.webp`, max `320px`, `28–39 KB` cada) em `THEME_SKINS` (`src/utils/themeSkins.ts`) | `ThemeDecorations.tsx` suporta `tr`/`bl` opcionais, **mas nenhum dos 15 temas tem `tr`/`bl`**. `vampire`/`werewolf` usam SVGs geométricos; os outros 13 usam apenas `tl`/`br` em WebP Pillow | **Lacuna visual e de assets.** Faltam os 4 cantos pintados reais em todos os temas. |
| **Posicionamento seguro & não-duplicação** | `ThemeBackdrop.tsx` (`showCorners={view !== 'planner'}`) nas telas gerais; `SheetHeaderRibbon`/`PlannerWorkspace` na ficha (`pointer-events-none select-none`, padding reservado) | `ThemeCornerStickers` é usado em `StartScreen.tsx` (l. 364), `CharacterSheet.tsx` (l. 398) e `GothicFrame.tsx` (l. 32). **Bug real:** `.ww-home-hero` em `index.css` l. 949 tem `overflow: hidden`, cortando os adesivos com offset negativo (`-0.5rem`) | **Corrigir `overflow` na hero** e adotar regra explícita de não duplicar stickers entre backdrop e card principal. |
| **Fundo ambiental e opacidade Claro vs Escuro** | 1 único `page-bg.webp` (`720×960`, `54 KB`) com opacidade diferenciada: `opacity-50 dark:opacity-15 dark:brightness-75 dark:contrast-125` + vinheta suave | 2 imagens separadas por tema (`bg-light.webp` + `bg-dark.webp`, `1600×900`). Dobra o peso (`6,4 MB` só de placeholders) e na inspeção visual `vampire/bg-dark.webp` é quase preto liso sem atmosfera | **Decidir estratégia leve** (preferencialmente `page-bg.webp` único + filtro/vinheta Claro/Escuro, ou dupla apenas se ≤ `45 KB` cada com textura real). |
| **Molduras & redução de redundância** | CSS estilizado limpo sobre fundo pintado (`theme-sheet-card`, `theme-stat-box`, `theme-ac-shield`); zero briga entre borda vetorial e arte | Em `vampire` e `werewolf`, `index.css` (l. 337–346) aplica `box-shadow` de moldura dupla **E** (l. 435–444) aplica `border-image-source: var(--frame-card-image)` por cima — **moldura redundante** | **Limpar sobreposição** quando o tema usar arte pintada/9-slice. |
| **Tipografia** | Tríade semântica em CSS (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`) | Apenas `Inter` + `Cinzel` no app e `DejaVuSans.ttf` no PDF. **Bug real:** `index.css` l. 348 força `font-family: Cinzel, serif` em `h1, h2`, **ignorando `var(--title-font)`** | **Desbloquear `var(--title-font)`** e adicionar `@fontsource` OFL leves por família temática. |
| **PDF A4 pintado sem texto** | `pdfSheetGenerator.ts` + `src/utils/pdf/palette.ts`: embute `pdf-a4-bg.jpg` (`1240×1754`, `220 KB`) uma única vez (`'forja-theme-bg'`), aplica `cardBg`/`border` temáticos e **faixa creme `roundedRect` atrás do rodapé** (`FOOTER_Y`) | `lib/pdfTheme.ts` tem cache de alias (`ww_theme_<id>_p1`/`extra`) e `drawThemedHeadingRule` com 16 ornamentos vetoriais — **mas** só `buildCharacterPdf` (1 de 12 exportadores!) aplica o tema, `doc.addPage()` pula `paintPdfPage` em vários pontos, `pdfColumns` usa RGB vinho/bege hard-coded e `sheetFooter` **não** tem faixa protetora | **Refatorar Onda 0** antes de plugar artes pintadas nos PDFs. |
| **Qualidade real dos assets atuais** | `src/assets/themes/elfico/`: **aquarela pintada à mão finalizada** (fada, grilo, coruja, esquilo, ouriço, raposa; centro liso; ZERO texto; recortes limpos). Mais **249 artes de conteúdo** (`classes`: 13, `subclasses`: 118, `backgrounds`: 75, `species`: 30, `schools`: 8, `creatures`: 2, `images`: 2, `grimoire_cover.webp`) | `public/art/`: **9 artes finalizadas de alto nível** (ex.: `vampire.webp` catedral/vitral carmesim; `whitewolf-city.webp` metrópole gótica sob lua de sangue). `public/themes/`: **100 arquivos 100% placeholders geométricos/procedurais** gerados em Pillow (`scripts/generate_theme_assets.py`) + 10 SVGs em `vampire`/`werewolf` | **Substituir 100% dos placeholders de `public/themes/`** e planejar artes de conteúdo (clãs, tribos, tradições, molduras de retrato, selos de cera). |

### 1.3 Inspeção visual real realizada (resumo)
- **`Forja-2024/src/assets/themes/elfico/pdf-a4-bg.jpg` e `corner-tl.webp`:** ilustração editorial em aquarela rica, orgânica, textura sutil de papel no miolo, bordas recortáveis e zero texto. Esse é o **piso mínimo de qualidade** desejado.
- **`whitewolf/public/themes/vampire/pdf-p1.jpg`:** linha fina vermelha/dourada, círculo geométrico simulando rosa, 3 triângulos simulando folhas e silhueta mínima de morcego — **placeholder**.
- **`whitewolf/public/themes/werewolf/pdf-p1.jpg`:** traços retos em espinha de peixe simulando pinheiros e lua cinza simples — **placeholder**.
- **`whitewolf/public/themes/mage/sticker-tl.webp`:** elipses planas e 4 estrelinhas geométricas — **placeholder**.
- **`whitewolf/public/themes/vampire/bg-dark.webp`:** gradiente quase preto liso sem riqueza visual — **placeholder**.
- **`whitewolf/public/art/vampire.webp` e `whitewolf/public/art/whitewolf-city.webp`:** **artes finalizadas lindas**, prontas para continuar sendo usadas no app (hero, headers e drawers).
- **`whitewolf/src/assets/images/gothic_background_1782838973165.jpg` (`625 KB`, `1376×768`):** arcos góticos de pedra com névoa esmeralda/carmesim — **arte finalizada órfã**, não referenciada em nenhum arquivo do repositório (pode ser otimizada em WebP e aproveitada como base atmosférica de `vampire`/`nosferatu` ou removida para economizar espaço).

### 1.4 Bugs e lacunas técnicas reais encontrados no `whitewolf` *(histórico da auditoria × status pós-Onda 0)*
1. ✅ **Resolvido na Onda 0 (`d75faa6`) — 11 de 12 exportadores de PDF ignoravam o tema e o fundo A4:** todos os 12 exportadores em `lib/characterPdf.ts` agora aceitam `themeId: ThemeId = 'limpo'` e recebem `useTheme().resolved` dos criadores correspondentes.
2. ✅ **Resolvido na Onda 0 (`d75faa6`) — Páginas extras perdiam o fundo pintado:** criado `initPdfTheme` + `addThemedPage` (`WeakMap<jsPDF, PdfRenderCtx>`); todas as chamadas diretas a `doc.addPage()` foram substituídas para pintar o fundo em toda página extra.
3. ✅ **Resolvido na Onda 0 (`d75faa6`) — Cores vinho/bege hard-coded em `pdfColumns`/`pdfTracks`:** substituídas por tokens derivados de `pdfThemeColors(themeId)` (`panelFill`, `line`, `primary`, `secondary`, `mixRgb`).
4. ✅ **Resolvido na Onda 0 (`d75faa6`) — Rodapé sem faixa protetora no PDF:** `sheetFooter` agora desenha `roundedRect` em `panelFill` com borda `line` sempre que o tema é ilustrado.
5. ✅ **Resolvido na Onda 0 (`d75faa6`) — Adesivos cortados na Home:** `StartScreen.tsx` passou a envolver `.ww-home-hero` em `.ww-home-hero-wrap.theme-frame-host` sem `overflow: hidden`.
6. ✅ **Resolvido na Onda 0 (`d75faa6`) — Molduras redundantes em `vampire` e `werewolf`:** removida a `box-shadow` dupla interna dos cards que já usam `border-image-source` 9-slice.
7. ✅ **Resolvido na Onda 0 (`d75faa6`) — Fonte de título travada em `Cinzel`:** `index.css` passou a respeitar `var(--title-font)` (e já emite `--body-font` e `--num-font` em `lib/themePalette.ts`).
8. ✅ **Resolvido na Onda 0 (`d75faa6`) — Assets órfãos / contagem desatualizada:** removidos os 4 `.webp` de sticker Pillow órfãos em `public/themes/{vampire,werewolf}/` (de 100 para **96 arquivos** em `public/themes/`). A arte finalizada órfã `src/assets/images/gothic_background_1782838973165.jpg` (não entra em `dist/` nem no APK) foi preservada para otimização WebP na Onda 2.
9. ⏳ **Pendente (Onda 1) — Contadores/bolinhas não seguem o tema na ficha V5/W5:** `components/ClassicSheetUI.tsx` já possui `.classic-markers` (`dot`, `blood`, `spark`, `box`), mas a ficha principal (`CharacterSheet.tsx`) ainda não troca automaticamente o formato dos contadores conforme o tema.

---

## 2. Riscos (Build, Dados/Regras, Assinatura e Publicação)

| Risco | Impacto | Mitigação obrigatória |
| --- | --- | --- |
| **Inchaço do APK Android e carregamento Web** | `public/themes/` é copiado inteiro para `dist/` e `android/app/src/main/assets/public/` via `npx cap sync android`. Hoje já são `6,4 MB` só com placeholders; 20 temas pintados sem orçamento podem adicionar `20–40 MB`. | Orçamento rígido por tema: `page-bg.webp` ≤ `60 KB`, cada `corner-*.webp` ≤ `40 KB`, `pdf-p1.jpg` ≤ `240 KB`, `pdf-extra.jpg` ≤ `140 KB` (**total alvo ≤ `600 KB`/tema**, ~`12 MB` para 20 temas pintados). |
| **Assinatura / Release Play Store** | `android/app/build.gradle` tem `applicationId "com.vampire.charactercreator"`, `versionCode 1`, `versionName "1.0"`, `release { minifyEnabled false }` e **nenhum `signingConfig`** (CI gera apenas `assembleDebug`). | Não alterar `applicationId` nem `versionCode`/`versionName` em PRs visuais. Quando for publicar, configurar keystore fora do Git, testar R8/ProGuard e `bundleRelease`. |
| **Fontes externas quebrando modo offline** | App Android/Capacitor e uso em mesa offline falhariam com `<link>` para Google Fonts CDN. | Instalar **exclusivamente** pacotes `@fontsource/*` (OFL) importando apenas pesos necessários (ex.: 400, 600/700) e subsets `latin` (+ `latin-ext` se algum glifo falhar). |
| **Quebra de preferências e fichas salvas** | Usuários podem ter `localStorage['whitewolf_theme']` ou `whitewolf_sheet_themes_v1` apontando para os **15 IDs antigos** (`geist`, `promethean`, `mummy`, `beast`, `deviant`, `exalted`, `orient`, `streetfighter`, etc.). | Manter os IDs antigos válidos em `THEME_REGISTRY` (seção de compatibilidade / grupo "Linhas Extras") ou mapear via `migrateLegacyTheme` antes de remover qualquer ID. |
| **Quebra de testes E2E existentes** | `tests/themes_and_story.spec.ts` (linhas `26` e `66`) trava exatamente `toBe(16)` opções de tema. | Atualizar esse spec **no mesmo PR** em que novos temas forem registrados. |
| **Regressão de regras / dados / PDF** | `lib/characterPdf.ts` concentra regras de exibição de 12 sistemas. Alterações descuidadas podem omitir campos ou quebrar paginação. | Separar a camada visual (`lib/pdfTheme.ts` + helpers de paginação/rodapé) das lógicas de dados (`lib/v20.ts`, `lib/m20.ts`, `lib/w2.ts`, `lib/damage.ts`, etc.). Nunca tocar em fórmulas durante tarefas de arte. |
| **Contraste e acessibilidade em Claro/Escuro** | Temas escuros "de terror" podem ficar ilegíveis, e temas claros podem ficar "lavados" com arte pesada. | Meta mínima WCAG AA (`≥ 4.5:1` para corpo, `≥ 3:1` para títulos/ícones) testada nos **dois modos** em todos os temas. |

---

## 3. Convenção de Arquivos e Regras Obrigatórias de Arte

### 3.1 Estrutura alvo por tema (`public/themes/<id>/`)
```text
public/themes/<id>/
├── page-bg.webp         # 720×960 (ou 900×1200) WebP q=78, ≤ 60 KB — fundo ambiental único (+ filtros CSS Claro/Escuro)
├── corner-tl.webp       # max 320px largura, WebP RGBA transparente q=82, ≤ 40 KB
├── corner-tr.webp       # max 320px largura, WebP RGBA transparente q=82, ≤ 40 KB
├── corner-bl.webp       # max 320px largura, WebP RGBA transparente q=82, ≤ 40 KB
├── corner-br.webp       # max 320px largura, WebP RGBA transparente q=82, ≤ 40 KB
├── pdf-p1.jpg           # 1240×1754 (A4 150 DPI), JPEG q=82, ≤ 240 KB — página 1 mais rica
└── pdf-extra.jpg        # 1240×1754 (A4 150 DPI), JPEG q=78, ≤ 140 KB — moldura leve/ampla p/ páginas extras
```
*(Opcionais para temas flagships: `crest.webp` 256×256 RGBA sem texto para `ThemeShieldBadge`; `frame-card.webp` 512×512 RGBA 9-slice; `bullet.svg` 24×24. Caso o tema exija atmosfera radicalmente diferente no escuro, admite-se `bg-dark.webp` ≤ `50 KB` no lugar do filtro CSS.)*

### 3.2 Regras inegociáveis
1. **ZERO texto, letras, números, runas legíveis, siglas, logotipos ou marcas d'água** dentro de qualquer imagem gerada (toda escrita é vetorial no app e no `jsPDF`, garantindo PT-BR impecável em qualquer zoom).
2. **Miolo central do PDF 100% vazio, liso e uniforme:**
   - `pdf-p1.jpg`: retângulo central **`12% → 88%` largura × `12% → 85%` altura** completamente limpo (papel pergaminho/mármore/dossiê muito claro e homogêneo, sem caixas, sem linhas, sem manchas fortes).
   - `pdf-extra.jpg`: retângulo central **`6% → 94%` largura × `7% → 91%` altura** limpo e amplo para listas longas de poderes, rituais, dons, histórico e notas.
3. **2 eixos independentes:** **Modo Claro** (elegante mesmo no horror: pergaminho osso, mármore frio, dossiê pardo, linho antigo, papel jornal) × **Modo Escuro** (superfícies escuras **matizadas na cor do tema**, jamais cinza genérico `#111/#222`).
4. **Adesivos sem bloquear toques nem duplicar:** sempre `pointer-events-none select-none aria-hidden="true"`. Na ficha (`CharacterSheet`), ancorados nos cantos do card principal; nas telas gerais (`StartScreen`, seletores, catálogo), no backdrop (`showCorners={view !== 'sheet'}`). Nunca usar `overflow: hidden` no pai que contém stickers negativos.
5. **PDF híbrido com faixa de rodapé legível:** texto vetorial em `DejaVuSans.ttf` (ou fonte OFL adicional no futuro) sobre a arte A4, **sempre** com `roundedRect` semitransparente/sólido em `panelFill` atrás do rodapé (`Página X / Y`) e **sem** moldura vetorial redundante competindo com bordas pintadas.
6. **`limpo` (Padrão Limpo)** permanece o tema inicial padrão, minimalista, zero stickers, zero texturas pesadas.

### 3.3 Dica de ouro de produção (fluxo validado no `Forja-2024`)
> **Gere o `pdf-p1.jpg` (A4 3:4) PRIMEIRO — e recorte os 4 cantos transparentes (`corner-tl/tr/bl/br.webp`) diretamente dele!**  
> Por quê? Garante 100% de coerência de pincelada, paleta e iluminação entre o app e o PDF, economiza gerações de imagem e torna o recorte trivial (fundo claro uniforme no miolo).

Fluxo recomendado:
1. Gerar imagem A4 (`pdf-p1.jpg`) com fundo claro uniforme no centro e os 4 motivos **isolados nas 4 quinas**.
2. Conferir visualmente: zero texto, centro limpo, nada invadindo `12%–88%`.
3. Recortar os 4 quadrantes externos em PNG, remover o fundo claro com tolerância suave/anti-aliasing (ex.: Python + `PIL`/`rembg` ou Photoshop/GIMP), redimensionar para max `320px` de largura e salvar como `corner-{tl,tr,bl,br}.webp` (RGBA `q=82`).
4. Gerar `page-bg.webp` (`720×960`, `q=78`) usando uma textura sutil da borda/aquarela/papel com centro ainda mais leve e vinheta discreta (ou a partir do próprio fundo sem os personagens).
5. Gerar `pdf-extra.jpg` com borda mais estreita (`5–6%`).

---

## 4. Catálogo Oficial de 20 Temas — Universo White Wolf

### 4.1 Estratégia tipográfica (PT-BR garantido)
- **Já empacotado no projeto (offline):** `Cinzel` (`@fontsource/cinzel`, 700), `Inter` (`@fontsource/inter`, 400/600) e `DejaVu Sans` (`public/fonts/DejaVuSans.ttf`, PDF).
- **Novas fontes OFL sugeridas (`@fontsource/*`, offline, leves):**
  - *Display / Gótico / Editorial:* `Cormorant Garamond`, `UnifrakturMaguntia` (só títulos curtos, checar acentos!), `EB Garamond`, `Playfair Display`, `Cinzel Decorative`, `IM Fell English SC`, `Special Elite` (datilografia), `Syne`, `Orbitron`, `Fraunces`.
  - *Corpo:* `Inter` `[JÁ]`, `Source Sans 3`, `IBM Plex Sans`, `Lora`, `Crimson Pro`, `Libre Baskerville`, `Space Grotesk`.
  - *Números / Bolinhas / Dados:* `tabular-nums` obrigatório; `JetBrains Mono`, `IBM Plex Mono`, `Cinzel` `[JÁ]`, `Cormorant Garamond`, `Space Mono`.
- **Atenção obrigatória aos acentos PT-BR:** antes de travar qualquer nova fonte `@fontsource`, validar a string de teste `ÁÉÍÓÚ ÂÊÔ ÃÕ Ç áéíóú âêô ãõ ç — · • 0123456789` (especialmente em fontes góticas/display — se `UnifrakturMaguntia` ou similar não tiver bom `ã`/`õ`/`ç`, usar `IM Fell English SC` ou `Cormorant Garamond` como fallback principal).
- **Correção de código necessária (Onda 0):** remover o hard-code de `Cinzel` em `index.css:348` para que cada tema aplique `--title-font`, `--body-font` e `--num-font`.

### 4.2 Tabela-mestra dos 20 temas

> *Legenda fontes:* **`[JÁ]`** = já empacotada hoje no repo. **`[NOVA]`** = adicionar via `@fontsource/*` na Onda 1.  
> *Legenda status:* ★ = **Tema Flagship** (Onda 2, prioridade máxima de arte).

| # | ID | Nome / Conceito | Paleta Claro (Bg / Painel / Ink / Acento / Borda) | Paleta Escuro matizada (Bg / Painel / Ink / Acento / Borda) | Fontes (Display / Corpo / Números) | Moldura & Divisória PDF | Contadores / Símbolos (Vit · FV · Recurso · Moral) | 4 Quinas Transparentes (`tl` / `tr` / `bl` / `br`) | PDF A4 (`p1` rico / `extra` leve) |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | `limpo` | **Padrão Limpo** *(default)* | `#F4F2EE` / `#FFFFFF` / `#1F2328` / `#7C2438` / `#D0CDC7` | `#11151B` / `#1A2029` / `#EDF2F7` / `#B8CDE4` / `#3A4656` | `Inter [JÁ]` / `Inter [JÁ]` / `Inter tabular [JÁ]` | Borda simples `1px`; linha reta no PDF | Quadrado simples · Círculo · Círculo · Círculo | Nenhuma (minimalista) | Branco/pergaminho liso sem ornamentos |
| 1 | `vampire` ★ | **Gótico-Punk / Vampiro** *(ID existente)* | Pergaminho osso-vinho `#F6EFE8` / `#FFFBF6` / `#2B181E` / `#8B1E3F` / `#B89082` | Obsidiana-ameixa `#12090F` / `#1E1019` / `#F6EAE6` / `#F08B9D` / `#C28B4D` | `Cinzel [JÁ]` / `Crimson Pro [NOVA]` / `Cinzel tabular [JÁ]` | Ferro forjado gótico, espinhos e filete duplo de latão | Retângulo biselado · Losango · **Gota de sangue** · Rosa estilizada | Morcego + grade de ferro (`tl`), gárgula/lua vermelha (`tr`), candelabro derretido (`bl`), rosas carmesim e espinhos (`br`) | `p1`: arcos de catedral gótica nas laterais + 4 quinas; `extra`: filete de ferro e pequenos espinhos |
| 2 | `camarilla` ★ | **Camarilla / Mármore & Veludo** *(novo)* | Mármore alabastro `#F5F3F0` / `#FFFFFF` / `#231A20` / `#6E1832` / `#C5A25C` | Veludo bordô-noite `#140B10` / `#22121A` / `#F8F0E8` / `#E4C37A` / `#9E7C43` | `Playfair Display [NOVA]` / `Lora [NOVA]` / `Cinzel tabular [JÁ]` | Moldura neoclássica dourada com acantos; linha dupla + coroa/losango | Escudo oval · Estrela/losango · **Cálice/gota** · Selo dourado | Cortina de veludo e candelabro (`tl`), pilar jônico e máscara (`tr`), cálice de cristal e chaves (`bl`), selo de cera dourado com lauro (`br`) | `p1`: colunata de mármore e filigrana ouro nas bordas; `extra`: friso fino dourado |
| 3 | `sabbat` | **Sabá / Sangue & Cinzas** *(novo)* | Pergaminho queimado `#EFE8E1` / `#FAF5F0` / `#261816` / `#9E1B1B` / `#7C5D52` | Cinza-brasa `#140C0B` / `#231513` / `#F5EAE4` / `#F26D5B` / `#9A3B31` | `IM Fell English SC [NOVA]` / `Source Sans 3 [NOVA]` / `IBM Plex Mono [NOVA]` | Aresta rasgada, correntes e marcas de queimadura; divisória com ponta de lança | Caixa riscada · Chama · **Gota rachada** · Crânio/estaca | Corrente enferrujada e brasa (`tl`), asas rasgadas e fumaça (`tr`), cálice derramado e adaga (`bl`), cinzas, pregos e velas negras (`br`) | `p1`: bordas chamuscadas com correntes e cinzas; `extra`: fumaça leve nos cantos |
| 4 | `anarch` | **Anarquistas / Grafite & Néon** *(novo)* | Concreto claro/zine `#ECECE8` / `#FAF9F5` / `#1D1D22` / `#C82D4F` / `#6F6F78` | Asfalto-magenta `#101018` / `#1A1A27` / `#F2F2F8` / `#FF4E88` / `#3CE6D2` | `Syne [NOVA]` / `Space Grotesk [NOVA]` / `Space Mono [NOVA]` | Fita adesiva, recorte angular e stencil; linha tracejada/corte | Bloco chanfrado · Raio/triângulo · **Spray/gota** · Alfinete | Corrente/arame e respingo néon (`tl`), lata de spray e adesivos rasgados (`tr`), jaqueta/tacha e corrente (`bl`), tijolos pichados com brilho ciano (`br`) | `p1`: respingos de tinta e fitas nas margens (sem texto); `extra`: marcas de grampo/corte |
| 5 | `inquisition` ★ | **Inquisição / Dossiê Confidencial** *(novo)* | Papel pardo-dossiê `#EFE9DC` / `#FCF9F2` / `#1E201C` / `#8C2318` / `#9C8F73` | Sala-escura oliva `#121411` / `#1D201B` / `#EFECE3` / `#E06D4F` / `#93886D` | `Special Elite [NOVA]` / `IBM Plex Sans [NOVA]` / `IBM Plex Mono [NOVA]` | Pasta manilha, clipes, furos e carimbo sem texto; linha de formulário | Checkbox datilografado · Estrela tática · **Marca de alvo** · Carimbo circular | Clipe de papel e fita vermelha (`tl`), carimbo de cera/cruz tática (`tr`), lupa e foto polaroid vazia (`bl`), tachas, elástico e pasta (`br`) | `p1`: aba de pasta manilha, furos à esquerda e linhas de arquivo nas margens; `extra`: cantoneiras de dossiê |
| 6 | `tremere` | **Clã Tremere / Ocultismo & Alquimia** *(novo)* | Vellum alquímico `#F3ECE4` / `#FCF8F2` / `#261822` / `#7A1F42` / `#A8834E` | Borgonha-arcano `#140B14` / `#231424` / `#F5ECEF` / `#E6B86A` / `#9C4467` | `Cinzel Decorative [NOVA]` / `EB Garamond [NOVA]` / `Cinzel tabular [JÁ]` | Triângulos herméticos e filete dourado; divisória com círculo alquímico | Losango rúnico · Triângulo · **Ampulheta/frasco** · Selo hermético | Astrolábio carmesim (`tl`), balança e frasco alquímico (`tr`), grimório aberto e vela (`bl`), círculos geométricos e pena (`br`) | `p1`: colunas de geometria sagrada e frascos nas bordas; `extra`: linhas finas alquímicas |
| 7 | `lasombra` | **Lasombra / Abismo** *(novo)* | Pedra-gelo cinzenta `#EBF0F4` / `#F9FBFD` / `#141922` / `#233459` / `#6E7F99` | Abismo azul-preto `#070911` / `#101524` / `#E8EDF7` / `#8CA8E8` / `#4A628F` | `Cormorant Garamond [NOVA]` / `Inter [JÁ]` / `Cormorant Garamond [NOVA]` | Fitas de sombra, eclipse e prata fria; divisória em gradiente escuro | Quadrado afundado · Meia-lua · **Espectro/gota negra** · Espelho vazio | Eclipse e filamentos de sombra (`tl`), adaga de obsidiana e névoa (`tr`), correntes marítimas/âncora (`bl`), ondas escuras e vitral negro (`br`) | `p1`: gavinhas de sombra pintadas a nanquim nas bordas; `extra`: leve névoa nos cantos |
| 8 | `toreador` | **Toreador / Art Nouveau** *(novo)* | Marfim-rosa `#FAF1EE` / `#FFFCFA` / `#2E1920` / `#9E2A4B` / `#C48E72` | Veludo-ameixa-ouro `#180C13` / `#28141F` / `#FAF0EC` / `#F2A7B5` / `#D6A56E` | `Cormorant Garamond [NOVA]` / `Lora [NOVA]` / `Playfair Display [NOVA]` | Curvas sinuosas Art Nouveau e ouro rosé; linha em chicote orgânico | Oval ornamentado · Flor-de-lis · **Pétala/gota** · Rosa em botão | Arco floral com rosas (`tl`), lírios dourados e borboleta noturna (`tr`), leque de penas e máscara (`bl`), violino/lira estilizada e hera (`br`) | `p1`: moldura Art Nouveau contínua de curvas e flores nas margens; `extra`: curvas florais nos 4 cantos |
| 9 | `nosferatu` | **Nosferatu / Esgoto & Pedra** *(novo)* | Calcário úmido `#E9EBE4` / `#F5F6F1` / `#20241E` / `#4A5D3B` / `#7C8272` | Pedra-musgo-ferrugem `#0D110D` / `#171E17` / `#E5EBE0` / `#A8C686` / `#6E634D` | `IM Fell English SC [NOVA]` / `IBM Plex Sans [NOVA]` / `IBM Plex Mono [NOVA]` | Grades de ferro, tijolo úmido e musgo; divisória de grade rebitada | Chapa rebitada · Gota suja · **Garra/rachadura** · Rato/chave | Grade de esgoto e musgo (`tl`), corrente e válvula de ferro (`tr`), cogumelos e vela derretida (`bl`), rato sombrio e tijolos rachados (`br`) | `p1`: cantoneiras de pedra úmida, tijolos e grades; `extra`: marcas de umidade e rebites |
| 10 | `malkavian` | **Malkaviano / Estilhaço & Lua** *(novo)* | Opalina-lavanda `#F0EEF6` / `#FBFAFE` / `#231C30` / `#69428A` / `#9A85B5` | Índigo-lunático `#110D1C` / `#1E1630` / `#F1ECFA` / `#CFA8F5` / `#6B518E` | `Fraunces [NOVA]` / `Source Sans 3 [NOVA]` / `Space Mono [NOVA]` | Fragmentos de espelho e linhas assimétricas; divisória estilhaçada | Caco triangular · Olho/lua · **Fissura** · Espiral | Estilhaços de espelho (`tl`), lua cheia entre nuvens quebradas (`tr`), relógio sem números/mariposas (`bl`), máscara partida e chave (`br`) | `p1`: cacos de vidro e neblina lunar nas bordas; `extra`: pequenas rachaduras de canto |
| 11 | `werewolf` ★ | **Lobisomem / Floresta & Garra** *(ID existente)* | Sálvia-musgo `#EFF4EC` / `#F9FCF7` / `#192B23` / `#1F5E43` / `#89A794` | Floresta noturna `#081310` / `#10211B` / `#EBF4EC` / `#98DFB8` / `#3F6E59` | `Cinzel [JÁ]` / `Lora [NOVA]` / `Cinzel tabular [JÁ]` | Troncos retorcidos, raízes e runas prateadas; divisória de folhas | Escudo de madeira · **Garra tripla** · **Lua crescente/cheia** · Totem | Raízes e lua crescente prateada (`tl`), coruja/pinheiro e vaga-lumes (`tr`), lobo em perfil entre samambaias (`bl`), cogumelos, pedras e musgo (`br`) | `p1`: pinheiros, raízes e fauna florestal nas margens externas (estilo *Floresta Élfica*, tom sombrio); `extra`: galhos finos com hera |
| 12 | `mage` ★ | **Mago / Grimório Astral & Tecnocracia** *(ID existente)* | Lavanda-marfim `#F2EEF9` / `#FCFAFF` / `#201A38` / `#4A3A96` / `#A79AC9` | Safira cósmica `#0B0C1A` / `#14142C` / `#F1EEFC` / `#C4B5FD` / `#C9A456` | `Cinzel [JÁ]` / `Crimson Pro [NOVA]` / `IBM Plex Mono [NOVA]` | Astrolábio dourado e anéis orbitais (variante CSS Tecnocracia: ciano/aço `Orbitron`!) | Hexágono arcano · Estrela 8 pontas · **Órbita/quintessência** · Prisma | Astrolábio dourado (`tl`), tomo aberto e penas (`tr`), coruja sábia e constelação (`bl`), cristais, compasso e esfera (`br`) | `p1`: mapas celestes, engrenagens astrais e cristais nas bordas; `extra`: filete orbital dourado |
| 13 | `changeling` | **Changeling / Corte Feérica Sombria** *(ID existente)* | Opala quente `#F5F1E9` / `#FDFBF7` / `#1D2D2C` / `#1F6C68` / `#9AB5AF` | Petróleo crepuscular `#091517` / `#0F2224` / `#EDF6F4` / `#8EE3D7` / `#CF8B56` | `Fraunces [NOVA]` / `Lora [NOVA]` / `Cormorant Garamond [NOVA]` | Vinhas de outono, espinhos finos e lanternas; divisória de folha | Folha/oval · Borboleta · **Semente/esporo** · Máscara | Fada sombria e hera outonal (`tl`), mariposa luminosa e lanterna (`tr`), cogumelos e raposa (`bl`), máscara feérica e vinhas de cobre (`br`) | `p1`: arco de vinhas outonais, espinhos e vagalumes nas bordas; `extra`: folhas e pontos dourados |
| 14 | `hunter` | **Caçador / Notas de Campo** *(ID existente)* | Papel-crônica `#F0EDE6` / `#FAF8F3` / `#1F211E` / `#783B1F` / `#9C9688` | Aço-noite `#0D1114` / `#161C22` / `#ECEFE9` / `#EAB36B` / `#55626E` | `Special Elite [NOVA]` / `Source Sans 3 [NOVA]` / `JetBrains Mono [NOVA]` | Cantoneiras metálicas, couro e costuras; divisória com mira | Caixa tática · Mira · **Chama/bala** · Escudo | Lanterna antiga e mapa rasgado (`tl`), bússola e tachas (`tr`), diário de campo e lápis (`bl`), amuleto, estaca e corda (`br`) | `p1`: caderno de campo com margens de couro/fita e croquis sutis; `extra`: linhas de caderno nos cantos |
| 15 | `wraith` | **Wraith / Véu & Ferro** *(ID existente)* | Prata enevoada `#EDF1F6` / `#F9FBFE` / `#1D2733` / `#355270` / `#9AB0C4` | Abismo estígio `#0A0F16` / `#121924` / `#E9F0F7` / `#B6D8EB` / `#455C74` | `EB Garamond [NOVA]` / `Inter [JÁ]` / `IBM Plex Mono [NOVA]` | Correntes de prata e pedra tumular; divisória com elos | Elo/quadrado · Chama pálida · **Âncora/moeda** · Véu | Correntes de ferro e névoa (`tl`), corvo espectral e grade (`tr`), lanterna estígia (`bl`), âncora, chaves e rosas murchas (`br`) | `p1`: portões tumulares, correntes e névoa fria nas bordas; `extra`: elos sutis nas quinas |
| 16 | `demon` | **Demônio / Ouro Queimado** *(ID existente)* | Pergaminho âmbar `#F5EEE6` / `#FDF9F4` / `#2A1C16` / `#9A451C` / `#BFA18C` | Grafite-obsidiana `#100C0A` / `#1A1411` / `#F6EDE4` / `#F5A962` / `#D4964C` | `Cinzel [JÁ]` / `Crimson Pro [NOVA]` / `JetBrains Mono [NOVA]` | Engrenagens, sigilos geométricos e selos partidos; linha dupla de cobre | Losango biselado · Brasa · **Engrenagem/chama** · Asa partida | Pena queimada e sigilo (`tl`), engrenagens de latão (`tr`), brasas e colunas (`bl`), selo de bronze rachado (`br`) | `p1`: anéis geométricos dourados e filamentos de cobre nas bordas; `extra`: cantos mecânicos finos |
| 17 | `victorian` | **Victorian Age / Gás & Veludo** *(novo)* | Papel creme-sépia `#F4EFE5` / `#FDFBF5` / `#27211A` / `#3D5245` / `#B09B72` | Verde-garrafa-londrino `#0D1411` / `#17221D` / `#F2ECE0` / `#DFC07A` / `#5F705D` | `Playfair Display [NOVA]` / `Libre Baskerville [NOVA]` / `Cinzel tabular [JÁ]` | Ornamentação vitoriana de ferro e latão; linha com arabesco | Oval de camafeu · Relógio · **Chama a gás** · Brasão | Lampião a gás em névoa (`tl`), engrenagem de relógio de bolso (`tr`), silhueta de chapéu/cartola e bengala (`bl`), arabesco de ferro e rosas secas (`br`) | `p1`: bordas de renda metálica vitoriana e lampiões nas quinas; `extra`: cantoneiras finas sépia |
| 18 | `darkages` | **Dark Ages / Iluminura & Cera** *(novo)* | Velino medieval `#F3EBD8` / `#FBF7EC` / `#2A1E14` / `#7C241E` / `#B49456` | Mosteiro-noite `#140F0B` / `#211912` / `#F5ECD8` / `#E2BA64` / `#8C6834` | `EB Garamond [NOVA]` / `Crimson Pro [NOVA]` / `Cinzel tabular [JÁ]` | Iluminura dourada, carmesim e azul-ultramarino; linha ornamental medieval | Brasão quadrado · Cruz/flor · **Selo de cera** · Estrela | Ramo de iluminura em ouro e folha (`tl`), coruja e pergaminho enrolado (`tr`), pena de ganso e tinteiro (`bl`), selo de cera carmesim e fitas (`br`) | `p1`: moldura de manuscrito iluminado medieval rica nas 4 bordas; `extra`: filete de tinta e ouro |
| 19 | `noir` | **Noir / Investigação** *(novo)* | Papel jornal `#ECEAE4` / `#FBFBF9` / `#1A1A1A` / `#9E2A2B` / `#8A8880` | Sépia-asfalto `#0F0F10` / `#1B1B1D` / `#F0EFEA` / `#E0B45A` / `#6E6C64` | `Playfair Display [NOVA]` / `IBM Plex Sans [NOVA]` / `IBM Plex Mono [NOVA]` | Sombras de persiana, moldura foto P&B e fita de arquivo; linha reta fina | Caixa de jornal · Diamante · **Marca de tinta** · Lupa | Luminária de mesa e fumaça (`tl`), chapéu fedora na sombra (`tr`), lupa e recorte vazio (`bl`), fita de filme/persiana e chuva (`br`) | `p1`: borda fotográfica escura/chuvosa suave e cantos de álbum; `extra`: bordas limpas estilo arquivo |

### 4.3 Compatibilidade dos 8 IDs existentes extras (`lib/themePalette.ts`)
Para **zero quebra** com preferências salvas (`localStorage`) e fichas antigas, os 8 temas abaixo permanecem registrados em `THEME_REGISTRY` sob o grupo **"Linhas Clássicas & Crônicas Extras"** (podendo evoluir visualmente na Onda 3B ou compartilhar famílias de arte/fontes):
- `geist` (*Crepúsculo Funerário* — jade & latão funerário; compartilha tipografia de `wraith`)
- `promethean` (*Forja Alquímica* — bronze & aço rebitado; compartilha tipografia de `demon`)
- `mummy` (*Areias Eternas* — arenito & lápis-lazúli; `Cinzel` + `Lora`)
- `beast` (*Fome Primordial* — terracota & obsidiana; compartilha `IM Fell English SC`)
- `deviant` (*Fratura Urbana* — ciano glacial & ácido; compartilha `Syne`/`Space Mono`)
- `exalted` (*Alvorada Dourada* — marfim solar & orichalcum; `Cinzel Decorative`)
- `orient` (*Lótus Carmesim* — papel de arroz, sumi & laca; `Cormorant Garamond`)
- `streetfighter` (*Arena Urbana* — aço escovado & divisas; `Orbitron`/`Space Grotesk`)

> **Sub-variante Tecnocracia em `mage`:** em vez de inflar mais um slot de assets A4 pesado, `mage` ganha uma variação leve opcional (`data-mage-variant="tecnocracia"`) com acento ciano/aço e `Orbitron` + `IBM Plex Mono` no app e no PDF.

---

## 5. Artes de Conteúdo Futuras (além dos temas — padrão `Forja-2024`)

Inspirado nas **249 artes de conteúdo** do `Forja-2024` (`src/assets/classes`, `subclasses`, `backgrounds`, `species`, `schools`), planejar na **Onda 4** pacotes leves WebP (`128×128` ou `256×256`, fundo transparente ou card quadrado, **zero texto**):
1. **Selos/brasões de Clãs (V5/V20/Dark Ages):** símbolos icônicos estilizados em ouro/carmesim/ferro (Ventrue, Toreador, Tremere, Lasombra, Nosferatu, Malkaviano, Brujah, Gangrel, Banu Haqim, Hecata, Ministério, Ravnos, Tzimisce, Caitiff, Sangue-Fraco).
2. **Glifos de Tribos e Augúrios (Lobisomem W5/W20/Forsaken):** silhuetas tribais em prata lunar e musgo + 5 fases da lua (Ragabash → Ahroun).
3. **Símbolos de Tradições, Convenções e Esferas (Mago M20/Ascensão/Awakening):** emblemas herméticos/geométricos dourados e astrais.
4. **Emblemas de Cortes e Kiths (Changeling):** máscaras e motivos sazonais (Primavera, Verão, Outono, Inverno).
5. **Molduras de retrato temáticas (`portrait-frame.webp`):** borda oval/retangular transparente para envolver a foto do personagem (`oCharacter.portraitUrl`) em `CharacterSheet.tsx` e no PDF.
6. **Selos de cera e carimbos (`wax-seal-*.webp`):** selos neutros sem texto para Camarilla, Sabá, Anarquistas, Inquisição e Cartas de Crônica.

---

## 6. Prompts Prontos — Temas Flagships (Zero Texto)

### 6.1 Template Universal — Página 1 A4 (3:4)
> Use este prompt primeiro. Depois recorte os 4 cantos transparentes da própria imagem gerada!

```text
A printable A4 dark-horror TTRPG character sheet border background illustration in rich, detailed hand-painted [ESTILO: watercolor / ink wash / illuminated gouache] style.
Theme: [NOME E PALETA DO TEMA].

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (from 12% to 88% width and 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale smooth [TIPO DE PAPEL: aged bone parchment / alabaster marble paper / cream manila dossier / cold rag paper] with NO boxes, NO lines, NO text, NO letters, NO numbers, NO watermarks, NO logos, NO symbols inside the center.
- ALL illustrations must stay strictly inside the OUTER BORDER margins (outer 10% edge) so nothing ever gets covered by character sheet stats or text.
- Upper-left corner: [ELEMENTO TL].
- Upper-right corner: [ELEMENTO TR].
- Bottom-left corner: [ELEMENTO BL].
- Bottom-right corner: [ELEMENTO BR].
- Clean crisp painted edges against the pale paper background so each corner can be cleanly cut out as a transparent sticker.
- ZERO text, ZERO typography, ZERO readable runes, ZERO logos anywhere in the image.
- High-craft editorial tabletop RPG book aesthetic, cohesive lighting and restrained saturation.
```

### 6.2 Template Universal — Página Extra A4 (leve/ampla, 3:4)
```text
A printable A4 minimal matching border frame background for continuation pages (powers, rituals, notes, backstory) of a dark-horror TTRPG character sheet, matching the palette and paper texture of [TEMA].

CRITICAL COMPOSITION RULES:
- 90% of the page (from 6% to 94% width and 7% to 91% height) MUST be completely EMPTY, flat, smooth very pale [TIPO DE PAPEL].
- Ultra-light delicate [ESTILO DE BORDA: thin wrought iron filigree / fine botanical twigs / subtle golden hairlines / stamped dossier corners] strictly within the outer 5% margin only.
- ZERO characters, ZERO large objects, ZERO text, ZERO letters, ZERO numbers, ZERO watermarks.
```

### 6.3 Template Universal — Brasão / Escudo Central (`crest.webp`, 1:1)
```text
A single isolated ornate empty [TIPO: Victorian wrought-iron shield / gilded wax seal / carved wooden moon shield / brass astrolabe medallion] for a TTRPG stat badge, hand-painted illustration style, centered on a pure flat solid white background.
Palette: [CORES].
The inner center face MUST be completely smooth, dark, calm, and EMPTY (no emblem, no text, no numbers, no letters) so crisp UI numbers can be rendered on top. Subtle rim highlights, clean outer silhouette for transparent cutout.
```

### 6.4 Prompts Específicos dos 5 Temas Flagships (+ 2 Bônus)

#### 1. `vampire` — Gótico-Punk / Vampiro
```text
A printable A4 dark-horror TTRPG character sheet border background illustration in rich hand-painted gothic watercolor and fine sepia ink style.
Theme: Gothic-Punk Vampire — bone-cream aged parchment, deep crimson wine, tarnished brass, and wrought iron.

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (12% to 88% width, 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale aged bone parchment with NO boxes, NO lines, NO text, NO letters, NO numbers, NO logos, NO symbols inside the center.
- ALL artwork strictly inside the outer 10% margins.
- Upper-left corner: slender wrought-iron gothic scrollwork with a tiny silhouette of a flying bat and pale crimson mist.
- Upper-right corner: delicate arched stone gargoyle corner motif framing a small muted blood-red crescent moon and wisps of night fog.
- Bottom-left corner: an antique brass candelabra with melted ivory wax candles and a tiny ink drip.
- Bottom-right corner: lush hand-painted dark crimson roses with thorny bramble vines creeping slightly along the bottom edge.
- Clean painted edges against the pale parchment (easy to cut out as 4 transparent corner stickers).
- ZERO text, ZERO typography, ZERO logos anywhere.
```

#### 2. `camarilla` — Camarilla / Mármore & Veludo
```text
A printable A4 aristocratic dark-horror TTRPG character sheet border background illustration in refined neoclassical watercolor and muted gold-leaf gouache style.
Theme: Aristocratic Vampire Court — pale alabaster marble paper, deep burgundy velvet, antique champagne gold, and fine charcoal shading.

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (12% to 88% width, 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale alabaster-ivory paper with subtle marble veining near the outer edges only. NO boxes, NO lines, NO text, NO letters, NO numbers, NO logos.
- ALL artwork strictly inside the outer 10% margins.
- Upper-left corner: draped deep burgundy velvet corner swag held by a gilded tassel and delicate gold acanthus scroll.
- Upper-right corner: small fluted marble Ionic capital fragment with a blank ornate Venetian masquerade half-mask resting beside gold filigree.
- Bottom-left corner: slender antique crystal chalice accented with a drop of deep ruby wine and gilded laurel sprigs.
- Bottom-right corner: blank embossed gold wax seal motif with silk burgundy ribbon tails and fine botanical gold leaves.
- Clean crisp outer edges for easy transparent cutout. ZERO text anywhere.
```

#### 3. `werewolf` — Lobisomem / Floresta & Garra
```text
A printable A4 dark-nature TTRPG character sheet border background illustration in atmospheric hand-painted watercolor and ink style (serious dark folklore tone, NOT cute cartoon).
Theme: Primal Forest Werewolf — pale misty sage-cream paper, deep pine moss green, bark umber, and cool lunar silver.

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (12% to 88% width, 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale misty cream-sage paper with NO boxes, NO lines, NO text, NO numbers, NO logos, NO symbols.
- ALL artwork strictly inside the outer 10% margins.
- Upper-left corner: gnarled ancient pine branch wrapped in dark moss with a delicate silver crescent moon hanging among needles.
- Upper-right corner: small watchful barn owl perched on mossy pine boughs with tiny floating forest fireflies.
- Bottom-left corner: fierce yet refined noble wolf head in profile emerging subtly from ferns, twisted roots, and forest lichen.
- Bottom-right corner: woodland wild mushrooms, curled fern fronds, weathered slate stone, and faint silver claw scratch marks tucked on the outer corner.
- Clean crisp watercolor edges for easy cutout as 4 transparent corner stickers. ZERO text anywhere.
```

#### 4. `mage` — Mago / Grimório Astral & Tecnocracia
```text
A printable A4 esoteric TTRPG character sheet border background illustration in luminous hand-painted watercolor, indigo ink, and antique gold leaf style.
Theme: Astral Grimoire Mage — pale lavender-ivory cotton paper, deep cosmic sapphire indigo, muted amethyst, and antique brushed gold.

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (12% to 88% width, 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale ivory-lavender paper with NO boxes, NO lines, NO text, NO letters, NO numbers, NO readable runes, NO astrological glyphs inside the center.
- ALL artwork strictly inside the outer 10% margins.
- Upper-left corner: delicate brass armillary sphere / astrolabe rings with tiny golden four-point star sparkles.
- Upper-right corner: small closed antique leather spellbook corner with brass clasps and an owl feather quill drifting into stardust.
- Bottom-left corner: wise mystical owl silhouetted gently against faint indigo watercolor nebula wash and curved brass compass arcs.
- Bottom-right corner: cluster of faceted clear quartz and amethyst crystals nestled with thin gold orbital rings and floating geometric shards.
- Clean watercolor edges against the pale paper for transparent cutout. ZERO text or readable letters anywhere.
```

#### 5. `inquisition` — Inquisição / Dossiê Confidencial
```text
A printable A4 investigative thriller TTRPG character sheet border background illustration in realistic vintage gouache and archival watercolor style.
Theme: Classified Hunter Dossier — pale warm manila-cream archival paper, muted olive drab, stamped rust-crimson ink accents, and brushed dark steel.

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (12% to 88% width, 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale cream-manila paper with NO boxes, NO lines, NO text, NO words, NO "CLASSIFIED" stamps, NO numbers, NO barcodes anywhere.
- ALL artwork strictly inside the outer 10% margins.
- Upper-left corner: realistic aged brass paperclip holding a narrow strip of frayed crimson ribbon and subtle punched binder hole rings along the far-left edge.
- Upper-right corner: subtle weathered red wax seal edge and small minimal metallic crosshair pin tucked at the outer margin.
- Bottom-left corner: vintage brass magnifying glass angled from the corner beside the blank white corner of an empty polaroid frame (completely blank inside).
- Bottom-right corner: coiled dark twine string, two worn brass thumbtacks, and subtle coffee-ring stain strictly along the outer bottom edge.
- Clean edges against the pale manila paper for transparent cutout. ABSOLUTELY ZERO text anywhere.
```

#### 6. *(Bônus)* `toreador` — Toreador / Art Nouveau
```text
A printable A4 dark-romantic TTRPG character sheet border background illustration in delicate Alphonse-Mucha-inspired Art Nouveau watercolor and muted rose-gold ink style.
Theme: Art Nouveau Muse — pale blush-ivory paper, muted wine rose, dusty plum, antique rose-gold, and sage leaves.
- Central 12%-88% width × 12%-85% height MUST be 100% EMPTY pale blush-ivory paper, ZERO text/numbers/logos.
- Outer corners: sinuous whiplash gold vines with blooming pale crimson roses (TL), delicate moths and white lilies (TR), folded silk lace fan and pearl strand (BL), antique lyre silhouette entangled with ivy (BR).
- Clean edges for easy transparent sticker cutout. ZERO text anywhere.
```

#### 7. *(Bônus)* `darkages` — Dark Ages / Iluminura & Cera
```text
A printable A4 medieval illuminated manuscript TTRPG character sheet border background illustration in authentic gothic gouache, ultramarine, vermilion, and antique gold-leaf watercolor style.
Theme: Dark Ages Illuminated Vellum — pale aged cream vellum, deep vermilion crimson, lapis blue, and burnished gold leaf.
- Central 12%-88% width × 12%–85% height MUST be 100% EMPTY flat pale cream vellum, ZERO text, ZERO Latin letters, ZERO numbers, ZERO drop-caps.
- Outer corners: curling golden acanthus leaf illumination (TL), small parchment scroll with silk cord and muted gold stars (TR), medieval goose quill and brass inkwell (BL), blank crimson wax seal with flowing gold-edged ribbon (BR).
- Clean edges for easy transparent cutout. ZERO text anywhere.
```

---

## 7. Plano de Execução em Ondas (Onda 0 → Onda 4)

### Onda 0 — Fundação Técnica (zero arte nova, destrava qualidade imediata)
- [x] Unificar paginação do PDF em `lib/characterPdf.ts`: helper `initPdfTheme` + `addThemedPage` (`WeakMap<jsPDF, PdfRenderCtx>`) substituiu todas as chamadas diretas a `doc.addPage()` nos 12 exportadores para que páginas extras **sempre** recebam `paintPdfPage(..., false)`.
- [x] Passar `themeId` opcional para os **11 exportadores clássicos** restantes (`exportV20Pdf`, `exportM20Pdf`, `exportSF20Pdf`, `exportOtherClassicPdf`, `exportOrientPdf`, `exportW2Pdf`, `exportWraithPdf`, `exportExpansionPdf`, `exportDarkMagePdf`, `exportExaltedPdf`, `exportC20Pdf`) e conectar `useTheme().resolved` nos 11 criadores correspondentes.
- [x] Substituir RGBs hard-coded em `pdfColumns` e `pdfTracks` pelos tokens derivados de `pdfThemeColors(themeId)` (`panelFill`, `line`, `primary`, `secondary`, `mixRgb`).
- [x] Adicionar **faixa protetora `roundedRect`** em `sheetFooter` quando houver tema ilustrado/arte de fundo no PDF.
- [x] Corrigir `index.css` para usar `font-family: var(--title-font)` em vez de `Cinzel` hard-coded e preparar `--body-font` e `--num-font` em `lib/themePalette.ts` e `index.css`.
- [x] Corrigir `.ww-home-hero` envolvendo-o em `.ww-home-hero-wrap.theme-frame-host` em `StartScreen.tsx` para não cortar os stickers negativos da hero.
- [x] Remover a moldura dupla redundante quando o tema já usa `frame-card` 9-slice (`vampire` e `werewolf`).
- [x] Definir regra anti-duplicação de stickers aninhados (`.theme-frame-host .theme-frame-host > .theme-sticker { display: none; }`).
- [x] Remover os 4 `.webp` de sticker Pillow órfãos em `public/themes/{vampire,werewolf}/` (96 arquivos restantes em `public/themes/`). A arte finalizada órfã `src/assets/images/gothic_background_1782838973165.jpg` (não entra em `dist/` nem no APK por não ser importada) foi **preservada** como candidata para otimização WebP na Onda 2.

### Onda 1 — Tipografia Offline & Contadores Temáticos
- [x] Instalar `@fontsource` OFL selecionadas (`cormorant-garamond`, `playfair-display`, `crimson-pro`, `lora`, `special-elite`, `ibm-plex-sans`, `ibm-plex-mono`, `im-fell-english-sc`), importando apenas os pesos `latin` necessários em `index.tsx`.
- [x] Validar cobertura Latin-1 / PT-BR (`unicode-range` de `U+A0–FF`, travessão, bullets e dígitos) nas 8 novas fontes e configurar a tríade `titleFont`/`bodyFont`/`numFont` nos 16 temas em `lib/themePalette.ts`.
- [x] Conectar o formato de contador/bolinha por tema (`data-marker`: `dot`, `blood`, `claw`, `diamond`, `hex`, `box`, `seal`) via `.theme-dot` na ficha principal V5/W5 (`CharacterSheet.tsx`) e alinhar `.classic-markers` (`index.css`).
- [ ] Avaliar suporte a fonte de título opcional no PDF (mantendo `DejaVuSans.ttf` como padrão seguro).

### Onda 2 — 5 Temas Flagships (Artes Pintadas Reais)
1. **`vampire`** *(Gótico-Punk)*
2. **`camarilla`** *(Mármore & Veludo)*
3. **`werewolf`** *(Floresta & Garra)*
4. **`mage`** *(Grimório Astral + variante CSS Tecnocracia)*
5. **`inquisition`** *(Dossiê Confidencial)*

Para cada tema:
- [ ] Gerar `pdf-p1.jpg` primeiro → aprovar centro vazio + zero texto.
- [ ] Recortar `corner-tl/tr/bl/br.webp` (RGBA transparente, ≤ `40 KB` cada) + `page-bg.webp` (≤ `60 KB`) + `pdf-extra.jpg` (≤ `140 KB`).
- [ ] Opcional: `crest.webp` vazio para `ThemeShieldBadge`.
- [ ] Testar Modo Claro **e** Modo Escuro em desktop (`1280px`) e celular (`390×844`) + exportar PDF real multi-página.

### Onda 3 — Expansão para o Catálogo Completo (20 Temas)
Lotes recomendados (2–3 temas por PR/commit):
- **Lote 3A (Clãs de Vampiro):** `tremere`, `lasombra`, `toreador`
- **Lote 3B (Seitas & Loucura):** `sabbat`, `anarch`, `malkavian`, `nosferatu`
- **Lote 3C (Outras Linhas):** `changeling`, `hunter`, `wraith`, `demon`
- **Lote 3D (Eras & Atmosferas):** `victorian`, `darkages`, `noir`
- **Lote 3E (Opcional — 8 temas legados extras):** atualizar progressivamente `geist`, `promethean`, `mummy`, `beast`, `deviant`, `exalted`, `orient`, `streetfighter` (mantendo compatibilidade total desde o dia 1).

### Onda 4 — Artes de Conteúdo & Polimento Final
- [ ] Brasões/selos de Clãs (V5/V20/DA), Tribos/Augúrios (Garou), Tradições/Esferas (Mago), Cortes (Changeling).
- [ ] Molduras de retrato temáticas (`portrait-frame.webp`) no app e no PDF.
- [ ] Auditoria final de peso do bundle (`dist/` e APK), contraste WCAG AA e performance de rolagem no Android real.

---

## 8. Checklist de Verificação e Comandos Reais do Projeto

Execute sempre ao concluir cada Onda ou Lote:

```bash
npm run lint
npm run build
npm test -- --workers=2
# Quando houver mudança visual/assets que afete Android:
npm run cap:sync
```

Specs Playwright prioritários para conferir:
- `tests/themes_and_story.spec.ts` (atualizar a asserção `toBe(16)` quando o catálogo crescer!)
- `tests/responsive_layout.spec.ts` (zero overflow em `320px`, `390px`, `768px`, `1280px`)
- `tests/play_sheet_pdf.spec.ts` (download real de PDF, acentuação PT-BR, integridade)

Checklist obrigatório antes de aprovar cada tema:
- [ ] `limpo` continua sendo o tema padrão, minimalista e sem ornamentos.
- [ ] ZERO texto, números, letras ou logos dentro de qualquer imagem gerada.
- [ ] Miolo do PDF A4 100% liso e livre de ilustrações atrás dos dados.
- [ ] Todas as páginas extras do PDF recebem `pdf-extra.jpg` (nenhuma página branca acidental).
- [ ] Faixa do rodapé legível sobre qualquer arte de borda (`Página X / Y`).
- [ ] 4 cantos transparentes com `pointer-events: none`, sem duplicar e sem ser cortados por `overflow: hidden`.
- [ ] Contraste validado no **Modo Claro** (elegante!) e no **Modo Escuro** (matizado na cor do tema).
- [ ] Peso do tema dentro do orçamento (`≤ 600 KB`/tema no total).
- [ ] Acentos PT-BR verificados nas fontes escolhidas (`ÁÉÍÓÚ ÂÊÔ ÃÕ Ç`).
- [ ] `pdftotext` conferido em PDF real exportado + inspeção visual de todas as páginas geradas.
- [ ] Workflows `.github/workflows/web-validation.yml` e `.github/workflows/android-apk.yml` verdes.
