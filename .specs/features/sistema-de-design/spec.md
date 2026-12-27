# Sistema de design Specification

**Approved**: 2026-12-12 - user: "Aprovo"

## Problem Statement

A fundação deixou o MedTeca de pé, mas a página usa os estilos padrão do navegador. A identidade Esmeralda (D-028) e o sistema de design (D-029) estão aprovados só em documento e em páginas de referência. Antes de Contas, que traz as primeiras telas de verdade, o app precisa dos tokens, das fontes servidas pelo próprio servidor e dos componentes base sobre React Aria Components (D-006), com contraste, foco, toque e movimento provados por teste, para que cada tela nova nasça do sistema em vez de reinventá-lo.

## Goals

- [ ] Os tokens de cor, tipografia, espaço, forma e movimento de `docs/design-e-ux.md` existem no código, nos modos claro e escuro, e todo par de cor usado passa no contraste da WCAG 2.2 AA, provado por teste.
- [ ] Os componentes base (botão principal, secundário e Marcar, campo de texto, filtro, controle segmentado, avisos e estados de tela) funcionam por toque, teclado e leitor de tela e ficam iguais às capturas, em 390 px e em 1280 px, nos dois modos.
- [ ] A página de demonstração, só no desenvolvimento, passa no axe, no foco visível, no alvo de 44 px, no movimento reduzido e no texto em 200%, nos três perfis do Playwright.
- [ ] A página inicial provisória já tem a identidade: papel, fontes, nome escrito e ícone na aba do navegador.

## Out of Scope

| Item | Motivo |
| --- | --- |
| Alternativa, tesoura (riscar), procedência, resultado, gabarito que muda, histórico e retiradas, imagem na questão | Entram com Praticar (D-036, item 5), testados junto com as regras que os movem (TREINO, RISC, CONT). Resposta do usuário: "Base agora (Recomendado)". |
| Mapa do simulado e simulado pausado | Entram com o Simulado (D-036, item 7). |
| Aviso de atenção (tom de gabarito preliminar) | Só aparece no componente "Gabarito que muda", que entra com Praticar. |
| Casca de navegação: as 4 abas, o trilho e a barra lateral, as três faixas de largura e a biblioteca de rotas | Entram com Contas, junto com a primeira tela de verdade (o Início). Resposta do usuário: "Fica para Contas (Recomendado)". |
| Escolha da aparência na Conta (fixar claro ou escuro) e onde ela fica guardada | Funcionalidade Contas. Aqui entra só o mecanismo que a Conta vai usar (SD-04). |
| Detectar a queda da conexão (RNF-06) e guardar respostas sem conexão (RNF-07) | O componente de aviso traz a variante "sem conexão"; o comportamento entra com Praticar e com o Simulado. |
| Regra "um só botão principal por tela" | É regra de composição de tela: cada spec de tela a cumpre. Um componente não consegue prová-la. |
| Capa roxa, assinatura "Feito com amor" e demais elementos do Início | Entram com a tela de Início, em Contas. |
| Checagem manual com leitores de tela (NVDA, VoiceOver, TalkBack) | Fica na checagem manual antes de cada versão (D-026). Resposta do usuário: "Automático completo (Recomendado)". |
| Manifesto de PWA e ícones de instalação | A D-006 deixa o PWA como possibilidade, sem decisão. Aqui entra só o ícone da aba do navegador. |
| Storybook ou outro catálogo de componentes | Resposta do usuário: "Página só no desenvolvimento (Recomendado)". |

---

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Componentes desta funcionalidade | Só a base que várias telas usam: botão principal, botão secundário, Marcar, campo de texto, filtro, controle segmentado, avisos e estados de tela | Resposta do usuário: "Base agora (Recomendado)" (2026-12-12) | y |
| Casca de navegação | Fica para Contas | Resposta do usuário: "Fica para Contas (Recomendado)" (2026-12-12) | y |
| Páginas de `docs/design/` | Valem como captura obrigatória. As seções Tipografia, Botões, Campos e filtros e Avisos e estados de tela de `sistema-de-design.html`, em 390 px e em 1280 px, claro e escuro, e o nome escrito e o ícone de `identidade.html`, exportados para `captures/`. Onde a página divergir de `docs/design-e-ux.md`, vale o documento | Resposta do usuário: "Valem como captura (Recomendado)" (2026-12-12); a regra de que o documento vence já está em `docs/design-e-ux.md` | y |
| Onde ver os componentes | Página de demonstração em `frontend/demonstracao.html`, servida pelo servidor de desenvolvimento do Vite em `/demonstracao.html` e fora do build de produção | Resposta do usuário: "Página só no desenvolvimento (Recomendado)" (2026-12-12) | y |
| Provas de acessibilidade | Automáticas: contraste calculado dos tokens, axe nos dois modos e nos três perfis, foco visível, alvo de 44 px, movimento reduzido, 320 px e texto em 200%. Leitores de tela na checagem manual antes de cada versão | Resposta do usuário: "Automático completo (Recomendado)" (2026-12-12) | y |
| Origem das fontes | Pacotes `@fontsource-variable/literata` e `@fontsource-variable/figtree` (OFL-1.1, na lista da seção 6.E.7), instalados pelo pnpm com lockfile e espera de 7 dias; o Vite empacota os arquivos no app | Resposta do usuário: "Pacotes Fontsource (Recomendado)" (2026-12-12) | y |
| Identidade na página inicial provisória | Papel, fontes, nome escrito e ícone na aba do navegador | Resposta do usuário: "Sim, com ícone (Recomendado)" (2026-12-12) | y |
| Subconjunto das fontes | O subconjunto latino (`latin`), que cobre o português com acentos e cedilha, nas duas fontes, e o grego (`greek`) da Literata, para as letras gregas dos textos médicos (β-hCG, TNF-α). O arquivo grego só é baixado quando a página tem uma letra grega. A Figtree não tem grego nos pacotes; ali a letra grega cai na fonte de reserva | Resposta do usuário na revisão da fase 1: "Incluir o grego (Recomendado)" (2026-12-12) | y |
| Medida do texto de leitura | Cerca de 68 caracteres por linha, como diz `docs/design-e-ux.md`, seção 8: a coluna é uma largura (34em), não uma contagem de letras, então um texto comum fica perto de 68 e nenhuma linha passa de 75 | Resposta do usuário na revisão da fase 1: "Cerca de 68 (Recomendado)" (2026-12-12); antes a spec dizia "no máximo 68" | y |
| Biblioteca de componentes | `react-aria-components` (Apache-2.0), na versão mais nova publicada há mais de 7 dias. O encaixe de cada componente (Button, ToggleButton, TextField, RadioGroup) é conferido na implementação, como diz `docs/design-e-ux.md` | D-006 | n |
| Estilos | CSS puro: um arquivo global com os tokens e a base, e CSS Modules por componente, que o Vite já suporta, sem dependência nova | Sem Tailwind nem CSS-in-JS: menos dependências para revisar (P6-07) e os tokens viram propriedades CSS, como nas páginas de referência | n |
| Ícones | Os desenhos SVG das páginas de referência, que são do próprio projeto, viram componentes React; sem biblioteca de ícones | Os ícones já foram aprovados com as páginas; nenhuma dependência nova | n |
| M do ícone | Desenhado como contorno (path) a partir da letra M da Literata 600, porque um ícone de aba do navegador não carrega fonte. A geometria de `docs/design-e-ux.md`, seção 1, vale como está | A página de referência usa texto SVG, que no ícone da aba cairia numa fonte de reserva; a OFL permite derivar o desenho | n |
| Mecanismo de aparência | O app segue o aparelho; o atributo `data-aparencia="claro"` ou `"escuro"` na raiz fixa um modo. A demonstração tem o controle Auto, Claro e Escuro, sem guardar a escolha | Contas usa o mesmo atributo para a escolha da Conta | n |
| Movimento reduzido e o toque no botão | Com "reduzir movimento" ligado, o botão também deixa de encolher ao ser pressionado, e o indicador giratório e o brilho do carregamento param | `docs/design-e-ux.md` diz que "as transições somem"; encolher é movimento | n |
| Prova do contraste dos fundos de aviso | Os fundos dos avisos são misturas (10% do tom sobre o papel, em oklab, como na página de referência); o teste de contraste calcula essas misturas também | A mistura não é um token da tabela, mas é onde o texto fica | n |
| Textos da demonstração | Títulos de seção, rótulos dos estados e textos dos componentes copiados das capturas, letra por letra; os dados de exemplo (apelido, e-mail, números) são recriados, marcados como fictícios quando forem números | Regra das capturas da TLC; dados de teste fictícios e marcados (D-026) | n |

**Open questions:** none - all resolved or logged above.

### Implicit-requirement dimensions

| Dimension | Resolução |
| --- | --- |
| Input validation & bounds | N/A porque o campo de texto não valida nada sozinho: a regra e a mensagem vêm da tela que o usa (SD-27). |
| Failure / partial-failure states | SD-10 (fontes que não carregam). Os componentes de erro (SD-31, SD-34) mostram falhas das telas, mas não geram falhas próprias. |
| Idempotency / retry / duplicate handling | SD-18 (botão carregando não aceita novo acionamento). |
| Auth boundaries & rate limits | N/A porque não há conta nem chamada nova à API; a demonstração fica fora do build de produção (SD-37). |
| Concurrency / ordering | N/A porque os componentes não guardam estado compartilhado. |
| Data lifecycle / expiry | N/A porque nada é gravado: nem a aparência escolhida na demonstração (Assumptions). |
| Observability | N/A nesta funcionalidade: nenhum evento novo da D-032. |
| External-dependency failure | SD-09 e SD-10: as fontes vêm do próprio servidor e, se falharem, o texto aparece na fonte de reserva. |
| State-transition integrity | SD-17 a SD-19 (botão desabilitado e carregando), SD-21 e SD-25 (Marcar e filtro ligam e desligam), SD-29 (segmentado com uma escolha só). |

---

## User Stories

### P1: Tokens, fontes e estilos base ⭐ MVP

**User Story**: Como estudante, quero ler e usar o MedTeca com as cores, as fontes e o espaçamento aprovados, no modo claro ou escuro do meu aparelho, para estudar por horas com conforto.

**Why P1**: Tudo o mais é feito destes tokens.

**Acceptance Criteria**:

1. The system SHALL declarar, num único arquivo de tokens, cada cor da tabela da seção 2 de `docs/design-e-ux.md`, com o valor oklch exato do modo claro e do modo escuro. (SD-01; D-028, D-029)
2. WHILE o aparelho está no modo escuro e a raiz não tem `data-aparencia` the system SHALL aplicar os valores escuros de todas as cores. (SD-02; D-028)
3. WHILE o aparelho está no modo claro e a raiz não tem `data-aparencia` the system SHALL aplicar os valores claros de todas as cores. (SD-03; D-028)
4. WHILE a raiz tem `data-aparencia="claro"` ou `data-aparencia="escuro"` the system SHALL aplicar esse modo, seja qual for o modo do aparelho. (SD-04)
5. The system SHALL ter contraste de pelo menos 4,5:1, nos dois modos, em cada par de texto da tabela "Pares de contraste" abaixo, e de pelo menos 3:1 em cada par de borda, ícone ou indicador. (SD-05; RNF-01, WCAG 2.2 1.4.3 e 1.4.11)
6. The system SHALL declarar a tipografia da seção 3 de `docs/design-e-ux.md` em rem: número de destaque Literata 600 em 3,25rem com números tabulares; título de tela Literata 600 em 1,75rem; título de seção Literata 600 em 1,1875rem; leitura Literata 400 em 1,0625rem com entrelinha 1,6; interface Figtree 400 e 600 em 1rem; apoio Figtree 400 em 0,875rem; nota Figtree 500 em 0,8125rem. (SD-06; D-029)
7. WHEN a letra do aparelho está em 200% THEN the system SHALL dobrar o tamanho de todo texto (a leitura passa de 17 px para 34 px). (SD-07; WCAG 2.2 1.4.4)
8. The system SHALL limitar o texto de leitura a cerca de 68 caracteres por linha, sem nenhuma linha passar de 75. (SD-08; `docs/design-e-ux.md`, seção 8)
9. The system SHALL servir a Literata (latino e grego) e a Figtree (latino) pelo próprio servidor do app, a partir dos pacotes Fontsource fixados no lockfile, sem pedir nenhum recurso a outra origem. (SD-09; RNF-95, RNF-96)
10. IF os arquivos das fontes não carregam THEN the system SHALL mostrar o texto na fonte de reserva (serifa para a Literata, sem serifa para a Figtree), sem esconder o texto enquanto espera. (SD-10; RNF-95)
11. The system SHALL conferir, por teste, que cada pacote de fonte instalado declara a licença OFL-1.1 e traz o arquivo da licença. (SD-11; RNF-95, seção 6.E.7)
12. The system SHALL declarar os espaços 4, 8, 12, 16, 24, 40 e 64 px e os cantos de 8 px (controles), 14 px (painéis), 6 px (etiquetas) e redondos (barras) como tokens. (SD-12; `docs/design-e-ux.md`, seção 4)
13. The system SHALL não desenhar sombra projetada em nenhum componente: toda sombra calculada é `none` ou interna, sem desfoque. (SD-13; D-029)
14. The system SHALL declarar o movimento como tokens: 120 ms para cores e preenchimentos, 220 ms para aparecer e sumir, com a curva `cubic-bezier(0.16, 1, 0.3, 1)`. (SD-14; `docs/design-e-ux.md`, seção 4)
15. WHILE o aparelho pede movimento reduzido the system SHALL zerar a duração de toda transição e animação dos componentes, inclusive o encolher do botão pressionado, o indicador giratório e o brilho do carregamento. (SD-15; WCAG 2.2 2.3.3, `docs/design-e-ux.md`, seção 4)

**Pares de contraste** (SD-05; os mínimos são da WCAG 2.2 AA):

| Primeiro plano | Fundo | Mínimo |
| --- | --- | --- |
| Tinta | Papel, Superfície | 4,5:1 |
| Tinta secundária | Papel, Superfície | 4,5:1 |
| Esmeralda (texto "Med" e links) | Papel | 4,5:1 |
| Texto sobre a esmeralda | Esmeralda, Esmeralda toque | 4,5:1 |
| Acerto, Erro, Atenção | Papel | 4,5:1 |
| Texto sobre status | Acerto, Erro | 4,5:1 |
| Texto do destaque | Destaque | 4,5:1 |
| Teca | Papel | 4,5:1 |
| Papel (filtro ligado) | Tinta | 4,5:1 |
| Tinta | Fundo de cada aviso (10% do tom de informação, sucesso ou erro sobre o papel, em oklab) | 4,5:1 |
| Verde da capa, Casca de ovo | Capa | 4,5:1 |
| Foco | Papel, Superfície | 3:1 |
| Tinta secundária (borda do campo) | Papel | 3:1 |
| Fita (Marcar ligado) | Papel | 3:1 |
| Erro (borda do campo com erro) | Papel | 3:1 |

**Independent Test**: Rodar o teste de contraste dos tokens; abrir a demonstração com o aparelho no claro e no escuro, com a letra em 200% e com as fontes bloqueadas.

---

### P1: Botões ⭐ MVP

**User Story**: Como estudante, quero botões que respondam ao toque, ao mouse e ao teclado e que mostrem quando estão ocupados ou ligados, para saber sempre o que acontece quando aciono algo.

**Why P1**: Toda tela tem botões, e Contas começa por formulários com eles.

**Acceptance Criteria**:

1. WHEN o desenvolvedor abre a seção Botões da demonstração THEN the system SHALL mostrar o botão principal, o secundário e o Marcar em cada estado de `.specs/features/sistema-de-design/captures/botoes-390-claro.png`, `botoes-390-escuro.png`, `botoes-1280-claro.png` e `botoes-1280-escuro.png`, na largura e no modo de cada captura. (SD-16; D-029)
2. WHEN a pessoa toca, clica ou aperta Enter ou Espaço num botão habilitado THEN the system SHALL acionar a ação do botão uma vez. (SD-17; RNF-15, WCAG 2.2 2.1.1)
3. WHILE o botão principal está carregando the system SHALL mostrar o indicador giratório e o rótulo dado pela tela, ignorar novos acionamentos, manter o foco nele e informar o estado ocupado ao leitor de tela. (SD-18; D-029)
4. WHILE um botão está desabilitado the system SHALL ignorar toque, clique e teclado. (SD-19; D-029)
5. WHILE um botão habilitado está pressionado the system SHALL reduzi-lo a 98% do tamanho. (SD-20; `docs/design-e-ux.md`, seção 4)
6. WHEN a pessoa aciona o Marcar THEN the system SHALL alternar entre desmarcado e marcado, informando o estado ao leitor de tela com `aria-pressed`, sem mudar o rótulo "Marcar". (SD-21; REV-03, WCAG 2.2 4.1.2)
7. WHILE o Marcar está marcado the system SHALL mostrar o ícone de fita preenchido e a borda na cor Fita. (SD-22; D-028, `docs/design-e-ux.md`, seção 5)

**Independent Test**: Na demonstração, acionar cada botão com toque, mouse e teclado; ligar o carregando e tentar acionar de novo; ligar e desligar o Marcar com um leitor de tela ouvindo o estado.

---

### P1: Campo de texto, filtro e controle segmentado ⭐ MVP

**User Story**: Como estudante, quero campos com o rótulo sempre à vista e erros que dizem o que fazer, e filtros e escolhas que mostram o que está ligado, para preencher e escolher sem adivinhar.

**Why P1**: Contas começa pelos campos (entrar, criar conta, recuperar senha); Praticar e Desempenho usam filtros e o segmentado.

**Acceptance Criteria**:

1. WHEN o desenvolvedor abre a seção Campos e filtros da demonstração THEN the system SHALL mostrar o campo de texto, o filtro e o controle segmentado em cada estado de `.specs/features/sistema-de-design/captures/campos-390-claro.png`, `campos-390-escuro.png`, `campos-1280-claro.png` e `campos-1280-escuro.png`, na largura e no modo de cada captura. (SD-23; D-029)
2. The system SHALL mostrar o rótulo de cada campo de texto acima dele, visível o tempo todo, associado ao campo, e o texto de ajuda, quando houver, ligado ao campo por `aria-describedby`. (SD-24; RNF-01, WCAG 2.2 3.3.2 e 1.3.1)
3. WHEN a pessoa aciona um filtro THEN the system SHALL alternar entre desligado e ligado, informando o estado com `aria-pressed`. (SD-25; CAT-02 a CAT-04)
4. WHILE um filtro está ligado the system SHALL mostrar a marca de seleção ao lado do rótulo, além do fundo em tinta. (SD-26; D-029, WCAG 2.2 1.4.1)
5. WHEN a tela que usa o campo informa um erro THEN the system SHALL mostrar a mensagem abaixo do campo, com o ícone de alerta, marcar o campo com `aria-invalid="true"` e ligar a mensagem ao campo por `aria-describedby`. (SD-27; WCAG 2.2 3.3.1)
6. WHILE um campo de texto ou um filtro está desabilitado the system SHALL ignorar toque, clique e teclado. (SD-28; D-029)
7. The system SHALL dar ao controle segmentado um nome acessível de grupo e exatamente uma opção escolhida, mostrada com fundo esmeralda. (SD-29; DES-06, WCAG 2.2 1.3.1)
8. WHEN a pessoa toca uma opção do segmentado ou move a escolha com as setas do teclado THEN the system SHALL passar a escolha para aquela opção. (SD-30; WCAG 2.2 2.1.1)

**Independent Test**: Na demonstração, preencher o campo, ligar o erro e ouvir a mensagem; ligar e desligar o filtro; trocar a escolha do segmentado com toque e com as setas.

---

### P1: Avisos e estados de tela ⭐ MVP

**User Story**: Como estudante, quero avisos e telas de carregando, vazia e com erro que digam o que aconteceu e o que fazer, para nunca ficar diante de uma tela muda.

**Why P1**: Toda tela que carrega dados tem esses quatro estados (D-029), a começar por Contas.

**Acceptance Criteria**:

1. WHEN o desenvolvedor abre a seção Avisos e estados de tela da demonstração THEN the system SHALL mostrar os avisos de informação, sucesso, erro com "Tentar de novo" e sem conexão, e as telas carregando, vazia e com erro, como em `.specs/features/sistema-de-design/captures/avisos-390-claro.png`, `avisos-390-escuro.png`, `avisos-1280-claro.png` e `avisos-1280-escuro.png`, na largura e no modo de cada captura. (SD-31; D-029, RNF-01)
2. The system SHALL mostrar cada aviso com um ícone do seu tipo e o texto, nunca só com cor. (SD-32; D-029, WCAG 2.2 1.4.1)
3. WHEN um aviso de informação, sucesso ou sem conexão aparece THEN the system SHALL anunciá-lo ao leitor de tela por uma região `role="status"`, sem mover o foco. (SD-33; WCAG 2.2 4.1.3)
4. WHEN um aviso de erro aparece THEN the system SHALL anunciá-lo por `role="alert"`, sem mover o foco. (SD-34; WCAG 2.2 4.1.3)
5. WHEN a pessoa aciona "Tentar de novo" num aviso de erro ou na tela com erro THEN the system SHALL acionar a ação de repetir dada pela tela, uma vez. (SD-35; RNF-01)
6. WHILE uma tela está carregando the system SHALL mostrar os blocos de espera e anunciar ao leitor de tela o texto de carregamento dado pela tela, escondendo os blocos do leitor. (SD-36; WCAG 2.2 4.1.3)

**Independent Test**: Na demonstração, mostrar cada aviso com um leitor de tela ligado e ouvir o anúncio sem perder o foco; acionar "Tentar de novo".

---

### P1: Página de demonstração e provas no navegador ⭐ MVP

**User Story**: Como responsável pelo projeto, quero uma página só do desenvolvimento com todos os componentes e estados, para revisar o visual contra as capturas e para os testes de acessibilidade rodarem num navegador de verdade.

**Why P1**: É onde contraste real, foco, alvo de toque e movimento reduzido são provados.

**Acceptance Criteria**:

1. WHEN o servidor de desenvolvimento está no ar THEN the system SHALL servir a demonstração em `/demonstracao.html`, com as seções Cores, Tipografia, Botões, Campos e filtros e Avisos e estados de tela e o controle de aparência Auto, Claro e Escuro. (SD-37; resposta "Página só no desenvolvimento (Recomendado)")
2. WHEN o build de produção do Vite roda THEN the system SHALL gerar a saída sem a página de demonstração e sem o código dela. (SD-38)
3. WHEN o desenvolvedor abre a seção Tipografia da demonstração THEN the system SHALL mostrar os sete papéis tipográficos como em `.specs/features/sistema-de-design/captures/tipografia-390-claro.png`, `tipografia-390-escuro.png`, `tipografia-1280-claro.png` e `tipografia-1280-escuro.png`, na largura e no modo de cada captura. (SD-39; D-029)
4. WHEN a demonstração abre no Chromium e no WebKit, com os perfis de iPhone e iPad, no modo claro e no escuro THEN the system SHALL passar no axe-core sem nenhuma violação das regras da WCAG 2.0 a 2.2, níveis A e AA, de qualquer gravidade, e sem violação séria ou crítica das boas práticas. (SD-40; RNF-01, D-026, critério de FUND-16)
5. WHEN cada controle da demonstração recebe o foco pelo teclado THEN the system SHALL desenhar um contorno contínuo de pelo menos 2 px na cor Foco, com contraste de pelo menos 3:1 sobre o fundo ao redor. (SD-41; WCAG 2.2 2.4.7 e 1.4.11)
6. The system SHALL dar a cada controle da demonstração uma área de toque de pelo menos 44 por 44 px, nos três perfis do Playwright. (SD-42; `docs/design-e-ux.md`, seção 4, WCAG 2.2 2.5.8)
7. WHEN a demonstração abre numa janela de 320 px de largura THEN the system SHALL mostrar todo o conteúdo sem rolagem horizontal. (SD-43; WCAG 2.2 1.4.10)
8. WHEN a demonstração abre com a letra em 200%, numa janela de 390 px THEN the system SHALL mostrar todo o conteúdo sem rolagem horizontal e sem cortar o texto de nenhum controle. (SD-44; WCAG 2.2 1.4.4, `docs/design-e-ux.md`, seção 11)

**Independent Test**: `docker compose up`, abrir `http://localhost:5173/demonstracao.html`, trocar a aparência e percorrer tudo pelo teclado; rodar o build e procurar a demonstração na saída.

---

### P1: Identidade na página inicial ⭐ MVP

**User Story**: Como estudante, quero reconhecer o MedTeca desde a primeira página, pelo nome escrito e pelo ícone na aba do navegador.

**Why P1**: Resposta do usuário: "Sim, com ícone (Recomendado)".

**Acceptance Criteria**:

1. WHEN a página inicial abre THEN the system SHALL mostrar como título de nível 1 o nome escrito, com "Med" na cor Esmeralda e "Teca" na cor Teca, como em `.specs/features/sistema-de-design/captures/nome-escrito-claro.png` e `nome-escrito-escuro.png`, e com o nome acessível "MedTeca". (SD-45; D-028)
2. The system SHALL aplicar à página inicial o papel, a tinta e as fontes dos tokens, nos dois modos. (SD-46; D-028)
3. The system SHALL declarar como ícone da página um SVG servido pelo próprio app, com a geometria da seção 1 de `docs/design-e-ux.md` (aro, M e fita roxa), como em `.specs/features/sistema-de-design/captures/icone.png`. (SD-47; D-028, RNF-96)
4. WHEN a página inicial abre no Chromium e no WebKit, com os perfis de iPhone e iPad, no modo claro e no escuro THEN the system SHALL continuar passando nos testes FUND-01 e FUND-14 a FUND-16. (SD-48; FUND-16)

**Independent Test**: Abrir `http://localhost:5173` no claro e no escuro e ver o nome escrito e o ícone na aba.

---

## Edge Cases

- IF as fontes não carregam THEN o texto aparece na fonte de reserva, sem ficar invisível (SD-10).
- IF a letra do aparelho está em 200% THEN nada é cortado e não surge rolagem horizontal (SD-07, SD-44).
- IF a janela tem 320 px THEN não surge rolagem horizontal (SD-43).
- IF o botão principal está carregando e a pessoa toca de novo THEN nada acontece (SD-18).
- IF o aparelho pede movimento reduzido THEN nenhuma transição ou animação roda (SD-15).
- IF a raiz fixa um modo diferente do aparelho THEN vale o modo da raiz (SD-04).

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
| --- | --- | --- | --- |
| SD-01 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-02 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-03 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-04 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-05 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-06 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-07 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-08 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-09 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-10 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-11 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-12 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-13 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-14 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-15 | P1: Tokens, fontes e estilos base | Specify | Pending |
| SD-16 | P1: Botões | Specify | Pending |
| SD-17 | P1: Botões | Specify | Pending |
| SD-18 | P1: Botões | Specify | Pending |
| SD-19 | P1: Botões | Specify | Pending |
| SD-20 | P1: Botões | Specify | Pending |
| SD-21 | P1: Botões | Specify | Pending |
| SD-22 | P1: Botões | Specify | Pending |
| SD-23 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-24 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-25 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-26 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-27 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-28 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-29 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-30 | P1: Campo de texto, filtro e controle segmentado | Specify | Pending |
| SD-31 | P1: Avisos e estados de tela | Specify | Pending |
| SD-32 | P1: Avisos e estados de tela | Specify | Pending |
| SD-33 | P1: Avisos e estados de tela | Specify | Pending |
| SD-34 | P1: Avisos e estados de tela | Specify | Pending |
| SD-35 | P1: Avisos e estados de tela | Specify | Pending |
| SD-36 | P1: Avisos e estados de tela | Specify | Pending |
| SD-37 | P1: Página de demonstração e provas | Specify | Pending |
| SD-38 | P1: Página de demonstração e provas | Specify | Pending |
| SD-39 | P1: Página de demonstração e provas | Specify | Pending |
| SD-40 | P1: Página de demonstração e provas | Specify | Pending |
| SD-41 | P1: Página de demonstração e provas | Specify | Pending |
| SD-42 | P1: Página de demonstração e provas | Specify | Pending |
| SD-43 | P1: Página de demonstração e provas | Specify | Pending |
| SD-44 | P1: Página de demonstração e provas | Specify | Pending |
| SD-45 | P1: Identidade na página inicial | Specify | Pending |
| SD-46 | P1: Identidade na página inicial | Specify | Pending |
| SD-47 | P1: Identidade na página inicial | Specify | Pending |
| SD-48 | P1: Identidade na página inicial | Specify | Pending |

**Coverage:** 48 total, 0 mapped to tasks, 48 unmapped (o `tasks.md` vem depois da aprovação desta spec).

---

## Differences from the source

- **Botão carregando sem a opacidade de 45%.** As quatro capturas `botoes-*` pintam "Salvando" com 45% de opacidade, o que deixa o rótulo com cerca de 2,3:1 de contraste. O app o mostra sem opacidade, com o indicador giratório, porque a pessoa precisa ler esse texto. Decidido por Claude em 2026-12-27, na ausência do usuário, que delegou as aprovações ("aprove tudo enquanto eu estiver fora"); aguarda a confirmação dele no pull request da fase 2.

Onde a página de referência divergir de `docs/design-e-ux.md`, vale o documento, que é a regra registrada nele; um desvio do que as capturas desenham, achado na implementação, volta ao usuário antes de entrar.

## Sources

- `docs/decisions.md`: D-006 (React Aria Components, estilos próprios), D-016 (só pt-BR), D-026 (camadas de teste, axe), D-028 (identidade Esmeralda), D-029 (sistema de design e tom de voz), D-030 (navegação, que fica para Contas), D-034 (dependências e licenças), D-036 (ordem de construção).
- `docs/design-e-ux.md`: seções 1 a 6, 8 e 11; os valores de cor, tipografia, espaço e movimento desta spec vêm de lá.
- `docs/requisitos-mvp.md`: RNF-01, RNF-03, RNF-15, RNF-95, RNF-96.
- `docs/seguranca-e-privacidade.md`: seção 6.E.7 (licenças).
- `.specs/features/fundacao/spec.md`: FUND-01 e FUND-14 a FUND-16, que continuam valendo na página inicial.
- Respostas do usuário em 2026-12-12: "Base agora (Recomendado)", "Fica para Contas (Recomendado)", "Valem como captura (Recomendado)", "Página só no desenvolvimento (Recomendado)", "Automático completo (Recomendado)", "Pacotes Fontsource (Recomendado)" e "Sim, com ícone (Recomendado)".
- Capturas exportadas de `docs/design/sistema-de-design.html` e `docs/design/identidade.html` com o Playwright 1.65.1 (Chromium), sem a barra fixa da página de referência, com as fontes do Google Fonts carregadas:
- ![tipografia-390-claro](captures/tipografia-390-claro.png) - binding - os sete papéis tipográficos, 390 px, claro
- ![tipografia-390-escuro](captures/tipografia-390-escuro.png) - binding - os sete papéis tipográficos, 390 px, escuro
- ![tipografia-1280-claro](captures/tipografia-1280-claro.png) - binding - os sete papéis tipográficos, 1280 px, claro
- ![tipografia-1280-escuro](captures/tipografia-1280-escuro.png) - binding - os sete papéis tipográficos, 1280 px, escuro
- ![botoes-390-claro](captures/botoes-390-claro.png) - binding - botão principal, secundário e Marcar em todos os estados, 390 px, claro
- ![botoes-390-escuro](captures/botoes-390-escuro.png) - binding - botão principal, secundário e Marcar em todos os estados, 390 px, escuro
- ![botoes-1280-claro](captures/botoes-1280-claro.png) - binding - botão principal, secundário e Marcar em todos os estados, 1280 px, claro
- ![botoes-1280-escuro](captures/botoes-1280-escuro.png) - binding - botão principal, secundário e Marcar em todos os estados, 1280 px, escuro
- ![campos-390-claro](captures/campos-390-claro.png) - binding - campo de texto, filtro e controle segmentado em todos os estados, 390 px, claro
- ![campos-390-escuro](captures/campos-390-escuro.png) - binding - campo de texto, filtro e controle segmentado em todos os estados, 390 px, escuro
- ![campos-1280-claro](captures/campos-1280-claro.png) - binding - campo de texto, filtro e controle segmentado em todos os estados, 1280 px, claro
- ![campos-1280-escuro](captures/campos-1280-escuro.png) - binding - campo de texto, filtro e controle segmentado em todos os estados, 1280 px, escuro
- ![avisos-390-claro](captures/avisos-390-claro.png) - binding - avisos e telas carregando, vazia e com erro, 390 px, claro
- ![avisos-390-escuro](captures/avisos-390-escuro.png) - binding - avisos e telas carregando, vazia e com erro, 390 px, escuro
- ![avisos-1280-claro](captures/avisos-1280-claro.png) - binding - avisos e telas carregando, vazia e com erro, 1280 px, claro
- ![avisos-1280-escuro](captures/avisos-1280-escuro.png) - binding - avisos e telas carregando, vazia e com erro, 1280 px, escuro
- ![nome-escrito-claro](captures/nome-escrito-claro.png) - binding - nome escrito sobre o papel, claro
- ![nome-escrito-escuro](captures/nome-escrito-escuro.png) - binding - nome escrito sobre o papel, escuro
- ![icone](captures/icone.png) - binding - ícone com aro, M e fita roxa, em três tamanhos

---

## Success Criteria

- [ ] A demonstração, em 390 px e em 1280 px e nos dois modos, igual às capturas no julgamento do sub-agente de telas.
- [ ] Todos os testes de SD-01 a SD-48 verdes no CI, nos três perfis do Playwright, com os testes da fundação ainda verdes.
- [ ] Nenhuma dependência nova fora de `react-aria-components` e dos dois pacotes Fontsource, todas com licença da lista da seção 6.E.7.
- [ ] O usuário revisa a demonstração no navegador e aprova o visual.
