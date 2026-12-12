import { expect, test, type Locator, type Page } from "@playwright/test";

// Papéis tipográficos na página de demonstração (SD-06 a SD-08), nos três
// perfis do playwright.config.ts.

async function abrir(page: Page): Promise<Locator> {
  await page.goto("/demonstracao.html");
  await page.evaluate(() => document.fonts.ready);
  return page.getByRole("region", { name: "Tipografia" });
}

/** Fonte, peso, tamanho e entrelinha calculados de um elemento. */
async function tipo(elemento: Locator) {
  return elemento.evaluate((no) => {
    const estilo = getComputedStyle(no);
    return {
      fonte: estilo.fontFamily.split(",")[0]?.replace(/"/g, "").trim(),
      peso: estilo.fontWeight,
      tamanho: estilo.fontSize,
      entrelinha: estilo.lineHeight,
      numeros: estilo.fontVariantNumeric,
    };
  });
}

// Seção 3 de docs/design-e-ux.md, com a letra do aparelho no tamanho padrão (16 px).
const PAPEIS = [
  { exemplo: "62%", fonte: "Literata Variable", peso: "600", px: 52 },
  { exemplo: "Revisão dos erros", fonte: "Literata Variable", peso: "600", px: 28 },
  { exemplo: "Temas mais fracos", fonte: "Literata Variable", peso: "600", px: 19 },
  { exemplo: "[FICTÍCIO] Texto de leitura", fonte: "Literata Variable", peso: "400", px: 17 },
  {
    exemplo: "e Opção B, com um texto de interface",
    fonte: "Figtree Variable",
    peso: "400",
    px: 16,
  },
  { exemplo: "Origem: prova fictícia", fonte: "Figtree Variable", peso: "400", px: 14 },
  { exemplo: "Números de exemplo [FICTÍCIO].", fonte: "Figtree Variable", peso: "500", px: 13 },
];

test("SD-06: papéis tipográficos aplicados na demonstração", async ({ page }) => {
  const secao = await abrir(page);

  for (const papel of PAPEIS) {
    const exemplo = secao.getByText(papel.exemplo);
    expect(await tipo(exemplo), papel.exemplo).toMatchObject({
      fonte: papel.fonte,
      peso: papel.peso,
      tamanho: `${String(papel.px)}px`,
    });
  }
  // O número de destaque usa números tabulares; a leitura, entrelinha 1,6.
  expect((await tipo(secao.getByText("62%"))).numeros).toBe("tabular-nums");
  // 1,6 × 17 px = 27,2 px; o WebKit arredonda a entrelinha calculada para o pixel.
  const entrelinha = (await tipo(secao.getByText("[FICTÍCIO] Texto de leitura"))).entrelinha;
  expect(parseFloat(entrelinha)).toBeCloseTo(27.2, 0);
  // O 600 da interface fica no trecho forte.
  expect(await tipo(secao.getByText("Responder", { exact: true }))).toMatchObject({
    fonte: "Figtree Variable",
    peso: "600",
    tamanho: "16px",
  });
});

test("SD-07: com a letra em 200%, todo texto dobra e a leitura passa de 17 para 34 px", async ({
  page,
}) => {
  const secao = await abrir(page);
  const tituloDaPagina = page.getByRole("heading", { level: 1 });
  const tituloAntes = parseFloat((await tipo(tituloDaPagina)).tamanho);
  // A letra do aparelho em 200% é o tamanho de fonte padrão da raiz em dobro;
  // tudo em rem acompanha.
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });

  // O título da página, que muda de tamanho com a largura da tela, também dobra.
  expect(parseFloat((await tipo(tituloDaPagina)).tamanho)).toBeCloseTo(tituloAntes * 2, 1);
  for (const papel of PAPEIS) {
    expect((await tipo(secao.getByText(papel.exemplo))).tamanho, papel.exemplo).toBe(
      `${String(papel.px * 2)}px`,
    );
  }
  expect((await tipo(secao.getByText("[FICTÍCIO] Texto de leitura"))).tamanho).toBe("34px");
});

/** Quantos caracteres cabem em cada linha desenhada do elemento. */
async function caracteresPorLinha(elemento: Locator): Promise<number[]> {
  return elemento.evaluate((no) => {
    const linhas = new Map<number, string>();
    const percurso = document.createTreeWalker(no, NodeFilter.SHOW_TEXT);
    const intervalo = document.createRange();
    for (let texto = percurso.nextNode(); texto !== null; texto = percurso.nextNode()) {
      const conteudo = texto.textContent ?? "";
      for (let i = 0; i < conteudo.length; i++) {
        intervalo.setStart(texto, i);
        intervalo.setEnd(texto, i + 1);
        const caixa = intervalo.getClientRects()[0];
        if (caixa === undefined) continue;
        const topo = Math.round(caixa.top);
        linhas.set(topo, (linhas.get(topo) ?? "") + conteudo.charAt(i));
      }
    }
    return [...linhas.values()].map((linha) => linha.trim().length);
  });
}

test("SD-08: o texto de leitura fica em cerca de 68 caracteres por linha, nenhuma acima de 75", async ({
  page,
}) => {
  const secao = await abrir(page);
  const leitura = secao.getByText("[FICTÍCIO] Texto de leitura");

  const linhas = await caracteresPorLinha(leitura);
  // A coluna só chega à medida quando a tela tem espaço para ela.
  const naMedida = await leitura.evaluate(
    (no) => no.getBoundingClientRect().width >= 34 * parseFloat(getComputedStyle(no).fontSize) - 1,
  );

  // A medida é uma largura (34em), não uma contagem de letras: num texto
  // comum, a linha mais longa fica perto de 68. Sem o limite, a coluna da
  // tela larga do Chromium passaria de 90 caracteres por linha.
  expect(linhas.length).toBeGreaterThanOrEqual(2);
  expect(Math.max(...linhas)).toBeLessThanOrEqual(75);
  // Na tela larga do Chromium a coluna chega à medida; o limite de baixo
  // é conferido ao menos ali.
  if (test.info().project.name === "chromium") {
    expect(naMedida).toBe(true);
  }
  if (naMedida) {
    expect(Math.max(...linhas)).toBeGreaterThanOrEqual(60);
  }
});
