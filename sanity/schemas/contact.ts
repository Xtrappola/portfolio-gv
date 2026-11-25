import { defineType, defineField } from "sanity";

export default defineType({
  name: "contact",
  title: "Contato e redes sociais",
  type: "document",
  fields: [
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "phone", title: "Telefone", type: "string" }),
    defineField({ name: "linkedin", title: "LinkedIn", type: "url" }),
    defineField({ name: "github", title: "GitHub", type: "url" }),
    defineField({ name: "instagram", title: "Instagram", type: "url" }),
    defineField({ name: "website", title: "Outro site", type: "url" }),
    defineField({ name: "location", title: "Localização", type: "string" }),
  ],
});
