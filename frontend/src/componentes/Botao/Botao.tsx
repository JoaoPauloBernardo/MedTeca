import { Button, VisuallyHidden, type ButtonProps } from "react-aria-components";

import estilos from "./Botao.module.css";

// O nome do botão é o rótulo à vista; por isso as props não aceitam aria-label.
interface BotaoProps extends Omit<
  ButtonProps,
  "children" | "className" | "style" | "aria-label" | "aria-labelledby" | "formNoValidate"
> {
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
 * ocupado: "Salvando aguarde". Se a tela pedir desabilitado e carregando ao
 * mesmo tempo, vale o carregando, para o foco não se perder.
 *
 * Num formulário, quem confere os campos é a tela, com as mensagens do
 * CampoDeTexto; o formNoValidate impede o navegador de barrar o envio antes.
 */
export function Botao({
  variante = "principal",
  children,
  isPending = false,
  isDisabled = false,
  type = "button",
  ...resto
}: BotaoProps) {
  return (
    <>
      <Button
        {...resto}
        type={type}
        formNoValidate={type === "submit" ? true : undefined}
        isPending={isPending}
        isDisabled={isDisabled && !isPending}
        className={[estilos.botao, estilos[variante]].join(" ")}
      >
        {isPending && <span className={estilos.indicador} aria-hidden="true" />}
        {children}
        {isPending && <VisuallyHidden elementType="span">aguarde</VisuallyHidden>}
      </Button>
      {/* Carregando, o React Aria troca o tipo do botão, e o formulário fica
          sem botão de envio. Com um só campo, o Enter ainda enviaria de novo;
          um botão de envio desabilitado faz o navegador ignorar esse Enter. */}
      {isPending && type === "submit" && <button type="submit" disabled hidden />}
    </>
  );
}
