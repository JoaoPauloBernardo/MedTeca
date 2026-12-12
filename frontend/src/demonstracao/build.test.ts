// @vitest-environment node
/// <reference types="node" />
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { build } from "vite";
import { afterAll, expect, test } from "vitest";

// O build de produção roda de verdade, com o vite.config.ts do projeto, numa
// pasta temporária fora do repositório (SD-38).
const raizDoFrontend = fileURLToPath(new URL("../..", import.meta.url));
const saida = mkdtempSync(join(tmpdir(), "medteca-build-"));

afterAll(() => {
  rmSync(saida, { recursive: true, force: true });
});

/** Todos os arquivos da saída, com o caminho relativo a ela. */
function arquivos(pasta: string, prefixo = ""): string[] {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((item) =>
    item.isDirectory()
      ? arquivos(join(pasta, item.name), `${prefixo}${item.name}/`)
      : [`${prefixo}${item.name}`],
  );
}

test("SD-38: o build não leva a demonstração nem o código dela", { timeout: 120_000 }, async () => {
  await build({
    root: raizDoFrontend,
    configFile: join(raizDoFrontend, "vite.config.ts"),
    // O Vitest roda em modo de teste; o build aqui é o de produção.
    mode: "production",
    logLevel: "silent",
    build: { outDir: saida, emptyOutDir: true },
  });

  const gerados = arquivos(saida);
  // A saída não está vazia: tem a página do app.
  expect(gerados).toContain("index.html");
  expect(gerados.some((arquivo) => arquivo.endsWith(".js"))).toBe(true);

  // Nem a página da demonstração nem o código dela entram.
  expect(gerados.filter((arquivo) => /demonstracao/i.test(arquivo))).toEqual([]);
  const comCodigoDaDemonstracao = gerados.filter((arquivo) => {
    if (!/\.(html|js|css)$/.test(arquivo)) return false;
    const conteudo = readFileSync(join(saida, arquivo), "utf-8");
    return /demonstracao|Sistema de design|Revisão dos erros/.test(conteudo);
  });
  expect(comCodigoDaDemonstracao).toEqual([]);
});
