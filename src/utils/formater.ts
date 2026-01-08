export function formatCurrencyEUR(value: number) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);
}

export function formatPercent(value: unknown, mode: "points" | "ratio" = "points") {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return "—";

  const normalized = mode === "ratio" ? n : n / 100;
  return new Intl.NumberFormat("de-DE", { style: "percent", maximumFractionDigits: 1 }).format(normalized);
}