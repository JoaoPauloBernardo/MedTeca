import type { ReactNode } from "react";

import estilos from "./Icone.module.css";

// Desenhos aprovados em docs/design/sistema-de-design.html (símbolos i-*),
// numa grade de 24 por 24.
const DESENHOS = {
  marcador: <path d="M7 4h10v16l-5-4-5 4z" />,
  "marca-de-selecao": <path d="M5 12.5l4.5 4.5L19 7.5" />,
  certo: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </>
  ),
  alerta: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6M12 16.5h.01" />
    </>
  ),
  informacao: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  nuvem: (
    <>
      <path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z" />
      <path d="M12 11v3M12 16.5h.01" />
    </>
  ),
  livro: (
    <>
      <path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M5 17a3 3 0 0 1 3-3h10" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type NomeDoIcone = keyof typeof DESENHOS;

/**
 * Ícone do sistema de design. É sempre decorativo: o texto ao lado diz a
 * mesma coisa, então o leitor de tela não o anuncia e o Tab não para nele.
 * Quem usa muda o tamanho pela propriedade CSS --tamanho-do-icone.
 */
export function Icone({ nome }: { nome: NomeDoIcone }) {
  return (
    <svg className={estilos.icone} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {DESENHOS[nome]}
    </svg>
  );
}
