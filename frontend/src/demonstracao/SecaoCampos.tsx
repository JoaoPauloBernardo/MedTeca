import { useState } from "react";

import { CampoDeTexto } from "../componentes/CampoDeTexto/CampoDeTexto";
import { ControleSegmentado } from "../componentes/ControleSegmentado/ControleSegmentado";
import { Filtro } from "../componentes/Filtro/Filtro";
import estilos from "./Demonstracao.module.css";
import { Estado } from "./Estado";

const ESCOPOS = [
  { valor: "geral", rotulo: "Geral" },
  { valor: "treino", rotulo: "Treino" },
  { valor: "simulados", rotulo: "Simulados" },
] as const;

type Escopo = (typeof ESCOPOS)[number]["valor"];

/**
 * Seção Campos e filtros: o campo de texto, o filtro e o segmentado em cada
 * estado das capturas (SD-23). No campo, o nome do estado fica na ajuda.
 */
export function SecaoCampos() {
  const [escopo, setEscopo] = useState<Escopo>("geral");

  return (
    <section className={estilos.faixa} aria-labelledby="h-campos">
      <h2 id="h-campos" className="t-titulo">
        Campos e filtros
      </h2>
      <p className={estilos.introducao}>
        Rótulo sempre visível acima do campo. O erro diz o que houve e como resolver.
      </p>
      <div className={estilos.estados}>
        <div className={estilos.campo}>
          <CampoDeTexto
            rotulo="Apelido (opcional)"
            exemplo="Como quer ser chamado"
            ajuda="Padrão. O cadastro pede só e-mail, senha e este apelido (CONTA-05)."
            autoComplete="off"
          />
        </div>
        <div className={estilos.campo}>
          <CampoDeTexto
            rotulo="Apelido (opcional)"
            defaultValue="Carol"
            ajuda="Foco"
            autoComplete="off"
            data-estado="foco"
          />
        </div>
        <div className={estilos.campo}>
          <CampoDeTexto
            rotulo="E-mail"
            type="email"
            defaultValue="estudante@"
            erro="Confira o e-mail: falta o domínio, como em nome@exemplo.com."
            autoComplete="off"
          />
        </div>
        <div className={estilos.campo}>
          <CampoDeTexto
            rotulo="E-mail"
            type="email"
            defaultValue="estudante@exemplo.com"
            ajuda="Desabilitado"
            autoComplete="off"
            isDisabled
          />
        </div>
      </div>

      <h3 className={estilos.subtitulo}>Filtros</h3>
      <div className={estilos.estados}>
        <Estado nome="Desligado">
          <Filtro>Não resolvidas</Filtro>
        </Estado>
        <Estado nome="Mouse por cima">
          <Filtro data-estado="hover">Não resolvidas</Filtro>
        </Estado>
        <Estado nome="Foco do teclado">
          <Filtro data-estado="foco">Não resolvidas</Filtro>
        </Estado>
        <Estado nome="Ligado, com marca">
          <Filtro defaultSelected>Erradas</Filtro>
        </Estado>
        <Estado nome="Desabilitado">
          <Filtro isDisabled>Erradas</Filtro>
        </Estado>
      </div>

      <h3 className={estilos.subtitulo}>Seleção de uma entre poucas</h3>
      <div className={estilos.estados}>
        <ControleSegmentado
          rotulo="Mostrar o desempenho de"
          opcoes={ESCOPOS}
          value={escopo}
          onChange={setEscopo}
        />
      </div>
    </section>
  );
}
