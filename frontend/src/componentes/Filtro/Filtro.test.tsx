import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { apertar, clicar, focar } from "../gestos";
import { Filtro } from "./Filtro";

afterEach(cleanup);

test("SD-25: alterna ligado e desligado", () => {
  render(<Filtro>Erradas</Filtro>);
  const filtro = screen.getByRole("button", { name: "Erradas" });
  const ligado = () => filtro.getAttribute("aria-pressed");
  expect(ligado()).toBe("false");

  clicar(filtro);
  expect(ligado()).toBe("true");
  clicar(filtro);
  expect(ligado()).toBe("false");

  focar(filtro);
  apertar("Enter");
  expect(ligado()).toBe("true");
  apertar(" ");
  expect(ligado()).toBe("false");
});

test("SD-28: filtro desabilitado ignora clique e teclado", () => {
  const { rerender } = render(<Filtro>Erradas</Filtro>);
  const filtro = screen.getByRole("button", { name: "Erradas" });
  const ligado = () => filtro.getAttribute("aria-pressed");
  // Cada gesto liga ou desliga o filtro habilitado.
  const gestos = [
    () => {
      clicar(filtro);
    },
    () => {
      focar(filtro);
      apertar("Enter");
    },
    () => {
      focar(filtro);
      apertar(" ");
    },
  ];
  for (const gesto of gestos) {
    const antes = ligado();
    gesto();
    expect(ligado()).not.toBe(antes);
  }

  rerender(<Filtro isDisabled>Erradas</Filtro>);
  const parado = ligado();
  for (const gesto of gestos) {
    gesto();
    expect(ligado()).toBe(parado);
  }
  expect(filtro.hasAttribute("disabled")).toBe(true);
});
