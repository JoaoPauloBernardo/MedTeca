import { Label, RadioButton, RadioField, RadioGroup } from "react-aria-components";

import estilos from "./ControleSegmentado.module.css";

interface ControleSegmentadoProps<Valor extends string> {
  /** Nome do grupo, sempre lido pelo leitor de tela. */
  rotulo: string;
  /** Mostra o rótulo acima do controle. Sem isso, só o leitor de tela o ouve. */
  rotuloVisivel?: boolean;
  opcoes: readonly { valor: Valor; rotulo: string }[];
  /** A opção escolhida. É obrigatória: o controle nunca fica sem escolha.
      NoInfer faz o TypeScript recusar um valor que não está nas opções. */
  value: NoInfer<Valor>;
  onChange: (valor: Valor) => void;
}

/**
 * Controle segmentado: uma escolha entre poucas (D-029), sobre o RadioGroup
 * do React Aria. O Tab entra na opção escolhida, e as setas mudam a escolha.
 */
export function ControleSegmentado<Valor extends string>({
  rotulo,
  rotuloVisivel = false,
  opcoes,
  value,
  onChange,
}: ControleSegmentadoProps<Valor>) {
  return (
    <RadioGroup
      className={estilos.grupo}
      orientation="horizontal"
      aria-label={rotuloVisivel ? undefined : rotulo}
      value={value}
      onChange={(novo) => {
        const opcao = opcoes.find(({ valor }) => valor === novo);
        if (opcao) onChange(opcao.valor);
      }}
    >
      {rotuloVisivel && <Label className={estilos.rotulo}>{rotulo}</Label>}
      <div className={estilos.trilho}>
        {opcoes.map((opcao) => (
          <RadioField key={opcao.valor} value={opcao.valor} className={estilos.opcao}>
            <RadioButton className={estilos.botao}>{opcao.rotulo}</RadioButton>
          </RadioField>
        ))}
      </div>
    </RadioGroup>
  );
}
