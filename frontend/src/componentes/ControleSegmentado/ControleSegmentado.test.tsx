import { cleanup, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, expect, test } from "vitest";

import { clicar } from "../gestos";
import { ControleSegmentado } from "./ControleSegmentado";

afterEach(cleanup);

const OPCOES = [
  { valor: "geral", rotulo: "Geral" },
  { valor: "treino", rotulo: "Treino" },
  { valor: "simulados", rotulo: "Simulados" },
] as const;

/** Uma tela com o controle, que guarda a escolha como as telas do app farão. */
function Tela({ rotuloVisivel }: { rotuloVisivel?: boolean }) {
  const [escopo, setEscopo] = useState<(typeof OPCOES)[number]["valor"]>("geral");
  return (
    <ControleSegmentado
      rotulo="Mostrar o desempenho de"
      rotuloVisivel={rotuloVisivel}
      opcoes={OPCOES}
      value={escopo}
      onChange={setEscopo}
    />
  );
}

test("SD-29: grupo com nome acessível", () => {
  const { rerender } = render(<Tela />);

  // Só para o leitor de tela: o grupo tem o nome, e o texto não está na página.
  expect(screen.getByRole("radiogroup", { name: "Mostrar o desempenho de" })).toBeTruthy();
  expect(screen.queryByText("Mostrar o desempenho de")).toBeNull();

  // Visível: o mesmo nome, agora escrito.
  rerender(<Tela key="visivel" rotuloVisivel />);
  expect(screen.getByRole("radiogroup", { name: "Mostrar o desempenho de" })).toBeTruthy();
  expect(screen.getByText("Mostrar o desempenho de")).toBeTruthy();
});

test("SD-29: exatamente uma opção escolhida", () => {
  render(<Tela />);
  const escolhidas = () =>
    screen
      .getAllByRole<HTMLInputElement>("radio")
      .filter((opcao) => opcao.checked)
      .map((opcao) => opcao.value);
  const opcao = (nome: string) => screen.getByText(nome);

  expect(screen.getAllByRole("radio")).toHaveLength(3);
  expect(escolhidas()).toEqual(["geral"]);

  clicar(opcao("Treino"));
  expect(escolhidas()).toEqual(["treino"]);

  // Clicar na escolhida não a desliga.
  clicar(opcao("Treino"));
  expect(escolhidas()).toEqual(["treino"]);
});
