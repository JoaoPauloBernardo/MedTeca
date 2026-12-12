import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../estilos/tokens.css";
import "../estilos/base.css";
import { Demonstracao } from "./Demonstracao";

// Entrada da página de demonstração, só do servidor de desenvolvimento: o
// build usa só o index.html (SD-38).
const raiz = document.getElementById("raiz");
if (raiz === null) {
  throw new Error("O demonstracao.html precisa do elemento #raiz.");
}

createRoot(raiz).render(
  <StrictMode>
    <Demonstracao />
  </StrictMode>,
);
