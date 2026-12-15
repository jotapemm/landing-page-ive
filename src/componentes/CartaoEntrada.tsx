"use client";

/**
 * O cartão de entrada: provedores, e-mail, e a verdade sobre o estado deles.
 *
 * NENHUM dos caminhos funciona ainda — a conta iPEX é um projeto à parte
 * (servidor, recuperação de senha, LGPD). O desenho fica pronto agora; a
 * ligação vem depois.
 *
 * Por que os botões NÃO estão `disabled`: um cartão inteiro apagado some da
 * tela e não serve para avaliar o desenho, que é o motivo de existir agora.
 * Então eles têm aparência final, `aria-disabled` para quem usa leitor de
 * tela, e ao clicar dizem em voz alta o que falta. Fica honesto nos dois
 * sentidos: não finge que funciona, e não finge que está quebrado.
 *
 * O quadradinho antes do texto é um ESPAÇO RESERVADO, não um logo. As
 * marcas do Google e da Apple têm regras de uso próprias e vêm como SVG
 * oficial na hora de ligar de verdade; deixando o espaço com a medida
 * final, trocar o vazio pelo arquivo não mexe no layout.
 */

import { useState } from "react";
import css from "./cartao.module.css";

const AVISO = "Ainda não dá para entrar: a conta iPEX entra no ar em breve.";

export function CartaoEntrada() {
  const [avisando, setAvisando] = useState(false);
  const aindaNao = () => setAvisando(true);

  return (
    <div className={css.cartao}>
      <button className={css.provedor} aria-disabled="true" onClick={aindaNao}>
        <span className={css.marca} aria-hidden="true" />
        Continuar com o Google
      </button>

      <button className={css.provedor} aria-disabled="true" onClick={aindaNao}>
        <span className={css.marca} aria-hidden="true" />
        Continuar com a Apple
      </button>

      <div className={css.ou}>
        <span>ou</span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          aindaNao();
        }}
      >
        <input
          className={css.campo}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Digite seu e-mail"
          aria-label="Seu e-mail"
        />
        <button className={css.principal} type="submit" aria-disabled="true">
          Continuar com e-mail
        </button>
      </form>

      {/*
        `role="status"` faz o leitor de tela anunciar o aviso quando ele
        aparece, sem roubar o foco de quem navega por teclado.
      */}
      <p className={`${css.aviso} ${avisando ? css.visivel : ""}`} role="status">
        {avisando ? AVISO : ""}
      </p>

      <p className={css.termos}>
        Ao continuar, você declara estar ciente da Política de Privacidade da
        iPEX.
      </p>
    </div>
  );
}
