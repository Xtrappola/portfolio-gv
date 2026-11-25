import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemas";
import ExperienceImport from "./sanity/tools/ExperienceImport";
import EducationImport from "./sanity/tools/EducationImport";
import ProjectImport from "./sanity/tools/ProjectImport";

export default defineConfig({
  name: "portfolio",
  title: "Portfólio — Guilherme Vieira",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  basePath: "/admin",
  plugins: [structureTool()],
  tools: [
    {
      name: "importar-experiencias",
      title: "Importar experiências",
      component: ExperienceImport,
    },
    {
      name: "importar-formacoes",
      title: "Importar formações",
      component: EducationImport,
    },
    {
      name: "importar-projetos",
      title: "Importar projetos",
      component: ProjectImport,
    },
  ],
  schema: {
    types: schemaTypes,
  },
});
