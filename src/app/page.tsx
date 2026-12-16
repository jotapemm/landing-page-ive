import { Cabecalho } from "@/componentes/Cabecalho";
import { CaixaPergunta } from "@/componentes/CaixaPergunta";
import { LogoIVE } from "@/componentes/Logo";
import { Passo } from "@/componentes/Passo";
import { Revela } from "@/componentes/Revela";
import { Rodape } from "@/componentes/Rodape";
import { Esfera } from "@/componentes/telas/Esfera";
import { BuracoNegro } from "@/componentes/telas/BuracoNegro";
import { Terra } from "@/componentes/telas/Terra";
import { enderecoDoIVE } from "@/lib/ive";
import css from "./pagina.module.css";
import { BotaoIVE } from "@/componentes/BotaoIVE";
import { Marca } from "@/componentes/Marca";

const PASSOS = [
  {
    n: "01",
    titulo: "Ele vê a sua tela.",
    texto:
      "Você mostra a tarefa em vez de descrever. Ele identifica o que está na frente dele — a planilha aberta, o boleto, o campo a preencher.",
  },
  {
    n: "02",
    titulo: "Executa no seu lugar.",
    texto:
      "Automático ou passo a passo, por voz ou por texto. O cardápio de ações é fechado: o que não está nele, ele não alcança. Por construção.",
  },
  {
    n: "03",
    titulo: "Você continua no comando.",
    texto:
      "Cada passo aparece enquanto acontece. Se ele pegar o caminho errado, você interrompe no meio — não depois de pronto.",
  },
];

export default function Pagina() {
  return (
    <>
      <Cabecalho />

      <main id="topo">
        {/* --- hero -------------------------------------------------- */}
        <section className={css.hero}>
          <div className={css.palco}>
            <Esfera className={css.telaEsfera} />
            <div className={css.logoHero}>
              <LogoIVE tamanho="clamp(34px, 7.5vw, 72px)" modo="uma-vez" />
            </div>
          </div>

          <div className="container">
            <Revela className={css.centro} atraso={200}>
              <p className={css.chamada}>
                Um modelo de IA que trabalha <span className="acento gradient-color">na sua tela.</span>
              </p>
              <CaixaPergunta />
            </Revela>
          </div>

        </section>

        {/*
          --- quem é ---------------------------------------------------
          A seção é mais alta que a tela e o conteúdo dentro dela é
          `sticky`. O texto e o buraco negro ficam PRESOS no lugar enquanto
          a rolagem atravessa a altura extra — e é durante essa travessia
          que o disco acelera. Depois o bloco solta e a página segue.
        */}
        <section className={css.quem} id="quem">
          <div className={css.grude}>
            <div className={css.buracoNegro} aria-hidden="true">
              <BuracoNegro />
            </div>

            <div className={`container ${css.quemDentro}`}>
              <Revela>
                <p className="etiqueta">Quem é ive.?</p>
                <h2 className="titulo">
                  Quem é <span className="acento gradient-color">ive</span>?
                </h2>
              </Revela>

              <Revela atraso={120}>
                <p className={`subtitulo ${css.frase}`}>
                  É um modelo de IA capaz, de te mostrar que seu tempo é mais
                  precioso do que <span className="acento gradient-color">você</span> mesmo
                  imagina.
                </p>
              </Revela>
            </div>
          </div>
        </section>

        {/* --- como funciona ----------------------------------------- */}
        <section className="secao">
          <div className="container">
            <Revela>
              <p className="etiqueta">Como funciona</p>
              <h2 className="titulo gradient-color">Três passos, e nenhum deles é seu.</h2>
            </Revela>

            <div className={css.passos}>
              {/*
                Só dados atravessam daqui para o <Passo>: strings e um
                número. Esta página é Server Component, e função não passa
                pela fronteira — por isso o onMouseMove mora lá dentro,
                onde já é código de cliente.
              */}
              {PASSOS.map((p, i) => (
                <Passo
                  key={p.n}
                  n={p.n}
                  titulo={p.titulo}
                  texto={p.texto}
                  atraso={i * 110}
                />
              ))}
            </div>
          </div>
        </section>

        {/* --- a terra ----------------------------------------------- */}
        <section className={css.mundo}>
          <div className={css.grude}>
            <div className={`container ${css.mundoGrade}`}>
              <Revela className={css.mundoTexto}>
                <p className="etiqueta">Alcance</p>
                <h2 className="titulo">Um escritório de cada vez.</h2>
                <p className={css.corpo}>
                  A ive. começou resolvendo planilha, boleto e CNPJ de um
                  escritório contábil brasileiro. A tarefa muda de país, de
                  idioma e de setor. O jeito de resolver, não.
                </p>
                <p className={css.rodapeTexto}>
                  Arraste o planeta para girar em qualquer direção.
                </p>
              </Revela>

              <div className={css.globo}>
                <Terra />
              </div>
            </div>
          </div>
        </section>

        {/* --- chamada final ----------------------------------------- */}
        <section className={`secao ${css.final}`}>
          <div className="container">
            <Revela className={css.centro}>
              <h2 className="titulo">
                Comece pela pergunta que você faria a um estagiário.
              </h2>
              <p className={css.corpo}>
                Ele responde, mostra o que fez e espera a sua ordem para o
                resto.
              </p>
              <BotaoIVE className={css.botaoGrande}>Teste a <Marca altura="1em" /> <span aria-hidden="true">↗</span></BotaoIVE>
            </Revela>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  );
}
