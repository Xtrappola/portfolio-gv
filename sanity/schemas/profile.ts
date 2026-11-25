import { defineType, defineField } from "sanity";

export default defineType({
  name: "profile",
  title: "Perfil",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nome completo", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "headline", title: "Título profissional", type: "string" }),
    defineField({ name: "photo", title: "Foto de perfil", type: "image", options: { hotspot: true } }),
    defineField({ name: "shortBio", title: "Apresentação curta", type: "text", rows: 3 }),
    defineField({ name: "about", title: "Biografia completa", type: "text", rows: 8 }),
    defineField({ name: "location", title: "Localização", type: "string" }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "resume", title: "Currículo em PDF", type: "file", options: { accept: ".pdf" } }),
  ],
});
