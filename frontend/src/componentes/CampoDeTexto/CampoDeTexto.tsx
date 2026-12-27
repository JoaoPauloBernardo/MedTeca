import { useId, type Ref } from "react";
import { FieldError, Input, Label, TextField, type TextFieldProps } from "react-aria-components";

import { Icone } from "../Icone/Icone";
import estilos from "./CampoDeTexto.module.css";

interface CampoDeTextoProps extends Omit<
  TextFieldProps,
  | "children"
  | "className"
  | "style"
  | "isInvalid"
  | "validate"
  | "validationBehavior"
  | "aria-describedby"
  | "aria-label"
  | "aria-labelledby"
> {
  /** Fica sempre à vista, acima do campo. */
  rotulo: string;
  /** Exemplo mostrado enquanto o campo está vazio; nunca no lugar do rótulo. */
  exemplo?: string;
  ajuda?: string;
  /** O que houve e como resolver. Com texto, o campo fica marcado com erro. */
  erro?: string;
  /** O input, para a tela levar o foco ao primeiro campo com erro depois do envio. */
  refDaEntrada?: Ref<HTMLInputElement>;
}

/**
 * Campo de texto (D-029), sobre o TextField do React Aria, que liga o rótulo,
 * a ajuda e o erro ao campo.
 *
 * A regra e a mensagem de erro vêm da tela. Com validationBehavior="aria", um
 * erro à mostra não impede o formulário de ser enviado de novo. O navegador
 * ainda confere type="email" sozinho; o Botao de envio desliga isso. A mensagem
 * que aparece depois do envio só é lida quando o foco chega ao campo: a tela o
 * leva até lá com refDaEntrada.
 */
export function CampoDeTexto({
  rotulo,
  exemplo,
  ajuda,
  erro,
  refDaEntrada,
  ...resto
}: CampoDeTextoProps) {
  // O slot "description" do React Aria só procura a ajuda na montagem; com um
  // id próprio, a ligação acompanha a ajuda que aparece ou some depois.
  const idDaAjuda = useId();
  return (
    <TextField
      {...resto}
      isInvalid={Boolean(erro)}
      validationBehavior="aria"
      aria-describedby={ajuda ? idDaAjuda : undefined}
      className={estilos.campo}
    >
      <Label className={estilos.rotulo}>{rotulo}</Label>
      <Input ref={refDaEntrada} className={estilos.entrada} placeholder={exemplo} />
      <FieldError className={estilos.erro}>
        <Icone nome="alerta" />
        {erro}
      </FieldError>
      {ajuda && (
        <span id={idDaAjuda} className={estilos.ajuda}>
          {ajuda}
        </span>
      )}
    </TextField>
  );
}
