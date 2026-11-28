"use client";

import Image from "next/image";
import { Printer } from "lucide-react";

export default function PrintableWithdrawal() {
  function handlePrint() {
    window.print();
  }

  return (
    <>
      {/* Cartão de acesso */}
      <button
        type="button"
        onClick={handlePrint}
        className="group w-full rounded-2xl border border-[#9361f5]/20 bg-[#151827] p-5 text-left transition hover:border-[#9361f5]/60 hover:bg-[#9361f5]/5 sm:p-6"
      >
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#9361f5]/15 text-[#c4a5ff] transition group-hover:bg-[#9361f5]/25">
          <Printer size={23} />
        </div>

        <h2 className="font-semibold text-white transition group-hover:text-[#c4a5ff]">
          Controle de retiradas
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          Imprima etiquetas para registrar as datas de retirada da Farmácia
          Popular.
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs font-medium text-[#c4a5ff]">
            Imprimir etiqueta
          </span>

          <Printer
            size={17}
            className="text-[#c4a5ff] transition group-hover:scale-110"
          />
        </div>
      </button>

      {/* Imagem exclusiva para impressão */}
      <div className="print-label">
        <Image
          src="/images/farmacia-popular-controle.png"
          alt="Controle de retiradas da Farmácia Popular"
          width={720}
          height={2290}
          priority
          className="h-auto w-full"
        />
      </div>

      <style jsx global>{`
        .print-label {
          display: none;
        }

        @media print {
          @page {
            margin: 0;
          }

          body * {
            visibility: hidden !important;
          }

          .print-label,
          .print-label * {
            visibility: visible !important;
          }

          .print-label {
            display: block !important;
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .print-label img {
            display: block !important;
            width: 100% !important;
            height: auto !important;
          }
        }
      `}</style>
    </>
  );
}
