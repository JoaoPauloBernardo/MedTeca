import estilos from "./PaginaInicial.module.css";
import { SituacaoDoServidor } from "./SituacaoDoServidor";

/**
 * Página inicial provisória da fundação: o nome escrito e a situação do
 * servidor. As telas de verdade chegam com Contas (D-036).
 */
export function PaginaInicial() {
  return (
    <main className={estilos.pagina}>
      {/* As duas partes ficam juntas, sem espaço: o nome acessível é "MedTeca". */}
      <h1 className={estilos.nome}>
        <span className={estilos.med}>Med</span>
        <span className={estilos.teca}>Teca</span>
      </h1>
      <SituacaoDoServidor />
    </main>
  );
}
