import { defineType, defineField } from "sanity";

export default defineType({
  name: "skill",
  title: "Habilidades",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Habilidade", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "string",
      options: {
        list: [
          { title: "Tecnologia", value: "technology" },
          { title: "Idiomas", value: "languages" },
          { title: "Profissional", value: "professional" },
          { title: "Pessoal", value: "personal" },
        ],
      },
    }),
    defineField({ name: "level", title: "Nível (opcional)", type: "string", options: { list: ["Básico", "Intermediário", "Avançado", "Fluente"] } }),
    defineField({ name: "order", title: "Ordem de exibição", type: "number", initialValue: 0 }),
  ],
});
