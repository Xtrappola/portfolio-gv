import { defineType, defineField } from "sanity";

export default defineType({
  name: "education",
  title: "Formação acadêmica",
  type: "document",

  fields: [
    defineField({
      name: "course",
      title: "Curso ou formação",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "institution",
      title: "Instituição de ensino",
      type: "string",
    }),

    defineField({
      name: "category",
      title: "Tipo de formação",
      type: "string",
      options: {
        list: [
          { title: "Curso técnico", value: "technical" },
          { title: "Qualificação profissional", value: "professional" },
          { title: "Certificação", value: "certification" },
          { title: "Programa de aprendizagem", value: "apprenticeship" },
          { title: "Graduação", value: "degree" },
          { title: "Outros", value: "other" },
        ],
      },
    }),

    defineField({
      name: "company",
      title: "Empresa vinculada ao programa",
      type: "string",
      description: "Preencha quando a formação estiver vinculada a uma empresa.",
    }),

    defineField({
      name: "startDate",
      title: "Data de início",
      type: "date",
    }),

    defineField({
      name: "endDate",
      title: "Data de conclusão",
      type: "date",
    }),

    defineField({
      name: "current",
      title: "Em andamento",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "status",
      title: "Situação",
      type: "string",
      options: {
        list: [
          { title: "Concluído", value: "completed" },
          { title: "Em andamento", value: "in_progress" },
          { title: "Interrompido", value: "interrupted" },
        ],
      },
      initialValue: "completed",
    }),

    defineField({
      name: "certificate",
      title: "Certificado ou diploma",
      type: "file",
      options: {
        accept: ".pdf",
      },
    }),

    defineField({
      name: "description",
      title: "Descrição",
      type: "text",
      rows: 4,
    }),

    defineField({
      name: "order",
      title: "Ordem de exibição",
      type: "number",
      initialValue: 0,
    }),
  ],
});
