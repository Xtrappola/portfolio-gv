/**
 * Converte uma data YYYY-MM-DD em uma data local.
 * Evita problemas de fuso horário do JavaScript.
 */
export function parseLocalDate(dateString: string): Date {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day);
}

/**
 * Formata uma data no padrão brasileiro.
 */
export function formatDateBR(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR").format(date);
}

/**
 * Retorna o dia da semana.
 */
export function getWeekday(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
  }).format(date);
}

/**
 * Adiciona ou subtrai dias de uma data.
 */
export function calculateDate(
  initialDate: Date,
  days: number,
  operation: "add" | "subtract",
): Date {
  const result = new Date(initialDate);

  const adjustment = operation === "add" ? days : -days;

  result.setDate(result.getDate() + adjustment);

  return result;
}

/**
 * Calcula a diferença em dias corridos entre duas datas.
 * O resultado é absoluto: não importa qual data vem primeiro.
 */
export function differenceInDays(firstDate: Date, secondDate: Date): number {
  const firstUTC = Date.UTC(
    firstDate.getFullYear(),
    firstDate.getMonth(),
    firstDate.getDate(),
  );

  const secondUTC = Date.UTC(
    secondDate.getFullYear(),
    secondDate.getMonth(),
    secondDate.getDate(),
  );

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  return Math.abs(Math.round((secondUTC - firstUTC) / millisecondsPerDay));
}

/**
 * Converte uma data local para YYYY-MM-DD.
 */
export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
