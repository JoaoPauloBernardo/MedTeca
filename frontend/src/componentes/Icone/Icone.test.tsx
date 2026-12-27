import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Icone, type NomeDoIcone } from "./Icone";

afterEach(cleanup);

const NOMES: NomeDoIcone[] = [
  "marcador",
  "marca-de-selecao",
  "certo",
  "alerta",
  "informacao",
  "nuvem",
  "livro",
];

test.each(NOMES)("Icone: decorativo e escondido do leitor de tela: %s", (nome) => {
  const { container } = render(
    <button type="button">
      <Icone nome={nome} />
      Rótulo
    </button>,
  );

  // O desenho está na página, mas o nome do botão é só o texto dele.
  const desenho = container.querySelector("svg");
  expect(desenho?.querySelectorAll("path").length).toBeGreaterThan(0);
  expect(desenho?.getAttribute("aria-hidden")).toBe("true");
  expect(screen.getByRole("button").textContent).toBe("Rótulo");
  expect(screen.getByRole("button", { name: "Rótulo" })).toBeTruthy();
  expect(screen.queryByRole("img")).toBeNull();

  // Fora da ordem do foco: nem tabindex, nem o foco que o SVG pode receber sozinho.
  expect(desenho?.getAttribute("focusable")).toBe("false");
  expect(container.querySelector("svg[tabindex], svg [tabindex]")).toBeNull();
});
