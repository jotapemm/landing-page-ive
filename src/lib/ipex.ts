/**
 * Onde mora o site da iPEX (o repositório ../../iPEX).
 *
 * Rodando aqui na máquina, vai para o site local; no build, para o publicado.
 * NEXT_PUBLIC_IPEX_URL troca o endereço (quando houver domínio próprio).
 */
export const IPEX_URL =
  process.env.NEXT_PUBLIC_IPEX_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:5174"
    : "https://idea-dft.pages.dev");
