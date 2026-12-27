import type { ReactNode } from "react";

import estilos from "./Demonstracao.module.css";

/** Um componente num estado, com o nome do estado embaixo, como nas capturas. */
export function Estado({ nome, children }: { nome: string; children: ReactNode }) {
  return (
    <figure className={estilos.estado}>
      {children}
      <figcaption className="t-nota">{nome}</figcaption>
    </figure>
  );
}
