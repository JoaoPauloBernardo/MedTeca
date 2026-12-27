// @vitest-environment node
/// <reference types="node" />
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

import { expect, test } from "vitest";

// Cada pacote de fonte instalado declara a OFL-1.1 e traz o arquivo da
// licença (SD-11, seção 6.E.7). Lê o pacote que o pnpm instalou, não uma cópia.
const require = createRequire(import.meta.url);

function lerDoPacote(pacote: string, arquivo: string): string {
  return readFileSync(require.resolve(`${pacote}/${arquivo}`), "utf-8");
}

test.each([
  ["literata", "@fontsource-variable/literata", "Literata"],
  ["figtree", "@fontsource-variable/figtree", "Figtree"],
])("SD-11: %s declara a OFL-1.1 e traz o arquivo da licença", (_nome, pacote, autoria) => {
  const manifesto = JSON.parse(lerDoPacote(pacote, "package.json")) as { license?: unknown };
  expect(manifesto.license).toBe("OFL-1.1");

  const licenca = lerDoPacote(pacote, "LICENSE");
  expect(licenca).toContain("SIL Open Font License, Version 1.1");
  expect(licenca).toContain("PERMISSION & CONDITIONS");
  // O aviso de direitos autorais é o da própria fonte.
  expect(licenca).toMatch(new RegExp(`Copyright .*${autoria}`));
});
