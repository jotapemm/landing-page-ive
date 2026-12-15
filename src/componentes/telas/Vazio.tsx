"use client";

/**
 * O ciclo do buraco negro: aproxima, afunda, e volta ao início.
 *
 * Gêmeo do `ui/src/Vazio.tsx` do produto — os dois repositórios são
 * independentes e não podem importar um do outro, então o ciclo existe em
 * duplicata de propósito. Se mexer nos tempos aqui, mexa lá também.
 *
 * O motor (vazio-gl.ts) só sabe desenhar UM instante, dado `queda` de 0 a 1.
 * Quem conta o tempo é este arquivo.
 *
 * O CICLO
 *
 *   0 ─ 8 s    aproximação: a câmera cai de 24 para 2,4 raios
 *   8 ─ 14 s   o fundo: 6 segundos de distorção, com o céu espremido
 *              num anel em volta da sombra
 *   14 ─ 22 s  a volta
 *
 * POR QUE A VOLTA NÃO DÁ SOLAVANCO
 *
 * A emenda de um laço se vê na DERIVADA, não no valor. Uma rampa linear
 * chega a 0 andando e sai de 0 andando no sentido contrário: o valor casa,
 * a velocidade inverte de um quadro para o outro, e o olho lê como tranco.
 *
 * `meioCosseno` vale 0 e 1 nas pontas com velocidade ZERO nas duas. A
 * descida termina parada, o fundo é parado, a subida começa parada e
 * termina parada — e o ciclo seguinte recomeça parado. Não existe instante
 * em que a velocidade pule.
 *
 * O relógio do shader (`tempo`) nunca reinicia: o azimute e a textura do
 * disco seguem correndo. Se ele reiniciasse junto, o disco saltaria para
 * trás a cada 26 segundos.
 */

import { useEffect, useRef } from "react";
import { criarMotor } from "./vazio-gl";

const DESCE = 8;
const FUNDO = 6;
const SOBE = 8;
const CICLO = DESCE + FUNDO + SOBE;

/** 0→1 com velocidade zero nas duas pontas. */
const meioCosseno = (x: number) =>
  0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));

function quedaEm(t: number): number {
  const s = t % CICLO;
  if (s < DESCE) return meioCosseno(s / DESCE);
  if (s < DESCE + FUNDO) return 1;
  return meioCosseno(1 - (s - DESCE - FUNDO) / SOBE);
}

export function Vazio({ className }: { className?: string }) {
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = tela.current;
    if (!canvas) return;

    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leve =
      matchMedia("(pointer: coarse)").matches ||
      Math.min(window.innerWidth, window.innerHeight) < 560 ||
      (navigator.hardwareConcurrency || 8) <= 4;

    let perdido = false;
    const motor = criarMotor(canvas, {
      leve,
      aoPerder: () => {
        perdido = true;
        // Sem GPU o painel fica no gradiente do CSS. É feio falhar calado,
        // mas pior seria uma tela preta no lugar do desenho.
        canvas.style.opacity = "0";
      },
    });

    if (!motor) {
      canvas.style.opacity = "0";
      return;
    }

    const ro = new ResizeObserver(() => motor.redimensionar());
    ro.observe(canvas);

    /*
     * Com reduced-motion: um quadro só, e nada se mexe. 0,16 é longe o
     * bastante para o disco inteiro caber e perto o bastante para a lente
     * já levantar a metade de trás — é a pose que explica o objeto.
     */
    if (parado) {
      motor.desenhar(30, 0.16);
      return () => {
        ro.disconnect();
        motor.destruir();
      };
    }

    let raf = 0;
    const origem = performance.now();

    /*
     * DOIS relógios, e eles não podem ser o mesmo.
     *
     * `seg` conta do zero e manda no CICLO: a tela tem que abrir no começo
     * da aproximação. O shader recebe `seg + 8` só para as estrelas não
     * nascerem todas no mesmo brilho — mas somar esse 8 no ciclo também
     * faria a página abrir já no fundo do mergulho, pulando a descida
     * inteira, porque DESCE vale justamente 8.
     */
    const desenhar = (seg: number) => motor.desenhar(seg + 8, quedaEm(seg));

    // Um quadro já, sem esperar o rAF: em aba de segundo plano ele não
    // dispara, e quem chegasse depois acharia um buraco no lugar do céu.
    desenhar(0);

    const quadro = (agora: number) => {
      if (perdido) return;
      desenhar((agora - origem) / 1000);
      raf = requestAnimationFrame(quadro);
    };
    raf = requestAnimationFrame(quadro);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      motor.destruir();
    };
  }, []);

  return <canvas ref={tela} className={className} aria-hidden="true" />;
}
