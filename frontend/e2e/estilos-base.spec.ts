import { expect, test, type Page } from "@playwright/test";

// Estilos base na página inicial (SD-02 a SD-04, SD-09 e SD-10), nos três
// perfis do playwright.config.ts.

const PAPEL = { claro: "oklch(98.6% 0.006 160)", escuro: "oklch(17% 0.015 165)" };
const TINTA = { claro: "oklch(23% 0.02 165)", escuro: "oklch(94% 0.008 160)" };

/**
 * Como o navegador escreve uma cor depois de calculada. Cada navegador tem o
 * seu jeito de escrever oklch; comparar com um elemento de referência na mesma
 * página evita depender disso.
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

/** Fundo e cor do texto do body, como o navegador calculou. */
async function papelETinta(page: Page): Promise<{ papel: string; tinta: string }> {
  return page.evaluate(() => {
    const estilo = getComputedStyle(document.body);
    return { papel: estilo.backgroundColor, tinta: estilo.color };
  });
}

async function esperado(page: Page, modo: "claro" | "escuro") {
  return { papel: await calculada(page, PAPEL[modo]), tinta: await calculada(page, TINTA[modo]) };
}

test.describe("aparelho no escuro", () => {
  test.use({ colorScheme: "dark" });

  test("SD-02: sem data-aparencia, o papel e a tinta são os do escuro", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-aparencia");

    expect(await papelETinta(page)).toEqual(await esperado(page, "escuro"));
  });

  test("SD-04: claro sobre aparelho escuro", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-aparencia", "claro");
    });

    expect(await papelETinta(page)).toEqual(await esperado(page, "claro"));
  });
});

test.describe("aparelho no claro", () => {
  test.use({ colorScheme: "light" });

  test("SD-03: sem data-aparencia, o papel e a tinta são os do claro", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-aparencia");

    expect(await papelETinta(page)).toEqual(await esperado(page, "claro"));
  });

  test("SD-04: escuro sobre aparelho claro", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-aparencia", "escuro");
    });

    expect(await papelETinta(page)).toEqual(await esperado(page, "escuro"));
  });
});

/** Situação de cada fonte declarada, como o navegador a vê. */
async function fontes(page: Page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].map((fonte) => ({
      familia: fonte.family.replace(/"/g, ""),
      situacao: fonte.status,
      exibicao: fonte.display,
    }));
  });
}

test("SD-09: a Literata e a Figtree carregam da própria origem, sem pedido a outra origem", async ({
  page,
  baseURL,
}) => {
  const origemDaPagina = new URL(baseURL ?? "").origin;
  const requisicoes: string[] = [];
  page.on("request", (requisicao) => {
    requisicoes.push(requisicao.url());
  });

  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Servidor no ar");
  const situacao = await fontes(page);

  // As duas fontes carregaram, e cada uma veio de um arquivo da própria origem.
  expect(situacao).toContainEqual(
    expect.objectContaining({ familia: "Literata Variable", situacao: "loaded" }),
  );
  expect(situacao).toContainEqual(
    expect.objectContaining({ familia: "Figtree Variable", situacao: "loaded" }),
  );
  const arquivosDeFonte = requisicoes.filter((url) => /\.woff2(\?|$)/.test(url));
  expect(arquivosDeFonte.some((url) => url.includes("literata"))).toBe(true);
  expect(arquivosDeFonte.some((url) => url.includes("figtree"))).toBe(true);

  const deOutraOrigem = requisicoes.filter((url) => new URL(url).origin !== origemDaPagina);
  expect(deOutraOrigem).toEqual([]);
});

test("SD-09: uma letra grega na leitura carrega o grego da Literata da própria origem", async ({
  page,
  baseURL,
}) => {
  const origemDaPagina = new URL(baseURL ?? "").origin;
  const arquivosDeFonte: string[] = [];
  page.on("request", (requisicao) => {
    if (/\.woff2(\?|$)/.test(requisicao.url())) arquivosDeFonte.push(requisicao.url());
  });

  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Servidor no ar");
  const grego = await page.evaluate(async () => {
    const texto = document.createElement("p");
    texto.style.fontFamily = '"Literata Variable", serif';
    texto.textContent = "[FICTÍCIO] β-hCG e TNF-α";
    document.body.append(texto);
    await document.fonts.load('400 16px "Literata Variable"', "βα");
    await document.fonts.ready;
    return [...document.fonts]
      .filter((face) => face.family.replace(/"/g, "") === "Literata Variable")
      .map((face) => ({ faixa: face.unicodeRange, situacao: face.status }));
  });

  // A face com a faixa do grego (começa em U+370) carregou.
  expect(grego.some((face) => /^U\+0?370/i.test(face.faixa) && face.situacao === "loaded")).toBe(
    true,
  );
  const doGrego = arquivosDeFonte.filter((url) => url.includes("literata-greek"));
  expect(doGrego.length).toBeGreaterThan(0);
  expect(doGrego.every((url) => new URL(url).origin === origemDaPagina)).toBe(true);
});

test("SD-10: com os arquivos das fontes bloqueados, o texto aparece na fonte de reserva", async ({
  page,
}) => {
  await page.route(/\.woff2(\?|$)/, (rota) => rota.abort());

  await page.goto("/");
  const situacao = await fontes(page);

  // As fontes declaram swap: o texto não fica escondido esperando a fonte.
  const declaradas = situacao.filter((fonte) =>
    ["Literata Variable", "Figtree Variable"].includes(fonte.familia),
  );
  expect(declaradas.length).toBeGreaterThanOrEqual(2);
  for (const fonte of declaradas) {
    expect(fonte.exibicao).toBe("swap");
  }
  // Nenhuma das duas carregou, e o texto está à vista, na fonte de reserva.
  expect(situacao).toContainEqual(
    expect.objectContaining({ familia: "Literata Variable", situacao: "error" }),
  );
  expect(situacao).toContainEqual(
    expect.objectContaining({ familia: "Figtree Variable", situacao: "error" }),
  );
  const titulo = page.getByRole("heading", { level: 1 });
  await expect(titulo).toBeVisible();
  const caixa = await titulo.boundingBox();
  expect(caixa?.width ?? 0).toBeGreaterThan(0);
  expect(caixa?.height ?? 0).toBeGreaterThan(0);
  // A pilha da leitura termina na reserva serifada, não na sem serifa.
  expect(await titulo.evaluate((elemento) => getComputedStyle(elemento).fontFamily)).toMatch(
    /(^|,\s*)serif$/,
  );
});
