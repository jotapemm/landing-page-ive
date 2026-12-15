import type { Metadata } from "next";
import { CartaoEntrada } from "@/componentes/CartaoEntrada";
import { Marca } from "@/componentes/Marca";
import { Vazio } from "@/componentes/telas/Vazio";
import css from "./entrada.module.css";

/*
 * A entrada da I.V.E.
 *
 * Página solta: sem cabeçalho e sem rodapé, como a do Claude. Quem chega
 * aqui veio fazer uma coisa só, e menu ao redor é convite para sair.
 *
 * A marca da página é a da IVE e não a da empresa, de propósito: você
 * entra no MODELO. De quebra, isso atravessa o renome de IDEA. para iPEX
 * sem precisar de ajuste.
 */

export const metadata: Metadata = {
  title: "Entrar — I.V.E",
  description:
    "Entre na I.V.E. É da sua conta que ela tira o seu nome — você não vai precisar dizer.",
};

export default function Entrar() {
  return (
    <main className={css.tela}>
      <div className={css.lado}>
        <a href="/" className={css.voltar}>
          <span aria-hidden="true">←</span> Voltar ao site
        </a>

        <div className={css.miolo}>
          {/*
            A marca nova: "ive" desenhado em SVG, com o pingo pulsando.
            Vetor, então fica nítida em qualquer tela — 1080p, 4K ou mais.
          */}
          <div className={css.logo}>
            <Marca altura="clamp(34px, 5.2vw, 56px)" />
          </div>

          <h1 className={css.titulo}>Entre para começar</h1>
          <p className={css.sub}>
            É da sua conta que a I.V.E tira o seu nome — ela não vai precisar
            perguntar.
          </p>

          <CartaoEntrada />
        </div>
      </div>

      {/* Linha única separando o cartão do espaço, como você desenhou. */}
      <div className={css.divisor} aria-hidden="true" />

      <div className={css.espaco}>
        <Vazio className={css.vazio} />
      </div>
    </main>
  );
}
