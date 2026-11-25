import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Menu,
  X,
  Mail,
} from "lucide-react";

import Link from "next/link";

type Experience = {
  _id: string;
  role: string;
  company: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  order: number;
};

type Education = {
  _id: string;
  course: string;
  institution?: string;
  category?: string;
  company?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  status?: string;
  description?: string;
  order: number;
};

type Project = {
  _id: string;
  title: string;
  slug?: {
    current: string;
  };
  category?: string;
  description?: string;
  technologies?: string[];
  githubUrl?: string;
  demoUrl?: string;
  date?: string;
  featured: boolean;
  order: number;
  cover?: {
    asset?: {
      url?: string;
    };
  };
};

import { client } from "../sanity/lib/client";

const certifications = [
  {
    name: "Cursos e certificações",
    description: "Novas qualificações serão adicionadas em breve.",
  },
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a987ff]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

export default async function Home() {
  const profile = await client.fetch(
    `*[_type == "profile"][0]{
      name,
      headline,
      shortBio,
      about
    }`,
  );
  const experiences: Experience[] = await client.fetch(
    `*[_type == "experience"] | order(order asc) {
    _id,
    role,
    company,
    startDate,
    endDate,
    current,
    description,
    order
  }`,
  );
  const education: Education[] = await client.fetch(
    `*[_type == "education"] | order(order asc) {
    _id,
    course,
    institution,
    category,
    company,
    startDate,
    endDate,
    current,
    status,
    description,
    order
  }`,
  );
  const projects: Project[] = await client.fetch(
    `*[_type == "project"] | order(order asc) {
    _id,
    title,
    slug,
    category,
    description,
    technologies,
    githubUrl,
    demoUrl,
    date,
    featured,
    order,
    cover {
      asset-> {
        url
      }
    }
  }`,
  );
  console.log("PROJETOS:", projects);
  console.log(
    "FORMAÇÕES:",
    education.map((item) => ({
      id: item._id,
      curso: item.course,
      empresa: item.company,
    })),
  );
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090b14]/90 backdrop-blur-xl">
        <div className="container-site flex h-20 items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight text-white">
            GV<span className="text-[#a987ff]">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#sobre" className="transition hover:text-[#c4a5ff]">
              Sobre mim
            </a>
            <a href="#experiencia" className="transition hover:text-[#c4a5ff]">
              Experiência
            </a>
            <a href="#formacao" className="transition hover:text-[#c4a5ff]">
              Formação
            </a>
            <a href="#projetos" className="transition hover:text-[#c4a5ff]">
              Projetos
            </a>
          </nav>

          <a
            href="#contato"
            className="hidden rounded-full border border-[#9361f5]/50 px-5 py-2.5 text-sm font-medium text-[#c4a5ff] transition hover:bg-[#9361f5]/15 md:block"
          >
            Entre em contato
          </a>

          <details className="relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-white">
              <Menu size={21} />
            </summary>
            <nav className="absolute right-0 top-14 flex w-56 flex-col gap-1 rounded-xl border border-white/10 bg-[#151827] p-3 shadow-2xl">
              <a
                href="#sobre"
                className="rounded-lg px-3 py-3 text-sm text-gray-200 hover:bg-white/5"
              >
                Sobre mim
              </a>
              <a
                href="#experiencia"
                className="rounded-lg px-3 py-3 text-sm text-gray-200 hover:bg-white/5"
              >
                Experiência
              </a>
              <a
                href="#formacao"
                className="rounded-lg px-3 py-3 text-sm text-gray-200 hover:bg-white/5"
              >
                Formação
              </a>
              <a
                href="#projetos"
                className="rounded-lg px-3 py-3 text-sm text-gray-200 hover:bg-white/5"
              >
                Projetos
              </a>
              <a
                href="#contato"
                className="rounded-lg px-3 py-3 text-sm text-[#c4a5ff] hover:bg-white/5"
              >
                Contato
              </a>
            </nav>
          </details>
        </div>
      </header>

      <section className="container-site relative isolate flex min-h-[760px] flex-col justify-center py-20">
        {/* Arte do pôr do sol */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[30%] -right-[calc((100vw-100%)/2)] -z-10 hidden md:block"
        >
          <img
            src="/images/hero-sunset.png"
            alt=""
            className="h-full w-full object-cover object-[70%_center]"
          />

          {/* Degradê para integrar a imagem ao fundo */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090b14] via-[#090b14]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090b14] via-transparent to-[#090b14]/20" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#090b14] via-[#090b14]/20 to-transparent" />
        </div>

        {/* Apresentação */}
        <div className="relative max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#9361f5]/30 bg-[#9361f5]/10 px-4 py-2 text-sm text-[#c4a5ff]">
            <span className="h-2 w-2 rounded-full bg-[#a987ff]" />
            Portfólio profissional
          </div>

          <p className="mb-4 text-lg text-gray-400">Olá, eu sou</p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl">
            <span className="text-gradient">
              {profile?.name || "Guilherme Vieira"}
            </span>
          </h1>

          {profile?.headline && (
            <p className="mt-4 text-xl text-[#c4a5ff]">{profile.headline}</p>
          )}

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
            {profile?.shortBio ||
              "Um profissional interessado em tecnologia, inovação, desenvolvimento e aprendizado contínuo. Aqui você pode conhecer minha trajetória, formação e projetos."}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-full bg-[#9361f5] px-6 py-3 font-semibold text-white transition hover:bg-[#8050df]"
            >
              Conheça meus projetos <ArrowUpRight size={18} />
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-gray-200 transition hover:bg-white/5"
            >
              Sobre mim <ArrowDown size={18} />
            </a>
          </div>
        </div>

        {/* Cards informativos */}
        <div className="relative mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="surface-card p-5">
            <Code2 className="mb-3 text-[#a987ff]" size={24} />
            <p className="font-semibold text-white">Tecnologia</p>
            <p className="mt-1 text-sm text-gray-400">
              Projetos, configuração e resolução de problemas
            </p>
          </div>

          <div className="surface-card p-5">
            <GraduationCap className="mb-3 text-[#a987ff]" size={24} />
            <p className="font-semibold text-white">Educação</p>
            <p className="mt-1 text-sm text-gray-400">
              Formação acadêmica e aprendizado contínuo
            </p>
          </div>

          <div className="surface-card col-span-2 p-5 sm:col-span-1">
            <BriefcaseBusiness className="mb-3 text-[#a987ff]" size={24} />
            <p className="font-semibold text-white">Experiência</p>
            <p className="mt-1 text-sm text-gray-400">
              Vivência profissional e desenvolvimento de habilidades
            </p>
          </div>
        </div>
      </section>

      <section id="sobre" className="section-spacing border-t border-white/5">
        <div className="container-site">
          <SectionTitle eyebrow="Um pouco sobre mim" title="Sobre mim" />
          <div className="surface-card max-w-4xl p-7 sm:p-10">
            <p className="text-lg leading-8 text-gray-300">
              {profile?.about ||
                "Sou uma pessoa movida pela curiosidade e pelo desejo de aprender. Tenho interesse especial por tecnologia, inovação e educação."}
            </p>
          </div>
        </div>
      </section>

      <section
        id="experiencia"
        className="section-spacing border-t border-white/5"
      >
        <div className="container-site">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a987ff]">
            Minha trajetória
          </p>

          <article className="surface-card p-7 sm:p-9">
            {/* Cabeçalho */}
            <div className="flex items-center gap-4">
              <BriefcaseBusiness size={28} className="text-[#a987ff]" />
              <h2 className="text-2xl font-bold text-white">
                Experiência profissional
              </h2>
            </div>

            {/* Linha do tempo */}
            <div className="mt-9 space-y-9">
              {experiences.map((item, index) => (
                <div key={item._id} className="relative pl-8 sm:pl-10">
                  {/* Ponto da linha do tempo */}
                  <span className="absolute left-0 top-1.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#c4a5ff] bg-[#9361f5] shadow-[0_0_12px_rgba(147,97,245,0.45)]" />

                  {/* Linha vertical */}
                  {index !== experiences.length - 1 && (
                    <span className="absolute left-[6px] top-5 bottom-[-2.5rem] w-px bg-gradient-to-b from-[#9361f5] to-[#9361f5]/20" />
                  )}

                  {/* Cargo e período */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-[#c4a5ff]">{item.company}</p>
                    </div>

                    <span className="h-fit w-fit rounded-full border border-[#9361f5]/25 bg-[#9361f5]/10 px-3 py-1.5 text-sm font-medium text-[#c4a5ff]">
                      {new Date(
                        item.startDate + "T12:00:00",
                      ).toLocaleDateString("pt-BR", {
                        month: "short",
                        year: "numeric",
                      })}
                      {" — "}
                      {item.current
                        ? "Atual"
                        : item.endDate
                          ? new Date(
                              item.endDate + "T12:00:00",
                            ).toLocaleDateString("pt-BR", {
                              month: "short",
                              year: "numeric",
                            })
                          : ""}
                    </span>
                  </div>

                  {/* Atividades */}
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-gray-400 marker:text-[#a987ff]">
                    {item.description
                      .split(/\r?\n/)
                      .filter((line) => line.trim().length > 0)
                      .map((line, lineIndex) => (
                        <li key={lineIndex}>{line.trim()}</li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section
        id="formacao"
        className="section-spacing border-t border-white/5"
      >
        <div className="container-site">
          <SectionTitle
            eyebrow="Minha jornada de aprendizado"
            title="Formação e desenvolvimento"
          />

          <article className="surface-card p-7 sm:p-9">
            {/* Cabeçalho */}
            <div className="flex items-center gap-4">
              <GraduationCap size={30} className="text-[#a987ff]" />
              <h2 className="text-2xl font-bold text-white">
                Formação e desenvolvimento
              </h2>
            </div>

            {/* Linha do tempo */}
            <div className="mt-9 space-y-9">
              {education.map((item, index) => (
                <div key={item._id} className="relative pl-8 sm:pl-10">
                  {/* Ponto */}
                  <span className="absolute left-0 top-1.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#c4a5ff] bg-[#9361f5] shadow-[0_0_12px_rgba(147,97,245,0.45)]" />

                  {/* Linha */}
                  {index !== education.length - 1 && (
                    <span className="absolute left-[6px] top-5 bottom-[-2.5rem] w-px bg-gradient-to-b from-[#9361f5] to-[#9361f5]/20" />
                  )}

                  {/* Informações */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.course}
                      </h3>

                      <p className="mt-1 text-[#c4a5ff]">
                        {item.institution}
                        {item.company ? ` · ${item.company}` : ""}
                      </p>
                    </div>

                    <span className="h-fit w-fit rounded-full border border-[#9361f5]/25 bg-[#9361f5]/10 px-3 py-1.5 text-sm font-medium text-[#c4a5ff]">
                      {item.status === "completed"
                        ? "Concluído"
                        : item.current
                          ? "Em andamento"
                          : "Formação"}
                    </span>
                  </div>

                  {/* Período */}
                  <p className="mt-3 text-sm text-gray-400">
                    {new Date(item.startDate + "T12:00:00").toLocaleDateString(
                      "pt-BR",
                      { month: "short", year: "numeric" },
                    )}
                    {" — "}
                    {item.current
                      ? "Atual"
                      : item.endDate
                        ? new Date(
                            item.endDate + "T12:00:00",
                          ).toLocaleDateString("pt-BR", {
                            month: "short",
                            year: "numeric",
                          })
                        : ""}
                  </p>

                  {/* Descrição, quando existir */}
                  {item.description && (
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section
        id="projetos"
        className="section-spacing border-t border-white/5"
      >
        <div className="container-site">
          <SectionTitle
            eyebrow="O que venho construindo"
            title="Meus projetos"
          />
          <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project._id}
                href={`/projetos/${project.slug?.current}`}
                className="surface-card group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-[#9361f5]/40"
              >
                {project.cover?.asset?.url && (
                  <img
                    src={project.cover.asset.url}
                    alt={project.title}
                    className="mb-5 aspect-video w-full rounded-lg object-cover"
                  />
                )}

                <p className="text-sm font-semibold text-[#a987ff]">
                  {project.category}
                </p>

                <h3 className="mt-4 text-xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 flex-grow leading-7 text-gray-400">
                  {project.description}
                </p>

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-5 flex min-h-[52px] content-start flex-wrap gap-2">
                    {project.technologies.map((technology, index) => (
                      <span
                        key={`${project._id}-${technology}-${index}`}
                        className="rounded-full border border-[#9361f5]/25 bg-[#9361f5]/10 px-3 py-1 text-xs text-[#c4a5ff]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4a5ff] transition group-hover:text-white">
                    Ver detalhes do projeto
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="section-spacing border-t border-white/5">
        <div className="container-site">
          <div className="surface-card px-7 py-12 text-center sm:px-12 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#a987ff]">
              Vamos conversar?
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Entre em contato
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
              Estou aberto a conexões, oportunidades profissionais e conversas
              sobre tecnologia, educação e inovação.
            </p>
            <a
              href="mailto:Guilhermee1031@hotmail.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#9361f5] px-6 py-3 font-semibold text-white transition hover:bg-[#8050df]"
            >
              <Mail size={18} /> Enviar mensagem
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8">
        <div className="container-site flex flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Guilherme Vieira. Todos os direitos reservados.</p>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/Xtrappola"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-500 transition-colors duration-200 hover:text-[#c4a5ff]"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.23-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.22-5.08 5.5.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/in/vieira-guilhermee"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-500 transition-colors duration-200 hover:text-[#c4a5ff]"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.97v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.19V9h2.85v1.29h.04c.4-.74 1.37-1.52 2.82-1.52 3.02 0 3.58 1.99 3.58 4.57v5.11Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
