import { cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";

import { clicar, digitar, focar } from "../gestos";
import { CampoDeTexto } from "./CampoDeTexto";

afterEach(cleanup);

/** Os textos que o leitor de tela lê junto com o campo, pelo aria-describedby. */
function descricao(campo: HTMLElement): (string | null | undefined)[] {
  const ids = campo.getAttribute("aria-describedby")?.split(" ") ?? [];
  return ids.map((id) => document.getElementById(id)?.textContent);
}

/** Diz se um elemento vem antes do outro na página. */
function vemAntes(primeiro: Element, segundo: Element): boolean {
  const posicao = primeiro.compareDocumentPosition(segundo);
  return (posicao & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

test("SD-24: rótulo associado e visível", () => {
  render(<CampoDeTexto rotulo="Apelido (opcional)" exemplo="Como quer ser chamado" />);

  const campo = screen.getByRole<HTMLInputElement>("textbox", { name: "Apelido (opcional)" });
  const rotulo = screen.getByText("Apelido (opcional)");
  expect(campo.labels?.[0]).toBe(rotulo);
  expect(vemAntes(rotulo, campo)).toBe(true);

  // O exemplo some ao digitar; o rótulo, não.
  focar(campo);
  digitar("Carol");
  expect(campo.value).toBe("Carol");
  expect(screen.getByText("Apelido (opcional)")).toBe(rotulo);
  expect(rotulo.closest("[hidden], [aria-hidden='true'], [style]")).toBeNull();
});

test("SD-24: ajuda ligada por aria-describedby", () => {
  const { rerender } = render(<CampoDeTexto rotulo="Apelido" ajuda="Aparece só para você." />);
  const campo = screen.getByRole("textbox", { name: "Apelido" });

  expect(descricao(campo)).toEqual(["Aparece só para você."]);

  // Sem ajuda, o campo não aponta para um texto que não existe.
  rerender(<CampoDeTexto rotulo="Apelido" />);
  expect(descricao(campo)).toEqual([]);

  // E a ajuda que aparece depois também fica ligada.
  rerender(<CampoDeTexto rotulo="Apelido" ajuda="Aparece só para você." />);
  expect(descricao(campo)).toEqual(["Aparece só para você."]);
});

test("SD-27: erro marca aria-invalid e liga a mensagem", () => {
  const erro = "Confira o e-mail: falta o domínio, como em nome@exemplo.com.";
  const { rerender } = render(<CampoDeTexto rotulo="E-mail" type="email" />);
  const campo = screen.getByRole("textbox", { name: "E-mail" });
  expect(campo.getAttribute("aria-invalid")).not.toBe("true");

  rerender(<CampoDeTexto rotulo="E-mail" type="email" erro={erro} />);

  expect(campo.getAttribute("aria-invalid")).toBe("true");
  expect(descricao(campo)).toEqual([erro]);
  // A mensagem fica abaixo do campo, com o ícone, que o leitor de tela pula.
  const mensagem = screen.getByText(erro);
  expect(vemAntes(campo, mensagem)).toBe(true);
  expect(mensagem.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");

  // Resolvido o erro, a marca e a mensagem saem.
  rerender(<CampoDeTexto rotulo="E-mail" type="email" />);
  expect(campo.getAttribute("aria-invalid")).not.toBe("true");
  expect(screen.queryByText(erro)).toBeNull();
  expect(descricao(campo)).toEqual([]);
});

test("SD-27: com erro e ajuda juntos, o leitor de tela ouve os dois", () => {
  render(<CampoDeTexto rotulo="E-mail" ajuda="Usamos para entrar." erro="Confira o e-mail." />);

  const textos = descricao(screen.getByRole("textbox", { name: "E-mail" }));
  expect(textos).toHaveLength(2);
  expect(textos).toEqual(expect.arrayContaining(["Usamos para entrar.", "Confira o e-mail."]));
});

test("SD-27: a tela consegue levar o foco ao campo com erro", () => {
  const entrada = createRef<HTMLInputElement>();
  render(<CampoDeTexto rotulo="E-mail" erro="Confira o e-mail." refDaEntrada={entrada} />);

  if (entrada.current) focar(entrada.current);

  expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "E-mail" }));
});

test("SD-28: campo desabilitado não aceita digitação", () => {
  const { rerender } = render(<CampoDeTexto rotulo="E-mail" />);
  const campo = screen.getByRole<HTMLInputElement>("textbox", { name: "E-mail" });
  // Os mesmos gestos escrevem no campo habilitado.
  clicar(campo);
  digitar("a");
  expect(campo.value).toBe("a");

  rerender(<CampoDeTexto rotulo="E-mail" isDisabled />);
  campo.blur();
  clicar(campo);
  focar(campo);
  digitar("b");

  expect(document.activeElement).not.toBe(campo);
  expect(campo.value).toBe("a");
});
