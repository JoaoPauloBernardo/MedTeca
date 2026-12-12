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
    assert atualizacoes.keys() == {"uv", "npm", "docker", "docker-compose", "github-actions"}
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
