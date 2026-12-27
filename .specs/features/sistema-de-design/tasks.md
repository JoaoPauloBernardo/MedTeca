# Sistema de design Tasks

## Execution Protocol (MANDATORY -- do not skip)

Implement these tasks with the `tlc-spec-driven` skill: **activate it by name and follow its Execute flow and Critical Rules.** Do not search for skill files by filesystem path. The skill is the source of truth for the full flow (per-task cycle, sub-agent delegation, the walk, check_proofs, the Verifier and the screens sub-agent).

**If the skill cannot be activated, STOP and tell the user - do not proceed without it.**

Regras do projeto que valem junto (D-034, seção 6.C):

- Cada fase vira um pull request, numa branch própria a partir da `main` atualizada. Ao abrir o pull request, o Claude para e espera a revisão e o merge do usuário antes de começar a fase seguinte. A spec, as capturas e este arquivo entram no pull request da fase 1.
- Lockfiles e arquivos gerados entram em commits separados e marcados (6.C.7).
- Antes de apresentar cada pull request: revisão por outra sessão do Claude, sem o contexto de quem escreveu (6.C.5), e explicação técnica com os 7 itens (6.C.6).
- Dependências novas: só `react-aria-components` e os pacotes `@fontsource-variable/literata` e `@fontsource-variable/figtree`, na versão que a espera de 7 dias do pnpm aceitar. Qualquer outra (inclusive `@testing-library/user-event`), liberação de script de instalação (6.E.3) ou exceção à espera é perguntada ao usuário antes.
- Um par de contraste que não passar no teste, ou um estado que não der para reproduzir como a captura, é um desvio da fonte: volta ao usuário com a recomendação, antes de mudar o token ou o desenho.

---

**Design**: none - Design pulado: as escolhas de estrutura estão nas Assumptions da spec e na seção "Estrutura" abaixo
**Status**: Approved
**Approved**: 2026-12-12 - user: "Aprovo"
**Build**: `docker compose run --rm dev scripts/portoes-frontend.sh`
**Run frontend**: `docker compose run --rm dev sh -c "cd frontend && pnpm exec vitest run --reporter=verbose"`
**Run e2e**: `docker compose up -d --wait db api web && docker compose --profile e2e run --rm e2e`

---

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `frontend/src/estilos/tokens.css` | Cores em `light-dark(claro, escuro)`, com o modo escolhido pelo `color-scheme` da raiz, que `data-aparencia` fixa, tipografia, espaço, cantos, alvo de toque e movimento, como propriedades CSS |
| `frontend/src/estilos/base.css` | Fontes, papel e tinta no `body`, anel de foco, papéis tipográficos (classes `.t-figura`, `.t-titulo`, `.t-secao`, `.t-leitura`, `.t-interface`, `.t-apoio`, `.t-nota`) e a regra de movimento reduzido |
| `frontend/src/estilos/contraste.ts` | Conversão de oklch para sRGB, mistura em oklab e razão de contraste da WCAG; usado pelos testes |
| `frontend/src/componentes/<Nome>/` | `<Nome>.tsx`, `<Nome>.module.css` e `<Nome>.test.tsx` de cada componente, sobre React Aria Components |
| `frontend/demonstracao.html` e `frontend/src/demonstracao/` | Página de demonstração, entrada própria do Vite; o build só usa `index.html`, então ela fica fora da saída |
| `frontend/public/icone.svg` | Ícone da aba do navegador |
| `frontend/e2e/*.spec.ts` | Testes de ponta a ponta, nos três perfis |

Estados que a captura desenha parados (mouse por cima, foco, pressionado) aparecem na demonstração pelo atributo `data-estado="hover"`, `"foco"` ou `"pressionado"`, que o CSS de cada componente trata igual ao estado real que o React Aria marca (`data-hovered`, `data-focus-visible`, `data-pressed`). Só a demonstração usa esse atributo.

---

## Test Coverage Matrix

> Generated from codebase, project guidelines and spec - confirm before Execute. Guidelines found: D-026 (`docs/decisions.md`), seção 6.D (`docs/seguranca-e-privacidade.md`), `frontend/vite.config.ts` (Vitest com jsdom), `frontend/playwright.config.ts` (Chromium, WebKit iPhone e WebKit iPad). Amostras: `frontend/src/SituacaoDoServidor.test.tsx`, `frontend/e2e/pagina-inicial.spec.ts`.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
| --- | --- | --- | --- | --- |
| Tokens e contraste (CSS lido como texto) | unit (Vitest) | Cada valor da spec; cada par da tabela "Pares de contraste" nos dois modos; a conversão de cor conferida contra valores conhecidos | `frontend/src/estilos/*.test.ts` | Run frontend |
| Componentes React | unit (Vitest e Testing Library) | Cada critério de comportamento: acionar, desabilitado, carregando, ligar e desligar, erro, anúncio | `frontend/src/componentes/**/*.test.tsx` | Run frontend |
| Pacotes e build | unit (Vitest, ambiente node) | SD-11 e SD-38 | `frontend/src/**/*.test.ts` | Run frontend |
| Página inicial e demonstração no navegador | e2e (Playwright e axe-core) | Cada critério visual, de teclado, de toque e de acessibilidade, nos perfis que o critério pede | `frontend/e2e/*.spec.ts` | Run e2e |
| Visual contra as capturas | picture (`captures/*.running.png`) | Cada captura, julgada pelo sub-agente de telas | `.specs/features/sistema-de-design/captures/` | walk |
| Dependências sem critério próprio | none | Só o portão | - | Gate |

## Gate Check Commands

> Generated from codebase - confirm before Execute.

| Gate Level | When to Use | Command |
| --- | --- | --- |
| frontend | Tarefas com testes do Vitest ou só configuração | `docker compose run --rm dev scripts/portoes-frontend.sh` |
| e2e | Tarefas com testes de ponta a ponta | `docker compose run --rm dev scripts/portoes-frontend.sh && docker compose up -d --wait db api web && docker compose --profile e2e run --rm e2e` |

---

## Execution Plan

Phases are ordered and run sequentially - each phase completes before the next begins, and tasks within a phase execute in order. Cada fase termina num pull request e numa parada para a revisão do usuário.

### Phase 1: Tokens, fontes, demonstração e identidade (pull request 1)

```
T1 -> T2 -> T3
T1 -> T4 -> T6 -> T7
T1 -> T5
T4 -> T8 -> T9
```

### Phase 2: Botões, campos e controles (pull request 2)

```
T10 -> T11 -> T12
T10 -> T13
T10 -> T14
T10 -> T15
T12 -> T16
T15 -> T17
T15 -> T18
```

### Phase 3: Avisos, estados de tela e provas no navegador (pull request 3)

```
T19 -> T20 -> T21 -> T22 -> T23
```

---

## Task Breakdown

### Phase 1 tasks

### T1: Dependências do sistema de design

**What**: `react-aria-components`, `@fontsource-variable/literata` e `@fontsource-variable/figtree` nas dependências do frontend, com o `pnpm-lock.yaml` num commit separado.
**Where**: `frontend/package.json`
**Depends on**: None
**Reuses**: política do `frontend/pnpm-workspace.yaml`
**Requirement**: SD-09

**Done when**:

- [x] `pnpm install --frozen-lockfile` passa no contêiner, sem liberar script de instalação (`allowBuilds` continua vazio; nenhum pacote novo tem preinstall, install ou postinstall)
- [x] As versões instaladas são as que a espera de 7 dias aceitou (em 2026-12-12: React Aria Components 1.23.0; Fontsource 5.3.0, porque a 5.3.1 tem menos de 7 dias)
- [x] Toda dependência nova, direta e indireta, tem licença da lista da seção 6.E.7 (React Aria e `@internationalized/*` Apache-2.0, fontes OFL-1.1); a lista conferida vai no pull request. Conferido: 14 pacotes novos. OFL-1.1: `@fontsource-variable/figtree` 5.3.0, `@fontsource-variable/literata` 5.3.0. Apache-2.0: `react-aria-components` 1.23.0, `react-aria` 3.54.0, `react-stately` 3.52.0, `@react-types/shared` 3.37.1, `@internationalized/date` 3.12.4, `@internationalized/number` 3.6.10, `@internationalized/string` 3.2.10, `@swc/helpers` 0.5.24. MIT: `aria-hidden` 1.2.6, `client-only` 0.0.1, `clsx` 2.1.1, `use-sync-external-store` 1.7.0. O `tslib` (0BSD) já estava no lockfile
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`

**Tests**: none - dependências, sem camada de teste na matriz
**Gate**: frontend
**Commit**: `build(frontend): adiciona React Aria Components e as fontes` e `build(frontend): atualiza o pnpm-lock.yaml`

---

### T2: Tokens

**What**: Arquivo de tokens com as cores da seção 2 de `docs/design-e-ux.md` (claro, escuro pelo aparelho e fixado por `data-aparencia`), a tipografia da seção 3 em rem, os espaços, os cantos, o alvo de 44 px e o movimento da seção 4; teste que lê o arquivo como texto e confere cada valor.
**Where**: `frontend/src/estilos/tokens.css`
**Depends on**: T1
**Reuses**: nomes e valores de `docs/design/sistema-de-design.html` (bloco "Tokens"), corrigidos para os números de `docs/design-e-ux.md` onde divergem (título de tela 1,75rem, título de seção 1,1875rem)
**Requirement**: SD-01, SD-06, SD-12, SD-14

**Done when**:

- [x] Testes `SD-01`, `SD-06`, `SD-12` e `SD-14` passam em `frontend/src/estilos/tokens.test.ts` (35 testes; cada cor é `light-dark(claro, escuro)`, e o `color-scheme` da raiz escolhe o modo)
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 9 para 44

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(estilos): cria os tokens do sistema de design`

---

### T3: Contraste calculado dos tokens

**What**: Funções que convertem oklch para sRGB, misturam duas cores em oklab e calculam a razão de contraste da WCAG; teste que confere a conversão contra valores conhecidos e cada par da tabela "Pares de contraste" da spec, nos dois modos, lendo os valores de `tokens.css`.
**Where**: `frontend/src/estilos/contraste.ts`
**Depends on**: T2
**Reuses**: fórmulas da CSS Color 4 (oklab, oklch) e a luminância relativa da WCAG 2.2
**Requirement**: SD-05

**Done when**:

- [x] Teste `SD-05: conversão` passa: `oklch(100% 0 0)` vira branco, `oklch(0% 0 0)` vira preto, branco sobre preto dá 21:1 e um valor de referência intermediário bate com a CSS Color 4 com erro abaixo de 0,5% (referências: vermelho `oklch(62.8% 0.2577 29.23)` e cinza `oklch(59.987% 0 0)`)
- [x] Teste `SD-05: todos os pares de contraste passam nos dois modos` passa, listando no erro cada par reprovado com a razão medida (os pares mais justos batem com o documento: foco no claro 4,24:1, "Med" sobre a capa 4,73:1, atenção no claro 5,44:1)
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 44 para 46

**Tests**: unit
**Gate**: frontend
**Commit**: `test(estilos): calcula o contraste de cada par de tokens`

---

### T4: Estilos base e fontes

**What**: `base.css` com as fontes do Fontsource (Literata e Figtree variáveis, `font-display: swap`, pilha de reserva com serifa e sem serifa), papel e tinta no `body`, anel de foco, papéis tipográficos e a regra de movimento reduzido, importado com os tokens em `src/main.tsx`; testes de ponta a ponta na página inicial.
**Where**: `frontend/src/estilos/base.css`
**Depends on**: T1
**Reuses**: `frontend/src/main.tsx`, `frontend/e2e/pagina-inicial.spec.ts`
**Requirement**: SD-02, SD-03, SD-04, SD-09, SD-10

**Done when**:

- [x] Testes `SD-02`, `SD-03`, `SD-04: claro sobre aparelho escuro`, `SD-04: escuro sobre aparelho claro`, `SD-09` e `SD-10` passam em `frontend/e2e/estilos-base.spec.ts`, nos três perfis
- [x] Os testes da fundação (FUND-01, FUND-14 a FUND-16) continuam passando
- [x] Gate check passes: o comando do portão e2e (Vitest 46; Playwright 30). Conferido também o build: o Lightning CSS troca o `light-dark()` por variáveis próprias e acompanha o `prefers-color-scheme` e o `data-aparencia`; a saída leva só os arquivos latinos das duas fontes
- [x] Test count: nenhum teste de ponta a ponta some (no silent deletions): 12 para 30

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(estilos): aplica as fontes e os estilos base`

---

### T5: Licença das fontes

**What**: Teste, no ambiente node do Vitest, que lê o `package.json` e o arquivo de licença de cada pacote de fonte instalado e confere a OFL-1.1.
**Where**: `frontend/src/estilos/fontes.test.ts`
**Depends on**: T1
**Reuses**: nada
**Requirement**: SD-11

**Done when**:

- [x] Testes `SD-11: literata` e `SD-11: figtree` passam (leem o `package.json` e o `LICENSE` do pacote instalado, resolvidos pelo Node)
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 46 para 48

**Tests**: unit
**Gate**: frontend
**Commit**: `test(estilos): confere a licença das fontes`

---

### T6: Página de demonstração com Cores e Tipografia

**What**: Página de demonstração (`frontend/demonstracao.html`, entrada `src/demonstracao/main.tsx` e componente `Demonstracao.tsx`) com as seções Cores (cada token com o nome e o papel) e Tipografia (os sete papéis, como na captura); testes de ponta a ponta dos papéis tipográficos.
**Where**: `frontend/src/demonstracao/Demonstracao.tsx`
**Depends on**: T4
**Reuses**: textos da seção Tipografia de `docs/design/sistema-de-design.html`, copiados letra por letra
**Requirement**: SD-06, SD-07, SD-08, SD-39

**Done when**:

- [x] Testes `SD-06: papéis tipográficos aplicados`, `SD-07` e `SD-08` passam em `frontend/e2e/demonstracao-tipografia.spec.ts` (o SD-07 põe a raiz em 200%, como a letra do aparelho em dobro)
- [x] A seção Tipografia fica como em `.specs/features/sistema-de-design/captures/tipografia-390-claro.png`, `tipografia-390-escuro.png`, `tipografia-1280-claro.png` e `tipografia-1280-escuro.png`, conferido no navegador. Duas diferenças vêm do documento, que vence a página de referência: a nota usa Figtree 500 (a referência usa 400), e a leitura quebra antes de "de" em 1280 px, porque a linha da referência tinha 71 caracteres e o SD-08 limita a 68. O `base.css` ganhou a entrelinha 1,55 do texto corrido e o `text-wrap` da referência, para as quebras baterem
- [x] Gate check passes: o comando do portão e2e (Vitest 48; Playwright 39)
- [x] Test count: nenhum teste de ponta a ponta some (no silent deletions): 30 para 39

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(demonstracao): cria a página com cores e tipografia`

---

### T7: Demonstração fora do build

**What**: Teste, no ambiente node do Vitest, que roda o build do Vite numa pasta temporária e confere que a saída não tem `demonstracao.html` nem o código da demonstração.
**Where**: `frontend/src/demonstracao/build.test.ts`
**Depends on**: T6
**Reuses**: `frontend/vite.config.ts`
**Requirement**: SD-38

**Done when**:

- [x] Teste `SD-38: o build não leva a demonstração` passa; ele também confere que a saída tem `index.html`, para não passar com um build vazio (roda o `build` do Vite com o `vite.config.ts` do projeto numa pasta temporária e procura o nome e os textos da demonstração em cada HTML, JS e CSS)
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 48 para 49

**Tests**: unit
**Gate**: frontend
**Commit**: `test(demonstracao): confere que o build deixa a demonstração de fora`

---

### T8: Nome escrito na página inicial

**What**: Título de nível 1 da página inicial com "Med" em Esmeralda e "Teca" na cor Teca, nome acessível "MedTeca", e a página com papel, tinta e fontes; testes de componente e de ponta a ponta, inclusive os da fundação no modo escuro.
**Where**: `frontend/src/PaginaInicial.tsx`
**Depends on**: T4
**Reuses**: `frontend/src/PaginaInicial.test.tsx`, `frontend/e2e/pagina-inicial.spec.ts`
**Requirement**: SD-45, SD-46, SD-48

**Done when**:

- [x] Teste `SD-45: título com nome acessível MedTeca` passa no Vitest
- [x] Testes `SD-45: cores do nome escrito`, `SD-46` e `SD-48: escuro: FUND-01`, `SD-48: escuro: FUND-14`, `SD-48: escuro: FUND-15` e `SD-48: escuro: FUND-16` passam nos três perfis (os testes da fundação viraram funções, chamadas com o título original e de novo com o aparelho no escuro; nenhuma asserção mudou)
- [x] O nome escrito fica como em `.specs/features/sistema-de-design/captures/nome-escrito-claro.png` e `nome-escrito-escuro.png`, conferido no navegador (mesmo tamanho, `clamp(2.6rem, 2rem + 2.4vw, 3.8rem)` da referência, e mesmas cores)
- [x] Gate check passes: o comando do portão e2e (Vitest 50; Playwright 63)
- [x] Test count: nenhum teste some (no silent deletions): Vitest 49 para 50, Playwright 39 para 63

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(inicio): mostra o nome escrito com a identidade Esmeralda`

---

### T9: Ícone da aba do navegador

**What**: `icone.svg` com a geometria da seção 1 de `docs/design-e-ux.md` (grade 120, canto 27, fio de borda, aro de raio 34 e traço 5, M em contorno da Literata 600 com 40 de corpo, fita de x 80 a 93 até y 23,5 com recorte em V até y 18), declarado no `index.html`; testes da geometria e da declaração.
**Where**: `frontend/public/icone.svg`
**Depends on**: T8
**Reuses**: símbolo `mono-fita` de `docs/design/identidade.html`
**Requirement**: SD-47

**Done when**:

- [x] Teste `SD-47: geometria do ícone` passa no Vitest (lê o SVG e confere canto, aro, fita e cores; confere que não há elemento `text`)
- [x] Teste `SD-47: a página declara o ícone da própria origem` passa nos três perfis
- [x] O ícone fica como em `.specs/features/sistema-de-design/captures/icone.png`, conferido no navegador em 128, 60 e 40 px. O contorno do M saiu do arquivo woff2 da Literata instalado (instância wght 600, opsz 40, com o gvar e o avar aplicados), por um script de rascunho fora do repositório só com módulos do Node; desenhado por cima da letra de verdade em corpo 40, coincide
- [x] Gate check passes: o comando do portão e2e (Vitest 51; Playwright 66)
- [x] Test count: nenhum teste some (no silent deletions): Vitest 50 para 51, Playwright 63 para 66

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(inicio): adiciona o ícone na aba do navegador`

---

### Phase 2 tasks

### T10: Ícones dos componentes

**What**: Componente `Icone` com os desenhos SVG das páginas de referência (marcador, marca de seleção, certo, alerta, informação, nuvem, livro), sempre decorativo: `aria-hidden` e fora da ordem do foco.
**Where**: `frontend/src/componentes/Icone/Icone.tsx`
**Depends on**: None
**Reuses**: símbolos `i-*` de `docs/design/sistema-de-design.html`
**Requirement**: SD-22, SD-26, SD-32

**Done when**:

- [x] Teste `Icone: decorativo e escondido do leitor de tela` passa para cada nome de ícone
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 51 para 58

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria os ícones`

---

### T11: Botão principal e secundário

**What**: Componente `Botao` sobre o `Button` do React Aria, com as variantes principal e secundário, desabilitado e carregando (indicador giratório, rótulo dado pela tela, estado ocupado anunciado, foco mantido).
**Where**: `frontend/src/componentes/Botao/Botao.tsx`
**Depends on**: T10
**Reuses**: estilos `.btn-primary` e `.btn-quiet` da página de referência, traduzidos para os tokens
**Requirement**: SD-17, SD-18, SD-19

**Done when**:

- [x] Testes `SD-17: clique aciona uma vez`, `SD-17: Enter aciona uma vez`, `SD-17: Espaço aciona uma vez`, `SD-18: carregando ignora acionamento`, `SD-18: carregando mantém o foco`, `SD-18: carregando anuncia ocupado` e `SD-19: desabilitado ignora clique e teclado` passam
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh` (Vitest 65)
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 58 para 65

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria o botão principal e o secundário`

---

### T12: Botão Marcar

**What**: Componente `BotaoMarcar` sobre o `ToggleButton` do React Aria, com o rótulo fixo "Marcar", `aria-pressed` e o ícone de fita preenchido na cor Fita quando marcado.
**Where**: `frontend/src/componentes/BotaoMarcar/BotaoMarcar.tsx`
**Depends on**: T11
**Reuses**: `Botao.module.css` (variante secundária) e `Icone`
**Requirement**: SD-21

**Done when**:

- [x] Testes `SD-21: alterna marcado e desmarcado` e `SD-21: rótulo continua Marcar` passam
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 65 para 67

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria o botão Marcar`

---

### T13: Campo de texto

**What**: Componente `CampoDeTexto` sobre o `TextField` do React Aria, com rótulo visível acima, texto de ajuda, mensagem de erro com ícone (dada pela tela) e desabilitado.
**Where**: `frontend/src/componentes/CampoDeTexto/CampoDeTexto.tsx`
**Depends on**: T10
**Reuses**: estilos `.field`, `.input` e `.field-error` da página de referência, traduzidos para os tokens
**Requirement**: SD-24, SD-27, SD-28

**Done when**:

- [x] Testes `SD-24: rótulo associado e visível`, `SD-24: ajuda ligada por aria-describedby`, `SD-27: erro marca aria-invalid e liga a mensagem` e `SD-28: campo desabilitado não aceita digitação` passam
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 67 para 71

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria o campo de texto`

---

### T14: Filtro

**What**: Componente `Filtro` sobre o `ToggleButton` do React Aria, com a marca de seleção só quando ligado, fundo em tinta quando ligado e desabilitado.
**Where**: `frontend/src/componentes/Filtro/Filtro.tsx`
**Depends on**: T10
**Reuses**: estilos `.chip` da página de referência e `Icone`
**Requirement**: SD-25, SD-28

**Done when**:

- [x] Testes `SD-25: alterna ligado e desligado` e `SD-28: filtro desabilitado ignora clique e teclado` passam
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 71 para 73

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria o filtro`

---

### T15: Controle segmentado

**What**: Componente `ControleSegmentado` sobre o `RadioGroup` do React Aria, com nome acessível de grupo (visível ou só para leitor de tela) e exatamente uma opção escolhida, com fundo esmeralda.
**Where**: `frontend/src/componentes/ControleSegmentado/ControleSegmentado.tsx`
**Depends on**: T10
**Reuses**: estilos `.seg` da página de referência
**Requirement**: SD-29

**Done when**:

- [x] Testes `SD-29: grupo com nome acessível` e `SD-29: exatamente uma opção escolhida` passam
- [x] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [x] Test count: a contagem do Vitest só cresce (no silent deletions): 73 para 75

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria o controle segmentado`

---

### T16: Seção Botões da demonstração

**What**: Seção Botões, com o principal, o secundário e o Marcar em cada estado da captura e os rótulos dela; testes de ponta a ponta do toque, do encolher e da fita.
**Where**: `frontend/src/demonstracao/SecaoBotoes.tsx`
**Depends on**: T12
**Reuses**: textos da seção Botões de `docs/design/sistema-de-design.html`, copiados letra por letra
**Requirement**: SD-16, SD-17, SD-20, SD-21, SD-22

**Done when**:

- [x] Testes `SD-17: toque no iPhone aciona uma vez`, `SD-20`, `SD-21: toque no iPhone alterna o Marcar` e `SD-22` passam em `frontend/e2e/demonstracao-botoes.spec.ts`
- [x] A seção fica como em `.specs/features/sistema-de-design/captures/botoes-390-claro.png`, `botoes-390-escuro.png`, `botoes-1280-claro.png` e `botoes-1280-escuro.png`, conferido no navegador (diferença de 1 a 4 px na altura e legendas em peso 500, que vêm dos tokens de Título de seção e de Nota)
- [x] Gate check passes: o comando do portão e2e (Vitest 75; Playwright 87)
- [x] Test count: nenhum teste de ponta a ponta some (no silent deletions): 72 para 87

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(demonstracao): mostra os botões em todos os estados`

---

### T17: Seção Campos e filtros da demonstração

**What**: Seção Campos e filtros, com o campo de texto, o filtro e o segmentado em cada estado da captura e os rótulos dela; testes de ponta a ponta da marca do filtro, do fundo do segmentado e da troca por toque e pelas setas.
**Where**: `frontend/src/demonstracao/SecaoCampos.tsx`
**Depends on**: T15
**Reuses**: textos da seção Campos e filtros de `docs/design/sistema-de-design.html`, copiados letra por letra
**Requirement**: SD-23, SD-26, SD-29, SD-30

**Done when**:

- [x] Testes `SD-26`, `SD-29: opção escolhida com fundo esmeralda`, `SD-30: setas movem a escolha` e `SD-30: toque move a escolha` passam em `frontend/e2e/demonstracao-campos.spec.ts`
- [x] A seção fica como em `.specs/features/sistema-de-design/captures/campos-390-claro.png`, `campos-390-escuro.png`, `campos-1280-claro.png` e `campos-1280-escuro.png`, conferido no navegador (diferença de até 7 px na posição vertical e legendas em peso 500, que vêm das entrelinhas e pesos dos tokens)
- [x] Gate check passes: o comando do portão e2e (Vitest 75; Playwright 105)
- [x] Test count: nenhum teste de ponta a ponta some (no silent deletions): 87 para 105

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(demonstracao): mostra campos, filtros e o segmentado`

---

### T18: Controle de aparência da demonstração

**What**: Controle Auto, Claro e Escuro no topo da demonstração, feito com o `ControleSegmentado`, que põe ou tira `data-aparencia` da raiz, sem guardar a escolha.
**Where**: `frontend/src/demonstracao/ControleDeAparencia.tsx`
**Depends on**: T15
**Reuses**: `ControleSegmentado`, mecanismo de `data-aparencia` do T2
**Requirement**: SD-04, SD-37

**Done when**:

- [x] Testes `SD-04: o controle Escuro fixa o escuro` e `SD-04: o controle Auto volta a seguir o aparelho` passam em `frontend/e2e/demonstracao-aparencia.spec.ts`
- [x] Gate check passes: o comando do portão e2e (Vitest 75; Playwright 114)
- [x] Test count: nenhum teste de ponta a ponta some (no silent deletions): 105 para 114

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(demonstracao): adiciona o controle de aparência`

---

### Phase 3 tasks

### T19: Aviso

**What**: Componente `Aviso` com os tipos informação, sucesso, erro e sem conexão, cada um com o ícone do tipo e o texto; informação, sucesso e sem conexão em `role="status"`, erro em `role="alert"`, com a ação "Tentar de novo" opcional; aparece em 220 ms.
**Where**: `frontend/src/componentes/Aviso/Aviso.tsx`
**Depends on**: None
**Reuses**: `Botao` (secundário), `Icone`, estilos `.notice` da página de referência
**Requirement**: SD-32, SD-33, SD-34, SD-35

**Done when**:

- [ ] Testes `SD-32: cada tipo tem ícone e texto`, `SD-33: informação, sucesso e sem conexão em role status`, `SD-33: o foco não muda`, `SD-34: erro em role alert`, `SD-34: o foco não muda` e `SD-35: Tentar de novo no aviso aciona uma vez` passam
- [ ] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [ ] Test count: a contagem do Vitest só cresce (no silent deletions)

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria o aviso`

---

### T20: Estados de tela

**What**: Componente `EstadoDeTela` com as variantes carregando (blocos de espera escondidos do leitor e texto de carregamento anunciado), vazia (ícone, mensagem e ação principal opcional) e com erro (ícone, mensagem e "Tentar de novo").
**Where**: `frontend/src/componentes/EstadoDeTela/EstadoDeTela.tsx`
**Depends on**: T19
**Reuses**: `Botao`, `Icone`, estilos `.panel` e `.skel` da página de referência
**Requirement**: SD-35, SD-36

**Done when**:

- [ ] Testes `SD-35: Tentar de novo na tela com erro aciona uma vez`, `SD-36: blocos escondidos do leitor` e `SD-36: texto de carregamento anunciado` passam
- [ ] Gate check passes: `docker compose run --rm dev scripts/portoes-frontend.sh`
- [ ] Test count: a contagem do Vitest só cresce (no silent deletions)

**Tests**: unit
**Gate**: frontend
**Commit**: `feat(componentes): cria os estados de tela`

---

### T21: Seção Avisos e estados de tela da demonstração

**What**: Seção Avisos e estados de tela, com os avisos e as três telas da captura e os textos dela; teste de ponta a ponta de que a demonstração tem todas as seções e o controle de aparência.
**Where**: `frontend/src/demonstracao/SecaoAvisos.tsx`
**Depends on**: T20
**Reuses**: textos da seção Avisos e estados de tela de `docs/design/sistema-de-design.html`, copiados letra por letra
**Requirement**: SD-31, SD-37

**Done when**:

- [ ] Teste `SD-37: a demonstração tem as cinco seções e o controle de aparência` passa em `frontend/e2e/demonstracao-avisos.spec.ts`
- [ ] A seção fica como em `.specs/features/sistema-de-design/captures/avisos-390-claro.png`, `avisos-390-escuro.png`, `avisos-1280-claro.png` e `avisos-1280-escuro.png`, conferido no navegador
- [ ] Gate check passes: o comando do portão e2e
- [ ] Test count: nenhum teste de ponta a ponta some (no silent deletions)

**Tests**: e2e
**Gate**: e2e
**Commit**: `feat(demonstracao): mostra os avisos e os estados de tela`

---

### T22: Acessibilidade da demonstração no navegador

**What**: Testes de ponta a ponta da demonstração inteira, nos três perfis e nos dois modos: axe-core com a mesma regra de barrar da FUND-16, anel de foco de cada controle (contínuo, pelo menos 2 px, cor Foco, 3:1 sobre o fundo ao redor) e área de toque de 44 por 44 px de cada controle.
**Where**: `frontend/e2e/demonstracao-acessibilidade.spec.ts`
**Depends on**: T21
**Reuses**: função `barra` e tags de `frontend/e2e/pagina-inicial.spec.ts`, movidas para um módulo compartilhado em `frontend/e2e/`; `contraste.ts` do T3
**Requirement**: SD-40, SD-41, SD-42

**Done when**:

- [ ] Testes `SD-40: claro`, `SD-40: escuro`, `SD-41` e `SD-42` passam nos três perfis; o SD-41 percorre todos os controles pela tecla Tab e falha se algum não receber foco
- [ ] Gate check passes: o comando do portão e2e
- [ ] Test count: nenhum teste de ponta a ponta some (no silent deletions)

**Tests**: e2e
**Gate**: e2e
**Commit**: `test(demonstracao): prova axe, foco e área de toque nos três perfis`

---

### T23: Layout e movimento da demonstração

**What**: Testes de ponta a ponta da demonstração: sem rolagem horizontal em 320 px e com a letra em 200% em 390 px, sem texto cortado em controle; sem sombra projetada; 120 ms e 220 ms aplicados com a curva dos tokens; tudo zerado com movimento reduzido, inclusive o encolher do botão, o indicador giratório e o brilho do carregamento.
**Where**: `frontend/e2e/demonstracao-layout.spec.ts`
**Depends on**: T22
**Reuses**: `frontend/e2e/demonstracao-acessibilidade.spec.ts` (lista de controles)
**Requirement**: SD-13, SD-14, SD-15, SD-43, SD-44

**Done when**:

- [ ] Testes `SD-13`, `SD-14: 120 ms nas cores do botão`, `SD-14: 220 ms no aviso`, `SD-15`, `SD-43` e `SD-44` passam nos três perfis
- [ ] Gate check passes: o comando do portão e2e
- [ ] Test count: nenhum teste de ponta a ponta some (no silent deletions)

**Tests**: e2e
**Gate**: e2e
**Commit**: `test(demonstracao): prova layout em 320 px, letra em 200% e movimento reduzido`

---

## Checks

**C1** - Cada cor da seção 2 de `docs/design-e-ux.md` está no arquivo de tokens com os valores oklch exatos do claro e do escuro (SD-01, P1 Tokens AC 1)
Proof: run frontend | ✓ SD-01

**C2** - Com o aparelho no escuro e sem `data-aparencia`, o papel da página é `oklch(17% 0.015 165)` e a tinta `oklch(94% 0.008 160)` (SD-02, P1 Tokens AC 2)
Proof: run e2e | ✓ [chromium] SD-02
Proof: run e2e | ✓ [webkit-iphone] SD-02

**C3** - Com o aparelho no claro e sem `data-aparencia`, o papel é `oklch(98.6% 0.006 160)` e a tinta `oklch(23% 0.02 165)` (SD-03, P1 Tokens AC 3)
Proof: run e2e | ✓ [chromium] SD-03
Proof: run e2e | ✓ [webkit-iphone] SD-03

**C4** - `data-aparencia` fixa o modo contra o aparelho, e o controle da demonstração liga e desliga isso (SD-04, P1 Tokens AC 4)
Proof: run e2e | ✓ [chromium] SD-04: claro sobre aparelho escuro
Proof: run e2e | ✓ [chromium] SD-04: escuro sobre aparelho claro
Proof: run e2e | ✓ [chromium] SD-04: o controle Escuro fixa o escuro
Proof: run e2e | ✓ [chromium] SD-04: o controle Auto volta a seguir o aparelho

**C5** - Todo par da tabela "Pares de contraste" passa no mínimo dele (4,5:1 ou 3:1), nos dois modos, inclusive os fundos de aviso misturados em oklab (SD-05, P1 Tokens AC 5)
Proof: run frontend | ✓ SD-05: conversão
Proof: run frontend | ✓ SD-05: todos os pares de contraste passam nos dois modos

**C6** - Os sete papéis tipográficos estão declarados em rem com a fonte, o peso e o tamanho da spec, e a demonstração os aplica (SD-06, P1 Tokens AC 6)
Proof: run frontend | ✓ SD-06
Proof: run e2e | ✓ [chromium] SD-06: papéis tipográficos aplicados

**C7** - Com a letra em 200%, o texto de leitura passa de 17 px para 34 px, e os títulos de nível 1 das duas páginas dobram (SD-07, P1 Tokens AC 7)
Proof: run e2e | ✓ [chromium] SD-07: com a letra em 200%, todo texto dobra
Proof: run e2e | ✓ [webkit-iphone] SD-07: com a letra em 200%, todo texto dobra
Proof: run e2e | ✓ [chromium] SD-07: com a letra em 200%, o nome escrito dobra

**C8** - O texto de leitura fica em cerca de 68 caracteres por linha, nenhuma acima de 75 (SD-08, P1 Tokens AC 8)
Proof: run e2e | ✓ [chromium] SD-08

**C9** - A Literata (latino e grego) e a Figtree carregam da própria origem, sem nenhum pedido a outra origem (SD-09, P1 Tokens AC 9)
Proof: run e2e | ✓ [chromium] SD-09: a Literata e a Figtree
Proof: run e2e | ✓ [webkit-iphone] SD-09: a Literata e a Figtree
Proof: run e2e | ✓ [chromium] SD-09: uma letra grega

**C10** - Com os arquivos das fontes bloqueados, o texto aparece na fonte de reserva, visível, e as fontes declaram `font-display: swap` (SD-10, P1 Tokens AC 10)
Proof: run e2e | ✓ [chromium] SD-10

**C11** - Cada pacote de fonte instalado declara OFL-1.1 e traz o arquivo da licença (SD-11, P1 Tokens AC 11)
Proof: run frontend | ✓ SD-11: literata
Proof: run frontend | ✓ SD-11: figtree

**C12** - Os espaços 4, 8, 12, 16, 24, 40 e 64 px e os cantos 8, 14, 6 px e redondo estão nos tokens (SD-12, P1 Tokens AC 12)
Proof: run frontend | ✓ SD-12

**C13** - Nenhum elemento da demonstração tem sombra projetada: toda sombra calculada é `none` ou interna sem desfoque (SD-13, P1 Tokens AC 13)
Proof: run e2e | ✓ [chromium] SD-13

**C14** - O movimento está nos tokens (120 ms, 220 ms, `cubic-bezier(0.16, 1, 0.3, 1)`), e o botão e o aviso usam esses valores (SD-14, P1 Tokens AC 14)
Proof: run frontend | ✓ SD-14
Proof: run e2e | ✓ [chromium] SD-14: 120 ms nas cores do botão
Proof: run e2e | ✓ [chromium] SD-14: 220 ms no aviso

**C15** - Com movimento reduzido, toda transição e animação dos componentes dura zero, inclusive o encolher do botão, o indicador giratório e o brilho do carregamento (SD-15, P1 Tokens AC 15)
Proof: run e2e | ✓ [chromium] SD-15
Proof: run e2e | ✓ [webkit-iphone] SD-15

**C16** - A seção Botões da demonstração é a das capturas, na largura e no modo de cada uma (SD-16, P1 Botões AC 1)
Proof: browser captures/botoes-390-claro.running.png
Proof: browser captures/botoes-390-escuro.running.png
Proof: browser captures/botoes-1280-claro.running.png
Proof: browser captures/botoes-1280-escuro.running.png

**C17** - Clique, Enter, Espaço e toque acionam um botão habilitado exatamente uma vez (SD-17, P1 Botões AC 2)
Proof: run frontend | ✓ SD-17: clique aciona uma vez
Proof: run frontend | ✓ SD-17: Enter aciona uma vez
Proof: run frontend | ✓ SD-17: Espaço aciona uma vez
Proof: run e2e | ✓ [webkit-iphone] SD-17: toque no iPhone aciona uma vez

**C18** - Carregando, o botão principal ignora acionamentos, mantém o foco e anuncia o estado ocupado (SD-18, P1 Botões AC 3)
Proof: run frontend | ✓ SD-18: carregando ignora acionamento
Proof: run frontend | ✓ SD-18: carregando mantém o foco
Proof: run frontend | ✓ SD-18: carregando anuncia ocupado
Proof: run frontend | ✓ SD-18: o indicador giratório aparece só carregando
Proof: run frontend | ✓ SD-18: carregando, o botão de envio padrão do formulário fica desabilitado

**C19** - Desabilitado, o botão ignora clique e teclado (SD-19, P1 Botões AC 4)
Proof: run frontend | ✓ SD-19: desabilitado ignora clique e teclado

**C20** - Pressionado, o botão fica com 98% do tamanho (SD-20, P1 Botões AC 5)
Proof: run e2e | ✓ [chromium] SD-20

**C21** - O Marcar alterna entre desmarcado e marcado com `aria-pressed`, por clique e por toque, e o rótulo continua "Marcar" (SD-21, P1 Botões AC 6)
Proof: run frontend | ✓ SD-21: alterna marcado e desmarcado
Proof: run frontend | ✓ SD-21: rótulo continua Marcar
Proof: run e2e | ✓ [webkit-iphone] SD-21: toque no iPhone alterna o Marcar

**C22** - Marcado, o Marcar tem o ícone de fita preenchido e a borda na cor Fita (SD-22, P1 Botões AC 7)
Proof: run e2e | ✓ [chromium] SD-22

**C23** - A seção Campos e filtros da demonstração é a das capturas, na largura e no modo de cada uma (SD-23, P1 Campos AC 1)
Proof: browser captures/campos-390-claro.running.png
Proof: browser captures/campos-390-escuro.running.png
Proof: browser captures/campos-1280-claro.running.png
Proof: browser captures/campos-1280-escuro.running.png

**C24** - O rótulo do campo é visível e associado, e a ajuda fica ligada por `aria-describedby` (SD-24, P1 Campos AC 2)
Proof: run frontend | ✓ SD-24: rótulo associado e visível
Proof: run frontend | ✓ SD-24: ajuda ligada por aria-describedby

**C25** - O filtro alterna entre desligado e ligado com `aria-pressed` (SD-25, P1 Campos AC 3)
Proof: run frontend | ✓ SD-25: alterna ligado e desligado

**C26** - Ligado, o filtro mostra a marca de seleção e o fundo em tinta; desligado, sem marca (SD-26, P1 Campos AC 4)
Proof: run e2e | ✓ [chromium] SD-26

**C27** - Com erro, o campo tem `aria-invalid="true"` e a mensagem, com ícone, fica abaixo e ligada por `aria-describedby` (SD-27, P1 Campos AC 5)
Proof: run frontend | ✓ SD-27: erro marca aria-invalid e liga a mensagem

**C28** - Campo e filtro desabilitados ignoram toque, clique e teclado (SD-28, P1 Campos AC 6)
Proof: run frontend | ✓ SD-28: campo desabilitado não aceita digitação
Proof: run frontend | ✓ SD-28: filtro desabilitado ignora clique e teclado

**C29** - O segmentado tem nome de grupo e exatamente uma opção escolhida, com fundo esmeralda (SD-29, P1 Campos AC 7)
Proof: run frontend | ✓ SD-29: grupo com nome acessível
Proof: run frontend | ✓ SD-29: exatamente uma opção escolhida
Proof: run e2e | ✓ [chromium] SD-29: opção escolhida com fundo esmeralda
Proof: run e2e | ✓ [chromium] SD-29: em alto contraste, a opção escolhida continua diferente das outras

**C30** - Toque e setas do teclado passam a escolha do segmentado para a opção tocada ou alcançada (SD-30, P1 Campos AC 8)
Proof: run e2e | ✓ [chromium] SD-30: setas movem a escolha
Proof: run e2e | ✓ [webkit-iphone] SD-30: toque move a escolha

**C31** - A seção Avisos e estados de tela da demonstração é a das capturas, na largura e no modo de cada uma (SD-31, P1 Avisos AC 1)
Proof: browser captures/avisos-390-claro.running.png
Proof: browser captures/avisos-390-escuro.running.png
Proof: browser captures/avisos-1280-claro.running.png
Proof: browser captures/avisos-1280-escuro.running.png

**C32** - Cada tipo de aviso tem o ícone do tipo e o texto (SD-32, P1 Avisos AC 2)
Proof: run frontend | ✓ SD-32: cada tipo tem ícone e texto

**C33** - Informação, sucesso e sem conexão aparecem em `role="status"`, sem mover o foco (SD-33, P1 Avisos AC 3)
Proof: run frontend | ✓ SD-33: informação, sucesso e sem conexão em role status
Proof: run frontend | ✓ SD-33: o foco não muda

**C34** - O aviso de erro aparece em `role="alert"`, sem mover o foco (SD-34, P1 Avisos AC 4)
Proof: run frontend | ✓ SD-34: erro em role alert
Proof: run frontend | ✓ SD-34: o foco não muda

**C35** - "Tentar de novo" aciona a ação de repetir uma vez, no aviso e na tela com erro (SD-35, P1 Avisos AC 5)
Proof: run frontend | ✓ SD-35: Tentar de novo no aviso aciona uma vez
Proof: run frontend | ✓ SD-35: Tentar de novo na tela com erro aciona uma vez

**C36** - Carregando, os blocos de espera ficam escondidos do leitor e o texto de carregamento é anunciado (SD-36, P1 Avisos AC 6)
Proof: run frontend | ✓ SD-36: blocos escondidos do leitor
Proof: run frontend | ✓ SD-36: texto de carregamento anunciado

**C37** - `/demonstracao.html` tem as seções Cores, Tipografia, Botões, Campos e filtros e Avisos e estados de tela e o controle Auto, Claro e Escuro (SD-37, P1 Demonstração AC 1)
Proof: run e2e | ✓ [chromium] SD-37: a demonstração tem as cinco seções e o controle de aparência

**C38** - O build de produção sai com `index.html` e sem a demonstração nem o código dela (SD-38, P1 Demonstração AC 2)
Proof: run frontend | ✓ SD-38: o build não leva a demonstração

**C39** - A seção Tipografia da demonstração é a das capturas, na largura e no modo de cada uma (SD-39, P1 Demonstração AC 3)
Proof: browser captures/tipografia-390-claro.running.png
Proof: browser captures/tipografia-390-escuro.running.png
Proof: browser captures/tipografia-1280-claro.running.png
Proof: browser captures/tipografia-1280-escuro.running.png

**C40** - O axe-core não acha violação da WCAG A e AA nem violação séria ou crítica das boas práticas na demonstração, nos três perfis e nos dois modos (SD-40, P1 Demonstração AC 4)
Proof: run e2e | ✓ [chromium] SD-40: claro
Proof: run e2e | ✓ [chromium] SD-40: escuro
Proof: run e2e | ✓ [webkit-iphone] SD-40: claro
Proof: run e2e | ✓ [webkit-iphone] SD-40: escuro
Proof: run e2e | ✓ [webkit-ipad] SD-40: claro
Proof: run e2e | ✓ [webkit-ipad] SD-40: escuro

**C41** - Cada controle da demonstração, ao receber o foco pelo Tab, tem contorno contínuo de pelo menos 2 px na cor Foco, com 3:1 sobre o fundo ao redor (SD-41, P1 Demonstração AC 5)
Proof: run e2e | ✓ [chromium] SD-41
Proof: run e2e | ✓ [webkit-ipad] SD-41

**C42** - Cada controle da demonstração tem área de toque de pelo menos 44 por 44 px, nos três perfis (SD-42, P1 Demonstração AC 6)
Proof: run e2e | ✓ [chromium] SD-42
Proof: run e2e | ✓ [webkit-iphone] SD-42
Proof: run e2e | ✓ [webkit-ipad] SD-42

**C43** - Em 320 px de largura, a demonstração não tem rolagem horizontal (SD-43, P1 Demonstração AC 7)
Proof: run e2e | ✓ [chromium] SD-43

**C44** - Com a letra em 200% em 390 px, a demonstração não tem rolagem horizontal e nenhum controle corta o texto (SD-44, P1 Demonstração AC 8)
Proof: run e2e | ✓ [chromium] SD-44
Proof: run e2e | ✓ [webkit-iphone] SD-44

**C45** - O título de nível 1 da página inicial é o nome escrito, com "Med" em Esmeralda e "Teca" na cor Teca, nome acessível "MedTeca", como nas capturas (SD-45, P1 Identidade AC 1)
Proof: run frontend | ✓ SD-45: título com nome acessível MedTeca
Proof: run e2e | ✓ [chromium] SD-45: cores do nome escrito
Proof: browser captures/nome-escrito-claro.running.png
Proof: browser captures/nome-escrito-escuro.running.png

**C46** - A página inicial tem o papel, a tinta e as fontes dos tokens, nos dois modos (SD-46, P1 Identidade AC 2)
Proof: run e2e | ✓ [chromium] SD-46

**C47** - A página declara como ícone o `/icone.svg` da própria origem, com a geometria aprovada e sem texto (SD-47, P1 Identidade AC 3)
Proof: run frontend | ✓ SD-47: geometria do ícone
Proof: run e2e | ✓ [chromium] SD-47: a página declara o ícone da própria origem
Proof: browser captures/icone.running.png

**C48** - No modo escuro, a página inicial continua passando em FUND-01 e FUND-14 a FUND-16, nos três perfis (SD-48, P1 Identidade AC 4)
Proof: run e2e | ✓ [chromium] SD-48: escuro: FUND-01
Proof: run e2e | ✓ [chromium] SD-48: escuro: FUND-14
Proof: run e2e | ✓ [chromium] SD-48: escuro: FUND-15
Proof: run e2e | ✓ [chromium] SD-48: escuro: FUND-16
Proof: run e2e | ✓ [webkit-iphone] SD-48: escuro: FUND-16
Proof: run e2e | ✓ [webkit-ipad] SD-48: escuro: FUND-16

---

## Handoff

The feature's live state, written as it happens - a compaction gives no warning.

**Settled mid-build:** none
**Dispatched:** batch worker 1 (fase 1, T1 a T9), na branch `feat/sistema-de-design-tokens`, a partir do commit da spec e das tarefas; returned (T1 a T9 em 65e980a); revisão independente da fase 1 feita, achados corrigidos em b7b6e6f; fase 1 na main (ef4f615). Batch worker 2 (fase 2, T10 a T18), na branch `feat/sistema-de-design-componentes`, a partir de ef4f615; returned (T10 a T18 em 72f7617); revisão independente da fase 2 feita, achados corrigidos no commit seguinte
**Walked:** none

---

## Phase Execution Map

```
Phase 1 -> Phase 2 -> Phase 3

Phase 1:  T1 -> T2 -> T3
          T1 -> T4 -> T6 -> T7
          T1 -> T5
          T4 -> T8 -> T9
Phase 2:  T10 -> T11 -> T12 -> T16
          T10 -> T13
          T10 -> T14
          T10 -> T15 -> T17
          T15 -> T18
Phase 3:  T19 -> T20 -> T21 -> T22 -> T23
```

Execution is strictly sequential - there is no intra-phase parallelism. A single agent (or batch worker) works one task at a time, in order: T1 a T9, depois T10 a T18, depois T19 a T23. Com 23 tarefas, a execução empacota três lotes (as três fases) e oferece sub-agentes antes de começar.

---

## Task Granularity Check

| Task | Scope | Status |
| --- | --- | --- |
| T1: Dependências | 1 manifesto (lockfile em commit próprio) | ✅ Granular |
| T2: Tokens | 1 arquivo CSS + teste | ✅ Granular |
| T3: Contraste | 1 módulo + teste | ✅ Granular |
| T4: Estilos base | 1 arquivo CSS + importação + teste e2e | ✅ Granular |
| T5: Licença das fontes | 1 teste | ✅ Granular |
| T6: Demonstração com Cores e Tipografia | 1 página (entrada, HTML e componente) + teste e2e | ⚠️ Coeso: a entrada e o HTML só existem para o componente |
| T7: Demonstração fora do build | 1 teste | ✅ Granular |
| T8: Nome escrito | 1 componente + testes | ✅ Granular |
| T9: Ícone | 1 SVG + 1 linha no `index.html` + testes | ✅ Granular |
| T10 a T15, T19, T20: componentes | 1 componente cada | ✅ Granular |
| T16, T17, T21: seções da demonstração | 1 seção cada | ✅ Granular |
| T18: Controle de aparência | 1 componente | ✅ Granular |
| T22, T23: provas no navegador | 1 arquivo de teste cada | ✅ Granular |

## Diagram-Definition Cross-Check

| Task | Depends On (task body) | Diagram Shows | Status |
| --- | --- | --- | --- |
| T1 | None | início da fase 1 | ✅ Match |
| T2 | T1 | T1 -> T2 | ✅ Match |
| T3 | T2 | T2 -> T3 | ✅ Match |
| T4 | T1 | T1 -> T4 | ✅ Match |
| T5 | T1 | T1 -> T5 | ✅ Match |
| T6 | T4 | T4 -> T6 | ✅ Match |
| T7 | T6 | T6 -> T7 | ✅ Match |
| T8 | T4 | T4 -> T8 | ✅ Match |
| T9 | T8 | T8 -> T9 | ✅ Match |
| T10 | None | início da fase 2 | ✅ Match |
| T11 | T10 | T10 -> T11 | ✅ Match |
| T12 | T11 | T11 -> T12 | ✅ Match |
| T13 | T10 | T10 -> T13 | ✅ Match |
| T14 | T10 | T10 -> T14 | ✅ Match |
| T15 | T10 | T10 -> T15 | ✅ Match |
| T16 | T12 | T12 -> T16 | ✅ Match |
| T17 | T15 | T15 -> T17 | ✅ Match |
| T18 | T15 | T15 -> T18 | ✅ Match |
| T19 | None | início da fase 3 | ✅ Match |
| T20 | T19 | T19 -> T20 | ✅ Match |
| T21 | T20 | T20 -> T21 | ✅ Match |
| T22 | T21 | T21 -> T22 | ✅ Match |
| T23 | T22 | T22 -> T23 | ✅ Match |

## Test Co-location Validation

| Task | Code Layer Created/Modified | Matrix Requires | Task Says | Status |
| --- | --- | --- | --- | --- |
| T1 | Dependências | none | none | ✅ OK |
| T2 | Tokens | unit | unit | ✅ OK |
| T3 | Tokens e contraste | unit | unit | ✅ OK |
| T4 | Página no navegador | e2e | e2e | ✅ OK |
| T5 | Pacotes e build | unit | unit | ✅ OK |
| T6 | Demonstração no navegador | e2e | e2e | ✅ OK |
| T7 | Pacotes e build | unit | unit | ✅ OK |
| T8 | Componente + página no navegador | e2e (o mais alto) | e2e | ✅ OK |
| T9 | Página no navegador | e2e | e2e | ✅ OK |
| T10 a T15 | Componentes React | unit | unit | ✅ OK |
| T16 a T18 | Demonstração no navegador | e2e | e2e | ✅ OK |
| T19, T20 | Componentes React | unit | unit | ✅ OK |
| T21 a T23 | Demonstração no navegador | e2e | e2e | ✅ OK |
