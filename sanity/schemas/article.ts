import { defineType, defineField } from "sanity";

export default defineType({
  name: "article",
  title: "Artigos e publicações",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Endereço do artigo", type: "slug", options: { source: "title", maxLength: 96 } }),
    defineField({ name: "cover", title: "Imagem de capa", type: "image", options: { hotspot: true } }),
    defineField({ name: "excerpt", title: "Resumo", type: "text", rows: 3 }),
    defineField({ name: "body", title: "Conteúdo", type: "array", of: [{ type: "block" }, { type: "image" }] }),
    defineField({ name: "publishedAt", title: "Data de publicação", type: "datetime" }),
    defineField({ name: "tags", title: "Assuntos", type: "array", of: [{ type: "string" }] }),
  ],
});
