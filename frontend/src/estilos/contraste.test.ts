// @vitest-environment node
/// <reference types="node" />
import { readFileSync } from "node:fs";

import { expect, test } from "vitest";

import { lerOklch, misturarOklab, paraSrgb, razaoDeContraste, type Oklab } from "./contraste";

// Lido do disco: o Vitest entrega os arquivos CSS vazios, mesmo com ?raw.
const tokens = readFileSync(new URL("./tokens.css", import.meta.url), "utf-8");

type Modo = "claro" | "escuro";

/** Valor de um token de cor no modo pedido, lido de tokens.css. */
function token(nome: string, modo: Modo): Oklab {
  const declarado = new RegExp(`(?:^|[;{\\s])--cor-${nome}\\s*:\\s*([^;]+);`).exec(tokens)?.[1];
  if (declarado === undefined) {
    throw new Error(`--cor-${nome} não está em tokens.css`);
  }
  const par = /^light-dark\((oklch\([^)]*\)),\s*(oklch\([^)]*\))\)$/.exec(declarado.trim());
  const texto = par ? (modo === "claro" ? par[1] : par[2]) : declarado;
  return lerOklch(texto ?? "");
}

test("SD-05: conversão de oklch para sRGB e razão de contraste", () => {
  const branco = lerOklch("oklch(100% 0 0)");
  const preto = lerOklch("oklch(0% 0 0)");

  const emBranco = paraSrgb(branco);
  expect(emBranco.r).toBeCloseTo(1, 3);
  expect(emBranco.g).toBeCloseTo(1, 3);
  expect(emBranco.b).toBeCloseTo(1, 3);
  expect(paraSrgb(preto)).toEqual({ r: 0, g: 0, b: 0 });
  expect(razaoDeContraste(branco, preto)).toBeCloseTo(21, 2);
  expect(razaoDeContraste(preto, branco)).toBeCloseTo(21, 2);

  // Valores de referência da CSS Color 4: o vermelho puro, rgb(255 0 0), é
  // oklch(62.8% 0.2577 29.23); o cinza rgb(128 128 128) é oklch(59.987% 0 0).
  // Erro aceito: abaixo de 0,5% de cada canal.
  const vermelho = paraSrgb(lerOklch("oklch(62.8% 0.2577 29.23)"));
  expect(Math.abs(vermelho.r - 1)).toBeLessThan(0.005);
  expect(Math.abs(vermelho.g - 0)).toBeLessThan(0.005);
  expect(Math.abs(vermelho.b - 0)).toBeLessThan(0.005);
  const cinza = paraSrgb(lerOklch("oklch(59.987% 0 0)"));
  for (const canal of [cinza.r, cinza.g, cinza.b]) {
    expect(Math.abs(canal - 128 / 255)).toBeLessThan(0.005);
  }

  // A mistura em oklab é a média ponderada: 10% de preto sobre branco tira
  // 10% do L e nada mais.
  expect(misturarOklab(preto, 0.1, branco)).toEqual({ l: 0.9, a: 0, b: 0 });
});

// Tabela "Pares de contraste" da spec. Um fundo "aviso-<tom>" é a mistura de
// 10% do tom sobre o papel, em oklab, como o fundo dos avisos.
const PARES: [string, string, number][] = [
  ["tinta", "papel", 4.5],
  ["tinta", "superficie", 4.5],
  ["tinta-secundaria", "papel", 4.5],
  ["tinta-secundaria", "superficie", 4.5],
  ["esmeralda", "papel", 4.5],
  ["sobre-esmeralda", "esmeralda", 4.5],
  ["sobre-esmeralda", "esmeralda-toque", 4.5],
  ["acerto", "papel", 4.5],
  ["erro", "papel", 4.5],
  ["atencao", "papel", 4.5],
  ["sobre-status", "acerto", 4.5],
  ["sobre-status", "erro", 4.5],
  ["texto-destaque", "destaque", 4.5],
  ["teca", "papel", 4.5],
  ["papel", "tinta", 4.5],
  // Fundos dos avisos de informação (tom da tinta secundária), sucesso e erro.
  ["tinta", "aviso-tinta-secundaria", 4.5],
  ["tinta", "aviso-acerto", 4.5],
  ["tinta", "aviso-erro", 4.5],
  ["verde-capa", "capa", 4.5],
  ["casca-de-ovo", "capa", 4.5],
  ["foco", "papel", 3],
  ["foco", "superficie", 3],
  ["tinta-secundaria", "papel", 3],
  ["fita", "papel", 3],
  ["erro", "papel", 3],
];

function fundo(nome: string, modo: Modo): Oklab {
  if (nome.startsWith("aviso-")) {
    return misturarOklab(token(nome.slice("aviso-".length), modo), 0.1, token("papel", modo));
  }
  return token(nome, modo);
}

test("SD-05: todos os pares de contraste passam nos dois modos", () => {
  const reprovados: string[] = [];
  for (const modo of ["claro", "escuro"] as const) {
    for (const [primeiroPlano, nomeDoFundo, minimo] of PARES) {
      const razao = razaoDeContraste(token(primeiroPlano, modo), fundo(nomeDoFundo, modo));
      if (razao < minimo) {
        reprovados.push(
          `${modo}: ${primeiroPlano} sobre ${nomeDoFundo} = ${razao.toFixed(2)}:1 (mínimo ${String(minimo)}:1)`,
        );
      }
    }
  }
  expect(reprovados).toEqual([]);
});
