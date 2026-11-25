import { client } from "../../../sanity/lib/client";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  category?: string;
  description?: string;
  body?: any[];
  cover?: {
    asset?: {
      url?: string;
    };
  };
  technologies?: string[];
  githubUrl?: string;
  demoUrl?: string;
  date?: string;
};

const portableTextComponents = {
  block: {
    h2: ({ children }: any) => {
      const isResult = String(children) === "Resultado";

      return (
        <h2
          className={
            isResult
              ? "mb-5 mt-12 rounded-xl border border-[#9361f5]/30 bg-[#9361f5]/10 px-5 py-4 text-2xl font-bold text-[#c4a5ff]"
              : "mb-5 mt-12 text-2xl font-bold text-white first:mt-0"
          }
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }: any) => (
      <h3 className="mb-3 mt-8 border-l-2 border-[#9361f5] pl-4 text-lg font-semibold text-[#c4a5ff]">
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p className="mb-5 text-base leading-8 text-gray-300">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="my-8 border-l-2 border-[#9361f5] pl-5 italic text-gray-400">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="my-6 grid gap-3 sm:grid-cols-2">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-gray-300">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="list-none min-h-20 rounded-xl border border-[#9361f5]/20 bg-[#151827] p-5 text-sm leading-7 text-gray-300">
        {children}
      </li>
    ),
    number: ({ children }: any) => <li>{children}</li>,
  },
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project: Project | null = await client.fetch(
    `*[_type == "project" && slug.current == $slug][0] {
      title,
      category,
      description,
      body,
      cover {
        asset-> {
          url
        }
      },
      technologies,
      githubUrl,
      demoUrl,
      date
    }`,
    { slug },
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#090b14] text-white">
      <div className="container-site py-16">
        <Link
          href="/#projetos"
          className="mb-10 inline-flex items-center gap-2 text-sm text-[#c4a5ff] transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Voltar aos projetos
        </Link>

        {/* Apresentação */}
        <header className="mb-10">
          {project.category && (
            <p className="mb-4 text-sm font-semibold text-[#a987ff]">
              {project.category}
            </p>
          )}

          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            {project.title}
          </h1>

          {project.description && (
            <p className="mt-6 text-lg leading-8 text-gray-400">
              {project.description}
            </p>
          )}
        </header>

        {/* Imagem principal */}
        {project.cover?.asset?.url && (
          <img
            src={project.cover.asset.url}
            alt={project.title}
            className="mb-12 aspect-video w-full rounded-2xl border border-[#9361f5]/20 object-cover"
          />
        )}

        {/* Conteúdo */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">Sobre o projeto</h2>

          {project.body && project.body.length > 0 ? (
            <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white">
              <PortableText
                value={project.body}
                components={portableTextComponents}
              />
            </div>
          ) : (
            <p className="leading-8 text-gray-400">
              A descrição completa deste projeto será adicionada em breve.
            </p>
          )}
        </section>

        {/* Tecnologias */}
        {project.technologies && project.technologies.length > 0 && (
          <section className="mb-12 border-t border-white/10 pt-8">
            <h2 className="mb-5 text-xl font-bold">
              Tecnologias e ferramentas
            </h2>

            <div className="flex flex-wrap gap-3">
              {project.technologies.map((technology, index) => (
                <span
                  key={`${technology}-${index}`}
                  className="rounded-full border border-[#9361f5]/25 bg-[#9361f5]/10 px-4 py-2 text-sm text-[#c4a5ff]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Links */}
        {(project.githubUrl || project.demoUrl) && (
          <section className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-8">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4a5ff] transition hover:text-white"
              >
                GitHub <ArrowUpRight size={16} />
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4a5ff] transition hover:text-white"
              >
                Demonstração <ArrowUpRight size={16} />
              </a>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
