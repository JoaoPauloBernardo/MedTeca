# Fundação do projeto verification

**Verdict**: FAIL
**Proofs**: `proofs.md` at c4cfcf2 (o `HEAD` lido é 8d4a3ba, que só acrescenta o `proofs.md` e o registro em `tasks.md`)
**Verifier**: independent sub-agent (author != verifier)

## Checks

| Check | Test | Holds |
| --- | --- | --- |
| C1 | `frontend/e2e/pagina-inicial.spec.ts` `FUND-01: a página mostra o título e 'Servidor no ar' vindo da API e do banco` | sim - Playwright contra o `web` do Compose, com API e PostgreSQL reais; confere o texto exato na região `role="status"` |
| C2 | `backend/tests/repositorio/test_compose.py` `test_fund_02_so_porta_5173_em_localhost` | sim - compara o mapa inteiro de portas com `{"web": ["127.0.0.1:5173:5173"]}` e barra `network_mode: host` e arquivos de override |
| C3 | `scripts/conferir-isolamento.sh` (itens 3 a 5) | sim - procura cada caminho de credencial, o soquete do agente SSH e do Docker e as variáveis `GH_`, `GITHUB_`, `AWS_`, `GIT_`, `VSCODE_GIT_`; qualquer achado sai com 1 |
| C35 | `scripts/conferir-isolamento.sh` (itens 1 e 2) | sim - lista fechada de montagens e teste de escrita em `/workspace` e `/workspace/.git` |
| C4 | `test_dependencias.py` `test_fund_04_uv_lockfile_divergente_falha`, `test_fund_04_pnpm_lockfile_divergente_falha`, `test_fund_04_comandos_usam_o_lockfile`, `test_fund_04_dependencias_diretas_do_registro` | sim - roda o uv e o pnpm de verdade sobre um manifesto alterado e compara os bytes do lockfile antes e depois |
| C5 | `test_dependencias.py` `test_fund_05_uv_espera_7_dias`, `test_fund_05_pnpm_espera_7_dias` | sim - valores exatos (`"7 days"`, `P7D`, `10080`) |
| C6 | `test_dependencias.py` `test_fund_06_pnpm_bloqueia_scripts`, `test_fund_06_script_de_instalacao_nao_roda` | sim - além da configuração, prova que um `postinstall` real não roda |
| C7 | `backend/tests/test_saude.py` `test_fund_07_saude_responde_ok` | sim - status 200 e corpo exato |
| C8 | `test_saude.py` `test_fund_08_banco_fora_responde_503` | sim - 503, corpo exato e o texto do erro ausente |
| C9 | `test_saude.py` `test_fund_09_saude_sem_cache[banco-no-ar]`, `[banco-fora]` | sim - confere o status de cada variante antes do cabeçalho |
| C10 | `frontend/src/SituacaoDoServidor.test.tsx` `FUND-10` | sim - texto exato no início e aos 4999 ms |
| C11 | `SituacaoDoServidor.test.tsx` `FUND-11` | sim |
| C12 | `SituacaoDoServidor.test.tsx` `FUND-12 status 503`, `corpo inesperado`, `sem resposta em 5 segundos`, `status 206`, `erro de rede` | sim - o limite de 5 s é provado dos dois lados (4999 ms ainda verificando, 5000 ms fora do ar) |
| C13 | `SituacaoDoServidor.test.tsx` `FUND-13` | sim - a mesma região `role="status"` antes e depois da troca |
| C14 | `pagina-inicial.spec.ts` `FUND-14` | sim |
| C15 | `pagina-inicial.spec.ts` `FUND-15` | sim - registra toda requisição da página e exige origem igual e a presença de `/api/saude` |
| C16 | `pagina-inicial.spec.ts` `FUND-16` (chromium, webkit-iphone, webkit-ipad) | sim - qualquer violação com tag WCAG A/AA barra, e a regra `target-size` precisa ter rodado |
| C17 | `test_contrato.py` `test_fund_17_tipos_gerados_do_openapi` | sim - roda o próprio `conferir_contrato.py`, que gera e compara |
| C18 | `test_contrato.py` `test_fund_18_contrato_divergente_falha[openapi-divergente]`, `[tipos-divergentes]` | sim - código de saída exato 1 e o arquivo apontado |
| C19 | `test_producao.py` `test_fund_19_docs_fora_em_producao` | sim - processo separado com `settings.prod`; a saúde em 200 mostra que a API está de pé |
| C20 | `test_producao.py` `test_fund_20_check_deploy_sem_avisos` | sim - `--fail-level WARNING` e a lista exata de silenciados |
| C21 | `test_producao.py` `test_fund_21_producao_exige_segredo[ausente\|vazio\|so-espacos\|curto]`, `test_fund_21_producao_aceita_segredo_de_50_caracteres` | sim - 49 recusa e 50 aceita |
| C22 | walk - página de checagens do pull request da fase 5 | sim - walk feito em 2026-12-12 na página de checagens do pull request #12: as 10 checagens verdes, depois de o usuário ligar o grafo de dependências (registrado no Handoff do `tasks.md`) |
| C23 | `test_workflows.py` `test_fund_23_acoes_fixadas_por_sha` | sim - exemplo próprio: ação por tag (`@v7`) e SHA sem a versão em comentário fazem o teste falhar |
| C24 | `test_workflows.py` `test_fund_24_permissoes_minimas` | não - prova "nenhuma escrita além de `security-events`", não "cada job só as permissões que usa": `security-events: write` num job do `ci.yml` e leituras a mais (`actions`, `pull-requests`, `packages`) passam |
| C25 | `test_workflows.py` `test_fund_25_checkout_sem_credenciais`, `test_fund_25_sem_pull_request_target` | sim - exemplo próprio: `persist-credentials: true`, checkout sem `with` e `pull_request_target` fazem os testes falharem |
| C26 | `test_workflows.py` `test_fund_26_revisao_de_dependencias_configurada` | não - `vulnerability-check: false`, `license-check: false` ou `continue-on-error: true` desligam o portão e o teste passa; e o escopo padrão da ação (`fail-on-scopes: runtime`) deixa as dependências de desenvolvimento fora, sem que o teste diga nada |
| C27 | `test_workflows.py` `test_fund_27_codeql_linguagens_e_agenda` | não - confere só que `schedule` não está vazio: um cron diário (`17 6 * * *`) ou mensal (`17 6 1 * *`) passa |
| C28 | `test_workflows.py` `test_fund_28_artefatos_ate_14_dias` | sim - exemplo próprio: `retention-days` 15, 30 e ausente fazem o teste falhar |
| C29 | `test_repositorio.py` `test_fund_29_dependabot_semanal_agrupado` | sim, com ressalva - prova ecossistemas, frequência, espera e grupo; não confere as pastas nem cobre a imagem do gitleaks (ver achados) |
| C30 | `test_repositorio.py` `test_fund_30_security_md_aponta_relato_privado` | sim - o link exato do relato privado |
| C31 | `test_repositorio.py` `test_fund_31_modelo_com_7_itens` | sim - a lista exata dos 7 títulos, na ordem |
| C32 | walk - "Reopen in Container" e autocompletar | sim - walk registrado no `proofs.md` |
| C33 | walk - rodar e depurar um teste do backend e um do frontend | sim - walk registrado no `proofs.md` |
| C34 | walk - `scripts/conferir-isolamento.sh` no terminal do VS Code | sim - walk registrado no `proofs.md` |

## Findings

| Finding | Evidence | Fix | Closed |
| --- | --- | --- | --- |
| O teste do FUND-24 aceita permissões que o job não usa | `backend/tests/repositorio/test_workflows.py:17` e `:65-67` - só barra escrita fora de `security-events`, em qualquer job de qualquer workflow. Exemplo próprio: `security-events: write` no job `backend` do `ci.yml` e `actions: read`, `pull-requests: read`, `packages: read` a mais passam | Fixar no teste o mapa esperado por workflow e job (por exemplo `{"ci.yml": {"backend": {"contents": "read"}, ...}, "codeql.yml": {"analise": {"contents": "read", "security-events": "write"}}}`) e comparar com igualdade; um workflow ou job fora do mapa falha | `81da3b8` - C24: `test_fund_24_permissoes_minimas` compara o mapa exato; `security-events: write` no job `backend` agora falha |
| O teste do FUND-26 passa com a revisão de dependências desligada ou sem bloquear | `test_workflows.py:100-110` - confere `fail-on-severity`, `allow-licenses` e `warn-only`, mas não `vulnerability-check`, `license-check` nem `continue-on-error` no passo ou no job. Exemplo próprio: os três passam | Afirmar que `vulnerability-check` e `license-check` não são `false` e que nem o passo nem o job têm `continue-on-error` | `81da3b8` - C26: `test_fund_26_revisao_de_dependencias_configurada`; `vulnerability-check: false` agora falha |
| Dependências de desenvolvimento ficam fora da revisão de dependências | `.github/workflows/dependencias.yml:15-17` - sem `fail-on-scopes`, a ação usa o padrão `runtime`; vulnerabilidade alta ou licença fora da lista numa `devDependency` (Vite, ESLint, Playwright, pytest) não barra o pull request. As exceções de licença das linhas 22-27 (lightningcss, caniuse-lite, argparse, só ferramentas) mostram que a intenção era cobrir as ferramentas. O FUND-26 não exclui as de desenvolvimento | Acrescentar `fail-on-scopes: runtime, development, unknown` e afirmar o valor no teste do FUND-26. Na caminhada do C22, conferir também que a revisão enxerga o `backend/uv.lock` | `81da3b8` - C26: `fail-on-scopes: runtime, development, unknown` no workflow e no teste; só `runtime` agora falha |
| O teste do FUND-27 não prova "uma vez por semana" | `test_workflows.py:120` - `assert workflow["on"]["schedule"]` só exige uma lista não vazia. Exemplo próprio: cron diário e mensal passam | Afirmar o cron: cinco campos, dia do mês e mês `*` e dia da semana um valor só (por exemplo, `re.fullmatch(r"\d+ \d+ \* \* [0-6]", cron)`) | `81da3b8` - C27: `test_fund_27_codeql_linguagens_e_agenda` exige `M H * * D`; cron diário agora falha |
| A imagem do gitleaks fica fora do Dependabot, e o teste do FUND-29 não confere as pastas | `.github/workflows/ci.yml:112` - `ghcr.io/gitleaks/gitleaks:v8.30.1@sha256:...` num `docker run`: o ecossistema `github-actions` só atualiza `uses:`, e os ecossistemas `docker` (`/docker`) e `docker-compose` (`/`) não leem workflows, então ela envelhece sem aviso. `backend/tests/repositorio/test_repositorio.py:15-24` não afirma o `directory` de cada ecossistema, então uma pasta errada passaria | Levar a imagem do gitleaks para um lugar que o Dependabot lê (um serviço com perfil no `compose.yaml` ou um `docker/gitleaks.Dockerfile`) e rodar por ali; no teste do FUND-29, afirmar as pastas (`/backend`, `/frontend`, `/docker`, `/`, `/`) e que nenhum workflow traz `image@sha256` fora delas | `81da3b8` - C29: imagem em `docker/gitleaks.Dockerfile`; `test_fund_29_dependabot_semanal_agrupado` confere as pastas e `test_fund_29_nenhuma_imagem_fixada_nos_workflows` barra imagem por digest em workflow; as duas alterações agora falham |
