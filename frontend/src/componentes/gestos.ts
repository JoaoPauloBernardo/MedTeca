import { act, fireEvent } from "@testing-library/react";

// Gestos da pessoa para os testes de componente: a sequência de eventos que
// o navegador dispara, e não só o último deles. Um componente que reagisse a
// dois eventos do mesmo gesto acionaria duas vezes, e o teste veria.

/** Clique do mouse: ponteiro e mouse descem, sobem, e o navegador dispara o clique. */
export function clicar(elemento: HTMLElement): void {
  // Tamanho e pressão de um ponteiro de verdade; zerados, seriam o clique de um leitor de tela.
  const ponteiro = {
    pointerId: 1,
    pointerType: "mouse",
    button: 0,
    width: 1,
    height: 1,
    pressure: 0.5,
    detail: 1,
  };
  fireEvent.pointerDown(elemento, ponteiro);
  if (fireEvent.mouseDown(elemento, { button: 0, detail: 1 })) focar(elemento);
  fireEvent.pointerUp(elemento, { ...ponteiro, pressure: 0 });
  fireEvent.mouseUp(elemento, { button: 0, detail: 1 });
  fireEvent.click(elemento, { button: 0, detail: 1 });
}

/** Leva o foco ao elemento, se ele aceitar. */
export function focar(elemento: HTMLElement): void {
  act(() => {
    elemento.focus();
  });
}

/**
 * Aperta e solta Enter ou Espaço em quem tem o foco. Se o componente não
 * barra a tecla, o navegador dispara também o clique do botão: no Enter ao
 * apertar, no Espaço ao soltar.
 */
export function apertar(tecla: "Enter" | " "): void {
  const alvo = document.activeElement ?? document.body;
  const desceu = fireEvent.keyDown(alvo, { key: tecla });
  if (tecla === "Enter" && desceu) fireEvent.click(alvo);
  const subiu = fireEvent.keyUp(alvo, { key: tecla });
  if (tecla === " " && desceu && subiu) fireEvent.click(alvo);
}

/** Digita em quem tem o foco, como o teclado faz: sem um campo com o foco, nada acontece. */
export function digitar(texto: string): void {
  const alvo = document.activeElement;
  if (alvo instanceof HTMLInputElement) {
    fireEvent.input(alvo, { target: { value: alvo.value + texto } });
  }
}
