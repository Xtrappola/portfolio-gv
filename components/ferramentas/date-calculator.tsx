"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  CalendarPlus,
  CalendarMinus,
  CalendarRange,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";

import { atalhosDatas } from "@/config/ferramentas";

import {
  calculateDate,
  formatDateBR,
  getWeekday,
  parseLocalDate,
  toDateInputValue,
  differenceInDays,
} from "@/lib/ferramentas/date-utils";

type Mode = "add" | "subtract" | "difference";

export default function DateCalculator() {
  const today = toDateInputValue(new Date());

  const [mode, setMode] = useState<Mode>("add");
  const [initialDate, setInitialDate] = useState(today);
  const [finalDate, setFinalDate] = useState(today);
  const [days, setDays] = useState("11");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (mode === "difference") {
      if (!initialDate || !finalDate) return null;

      const first = parseLocalDate(initialDate);
      const second = parseLocalDate(finalDate);

      if (Number.isNaN(first.getTime()) || Number.isNaN(second.getTime())) {
        return null;
      }

      return {
        type: "difference" as const,
        days: differenceInDays(first, second),
        initial: formatDateBR(first),
        final: formatDateBR(second),
      };
    }

    if (!initialDate || days.trim() === "") return null;

    const amount = Number(days);

    if (!Number.isSafeInteger(amount) || amount < 0) {
      return null;
    }

    const date = parseLocalDate(initialDate);

    if (Number.isNaN(date.getTime())) return null;

    const calculatedDate = calculateDate(date, amount, mode);

    return {
      type: "date" as const,
      formatted: formatDateBR(calculatedDate),
      weekday: getWeekday(calculatedDate),
    };
  }, [mode, initialDate, finalDate, days]);

  function applyShortcut(amount: number) {
    setDays(String(amount));
    setMode("add");
  }

  function clearFields() {
    setInitialDate("");
    setFinalDate("");
    setDays("");
    setCopied(false);
  }

  function swapDates() {
    const currentInitialDate = initialDate;

    setInitialDate(finalDate);
    setFinalDate(currentInitialDate);
    setCopied(false);
  }

  async function copyResult() {
    if (!result) return;

    const text =
      result.type === "difference" ? `${result.days} dias` : result.formatted;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  const modes = [
    {
      id: "add" as const,
      label: "Adicionar",
      icon: CalendarPlus,
    },
    {
      id: "subtract" as const,
      label: "Subtrair",
      icon: CalendarMinus,
    },
    {
      id: "difference" as const,
      label: "Diferença",
      icon: CalendarRange,
    },
  ];

  return (
    <section className="surface-card overflow-hidden rounded-2xl border border-white/5">
      <div className="border-b border-white/5 p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9361f5]/15 text-[#c4a5ff]">
            <CalendarDays size={23} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Calculadora de datas
            </h2>
            <p className="text-sm text-gray-400">
              Calcule datas e intervalos rapidamente.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-7">
        {/* Modos de cálculo */}
        <div className="space-y-3">
          <span className="block text-sm font-semibold text-gray-200">
            Tipo de cálculo
          </span>

          <div className="grid grid-cols-3 gap-2">
            {modes.map((item) => {
              const Icon = item.icon;
              const selected = mode === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode(item.id);
                    setCopied(false);
                  }}
                  aria-pressed={selected}
                  className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-2 py-3 text-xs font-medium transition sm:text-sm ${
                    selected
                      ? "border-[#9361f5] bg-[#9361f5]/15 text-[#c4a5ff]"
                      : "border-white/10 bg-[#090b14] text-gray-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Data inicial */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="initial-date"
              className="text-sm font-semibold text-gray-200"
            >
              Data inicial
            </label>

            <button
              type="button"
              onClick={() => {
                setInitialDate(today);
                setCopied(false);
              }}
              className="text-xs font-medium text-[#c4a5ff] transition hover:text-white"
            >
              Hoje
            </button>
          </div>

          <input
            id="initial-date"
            type="date"
            value={initialDate}
            onChange={(event) => setInitialDate(event.target.value)}
            className="h-12 w-full rounded-xl border border-white/10 bg-[#090b14] px-4 text-white outline-none transition focus:border-[#9361f5] [color-scheme:dark]"
          />
        </div>

        {/* Modo diferença */}
        {mode === "difference" ? (
          <div className="space-y-3">
            <label
              htmlFor="final-date"
              className="block text-sm font-semibold text-gray-200"
            >
              Data final
            </label>

            <input
              id="final-date"
              type="date"
              value={finalDate}
              onChange={(event) => setFinalDate(event.target.value)}
              className="h-12 w-full rounded-xl border border-white/10 bg-[#090b14] px-4 text-white outline-none transition focus:border-[#9361f5] [color-scheme:dark]"
            />
          </div>
        ) : (
          <>
            {/* Quantidade de dias */}
            <div className="space-y-3">
              <label
                htmlFor="days-amount"
                className="block text-sm font-semibold text-gray-200"
              >
                Quantidade de dias
              </label>

              <div className="flex items-center gap-3">
                <input
                  id="days-amount"
                  type="number"
                  min="0"
                  step="1"
                  value={days}
                  onChange={(event) => setDays(event.target.value)}
                  placeholder="Ex.: 30"
                  className="h-12 w-full rounded-xl border border-white/10 bg-[#090b14] px-4 text-lg font-semibold text-white outline-none transition focus:border-[#9361f5]"
                />

                <span className="text-sm text-gray-400">dias</span>
              </div>
            </div>

            {/* Atalhos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Atalhos rápidos
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Selecione um intervalo para preencher automaticamente.
                  </p>
                </div>

                <span className="shrink-0 rounded-full border border-white/10 bg-[#090b14] px-2.5 py-1 text-xs text-gray-400">
                  {atalhosDatas.length} opções
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {atalhosDatas.map((atalho) => {
                  const isSelected =
                    days === String(atalho.dias) && mode === "add";

                  return (
                    <button
                      key={atalho.id}
                      type="button"
                      onClick={() => applyShortcut(atalho.dias)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[68px] flex-col justify-between rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? "border-[#9361f5] bg-[#9361f5]/15"
                          : "border-white/10 bg-[#090b14] hover:border-[#9361f5]/50 hover:bg-[#9361f5]/5"
                      }`}
                    >
                      <span
                        className={`text-xs font-medium leading-5 ${
                          isSelected ? "text-white" : "text-gray-300"
                        }`}
                      >
                        {atalho.nome}
                      </span>

                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? "text-[#c4a5ff]" : "text-gray-500"
                        }`}
                      >
                        {atalho.dias} dias
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Ações */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={clearFields}
            className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-400 transition hover:border-red-400/40 hover:text-red-300"
          >
            Limpar campos
          </button>

          {mode === "difference" && (
            <button
              type="button"
              onClick={swapDates}
              className="inline-flex items-center gap-2 rounded-lg border border-[#9361f5]/40 px-4 py-2.5 text-sm font-medium text-[#c4a5ff] transition hover:bg-[#9361f5]/15"
            >
              <ArrowRight size={15} />
              Inverter datas
            </button>
          )}
        </div>

        {/* Resultado */}
        <div className="rounded-xl border border-[#9361f5]/30 bg-[#9361f5]/10 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c4a5ff]">
            <ArrowRight size={15} />
            {mode === "difference" ? "Diferença encontrada" : "Data resultante"}
          </div>

          {result ? (
            <>
              {result.type === "difference" ? (
                <>
                  <p
                    aria-live="polite"
                    className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
                  >
                    {result.days} {result.days === 1 ? "dia" : "dias"}
                  </p>

                  <p className="mt-2 text-sm text-[#c4a5ff]">
                    De {result.initial} até {result.final}
                  </p>
                </>
              ) : (
                <>
                  <p
                    aria-live="polite"
                    className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
                  >
                    {result.formatted}
                  </p>

                  <p className="mt-2 text-sm capitalize text-[#c4a5ff]">
                    {result.weekday}
                  </p>
                </>
              )}

              <button
                type="button"
                onClick={copyResult}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#9361f5]/40 px-4 py-2.5 text-sm font-medium text-[#c4a5ff] transition hover:bg-[#9361f5]/20"
              >
                {copied ? (
                  <>
                    <Check size={16} />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Copiar resultado
                  </>
                )}
              </button>
            </>
          ) : (
            <p className="text-sm text-gray-400" aria-live="polite">
              Informe as datas para realizar o cálculo.
            </p>
          )}
        </div>

        <p className="text-xs leading-5 text-gray-500">
          Os cálculos consideram dias corridos. A diferença entre datas não
          inclui o dia inicial na contagem. Confira as regras aplicáveis a cada
          produto ou modalidade.
        </p>
      </div>
    </section>
  );
}
