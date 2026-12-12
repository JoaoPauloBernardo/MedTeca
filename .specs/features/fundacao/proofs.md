# fundacao proofs

**HEAD**: c193e83
**Tree**: clean
**Shell**: C:/Program Files/Git\bin\bash.exe
**Result**: 55 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `run e2e / ✓ [chromium] FUND-01` | pass |
| C2 | `run backend / test_fund_02_so_porta_5173_em_localhost PASSED` | pass |
| C3 | `run isolamento / ok - FUND-03` | pass |
| C35 | `run isolamento / ok FUND-35` | pass |
| C4 | `run backend / test_fund_04_uv_lockfile_divergente_falha PASSED` | pass |
| C4 | `run backend / test_fund_04_pnpm_lockfile_divergente_falha PASSED` | pass |
| C4 | `run backend / test_fund_04_comandos_usam_o_lockfile PASSED` | pass |
| C4 | `run backend / test_fund_04_dependencias_diretas_do_registro PASSED` | pass |
| C5 | `run backend / test_fund_05_uv_espera_7_dias PASSED` | pass |
| C5 | `run backend / test_fund_05_pnpm_espera_7_dias PASSED` | pass |
| C6 | `run backend / test_fund_06_pnpm_bloqueia_scripts PASSED` | pass |
| C6 | `run backend / test_fund_06_script_de_instalacao_nao_roda PASSED` | pass |
| C7 | `run backend / test_fund_07_saude_responde_ok PASSED` | pass |
| C8 | `run backend / test_fund_08_banco_fora_responde_503 PASSED` | pass |
| C9 | `run backend / test_fund_09_saude_sem_cache[banco-no-ar] PASSED` | pass |
| C9 | `run backend / test_fund_09_saude_sem_cache[banco-fora] PASSED` | pass |
| C10 | `run frontend / ✓ FUND-10` | pass |
| C11 | `run frontend / ✓ FUND-11` | pass |
| C12 | `run frontend / ✓ FUND-12 status 503` | pass |
| C12 | `run frontend / ✓ FUND-12 corpo inesperado` | pass |
| C12 | `run frontend / ✓ FUND-12 sem resposta em 5 segundos` | pass |
| C12 | `run frontend / ✓ FUND-12 status 206` | pass |
| C12 | `run frontend / ✓ FUND-12 erro de rede` | pass |
| C13 | `run frontend / ✓ FUND-13` | pass |
| C14 | `run e2e / ✓ [chromium] FUND-14` | pass |
| C15 | `run e2e / ✓ [chromium] FUND-15` | pass |
| C16 | `run e2e / ✓ [chromium] FUND-16` | pass |
| C16 | `run e2e / ✓ [webkit-iphone] FUND-16` | pass |
| C16 | `run e2e / ✓ [webkit-ipad] FUND-16` | pass |
| C17 | `run backend / test_fund_17_tipos_gerados_do_openapi PASSED` | pass |
| C18 | `run backend / test_fund_18_contrato_divergente_falha[openapi-divergente] PASSED` | pass |
| C18 | `run backend / test_fund_18_contrato_divergente_falha[tipos-divergentes] PASSED` | pass |
| C19 | `run backend / test_fund_19_docs_fora_em_producao PASSED` | pass |
| C20 | `run backend / test_fund_20_check_deploy_sem_avisos PASSED` | pass |
| C21 | `run backend / test_fund_21_producao_exige_segredo[ausente] PASSED` | pass |
| C21 | `run backend / test_fund_21_producao_exige_segredo[vazio] PASSED` | pass |
| C21 | `run backend / test_fund_21_producao_exige_segredo[so-espacos] PASSED` | pass |
| C21 | `run backend / test_fund_21_producao_exige_segredo[curto] PASSED` | pass |
| C21 | `run backend / test_fund_21_producao_aceita_segredo_de_50_caracteres PASSED` | pass |
| C22 | `walk - a página de checagens do pull request da fase 5 lista backend, frontend, e2e, workflows, segredos, depe` | pass (Walked) |
| C23 | `run backend / test_fund_23_acoes_fixadas_por_sha PASSED` | pass |
| C24 | `run backend / test_fund_24_permissoes_minimas PASSED` | pass |
| C25 | `run backend / test_fund_25_checkout_sem_credenciais PASSED` | pass |
| C25 | `run backend / test_fund_25_sem_pull_request_target PASSED` | pass |
| C26 | `run backend / test_fund_26_revisao_de_dependencias_configurada PASSED` | pass |
| C26 | `run backend / test_fund_26_excecoes_de_licenca_so_em_ferramentas PASSED` | pass |
| C27 | `run backend / test_fund_27_codeql_linguagens_e_agenda PASSED` | pass |
| C28 | `run backend / test_fund_28_artefatos_ate_14_dias PASSED` | pass |
| C29 | `run backend / test_fund_29_dependabot_semanal_agrupado PASSED` | pass |
| C29 | `run backend / test_fund_29_nenhuma_imagem_fixada_nos_workflows PASSED` | pass |
| C30 | `run backend / test_fund_30_security_md_aponta_relato_privado PASSED` | pass |
| C31 | `run backend / test_fund_31_modelo_com_7_itens PASSED` | pass |
| C32 | `walk - o usuário abre o projeto no VS Code com "Reopen in Container", e o autocompletar sugere django.db.conne` | pass (Walked) |
| C33 | `walk - pelo painel de testes do VS Code, o usuário roda test_fund_07_saude_responde_ok e o teste FUND-11, e pa` | pass (Walked) |
| C34 | `walk - no terminal do VS Code dentro do contêiner, scripts/conferir-isolamento.sh imprime ok - FUND-03` | pass (Walked) |

## Output

`Run e2e` - exit 0

```
 Container medteca-web-1 Waiting 
 Container medteca-api-1 Healthy 
 Container medteca-web-1 Healthy 
 Container medteca-db-1 Healthy 
 Container medteca-db-1 Running 
 Container medteca-api-1 Running 
 Container medteca-web-1 Running 
 Container medteca-db-1 Waiting 
 Container medteca-db-1 Healthy 
 Container medteca-api-1 Waiting 
 Container medteca-api-1 Healthy 
 Container medteca-web-1 Waiting 
 Container medteca-web-1 Healthy 
 Container medteca-e2e-run-cbe5ee2b966a Creating 
 Container medteca-e2e-run-cbe5ee2b966a Created
```

`Run backend` - exit 0

```
tests/repositorio/test_workflows.py::test_fund_28_artefatos_ate_14_dias PASSED [ 80%]
tests/test_producao.py::test_fund_19_docs_fora_em_producao PASSED        [ 83%]
tests/test_producao.py::test_fund_20_check_deploy_sem_avisos PASSED      [ 86%]
tests/test_producao.py::test_fund_21_producao_exige_segredo[ausente] PASSED [ 88%]
tests/test_producao.py::test_fund_21_producao_exige_segredo[vazio] PASSED [ 91%]
tests/test_producao.py::test_fund_21_producao_exige_segredo[so-espacos] PASSED [ 94%]
tests/test_producao.py::test_fund_21_producao_exige_segredo[curto] PASSED [ 97%]
tests/test_producao.py::test_fund_21_producao_aceita_segredo_de_50_caracteres PASSED [100%]

======================== 36 passed in 92.21s (0:01:32) =========================
 Container medteca-db-1 Running 
 Container medteca-db-1 Waiting 
 Container medteca-db-1 Healthy 
 Container medteca-dev-run-dae28bdb4b7b Creating 
 Container medteca-dev-run-dae28bdb4b7b Created
```

`Run isolamento` - exit 0

```
ok - FUND-03 e FUND-35: contêiner sem credenciais, chaves SSH ou configuração do Git do usuário, e sem escrita no que o Windows executa
 Container medteca-db-1 Running 
 Container medteca-db-1 Waiting 
 Container medteca-db-1 Healthy 
 Container medteca-dev-run-86077f911419 Creating 
 Container medteca-dev-run-86077f911419 Created
```

`Run frontend` - exit 0

```
 ✓ src/SituacaoDoServidor.test.tsx > SituacaoDoServidor > FUND-12 erro de rede: sem resposta nenhuma, mostra 'Servidor fora do ar' 21ms
 ✓ src/SituacaoDoServidor.test.tsx > SituacaoDoServidor > FUND-12 corpo inesperado: 200 sem situacao ok mostra 'Servidor fora do ar' 16ms
 ✓ src/SituacaoDoServidor.test.tsx > SituacaoDoServidor > FUND-12 sem resposta em 5 segundos: mostra 'Servidor fora do ar' 25ms
 ✓ src/SituacaoDoServidor.test.tsx > SituacaoDoServidor > FUND-13: a mensagem fica numa região role='status', anunciada por leitores de tela 24ms

 Test Files  2 passed (2)
      Tests  9 passed (9)
   Start at  04:43:30
   Duration  4.71s (environment 73%, import 15%, tests 7%, transform 4%)

 Container medteca-db-1 Running 
 Container medteca-db-1 Waiting 
 Container medteca-db-1 Healthy 
 Container medteca-dev-run-8d8905bbf3eb Creating 
 Container medteca-dev-run-8d8905bbf3eb Created
```
