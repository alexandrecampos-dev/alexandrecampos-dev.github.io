import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Artigos técnicos: cada post semanal do LinkedIn vira um artigo aqui, com mais detalhe e código.
// O nome do arquivo (sem .md) é o endereço: src/content/artigos/x.md → /artigos/x/
const artigos = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/artigos" }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    publicado: z.coerce.date(),
    atualizado: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { artigos };
