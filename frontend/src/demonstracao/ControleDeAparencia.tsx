import { useEffect, useState } from "react";

import { ControleSegmentado } from "../componentes/ControleSegmentado/ControleSegmentado";

const APARENCIAS = [
  { valor: "auto", rotulo: "Auto" },
  { valor: "claro", rotulo: "Claro" },
  { valor: "escuro", rotulo: "Escuro" },
] as const;

type Aparencia = (typeof APARENCIAS)[number]["valor"];

/**
 * Troca a aparência da demonstração: Auto segue o aparelho; Claro e Escuro
 * fixam o modo com o data-aparencia da raiz (SD-04). A escolha não é guardada:
 * ao recarregar, volta ao Auto.
 */
export function ControleDeAparencia() {
  const [aparencia, setAparencia] = useState<Aparencia>("auto");

  useEffect(() => {
    const raiz = document.documentElement;
    if (aparencia === "auto") return;
    raiz.setAttribute("data-aparencia", aparencia);
    return () => {
      raiz.removeAttribute("data-aparencia");
    };
  }, [aparencia]);

  return (
    <ControleSegmentado
      rotulo="Aparência"
      opcoes={APARENCIAS}
      value={aparencia}
      onChange={setAparencia}
    />
  );
}
