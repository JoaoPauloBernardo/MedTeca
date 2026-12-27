import { ToggleButton, type ToggleButtonProps } from "react-aria-components";

import { Icone } from "../Icone/Icone";
import estilos from "./Filtro.module.css";

interface FiltroProps extends Omit<ToggleButtonProps, "children" | "className" | "style"> {
  children: string;
}

/**
 * Filtro que liga e desliga (CAT-02 a CAT-04), sobre o ToggleButton do React
 * Aria. Ligado, ganha a marca de seleção além do fundo em tinta, porque a cor
 * nunca informa sozinha.
 */
export function Filtro({ children, ...resto }: FiltroProps) {
  return (
    <ToggleButton {...resto} className={estilos.filtro}>
      {({ isSelected }) => (
        <>
          {isSelected && <Icone nome="marca-de-selecao" />}
          {children}
        </>
      )}
    </ToggleButton>
  );
}
