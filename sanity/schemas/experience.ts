import { defineType, defineField } from "sanity";

export default defineType({
  name: "experience",
  title: "Experiência profissional",
  type: "document",
  orderings: [
    { title: "Ordem de exibição", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Mais recente primeiro", name: "dateDesc", by: [{ field: "startDate", direction: "desc" }] },
  ],
  fields: [
    defineField({ name: "role", title: "Cargo", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "company", title: "Empresa", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "companyLogo", title: "Logo da empresa", type: "image", options: { hotspot: true } }),
    defineField({ name: "startDate", title: "Data de início", type: "date" }),
    defineField({ name: "endDate", title: "Data de término", type: "date" }),
    defineField({ name: "current", title: "Trabalho atualmente aqui", type: "boolean", initialValue: false }),
    defineField({ name: "description", title: "Descrição das atividades", type: "text", rows: 6 }),
    defineField({ name: "order", title: "Ordem de exibição", type: "number", initialValue: 0 }),
  ],
});
