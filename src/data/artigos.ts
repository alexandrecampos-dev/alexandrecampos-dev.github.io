import type { CollectionEntry } from "astro:content";

/**
 * Artigo visível no site: não é rascunho e a data de publicação já chegou.
 * Artigos com data futura ficam prontos no repositório e entram sozinhos no build semanal
 * agendado em .github/workflows/deploy.yml.
 */
export const estaPublicado = (a: CollectionEntry<"artigos">) =>
  !a.data.rascunho && a.data.publicado.getTime() <= Date.now();
