import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { estaPublicado } from "../data/artigos";

// Feed dos artigos publicados (rascunhos ficam de fora), em /rss.xml.
export async function GET(context) {
  const artigos = (await getCollection("artigos", estaPublicado))
    .sort((a, b) => b.data.publicado.getTime() - a.data.publicado.getTime());
  return rss({
    title: "Alexandre Campos · IA em produção",
    description: "Artigos sobre IA em produção: RAG, agentes, MCP, avaliação, custo e segurança, com exemplos em .NET.",
    site: context.site,
    items: artigos.map(a => ({
      title: a.data.titulo,
      description: a.data.resumo,
      pubDate: a.data.publicado,
      link: `/artigos/${a.id}/`,
    })),
    customData: "<language>pt-br</language>",
  });
}
