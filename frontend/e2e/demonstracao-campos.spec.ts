import { expect, test, type Locator, type Page } from "@playwright/test";

import { calculada } from "./apoio";

// Seção Campos e filtros da página de demonstração (SD-26, SD-29 e SD-30),
// nos três perfis do playwright.config.ts.

// Valores da seção 2 de docs/design-e-ux.md.
const CORES = {
  claro: {
    papel: "oklch(98.6% 0.006 160)",
    tinta: "oklch(23% 0.02 165)",
    esmeralda: "oklch(40% 0.11 163)",
  },
  escuro: {
    papel: "oklch(17% 0.015 165)",
    tinta: "oklch(94% 0.008 160)",
    esmeralda: "oklch(68% 0.14 160)",
  },
};

async function abrir(page: Page): Promise<Locator> {
  await page.goto("/demonstracao.html");
  await page.evaluate(() => document.fonts.ready);
  return page.getByRole("region", { name: "Campos e filtros" });
}

function segmentado(secao: Locator): Locator {
  return secao.getByRole("radiogroup", { name: "Mostrar o desempenho de" });
}

/** Os rótulos das opções escolhidas do segmentado; tem de ser sempre um só. */
async function escolhidas(grupo: Locator): Promise<string[]> {
  return grupo
    .getByRole("radio")
    .evaluateAll((opcoes) =>
      (opcoes as HTMLInputElement[])
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.closest("label")?.textContent ?? ""),
    );
}

for (const [modo, esquema] of [
  ["claro", "light"],
  ["escuro", "dark"],
] as const) {
  test.describe(`aparelho no ${modo}`, () => {
    test.use({ colorScheme: esquema });

    test(`SD-26: ligado, o filtro tem a marca e o fundo em tinta; desligado, sem marca, no ${modo}`, async ({
      page,
    }) => {
      const secao = await abrir(page);
      const papel = await calculada(page, CORES[modo].papel);
      const tinta = await calculada(page, CORES[modo].tinta);
      const filtro = secao
        .getByRole("figure", { name: "Desligado", exact: true })
        .getByRole("button", { name: "Não resolvidas" });
      const cores = () =>
        filtro.evaluate((no) => {
          const estilo = getComputedStyle(no);
          return { fundo: estilo.backgroundColor, texto: estilo.color };
        });

      await expect(filtro).toHaveAttribute("aria-pressed", "false");
      await expect(filtro.locator("svg")).toHaveCount(0);
      expect(await cores()).toEqual({ fundo: papel, texto: tinta });

      await filtro.click();
      await expect(filtro).toHaveAttribute("aria-pressed", "true");
      await expect(filtro.locator("svg")).toBeVisible();
      await expect.poll(cores).toEqual({ fundo: tinta, texto: papel });

      // Desligado de novo, a marca some.
      await filtro.click();
      await expect(filtro.locator("svg")).toHaveCount(0);
    });

    test(`SD-29: opção escolhida com fundo esmeralda, no ${modo}`, async ({ page }) => {
      const grupo = segmentado(await abrir(page));
      const esmeralda = await calculada(page, CORES[modo].esmeralda);
      const comFundoEsmeralda = () =>
        grupo
          .locator("label")
          .evaluateAll(
            (opcoes, cor) =>
              opcoes
                .filter((opcao) => getComputedStyle(opcao).backgroundColor === cor)
                .map((opcao) => opcao.textContent),
            esmeralda,
          );

      expect(await comFundoEsmeralda()).toEqual(["Geral"]);

      // O fundo acompanha a escolha, sempre numa opção só.
      await grupo.getByText("Simulados").click();
      await expect.poll(comFundoEsmeralda).toEqual(["Simulados"]);
      expect(await escolhidas(grupo)).toEqual(["Simulados"]);
    });
  });
}

test("SD-24: o rótulo de cada campo fica à vista, acima dele", async ({ page }) => {
  const secao = await abrir(page);
  const campos = await secao.getByRole("textbox").all();
  expect(campos).toHaveLength(4);

  for (const campo of campos) {
    const id = await campo.getAttribute("id");
    const rotulo = secao.locator(`label[for="${id ?? ""}"]`);
    await expect(rotulo).toBeVisible();
    const [doRotulo, doCampo] = [await rotulo.boundingBox(), await campo.boundingBox()];
    if (doRotulo === null || doCampo === null) throw new Error("O campo não está na tela.");
    expect(doRotulo.y + doRotulo.height).toBeLessThanOrEqual(doCampo.y);
  }
});

test.describe("alto contraste", () => {
  test.use({ contextOptions: { forcedColors: "active" } });

  test("SD-29: em alto contraste, a opção escolhida continua diferente das outras", async ({
    page,
  }) => {
    const grupo = segmentado(await abrir(page));
    expect(await page.evaluate(() => matchMedia("(forced-colors: active)").matches)).toBe(true);
    const fundo = (opcao: string) =>
      grupo.getByText(opcao).evaluate((no) => getComputedStyle(no).backgroundColor);

    const [geral, treino, simulados] = [
      await fundo("Geral"),
      await fundo("Treino"),
      await fundo("Simulados"),
    ];
    expect(treino).toBe(simulados);
    expect(geral).not.toBe(treino);
    expect(geral).toBe(await calculada(page, "Highlight"));
  });
});

test("SD-30: setas movem a escolha", async ({ page }) => {
  const grupo = segmentado(await abrir(page));
  await grupo.getByRole("radio", { name: "Geral" }).focus();

  // Para a frente, para trás e de uma ponta à outra. O foco vai junto.
  for (const [tecla, opcao] of [
    ["ArrowRight", "Treino"],
    ["ArrowRight", "Simulados"],
    ["ArrowRight", "Geral"],
    ["ArrowLeft", "Simulados"],
    ["ArrowUp", "Treino"],
    ["ArrowDown", "Simulados"],
  ] as const) {
    await page.keyboard.press(tecla);
    await expect.poll(() => escolhidas(grupo), `${tecla} leva a ${opcao}`).toEqual([opcao]);
    await expect(grupo.getByRole("radio", { name: opcao })).toBeFocused();
  }
});

test.describe("toque", () => {
  // O iPhone e o iPad já têm toque; assim o Chromium também faz o gesto.
  test.use({ hasTouch: true });

  test("SD-30: toque move a escolha", async ({ page }) => {
    const grupo = segmentado(await abrir(page));
    expect(await escolhidas(grupo)).toEqual(["Geral"]);

    await grupo.getByText("Treino").tap();
    await expect.poll(() => escolhidas(grupo)).toEqual(["Treino"]);

    await grupo.getByText("Simulados").tap();
    await expect.poll(() => escolhidas(grupo)).toEqual(["Simulados"]);
  });
});
