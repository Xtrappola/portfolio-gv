import { defineType, defineField } from "sanity";

export default defineType({
  name: "project",
  title: "Projetos",
  type: "document",
  orderings: [
    { title: "Ordem de exibição", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Mais recentes", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  fields: [
    defineField({ name: "title", title: "Nome do projeto", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Endereço do projeto", type: "slug", options: { source: "title", maxLength: 96 } }),
    defineField({ name: "category", title: "Categoria", type: "string" }),
    defineField({ name: "cover", title: "Imagem de capa", type: "image", options: { hotspot: true } }),
    defineField({ name: "description", title: "Descrição curta", type: "text", rows: 3 }),
    defineField({ name: "body", title: "Descrição completa", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "technologies", title: "Tecnologias utilizadas", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "githubUrl", title: "Link do GitHub", type: "url" }),
    defineField({ name: "demoUrl", title: "Link de demonstração", type: "url" }),
    defineField({ name: "date", title: "Data do projeto", type: "date" }),
    defineField({ name: "featured", title: "Destacar na página inicial", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Ordem de exibição", type: "number", initialValue: 0 }),
  ],
});
