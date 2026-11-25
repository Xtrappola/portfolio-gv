import { defineType, defineField } from "sanity";

export default defineType({
  name: "certification",
  title: "Cursos e certificações",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nome do curso ou certificado", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "institution", title: "Instituição emissora", type: "string" }),
    defineField({ name: "issueDate", title: "Data de emissão", type: "date" }),
    defineField({ name: "expirationDate", title: "Validade", type: "date" }),
    defineField({ name: "credentialUrl", title: "Link de validação", type: "url" }),
    defineField({ name: "certificate", title: "Arquivo do certificado", type: "file" }),
    defineField({ name: "description", title: "Descrição", type: "text", rows: 3 }),
    defineField({ name: "order", title: "Ordem de exibição", type: "number", initialValue: 0 }),
  ],
});
