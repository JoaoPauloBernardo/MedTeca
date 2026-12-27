import { ControleDeAparencia } from "./ControleDeAparencia";
import estilos from "./Demonstracao.module.css";
import { SecaoBotoes } from "./SecaoBotoes";
import { SecaoCampos } from "./SecaoCampos";

// Cores da seção 2 de docs/design-e-ux.md: nome, papel e token.
const CORES: { nome: string; papel: string; token: string }[] = [
  { nome: "Papel", papel: "Fundo de todas as telas", token: "--cor-papel" },
  { nome: "Superfície", papel: "Etiquetas, hover, áreas de apoio", token: "--cor-superficie" },
  { nome: "Fio", papel: "Divisórias e bordas", token: "--cor-fio" },
  { nome: "Tinta", papel: "Texto principal e opção escolhida", token: "--cor-tinta" },
  {
    nome: "Tinta secundária",
    papel: "Metadados, legendas, bordas de campo",
    token: "--cor-tinta-secundaria",
  },
  {
    nome: "Esmeralda",
    papel: "Marca, ação principal, progresso, “Med”",
    token: "--cor-esmeralda",
  },
  {
    nome: "Esmeralda, toque",
    papel: "Botão principal pressionado ou sob o mouse",
    token: "--cor-esmeralda-toque",
  },
  {
    nome: "Texto sobre a esmeralda",
    papel: "Rótulo do botão principal",
    token: "--cor-sobre-esmeralda",
  },
  { nome: "Foco", papel: "Anel do teclado", token: "--cor-foco" },
  { nome: "Acerto", papel: "Só a resposta certa", token: "--cor-acerto" },
  { nome: "Erro", papel: "Resposta errada e falhas", token: "--cor-erro" },
  {
    nome: "Atenção",
    papel: "Gabarito preliminar e resultado provisório",
    token: "--cor-atencao",
  },
  {
    nome: "Texto sobre status",
    papel: "Letra dentro da bolinha certa ou errada",
    token: "--cor-sobre-status",
  },
  { nome: "Destaque", papel: "Trecho-chave do comentário", token: "--cor-destaque" },
  { nome: "Texto do destaque", papel: "Texto sobre o destaque", token: "--cor-texto-destaque" },
  { nome: "Teca", papel: "“Teca” no nome escrito", token: "--cor-teca" },
  { nome: "Fita", papel: "Fita das questões marcadas", token: "--cor-fita" },
  { nome: "Capa", papel: "Capa roxa da tela de início", token: "--cor-capa" },
  { nome: "Verde da capa", papel: "“Med” sobre a capa", token: "--cor-verde-capa" },
  { nome: "Casca de ovo", papel: "“Teca” e textos sobre a capa", token: "--cor-casca-de-ovo" },
];

/**
 * Página de demonstração do sistema de design, só do desenvolvimento
 * (SD-37). Mostra cada peça com os textos das páginas de referência de
 * docs/design/, para comparar com as capturas.
 */
export function Demonstracao() {
  return (
    <main className={estilos.envoltorio}>
      <div className={estilos.topo}>
        <h1 className={estilos.titulo}>Sistema de design</h1>
        <ControleDeAparencia />
      </div>

      <section className={estilos.faixa} aria-labelledby="h-cores">
        <h2 id="h-cores" className="t-titulo">
          Cores
        </h2>
        <p className={estilos.introducao}>
          Cada cor tem um papel, com um valor para o modo claro e outro para o escuro.
        </p>
        <ul className={estilos.amostras}>
          {CORES.map((cor) => (
            <li key={cor.token} className={estilos.amostra}>
              <span className={estilos.pastilha} style={{ background: `var(${cor.token})` }} />
              <span>
                <span className={estilos.nomeDaCor}>{cor.nome}</span>
                <span className="t-nota">{cor.papel}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={estilos.faixa} aria-labelledby="h-tipografia">
        <h2 id="h-tipografia" className="t-titulo">
          Tipografia
        </h2>
        <p className={estilos.introducao}>
          Literata para ler, Figtree para usar. Tudo em rem, para acompanhar o tamanho de letra
          escolhido no aparelho.
        </p>
        <ul className={estilos.tipos}>
          <li>
            <p className="t-figura">62%</p>
            <p className="t-nota">Número de destaque. Literata 600, 52 px, números tabulares.</p>
          </li>
          <li>
            <p className="t-titulo">Revisão dos erros</p>
            <p className="t-nota">Título de tela. Literata 600, 28 px.</p>
          </li>
          <li>
            <p className="t-secao">Temas mais fracos</p>
            <p className="t-nota">Título de seção. Literata 600, 19 px.</p>
          </li>
          <li>
            <p className="t-leitura">
              [FICTÍCIO] Texto de leitura, como o enunciado e o comentário. Linhas de até 65
              caracteres e entrelinha folgada para não cansar.
            </p>
            <p className="t-nota">Leitura. Literata 400, 17 px, entrelinha 1,6.</p>
          </li>
          <li>
            <p className="t-interface">
              <strong>Responder</strong> e Opção B, com um texto de interface
            </p>
            <p className="t-nota">Interface. Figtree 400 e 600, 16 px.</p>
          </li>
          <li>
            <p className="t-apoio">Origem: prova fictícia de residência, 2024, questão 41</p>
            <p className="t-nota">Apoio. Figtree 400, 14 px.</p>
          </li>
          <li>
            <p className="t-nota">Números de exemplo [FICTÍCIO].</p>
            <p className="t-nota">Nota. Figtree 500, 13 px. Nunca para conteúdo principal.</p>
          </li>
        </ul>
      </section>

      <SecaoBotoes />
      <SecaoCampos />
    </main>
  );
}
