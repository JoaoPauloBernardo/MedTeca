/// <reference types="node" />
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "vitest";

// Geometria do ícone da aba (SD-47), pela seção 1 de docs/design-e-ux.md:
// grade de 120, canto 27 com fio de borda, aro de raio 34 e traço 5, M com 40
// de corpo e fita de x = 80 a 93 até y = 23,5, com recorte em V até y = 18.
// O teste roda no jsdom, onde import.meta.url não é um caminho de arquivo; o
// Vitest roda na pasta do frontend.
const texto = readFileSync(join(process.cwd(), "public", "icone.svg"), "utf-8");
const svg = new DOMParser().parseFromString(texto, "image/svg+xml").documentElement;

const FUNDO = "oklch(99.5% 0.002 160)";
const FIO = "oklch(88% 0.01 160)";
const ESMERALDA = "oklch(40% 0.11 163)";
const FITA = "oklch(44% 0.16 305)";

function atributos(elemento: Element | undefined, nomes: string[]): Record<string, string | null> {
  return Object.fromEntries(nomes.map((nome) => [nome, elemento?.getAttribute(nome) ?? null]));
}

/** Os pares de números de um path com comandos absolutos (M, L, Q, H, V, Z). */
function pontos(d: string): [number, number][] {
  const lista: [number, number][] = [];
  let atual: [number, number] = [0, 0];
  for (const [, comando, args] of d.matchAll(/([MLQHVZ])([^MLQHVZ]*)/g)) {
    const n = (args ?? "")
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    if (comando === "H") atual = [n[0] ?? 0, atual[1]];
    else if (comando === "V") atual = [atual[0], n[0] ?? 0];
    else {
      for (let i = 0; i + 1 < n.length; i += 2) {
        atual = [n[i] ?? 0, n[i + 1] ?? 0];
        lista.push(atual);
      }
      continue;
    }
    lista.push(atual);
  }
  return lista;
}

test("SD-47: geometria do ícone, cores e nenhum texto", () => {
  expect(svg.getAttribute("viewBox")).toBe("0 0 120 120");
  // Sem elemento text: o ícone da aba não carrega fonte, e o M é contorno.
  expect(svg.getElementsByTagName("text")).toHaveLength(0);

  const desenho = [...svg.children];
  const [fundo, aro, letra, fio, fita] = desenho;
  expect(desenho.map((elemento) => elemento.tagName)).toEqual([
    "rect",
    "circle",
    "path",
    "rect",
    "path",
  ]);

  // Fundo branco com canto de raio 27.
  expect(atributos(fundo, ["width", "height", "rx", "fill"])).toEqual({
    width: "120",
    height: "120",
    rx: "27",
    fill: FUNDO,
  });
  // Aro esmeralda no centro, raio 34 e traço 5.
  expect(atributos(aro, ["cx", "cy", "r", "stroke-width", "stroke", "fill"])).toEqual({
    cx: "60",
    cy: "60",
    r: "34",
    "stroke-width": "5",
    stroke: ESMERALDA,
    fill: "none",
  });
  // Fio de borda claro, acompanhando o canto.
  expect(
    atributos(fio, ["x", "y", "width", "height", "rx", "stroke", "stroke-width", "fill"]),
  ).toEqual({
    x: "0.75",
    y: "0.75",
    width: "118.5",
    height: "118.5",
    rx: "26.25",
    stroke: FIO,
    "stroke-width": "1.5",
    fill: "none",
  });
  // Fita roxa por cima do fio: de x = 80 a 93, da borda de cima até 23,5,
  // com o recorte em V até 18.
  expect(fita?.getAttribute("fill")).toBe(FITA);
  const pontosDaFita = pontos(fita?.getAttribute("d") ?? "");
  expect(pontosDaFita).toEqual([
    [80, 0],
    [93, 0],
    [93, 23.5],
    [86.5, 18],
    [80, 23.5],
  ]);
  // A fita não encosta no aro: o ponto dela mais perto do centro fica fora
  // do raio externo do aro (34 + 2,5).
  const maisPerto = Math.min(
    ...[
      [80, 23.5],
      [93, 23.5],
    ].map(([x = 0, y = 0]) => Math.hypot(x - 60, y - 60)),
  );
  expect(maisPerto).toBeGreaterThan(34 + 2.5);

  // M esmeralda, centrado, dentro do aro (raio interno 31,5), com a altura
  // das maiúsculas da Literata em corpo 40 (cerca de 28) e a base em 73,5.
  expect(letra?.getAttribute("fill")).toBe(ESMERALDA);
  const pontosDaLetra = pontos(letra?.getAttribute("d") ?? "");
  const xs = pontosDaLetra.map(([x]) => x);
  const ys = pontosDaLetra.map(([, y]) => y);
  const [esquerda, direita, topo, base] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  expect(Math.abs((esquerda + direita) / 2 - 60)).toBeLessThan(1);
  expect(base).toBeCloseTo(73.5, 1);
  expect(base - topo).toBeGreaterThan(24);
  expect(base - topo).toBeLessThan(32);
  for (const [x, y] of pontosDaLetra) {
    expect(Math.hypot(x - 60, y - 60)).toBeLessThan(34 - 2.5);
  }
});
