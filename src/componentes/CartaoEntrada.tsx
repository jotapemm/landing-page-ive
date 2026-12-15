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
 * Os ícones são SVG desenhados aqui, e não baixados: são dois, e um pedido
 * para fora deixaria o cartão dependendo da internet para ficar inteiro.
 * As marcas têm regras de uso próprias — na hora de ligar de verdade,
 * confira as diretrizes de botão de cada provedor.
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
        <IconeGoogle />
        Continuar com o Google
      </button>

      <button className={css.provedor} aria-disabled="true" onClick={aindaNao}>
        <IconeApple />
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

function IconeGoogle() {
  return (
    <svg className={css.marca} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45 24c0-1.6-.1-2.7-.4-4H24v7.5h12c-.2 2-1.5 5-4.4 7l6.7 5.2C42.2 36 45 30.6 45 24z" />
      <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.9-5.4c-1.9 1.3-4.4 2.2-7.6 2.2-5.8 0-10.7-3.9-12.5-9.2l-7.1 5.5C8 41.1 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.5 28.3A13.3 13.3 0 0 1 10.8 24c0-1.5.3-3 .7-4.3l-7.1-5.6A22 22 0 0 0 2 24c0 3.6.9 7 2.4 9.9z" />
      <path fill="#EA4335" d="M24 10.4c4.1 0 6.9 1.8 8.5 3.3l6.2-6C34.9 4.1 29.9 2 24 2 15.4 2 8 6.9 4.4 14.1l7.1 5.6C13.3 14.3 18.2 10.4 24 10.4z" />
    </svg>
  );
}

function IconeApple() {
  return (
    <svg className={css.marca} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.8c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.8 2.4 3 2.4 1.2 0 1.7-.8 3.1-.8 1.4 0 1.8.8 3.1.7 1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.5-3.7zM14 5.6c.7-.8 1.1-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" />
    </svg>
  );
}
