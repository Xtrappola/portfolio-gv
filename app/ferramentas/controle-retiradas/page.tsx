import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import PrintableWithdrawal from "@/components/ferramentas/printable-withdrawal";

export default function ControleRetiradasPage() {
  return (
    <main className="min-h-screen bg-[#090b14] text-white">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-10">
        <header className="mb-10">
          <Link
            href="/ferramentas"
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#c4a5ff]"
          >
            <ArrowLeft size={17} />
            Voltar às ferramentas
          </Link>
        </header>

        <section className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Controle de retiradas
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Imprima o controle de retiradas da Farmácia Popular para anexar à
            receita e registrar as datas de dispensação.
          </p>
        </section>

        <PrintableWithdrawal />
      </div>
    </main>
  );
}
