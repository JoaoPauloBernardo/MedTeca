"""Workflows do GitHub Actions (FUND-23 a FUND-28; seção 6.E.4).

Leem todos os arquivos de .github/workflows/: um workflow novo entra nas
mesmas regras sem mudar estes testes.
"""

import re
from pathlib import Path
from typing import Any

from ruamel.yaml import YAML

RAIZ = Path(__file__).resolve().parents[3]
WORKFLOWS = sorted((RAIZ / ".github" / "workflows").glob("*.y*ml"))

# As permissões de cada job, exatas: só o que ele usa. A única escrita é a do
# CodeQL, que publica os alertas. Um job novo entra aqui ou o teste falha.
PERMISSOES = {
    "ci.yml": {
        job: {"contents": "read"} for job in ("backend", "frontend", "e2e", "workflows", "segredos")
    },
    "dependencias.yml": {"dependencias": {"contents": "read"}},
    "codeql.yml": {"analise": {"contents": "read", "security-events": "write"}},
}


def carregar(arquivo: Path) -> dict[str, Any]:
    dados: dict[str, Any] = YAML(typ="safe").load(arquivo.read_text(encoding="utf-8"))
    return dados


def passos() -> list[tuple[str, dict[str, Any]]]:
    return [
        (arquivo.name, passo)
        for arquivo in WORKFLOWS
        for job in carregar(arquivo)["jobs"].values()
        for passo in job.get("steps", [])
    ]


def test_ha_workflows() -> None:
    assert WORKFLOWS, "nenhum workflow em .github/workflows/"


def test_fund_23_acoes_fixadas_por_sha() -> None:
    # Cada "uses:" aponta para um commit de 40 caracteres e traz a versão
    # num comentário na mesma linha (o YAML perde comentários, então a
    # leitura é do texto).
    fixada = re.compile(r"^\s*-?\s*uses:\s*[\w.-]+/[\w./-]+@[0-9a-f]{40}\s+#\s*v\d+\.\d+\.\d+\s*$")
    linhas = [
        (arquivo.name, linha)
        for arquivo in WORKFLOWS
        for linha in arquivo.read_text(encoding="utf-8").splitlines()
        if re.match(r"^\s*-?\s*uses:", linha)
    ]

    assert linhas
    assert [(nome, linha) for nome, linha in linhas if not fixada.match(linha)] == []


def test_fund_24_permissoes_minimas() -> None:
    encontradas = {}
    for arquivo in WORKFLOWS:
        workflow = carregar(arquivo)
        assert workflow.get("permissions") == {}, f"{arquivo.name}: falta permissions: {{}} no topo"
        encontradas[arquivo.name] = {
            nome: job.get("permissions") for nome, job in workflow["jobs"].items()
        }

    assert encontradas == PERMISSOES


def test_fund_25_checkout_sem_credenciais() -> None:
    checkouts = [(nome, p) for nome, p in passos() if "actions/checkout@" in p.get("uses", "")]

    assert checkouts
    assert [
        nome
        for nome, passo in checkouts
        if passo.get("with", {}).get("persist-credentials") is not False
    ] == []


def test_fund_25_sem_pull_request_target() -> None:
    # pull_request_target e workflow_run rodam com segredos sobre código de
    # pull requests de fora.
    gatilhos_proibidos = {"pull_request_target", "workflow_run"}
    for arquivo in WORKFLOWS:
        gatilhos = carregar(arquivo)["on"]
        nomes = set(gatilhos) if isinstance(gatilhos, (dict, list)) else {gatilhos}
        assert not nomes & gatilhos_proibidos, arquivo.name


def test_fund_26_revisao_de_dependencias_configurada() -> None:
    workflow = carregar(RAIZ / ".github" / "workflows" / "dependencias.yml")
    job = workflow["jobs"]["dependencias"]
    revisoes = [
        p for p in job["steps"]
        if "actions/dependency-review-action@" in p.get("uses", "")
    ]  # fmt: skip

    assert "pull_request" in workflow["on"]
    assert len(revisoes) == 1
    opcoes = revisoes[0]["with"]
    assert opcoes["fail-on-severity"] == "high"
    # Produção e ferramentas de desenvolvimento: as duas rodam código.
    escopos = {escopo.strip() for escopo in opcoes["fail-on-scopes"].split(",")}
    assert escopos == {"runtime", "development", "unknown"}
    # Nada desliga as checagens nem deixa a falha passar.
    assert opcoes.get("vulnerability-check", True) is True
    assert opcoes.get("license-check", True) is True
    assert "continue-on-error" not in job
    assert "continue-on-error" not in revisoes[0]
    # Exatamente a lista da seção 6.E.7: nada a mais entra sem registro.
    permitidas = {licenca.strip() for licenca in opcoes["allow-licenses"].split(",")}
    assert permitidas == {
        "MIT", "BSD-2-Clause", "BSD-3-Clause", "Apache-2.0", "ISC",
        "0BSD", "PSF-2.0", "Zlib", "CC0-1.0", "OFL-1.1",
    }  # fmt: skip
    assert opcoes.get("warn-only") is not True


def test_fund_26_excecoes_de_licenca_so_em_ferramentas() -> None:
    # As exceções do npm foram aprovadas só para ferramentas de
    # desenvolvimento: nenhuma pode ser alcançável pelas dependências de
    # produção do frontend, seguidas pelo lockfile.
    workflow = carregar(RAIZ / ".github" / "workflows" / "dependencias.yml")
    passo = next(p for p in workflow["jobs"]["dependencias"]["steps"] if "with" in p)
    isentos = {
        purl.strip().removeprefix("pkg:npm/").replace("%40", "@")
        for purl in passo["with"]["allow-dependencies-licenses"].split(",")
        if purl.strip().startswith("pkg:npm/")
    }
    lock: dict[str, Any] = YAML(typ="safe").load(
        (RAIZ / "frontend" / "pnpm-lock.yaml").read_text(encoding="utf-8")
    )
    instantaneos = lock["snapshots"]
    pendentes = [
        f"{nome}@{dados['version']}"
        for nome, dados in lock["importers"]["."]["dependencies"].items()
    ]
    producao: set[str] = set()
    while pendentes:
        chave = pendentes.pop()
        if chave in producao:
            continue
        producao.add(chave)
        dados = instantaneos[chave] or {}
        for grupo in ("dependencies", "optionalDependencies"):
            pendentes += [f"{nome}@{versao}" for nome, versao in dados.get(grupo, {}).items()]
    # "react-dom@19.3.1(react@19.3.1)" e "@escopo/pacote@1.0.0": o nome vai
    # até o primeiro "@" depois do primeiro caractere.
    nomes_de_producao = {chave[: chave.index("@", 1)] for chave in producao}

    assert "react" in nomes_de_producao
    assert isentos & nomes_de_producao == set()


def test_fund_27_codeql_linguagens_e_agenda() -> None:
    workflow = carregar(RAIZ / ".github" / "workflows" / "codeql.yml")
    job = workflow["jobs"]["analise"]
    usos = [p.get("uses", "") for p in job["steps"]]
    inicio = next(p for p in job["steps"] if "github/codeql-action/init@" in p.get("uses", ""))

    assert "pull_request" in workflow["on"]
    # Uma vez por semana: minuto e hora fixos, todo mês, um dia da semana.
    agendas = [agenda["cron"] for agenda in workflow["on"]["schedule"]]
    assert len(agendas) == 1
    assert re.fullmatch(r"\d{1,2} \d{1,2} \* \* [0-6]", agendas[0]), agendas[0]
    assert set(job["strategy"]["matrix"]["linguagem"]) == {
        "python",
        "javascript-typescript",
        "actions",
    }
    assert inicio["with"]["languages"] == "${{ matrix.linguagem }}"
    assert any("github/codeql-action/analyze@" in uso for uso in usos)


def test_fund_29_nenhuma_imagem_fixada_nos_workflows() -> None:
    # Uma imagem fixada dentro de um workflow fica fora do Dependabot, que só
    # lê os "uses:" ali; as imagens ficam em docker/ e no compose.yaml.
    imagem = re.compile(r"[\w./-]+(:[\w.-]+)?@sha256:[0-9a-f]{64}")
    assert [
        (arquivo.name, linha.strip())
        for arquivo in WORKFLOWS
        for linha in arquivo.read_text(encoding="utf-8").splitlines()
        if imagem.search(linha)
    ] == []


def test_fund_28_artefatos_ate_14_dias() -> None:
    envios = [(nome, p) for nome, p in passos() if "actions/upload-artifact@" in p.get("uses", "")]

    assert envios
    assert [
        nome
        for nome, passo in envios
        if not 1 <= passo.get("with", {}).get("retention-days", 0) <= 14
    ] == []
