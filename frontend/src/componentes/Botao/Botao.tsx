import { Button, VisuallyHidden, type ButtonProps } from "react-aria-components";

import estilos from "./Botao.module.css";

interface BotaoProps extends Omit<ButtonProps, "children" | "className" | "style"> {
  /** Um só botão principal por tela; as outras ações usam o secundário. */
  variante?: "principal" | "secundario";
  /** Rótulo do botão. Carregando, a tela passa o rótulo da espera, como "Salvando". */
  children: string;
}

/**
 * Botão principal e secundário (D-029), sobre o Button do React Aria.
 *
 * Com isPending, o botão ignora acionamentos mas continua com o foco, porque
 * fica aria-disabled em vez de disabled. O React Aria anuncia o nome novo do
 * botão ao leitor de tela, e o "aguarde" escondido diz ali que ele está
 * ocupado: "Salvando aguarde".
 */
export function Botao({ variante = "principal", children, isPending, ...resto }: BotaoProps) {
  return (
    <Button
      {...resto}
      isPending={isPending}
      className={[estilos.botao, estilos[variante]].join(" ")}
    >
      {isPending && <span className={estilos.indicador} aria-hidden="true" />}
      {children}
      {isPending && <VisuallyHidden elementType="span">aguarde</VisuallyHidden>}
    </Button>
  );
}
