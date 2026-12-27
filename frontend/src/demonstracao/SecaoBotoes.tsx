import { useState } from "react";

import { Botao } from "../componentes/Botao/Botao";
import { BotaoMarcar } from "../componentes/BotaoMarcar/BotaoMarcar";
import estilos from "./Demonstracao.module.css";
import { Estado } from "./Estado";

/**
 * Seção Botões: cada botão em cada estado das capturas (SD-16). O data-estado
 * mostra parado o que só acontece com o mouse, o teclado ou o toque.
 */
export function SecaoBotoes() {
  // Quantas vezes o botão principal foi acionado. Não aparece na tela: fica
  // num atributo, para os testes no navegador conferirem (SD-17).
  const [acionamentos, setAcionamentos] = useState(0);

  return (
    <section className={estilos.faixa} aria-labelledby="h-botoes" data-acionamentos={acionamentos}>
      <h2 id="h-botoes" className="t-titulo">
        Botões
      </h2>
      <p className={estilos.introducao}>
        Um só botão principal por tela. O secundário tem contorno; ações de marcar mostram o estado
        ligado.
      </p>

      <h3 className={estilos.subtitulo}>Principal</h3>
      <div className={estilos.estados}>
        <Estado nome="Padrão">
          <Botao
            onPress={() => {
              setAcionamentos((total) => total + 1);
            }}
          >
            Responder
          </Botao>
        </Estado>
        <Estado nome="Mouse por cima">
          <Botao data-estado="hover">Responder</Botao>
        </Estado>
        <Estado nome="Foco do teclado">
          <Botao data-estado="foco">Responder</Botao>
        </Estado>
        <Estado nome="Pressionado">
          <Botao data-estado="pressionado">Responder</Botao>
        </Estado>
        <Estado nome="Desabilitado">
          <Botao isDisabled>Responder</Botao>
        </Estado>
        <Estado nome="Carregando">
          <Botao isPending>Salvando</Botao>
        </Estado>
      </div>

      <h3 className={estilos.subtitulo}>Secundário e marcar</h3>
      <div className={estilos.estados}>
        <Estado nome="Padrão">
          <Botao variante="secundario">Reportar erro</Botao>
        </Estado>
        <Estado nome="Mouse por cima">
          <Botao variante="secundario" data-estado="hover">
            Reportar erro
          </Botao>
        </Estado>
        <Estado nome="Foco do teclado">
          <Botao variante="secundario" data-estado="foco">
            Reportar erro
          </Botao>
        </Estado>
        <Estado nome="Desabilitado">
          <Botao variante="secundario" isDisabled>
            Reportar erro
          </Botao>
        </Estado>
        <Estado nome="Desmarcada">
          <BotaoMarcar />
        </Estado>
        <Estado nome="Marcada, com a fita roxa">
          <BotaoMarcar defaultSelected />
        </Estado>
      </div>
    </section>
  );
}
