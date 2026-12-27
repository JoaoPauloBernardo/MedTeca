import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// A página inicial de ponta a ponta: navegador, Vite, Django e PostgreSQL de
// verdade, nos três perfis do playwright.config.ts (D-026). Cada verificação
// da fundação roda também com o aparelho no escuro (SD-48).

async function fund01(page: Page): Promise<void> {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: "MedTeca" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Servidor no ar");
}

async function fund14(page: Page): Promise<void> {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
}

async function fund15(page: Page, baseURL: string | undefined): Promise<void> {
  const origemDaPagina = new URL(baseURL ?? "").origin;
  const requisicoes: string[] = [];
  page.on("request", (requisicao) => {
    requisicoes.push(requisicao.url());
  });

  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Servidor no ar");

  expect(requisicoes).toContain(`${origemDaPagina}/api/saude`);
  const deOutraOrigem = requisicoes.filter((url) => new URL(url).origin !== origemDaPagina);
  expect(deOutraOrigem).toEqual([]);
}

// Regras da WCAG 2.0 a 2.2, níveis A e AA (RNF-01), mais as boas práticas do
// axe. As tags ligam também regras que o axe deixa desligadas por padrão,
// como a do tamanho de alvo da WCAG 2.2 (2.5.8).
const WCAG_A_E_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const REGRAS = [...WCAG_A_E_AA, "best-practice"];

// Uma violação de regra da WCAG A ou AA barra a página, seja qual for a
// gravidade que o axe atribui; nas boas práticas, só as sérias e críticas
// ("Barrar qualquer WCAG A/AA", decisão do usuário em 2026-11-27).
function barra(violacao: { tags: string[]; impact?: string | null }): boolean {
  const daWcag = violacao.tags.some((tag) => WCAG_A_E_AA.includes(tag));
  return daWcag || violacao.impact === "serious" || violacao.impact === "critical";
}

async function fund16(page: Page): Promise<void> {
  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Servidor no ar");

  const resultado = await new AxeBuilder({ page }).withTags(REGRAS).analyze();

  // A regra de tamanho de alvo precisa ter rodado, para a checagem cobrir a WCAG 2.2.
  const regrasAvaliadas = [
    ...resultado.passes,
    ...resultado.violations,
    ...resultado.incomplete,
    ...resultado.inapplicable,
  ].map((regra) => regra.id);
  expect(regrasAvaliadas).toContain("target-size");

  const barradas = resultado.violations
    .filter(barra)
    .map((violacao) => `${violacao.id} (${violacao.impact ?? "sem gravidade"}): ${violacao.help}`);

  expect(barradas).toEqual([]);
}

test("FUND-01: a página mostra o título e 'Servidor no ar' vindo da API e do banco", async ({
  page,
}) => {
  await fund01(page);
});

test("FUND-14: a página declara o idioma pt-BR", async ({ page }) => {
  await fund14(page);
});

test("FUND-15: toda requisição vai à origem da própria página, inclusive /api/saude", async ({
  page,
  baseURL,
}) => {
  await fund15(page, baseURL);
});

test("FUND-16: o axe-core não acha violação da WCAG A e AA nem violação séria das boas práticas", async ({
  page,
}) => {
  await fund16(page);
});

test.describe("aparelho no escuro", () => {
  test.use({ colorScheme: "dark" });

  test("SD-48: escuro: FUND-01, título e 'Servidor no ar'", async ({ page }) => {
    await fund01(page);
  });

  test("SD-48: escuro: FUND-14, idioma pt-BR", async ({ page }) => {
    await fund14(page);
  });

  test("SD-48: escuro: FUND-15, toda requisição à própria origem", async ({ page, baseURL }) => {
    await fund15(page, baseURL);
  });

  test("SD-48: escuro: FUND-16, axe-core sem violação", async ({ page }) => {
    await fund16(page);
  });
});

// Identidade na página inicial (SD-45, SD-46), nos dois modos.

const CORES = {
  claro: {
    papel: "oklch(98.6% 0.006 160)",
    tinta: "oklch(23% 0.02 165)",
    esmeralda: "oklch(40% 0.11 163)",
    teca: "oklch(44% 0.16 305)",
  },
  escuro: {
    papel: "oklch(17% 0.015 165)",
    tinta: "oklch(94% 0.008 160)",
    esmeralda: "oklch(68% 0.14 160)",
    teca: "oklch(94% 0.025 85)",
  },
};

/**
 * Como o navegador escreve uma cor depois de calculada. Comparar com um
 * elemento de referência na mesma página evita depender do jeito de cada
 * navegador escrever oklch.
 */
async function calculada(page: Page, cor: string): Promise<string> {
  return page.evaluate((valor) => {
    const referencia = document.createElement("div");
    referencia.style.color = valor;
    document.body.append(referencia);
    const resultado = getComputedStyle(referencia).color;
    referencia.remove();
    return resultado;
  }, cor);
}

for (const [modo, esquema] of [
  ["claro", "light"],
  ["escuro", "dark"],
] as const) {
  test.describe(`aparelho no ${modo}`, () => {
    test.use({ colorScheme: esquema });

    test(`SD-45: cores do nome escrito no ${modo}`, async ({ page }) => {
      await page.goto("/");
      const titulo = page.getByRole("heading", { level: 1, name: "MedTeca" });

      const partes = await titulo.locator("span").evaluateAll((spans) =>
        spans.map((span) => ({
          texto: span.textContent,
          cor: getComputedStyle(span).color,
          fonte: getComputedStyle(span).fontFamily.split(",")[0]?.replace(/"/g, "").trim(),
          peso: getComputedStyle(span).fontWeight,
        })),
      );

      expect(partes).toEqual([
        {
          texto: "Med",
          cor: await calculada(page, CORES[modo].esmeralda),
          fonte: "Literata Variable",
          peso: "600",
        },
        {
          texto: "Teca",
          cor: await calculada(page, CORES[modo].teca),
          fonte: "Literata Variable",
          peso: "600",
        },
      ]);
    });

    test(`SD-46: papel, tinta e fontes dos tokens no ${modo}`, async ({ page }) => {
      await page.goto("/");
      await expect(page.getByRole("status")).toHaveText("Servidor no ar");

      const pagina = await page.evaluate(async () => {
        await document.fonts.ready;
        const corpo = getComputedStyle(document.body);
        const situacao = getComputedStyle(
          document.querySelector('[role="status"]') ?? document.body,
        );
        return {
          papel: corpo.backgroundColor,
          tinta: corpo.color,
          fonteDoTexto: situacao.fontFamily.split(",")[0]?.replace(/"/g, "").trim(),
          // fonts.check() dá true quando nenhuma @font-face existe; por isso
          // a prova é haver uma face de cada família já carregada.
          literata: [...document.fonts].some(
            (face) =>
              face.family.replace(/"/g, "") === "Literata Variable" && face.status === "loaded",
          ),
          figtree: [...document.fonts].some(
            (face) =>
              face.family.replace(/"/g, "") === "Figtree Variable" && face.status === "loaded",
          ),
        };
      });

      expect(pagina).toEqual({
        papel: await calculada(page, CORES[modo].papel),
        tinta: await calculada(page, CORES[modo].tinta),
        fonteDoTexto: "Figtree Variable",
        literata: true,
        figtree: true,
      });
    });
  });
}

test("SD-47: a página declara o ícone da própria origem", async ({ page, baseURL }) => {
  await page.goto("/");

  // O ícone declarado é o /icone.svg servido pelo próprio app (RNF-96).
  const icone = page.locator('link[rel="icon"]');
  await expect(icone).toHaveCount(1);
  await expect(icone).toHaveAttribute("type", "image/svg+xml");
  const endereco = await icone.evaluate((link) => (link as HTMLLinkElement).href);
  expect(endereco).toBe(`${new URL(baseURL ?? "").origin}/icone.svg`);

  const resposta = await page.request.get(endereco);
  expect(resposta.status()).toBe(200);
  expect(resposta.headers()["content-type"]).toContain("image/svg+xml");
  const conteudo = await resposta.text();
  expect(conteudo).toContain('viewBox="0 0 120 120"');
  expect(conteudo).not.toMatch(/<text[\s>]/);
});

test("SD-07: com a letra em 200%, o nome escrito dobra", async ({ page }) => {
  await page.goto("/");
  const nome = page.getByRole("heading", { level: 1, name: "MedTeca" });
  const tamanho = () => nome.evaluate((titulo) => parseFloat(getComputedStyle(titulo).fontSize));
  const antes = await tamanho();

  // A letra do aparelho em 200% é o tamanho de fonte padrão da raiz em dobro.
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });

  expect(await tamanho()).toBeCloseTo(antes * 2, 1);
});
