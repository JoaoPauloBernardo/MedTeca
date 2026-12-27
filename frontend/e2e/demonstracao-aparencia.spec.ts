import { expect, test, type Page } from "@playwright/test";

import { calculada } from "./apoio";

// Controle de aparência da demonstração (SD-04), nos três perfis do
// playwright.config.ts.

// Papel e tinta da seção 2 de docs/design-e-ux.md.
const CORES = {
  claro: { papel: "oklch(98.6% 0.006 160)", tinta: "oklch(23% 0.02 165)" },
  escuro: { papel: "oklch(17% 0.015 165)", tinta: "oklch(94% 0.008 160)" },
};

async function escolher(page: Page, aparencia: "Auto" | "Claro" | "Escuro"): Promise<void> {
  await page.getByRole("radiogroup", { name: "Aparência" }).getByText(aparencia).click();
}

/** Confere o papel e a tinta que a página mostra. */
async function esperarModo(page: Page, modo: "claro" | "escuro"): Promise<void> {
  const esperado = {
    papel: await calculada(page, CORES[modo].papel),
    tinta: await calculada(page, CORES[modo].tinta),
  };
  await expect
    .poll(() =>
      page.evaluate(() => {
        const estilo = getComputedStyle(document.body);
        return { papel: estilo.backgroundColor, tinta: estilo.color };
      }),
    )
    .toEqual(esperado);
}

test("SD-04: o controle Escuro fixa o escuro", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/demonstracao.html");
  await esperarModo(page, "claro");

  await escolher(page, "Escuro");
  await expect(page.locator("html")).toHaveAttribute("data-aparencia", "escuro");
  await esperarModo(page, "escuro");

  // O Claro também vence o aparelho, agora no escuro.
  await page.emulateMedia({ colorScheme: "dark" });
  await escolher(page, "Claro");
  await expect(page.locator("html")).toHaveAttribute("data-aparencia", "claro");
  await esperarModo(page, "claro");
});

test("SD-04: o controle Auto volta a seguir o aparelho", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/demonstracao.html");
  await escolher(page, "Escuro");
  await esperarModo(page, "escuro");

  await escolher(page, "Auto");
  await expect(page.locator("html")).not.toHaveAttribute("data-aparencia");
  await esperarModo(page, "claro");

  // Segue o aparelho de verdade: quando ele muda, a página muda junto.
  await page.emulateMedia({ colorScheme: "dark" });
  await esperarModo(page, "escuro");
});

test("SD-04: a escolha não fica guardada", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/demonstracao.html");
  await escolher(page, "Escuro");
  await esperarModo(page, "escuro");

  await page.reload();
  await expect(
    page.getByRole("radiogroup", { name: "Aparência" }).getByRole("radio", { name: "Auto" }),
  ).toBeChecked();
  await esperarModo(page, "claro");
});
