import { expect, test, type Locator, type Page } from "@playwright/test";

import { calculada } from "./apoio";

// Seção Botões da página de demonstração (SD-17, SD-20 a SD-22), nos três
// perfis do playwright.config.ts.

// Cor Fita, da seção 2 de docs/design-e-ux.md.
const FITA = { claro: "oklch(44% 0.16 305)", escuro: "oklch(76% 0.11 305)" };

async function abrir(page: Page): Promise<Locator> {
  await page.goto("/demonstracao.html");
  await page.evaluate(() => document.fonts.ready);
  return page.getByRole("region", { name: "Botões" });
}

/** O botão mostrado com a legenda pedida; há duas legendas "Padrão", uma por tipo de botão. */
function botao(secao: Locator, legenda: string, nome: string): Locator {
  return secao
    .getByRole("figure", { name: legenda, exact: true })
    .getByRole("button", { name: nome });
}

test.describe("toque", () => {
  // O iPhone e o iPad já têm toque; assim o Chromium também faz o gesto.
  test.use({ hasTouch: true });

  test("SD-17: toque no iPhone aciona uma vez", async ({ page }) => {
    const secao = await abrir(page);
    await expect(secao).toHaveAttribute("data-acionamentos", "0");

    await botao(secao, "Padrão", "Responder").tap();
    await expect(secao).toHaveAttribute("data-acionamentos", "1");

    // Um acionamento repetido chegaria logo depois do primeiro: os navegadores
    // emulam o clique do mouse até 300 ms depois do toque.
    await page.waitForTimeout(500);
    await expect(secao).toHaveAttribute("data-acionamentos", "1");
  });

  test("SD-21: toque no iPhone alterna o Marcar", async ({ page }) => {
    const secao = await abrir(page);
    const marcar = botao(secao, "Desmarcada", "Marcar");
    await expect(marcar).toHaveAttribute("aria-pressed", "false");

    await marcar.tap();
    await expect(marcar).toHaveAttribute("aria-pressed", "true");
    await expect(marcar).toHaveText("Marcar");

    await marcar.tap();
    await expect(marcar).toHaveAttribute("aria-pressed", "false");
    await expect(marcar).toHaveText("Marcar");
  });
});

test("SD-18: carregando, o rótulo fica sem opacidade; desabilitado, com ela", async ({ page }) => {
  const secao = await abrir(page);
  const opacidade = (alvo: Locator) => alvo.evaluate((no) => getComputedStyle(no).opacity);

  // Com opacidade, "Salvando" ficaria abaixo dos 4,5:1 que a WCAG pede de um texto.
  expect(await opacidade(botao(secao, "Carregando", "Salvando"))).toBe("1");
  const desabilitado = secao.getByRole("button", { name: "Responder", disabled: true });
  expect(await opacidade(desabilitado.first())).toBe("0.45");
});

test("SD-20: pressionado, o botão fica com 98% do tamanho", async ({ page }) => {
  const secao = await abrir(page);
  const botoes = [
    botao(secao, "Padrão", "Responder"),
    botao(secao, "Padrão", "Reportar erro"),
    botao(secao, "Desmarcada", "Marcar"),
  ];

  for (const alvo of botoes) {
    await alvo.scrollIntoViewIfNeeded();
    // Largura e altura desenhadas, em relação às do botão solto.
    const solto = await alvo.boundingBox();
    if (solto === null) throw new Error("O botão não está na tela.");
    const tamanho = async () => {
      const caixa = await alvo.boundingBox();
      return [(caixa?.width ?? 0) / solto.width, (caixa?.height ?? 0) / solto.height].map((razao) =>
        razao.toFixed(3),
      );
    };

    await page.mouse.move(solto.x + solto.width / 2, solto.y + solto.height / 2);
    await page.mouse.down();
    await expect.poll(tamanho).toEqual(["0.980", "0.980"]);

    await page.mouse.up();
    await expect.poll(tamanho).toEqual(["1.000", "1.000"]);
  }
});

for (const [modo, esquema] of [
  ["claro", "light"],
  ["escuro", "dark"],
] as const) {
  test.describe(`aparelho no ${modo}`, () => {
    test.use({ colorScheme: esquema });

    test(`SD-22: marcado, o Marcar tem a fita preenchida e a borda na cor Fita, no ${modo}`, async ({
      page,
    }) => {
      const secao = await abrir(page);
      const fita = await calculada(page, FITA[modo]);
      const cores = (alvo: Locator) =>
        alvo.evaluate((no) => {
          const borda = getComputedStyle(no);
          const desenho = no.querySelector("svg path");
          if (desenho === null) throw new Error("O Marcar está sem o ícone.");
          const icone = getComputedStyle(desenho);
          return {
            bordas: [
              borda.borderTopColor,
              borda.borderRightColor,
              borda.borderBottomColor,
              borda.borderLeftColor,
            ],
            preenchimento: icone.fill,
            traco: icone.stroke,
          };
        });
      const naCorFita = { bordas: [fita, fita, fita, fita], preenchimento: fita, traco: fita };

      expect(await cores(botao(secao, "Marcada, com a fita roxa", "Marcar"))).toEqual(naCorFita);

      // Desmarcado, só o contorno do ícone, sem a cor; ao marcar, a fita aparece.
      const outro = botao(secao, "Desmarcada", "Marcar");
      const antes = await cores(outro);
      expect(antes.preenchimento).toBe("none");
      expect(antes.bordas).not.toContain(fita);
      await outro.click();
      await expect.poll(() => cores(outro)).toEqual(naCorFita);
    });
  });
}
