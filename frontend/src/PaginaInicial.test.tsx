import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { PaginaInicial } from "./PaginaInicial";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("FUND-01: a página mostra o título MedTeca e a situação do servidor", () => {
  // A API não responde neste teste: o que importa é a página montada.
  vi.stubGlobal("fetch", () => new Promise<Response>(() => undefined));

  render(<PaginaInicial />);

  expect(screen.getByRole("heading", { level: 1, name: "MedTeca" })).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("Verificando o servidor…");
});

test("SD-45: título com nome acessível MedTeca, escrito em duas partes", () => {
  vi.stubGlobal("fetch", () => new Promise<Response>(() => undefined));

  render(<PaginaInicial />);

  // O título de nível 1 é o nome escrito: "Med" e "Teca" em partes separadas,
  // para cada uma ter a sua cor, e o leitor de tela ouve uma palavra só.
  const titulo = screen.getByRole("heading", { level: 1, name: "MedTeca" });
  expect(titulo.textContent).toBe("MedTeca");
  expect([...titulo.children].map((parte) => parte.textContent)).toEqual(["Med", "Teca"]);
});
