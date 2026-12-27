import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { apertar, clicar, focar } from "../gestos";
import { BotaoMarcar } from "./BotaoMarcar";

afterEach(cleanup);

test("SD-21: alterna marcado e desmarcado", () => {
  render(<BotaoMarcar />);
  const botao = screen.getByRole("button");
  const marcado = () => botao.getAttribute("aria-pressed");
  expect(marcado()).toBe("false");

  clicar(botao);
  expect(marcado()).toBe("true");
  clicar(botao);
  expect(marcado()).toBe("false");

  focar(botao);
  apertar("Enter");
  expect(marcado()).toBe("true");
  apertar(" ");
  expect(marcado()).toBe("false");
});

test("SD-21: rótulo continua Marcar", () => {
  render(<BotaoMarcar />);
  const botao = screen.getByRole("button", { name: "Marcar" });

  clicar(botao);

  // Marcado, e com o mesmo nome e o mesmo texto de antes.
  expect(screen.getByRole("button", { name: "Marcar", pressed: true })).toBe(botao);
  expect(botao.textContent).toBe("Marcar");
});
