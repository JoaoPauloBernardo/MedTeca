"""Arquivos de manutenção do repositório (FUND-29 a FUND-31)."""

from pathlib import Path
from typing import Any

from ruamel.yaml import YAML

RAIZ = Path(__file__).resolve().parents[3]


def test_fund_29_dependabot_semanal_agrupado() -> None:
    dependabot: dict[str, Any] = YAML(typ="safe").load(
        (RAIZ / ".github" / "dependabot.yml").read_text(encoding="utf-8")
    )
    atualizacoes = {a["package-ecosystem"]: a for a in dependabot["updates"]}

    # uv, pnpm (ecossistema npm), imagens Docker, Compose e ações (seção 6.E.5).
    assert {nome: a["directory"] for nome, a in atualizacoes.items()} == {
        "uv": "/backend",
        "npm": "/frontend",
        "docker": "/docker",
        "docker-compose": "/",
        "github-actions": "/",
    }
    for nome, atualizacao in atualizacoes.items():
        assert atualizacao["schedule"]["interval"] == "weekly", nome
        assert atualizacao["cooldown"]["default-days"] == 7, nome
        # Um grupo que pega tudo: um pull request por ecossistema.
        grupos = atualizacao["groups"].values()
        assert any(grupo["patterns"] == ["*"] for grupo in grupos), nome


def test_fund_30_security_md_aponta_relato_privado() -> None:
    texto = (RAIZ / "SECURITY.md").read_text(encoding="utf-8")

    # O link do relato privado de vulnerabilidades do GitHub (RNF-86).
    assert "https://github.com/JoaoPauloBernardo/MedTeca/security/advisories/new" in texto
    assert "Não abra uma issue pública" in texto


def test_fund_31_modelo_com_7_itens() -> None:
    texto = (RAIZ / ".github" / "pull_request_template.md").read_text(encoding="utf-8")
    titulos = [linha for linha in texto.splitlines() if linha.startswith("## ")]

    # Os 7 itens da explicação técnica, na ordem da seção 6.C.6.
    assert titulos == [
        "## 1. O que foi feito e por quê",
        "## 2. Arquivos e ordem sugerida de leitura",
        "## 3. Como funciona",
        "## 4. Decisões e alternativas",
        "## 5. Testes e resultados",
        "## 6. Riscos, limitações e pontos de atenção",
        "## 7. Conceitos para estudar",
    ]
