import type { Page } from "@playwright/test";

/**
 * Como o navegador escreve uma cor depois de calculada. Cada navegador tem o
 * seu jeito de escrever oklch; comparar com um elemento de referência na mesma
 * página evita depender disso.
 */
export async function calculada(page: Page, cor: string): Promise<string> {
  return page.evaluate((valor) => {
    const referencia = document.createElement("div");
    referencia.style.color = valor;
    document.body.append(referencia);
    const resultado = getComputedStyle(referencia).color;
    referencia.remove();
    return resultado;
  }, cor);
}
