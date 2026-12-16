import css from "./marca-ipex.module.css";

/**
 * A marca oficial: iPEX.  (manual em Desktop/iPEX/MARCA.md)
 *
 * O "i" é desenhado, e não digitado. Só o pingo e o ponto final são roxos.
 * Porte do `iPEX/src/componentes/Marca.tsx`: se mudar lá, mude aqui.
 */
export function MarcaIpex() {
  return (
    <span className={css.marca} role="img" aria-label="iPEX.">
      <span className={css.haste} aria-hidden="true" />
      <span className={css.pingo} aria-hidden="true" />
      <span aria-hidden="true">PEX</span>
      <span className={css.ponto} aria-hidden="true" />
    </span>
  );
}
