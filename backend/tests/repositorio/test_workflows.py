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

# Única permissão de escrita aceita: o CodeQL publica os alertas.
ESCRITAS_PERMITIDAS = {"security-events"}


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
    problemas = []
    for arquivo in WORKFLOWS:
        workflow = carregar(arquivo)
        if workflow.get("permissions") != {}:
            problemas.append(f"{arquivo.name}: falta permissions: {{}} no topo")
        for nome, job in workflow["jobs"].items():
            permissoes = job.get("permissions")
            if not isinstance(permissoes, dict):
                problemas.append(f"{arquivo.name}/{nome}: permissões do job não declaradas")
                continue
            for escopo, nivel in permissoes.items():
                if nivel not in ("read", "none") and escopo not in ESCRITAS_PERMITIDAS:
                    problemas.append(f"{arquivo.name}/{nome}: {escopo}: {nivel}")

    assert problemas == []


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


def test_fund_28_artefatos_ate_14_dias() -> None:
    envios = [(nome, p) for nome, p in passos() if "actions/upload-artifact@" in p.get("uses", "")]

    assert envios
    assert [
        nome
        for nome, passo in envios
        if not 1 <= passo.get("with", {}).get("retention-days", 0) <= 14
    ] == []
