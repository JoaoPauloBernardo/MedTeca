import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { apertar, clicar, focar } from "../gestos";
import { Botao } from "./Botao";

/** A região viva que o React Aria põe na página, fora do componente, para os anúncios. */
const regiaoViva = () => document.querySelector('[aria-live="assertive"]');

afterEach(() => {
  cleanup();
  // Os anúncios ficam na região por alguns segundos; cada teste começa sem nenhum.
  regiaoViva()?.replaceChildren();
});

test("SD-17: clique aciona uma vez", () => {
  const aoAcionar = vi.fn();
  render(<Botao onPress={aoAcionar}>Responder</Botao>);

  clicar(screen.getByRole("button", { name: "Responder" }));

  expect(aoAcionar).toHaveBeenCalledTimes(1);
});

test("SD-17: Enter aciona uma vez", () => {
  const aoAcionar = vi.fn();
  render(<Botao onPress={aoAcionar}>Responder</Botao>);

  focar(screen.getByRole("button", { name: "Responder" }));
  apertar("Enter");

  expect(aoAcionar).toHaveBeenCalledTimes(1);
});

test("SD-17: Espaço aciona uma vez", () => {
  const aoAcionar = vi.fn();
  render(<Botao onPress={aoAcionar}>Responder</Botao>);

  focar(screen.getByRole("button", { name: "Responder" }));
  apertar(" ");

  expect(aoAcionar).toHaveBeenCalledTimes(1);
});

test("SD-18: carregando ignora acionamento", () => {
  const aoAcionar = vi.fn();
  const aoEnviar = vi.fn((evento: React.SubmitEvent) => {
    evento.preventDefault();
  });
  const tela = (carregando: boolean) => (
    <form onSubmit={aoEnviar}>
      <Botao type="submit" isPending={carregando} onPress={aoAcionar}>
        {carregando ? "Salvando" : "Responder"}
      </Botao>
    </form>
  );
  const { rerender } = render(tela(false));
  const botao = screen.getByRole("button");
  clicar(botao);
  expect(aoAcionar).toHaveBeenCalledTimes(1);
  expect(aoEnviar).toHaveBeenCalledTimes(1);

  rerender(tela(true));
  clicar(botao);
  focar(botao);
  apertar("Enter");
  apertar(" ");

  // Nem a ação do botão nem o envio do formulário se repetem.
  expect(aoAcionar).toHaveBeenCalledTimes(1);
  expect(aoEnviar).toHaveBeenCalledTimes(1);
});

test("SD-18: carregando mantém o foco", () => {
  const { rerender } = render(<Botao>Responder</Botao>);
  const botao = screen.getByRole("button", { name: "Responder" });
  focar(botao);

  rerender(<Botao isPending>Salvando</Botao>);

  // O mesmo botão continua com o foco. O disabled nativo tiraria o foco dele
  // no navegador, então ele não pode aparecer.
  expect(screen.getByRole("button")).toBe(botao);
  expect(document.activeElement).toBe(botao);
  expect(botao.hasAttribute("disabled")).toBe(false);
  expect(botao.textContent).toContain("Salvando");
});

test("SD-18: carregando anuncia ocupado", () => {
  const { rerender } = render(<Botao>Responder</Botao>);
  const botao = screen.getByRole("button", { name: "Responder" });
  focar(botao);
  expect(regiaoViva()?.childElementCount ?? 0).toBe(0);

  rerender(<Botao isPending>Salvando</Botao>);

  // O estado fica no próprio botão, para quem chega nele depois.
  expect(screen.getByRole("button", { name: "Salvando aguarde" })).toBe(botao);
  expect(botao.getAttribute("aria-disabled")).toBe("true");
  // E é anunciado na hora, numa região viva, com o rótulo da espera.
  const anuncio = screen.getByRole("img", { name: "Salvando aguarde" });
  expect(regiaoViva()?.contains(anuncio)).toBe(true);
});

test("SD-18: o indicador giratório aparece só carregando", () => {
  const { rerender } = render(<Botao>Responder</Botao>);
  const botao = screen.getByRole("button");
  // O indicador é o único filho do botão escondido do leitor de tela.
  expect(botao.querySelector("[aria-hidden='true']")).toBeNull();

  rerender(<Botao isPending>Salvando</Botao>);
  expect(botao.querySelectorAll("[aria-hidden='true']")).toHaveLength(1);

  rerender(<Botao>Responder</Botao>);
  expect(botao.querySelector("[aria-hidden='true']")).toBeNull();
});

test("SD-18: desabilitado e carregando juntos, vale o carregando", () => {
  render(
    <Botao isPending isDisabled>
      Salvando
    </Botao>,
  );
  const botao = screen.getByRole("button", { name: "Salvando aguarde" });

  focar(botao);

  expect(document.activeElement).toBe(botao);
  expect(botao.hasAttribute("disabled")).toBe(false);
});

test("SD-18: carregando, o botão de envio padrão do formulário fica desabilitado", () => {
  // Pelo HTML, o Enter num campo aciona o primeiro botão de envio do
  // formulário, e não faz nada se ele estiver desabilitado.
  const enviosDe = (formulario: HTMLFormElement) =>
    [...formulario.elements].filter(
      (item) => item instanceof HTMLButtonElement && item.type === "submit",
    ) as HTMLButtonElement[];
  const tela = (carregando: boolean) => (
    <form aria-label="Teste">
      <Botao type="submit" isPending={carregando}>
        Enviar
      </Botao>
    </form>
  );
  const { rerender } = render(tela(false));
  const formulario = screen.getByRole<HTMLFormElement>("form");
  expect(enviosDe(formulario).map((botao) => botao.disabled)).toEqual([false]);

  rerender(tela(true));
  expect(enviosDe(formulario).map((botao) => botao.disabled)).toEqual([true]);
  // Quem usa a página continua vendo um botão só.
  expect(screen.getAllByRole("button")).toHaveLength(1);
});

test("SD-27: o botão de envio deixa a conferência dos campos para a tela", () => {
  render(<Botao type="submit">Enviar</Botao>);

  expect(screen.getByRole<HTMLButtonElement>("button").formNoValidate).toBe(true);
});

test("SD-19: desabilitado ignora clique e teclado", () => {
  const aoAcionar = vi.fn();
  const { rerender } = render(<Botao onPress={aoAcionar}>Responder</Botao>);
  const botao = screen.getByRole("button", { name: "Responder" });
  const tentarTudo = () => {
    clicar(botao);
    focar(botao);
    apertar("Enter");
    apertar(" ");
  };
  // Os mesmos gestos acionam o botão habilitado.
  tentarTudo();
  expect(aoAcionar).toHaveBeenCalledTimes(3);

  rerender(
    <Botao isDisabled onPress={aoAcionar}>
      Responder
    </Botao>,
  );
  tentarTudo();

  expect(aoAcionar).toHaveBeenCalledTimes(3);
  expect(botao.hasAttribute("disabled")).toBe(true);
});
