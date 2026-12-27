// @vitest-environment node
/// <reference types="node" />
import { readFileSync } from "node:fs";

import { describe, expect, test } from "vitest";

// O arquivo de tokens é lido como texto: cada valor tem de estar lá do jeito
// que docs/design-e-ux.md diz (seções 2 a 4). A leitura é pelo disco porque o
// Vitest entrega os arquivos CSS vazios, mesmo com ?raw.
const tokens = readFileSync(new URL("./tokens.css", import.meta.url), "utf-8");

/** Valor declarado de uma propriedade CSS em tokens.css, sem espaços nas pontas. */
function valor(nome: string): string {
  const declaracoes = [
    ...tokens.matchAll(new RegExp(`(?:^|[;{\\s])${nome}\\s*:\\s*([^;]+);`, "g")),
  ];
  expect(declaracoes, `${nome} declarado uma vez só`).toHaveLength(1);
  return (declaracoes[0]?.[1] ?? "").replace(/\s+/g, " ").trim();
}

/** Os valores claro e escuro de uma cor: `light-dark(claro, escuro)` ou um valor único. */
function cor(nome: string): { claro: string; escuro: string } {
  const declarado = valor(nome);
  const par = /^light-dark\((oklch\([^)]*\)), (oklch\([^)]*\))\)$/.exec(declarado);
  if (par) {
    return { claro: par[1] ?? "", escuro: par[2] ?? "" };
  }
  return { claro: declarado, escuro: declarado };
}

// Tabela da seção 2 de docs/design-e-ux.md.
const CORES: [string, string, string, string][] = [
  ["Papel", "--cor-papel", "oklch(98.6% 0.006 160)", "oklch(17% 0.015 165)"],
  ["Superfície", "--cor-superficie", "oklch(96.5% 0.01 160)", "oklch(21% 0.018 165)"],
  ["Fio", "--cor-fio", "oklch(89% 0.014 160)", "oklch(31% 0.02 165)"],
  ["Tinta", "--cor-tinta", "oklch(23% 0.02 165)", "oklch(94% 0.008 160)"],
  ["Tinta secundária", "--cor-tinta-secundaria", "oklch(49% 0.02 165)", "oklch(72% 0.015 160)"],
  ["Esmeralda", "--cor-esmeralda", "oklch(40% 0.11 163)", "oklch(68% 0.14 160)"],
  ["Esmeralda, toque", "--cor-esmeralda-toque", "oklch(35% 0.1 163)", "oklch(74% 0.13 160)"],
  [
    "Texto sobre a esmeralda",
    "--cor-sobre-esmeralda",
    "oklch(99% 0.005 160)",
    "oklch(18% 0.02 165)",
  ],
  ["Foco", "--cor-foco", "oklch(55% 0.14 163)", "oklch(82% 0.11 163)"],
  ["Acerto", "--cor-acerto", "oklch(46% 0.12 150)", "oklch(78% 0.12 150)"],
  ["Erro", "--cor-erro", "oklch(48% 0.16 18)", "oklch(74% 0.13 20)"],
  ["Atenção", "--cor-atencao", "oklch(52% 0.12 70)", "oklch(80% 0.12 80)"],
  ["Texto sobre status", "--cor-sobre-status", "oklch(99% 0.005 160)", "oklch(17% 0.015 165)"],
  ["Destaque", "--cor-destaque", "oklch(91% 0.05 163)", "oklch(34% 0.06 163)"],
  ["Texto do destaque", "--cor-texto-destaque", "oklch(23% 0.02 165)", "oklch(94% 0.008 160)"],
  ["Teca", "--cor-teca", "oklch(44% 0.16 305)", "oklch(94% 0.025 85)"],
  ["Fita", "--cor-fita", "oklch(44% 0.16 305)", "oklch(76% 0.11 305)"],
  ["Capa", "--cor-capa", "oklch(28% 0.12 305)", "oklch(28% 0.12 305)"],
  ["Verde da capa", "--cor-verde-capa", "oklch(63% 0.15 160)", "oklch(63% 0.15 160)"],
  ["Casca de ovo", "--cor-casca-de-ovo", "oklch(94% 0.025 85)", "oklch(94% 0.025 85)"],
];

describe("SD-01: cada cor da seção 2 com o valor oklch exato do claro e do escuro", () => {
  test.each(CORES)("SD-01: %s", (_papel, nome, claro, escuro) => {
    expect(cor(nome)).toEqual({ claro, escuro });
  });

  test("SD-01: a raiz segue o aparelho e data-aparencia fixa o modo", () => {
    // light-dark() escolhe o valor pelo color-scheme: o da raiz segue o
    // aparelho, e data-aparencia fixa um dos dois (SD-02 a SD-04).
    expect(tokens).toMatch(/:root\s*\{[^}]*color-scheme:\s*light dark;/);
    expect(tokens).toMatch(/:root\[data-aparencia="claro"\]\s*\{\s*color-scheme:\s*light;\s*\}/);
    expect(tokens).toMatch(/:root\[data-aparencia="escuro"\]\s*\{\s*color-scheme:\s*dark;\s*\}/);
  });
});

/** Peso, tamanho, entrelinha e primeira fonte de um token `font` abreviado. */
function tipo(nome: string): { peso: string; tamanho: string; entrelinha: string; fonte: string } {
  const partes = /^(\d+) ([\d.]+rem)\/([\d.]+) var\((--fonte-[a-z]+)\)$/.exec(valor(nome));
  expect(partes, `${nome} no formato "peso tamanho/entrelinha var(--fonte-...)"`).not.toBeNull();
  const fonte =
    valor(partes?.[4] ?? "")
      .split(",")[0]
      ?.trim() ?? "";
  return {
    peso: partes?.[1] ?? "",
    tamanho: partes?.[2] ?? "",
    entrelinha: partes?.[3] ?? "",
    fonte,
  };
}

describe("SD-06: os sete papéis tipográficos em rem, com fonte, peso e tamanho", () => {
  const LITERATA = '"Literata Variable"';
  const FIGTREE = '"Figtree Variable"';

  test.each([
    ["número de destaque", "--tipo-figura", LITERATA, "600", "3.25rem"],
    ["título de tela", "--tipo-titulo", LITERATA, "600", "1.75rem"],
    ["título de seção", "--tipo-secao", LITERATA, "600", "1.1875rem"],
    ["leitura", "--tipo-leitura", LITERATA, "400", "1.0625rem"],
    ["interface", "--tipo-interface", FIGTREE, "400", "1rem"],
    ["interface, forte", "--tipo-interface-forte", FIGTREE, "600", "1rem"],
    ["apoio", "--tipo-apoio", FIGTREE, "400", "0.875rem"],
    ["nota", "--tipo-nota", FIGTREE, "500", "0.8125rem"],
  ])("SD-06: %s", (_papel, nome, fonte, peso, tamanho) => {
    expect(tipo(nome)).toMatchObject({ fonte, peso, tamanho });
  });

  test("SD-06: leitura com entrelinha 1,6", () => {
    expect(tipo("--tipo-leitura").entrelinha).toBe("1.6");
  });

  test("SD-06: fontes de reserva com serifa e sem serifa", () => {
    expect(valor("--fonte-leitura")).toMatch(/^"Literata Variable", .*\bserif$/);
    expect(valor("--fonte-interface")).toMatch(/^"Figtree Variable", .*\bsans-serif$/);
  });
});

describe("SD-12: espaços e cantos", () => {
  test("SD-12: espaços de 4, 8, 12, 16, 24, 40 e 64 px", () => {
    expect(
      ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"].map((passo) => valor(`--espaco-${passo}`)),
    ).toEqual(["4px", "8px", "12px", "16px", "24px", "40px", "64px"]);
  });

  test("SD-12: cantos de controles 8 px, painéis 14 px, etiquetas 6 px e barras redondas", () => {
    expect({
      controle: valor("--canto-controle"),
      painel: valor("--canto-painel"),
      etiqueta: valor("--canto-etiqueta"),
      barra: valor("--canto-redondo"),
    }).toEqual({ controle: "8px", painel: "14px", etiqueta: "6px", barra: "999px" });
  });

  test("SD-12: alvo de toque de 44 px", () => {
    expect(valor("--alvo-toque")).toBe("44px");
  });
});

describe("SD-14: movimento", () => {
  test("SD-14: 120 ms para cores, 220 ms para aparecer e a curva que assenta devagar", () => {
    expect({
      cor: valor("--duracao-cor"),
      aparecer: valor("--duracao-aparecer"),
      curva: valor("--curva"),
    }).toEqual({ cor: "120ms", aparecer: "220ms", curva: "cubic-bezier(0.16, 1, 0.3, 1)" });
  });
});
