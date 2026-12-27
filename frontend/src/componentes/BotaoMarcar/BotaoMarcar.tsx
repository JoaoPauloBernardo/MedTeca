import { ToggleButton, type ToggleButtonProps } from "react-aria-components";

import botao from "../Botao/Botao.module.css";
import { Icone } from "../Icone/Icone";
import estilos from "./BotaoMarcar.module.css";

type BotaoMarcarProps = Omit<ToggleButtonProps, "children" | "className" | "style">;

/**
 * Botão Marcar (REV-03), sobre o ToggleButton do React Aria: um botão
 * secundário que fica ligado, com a fita roxa. O rótulo é sempre "Marcar";
 * quem diz se está marcada ao leitor de tela é o aria-pressed.
 */
export function BotaoMarcar(props: BotaoMarcarProps) {
  return (
    <ToggleButton {...props} className={[botao.botao, botao.secundario, estilos.marcar].join(" ")}>
      <Icone nome="marcador" />
      Marcar
    </ToggleButton>
  );
}
