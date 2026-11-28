import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Calculator,
  Clock3,
  FileClock,
  Package,
  Stethoscope,
  Printer,
} from "lucide-react";

import DateCalculator from "@/components/ferramentas/date-calculator";

import PrintableWithdrawal from "@/components/ferramentas/printable-withdrawal";

const futureTools = [
  {
    icon: FileClock,
    title: "Validade de receitas",
    description: "Consulte e calcule prazos de validade de receitas.",
  },
  {
    icon: Package,
    title: "Intervalos de retirada",
    description: "Calcule a próxima data prevista para retirada.",
  },
  {
    icon: CalendarDays,
    title: "Diferença entre datas",
    description: "Descubra quantos dias existem entre duas datas.",
  },
  {
    icon: Calculator,
    title: "Calculadora de tratamento",
    description: "Calcule a duração de tratamentos e quantidades.",
  },
];

export default function FerramentasPage() {
  return (
    <main className="min-h-screen bg-[#090b14] text-white">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
        {/* Cabeçalho */}
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#c4a5ff]"
          >
            <ArrowLeft size={17} />
            Voltar ao portfólio
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9361f5]">
              <Calculator size={19} />
            </div>

            <span className="text-sm font-bold tracking-widest text-white">
              BALCÃO
            </span>
          </div>
        </header>

        {/* Ferramentas rápidas */}
        <section className="mb-10">
          <div className="mb-5 flex items-center gap-2">
            <Clock3 size={18} className="text-[#c4a5ff]" />

            <h1 className="text-xl font-semibold text-white">
              Ferramentas rápidas
            </h1>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Calculadora */}
            <DateCalculator />

            {/* Acesso à impressão */}
            <PrintableWithdrawal />
          </div>
        </section>

        {/* Outras ferramentas */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-white">
              Outras ferramentas
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Novas funcionalidades serão adicionadas aqui.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {futureTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  key={tool.title}
                  className="rounded-2xl border border-white/5 bg-[#151827] p-5 opacity-75 transition hover:border-[#9361f5]/30 hover:opacity-100"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#9361f5]/15 text-[#c4a5ff]">
                    <Icon size={21} />
                  </div>

                  <h3 className="font-semibold text-white">{tool.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {tool.description}
                  </p>

                  <span className="mt-5 inline-block rounded-full border border-white/10 px-3 py-1 text-xs text-gray-500">
                    Em desenvolvimento
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        {/* Rodapé */}
        <footer className="border-t border-white/5 pt-5 text-center">
          <p className="text-xs text-gray-500">
            BALCÃO · Ferramentas de atendimento
          </p>

          <p className="mt-2 text-xs text-gray-600">
            Desenvolvido por Guilherme Vieira
          </p>
        </footer>
      </div>
    </main>
  );
}
