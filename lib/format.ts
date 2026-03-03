export function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("sk-SK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateStr))
}

export function formatDateShort(dateStr: string): string {
  return new Intl.DateTimeFormat("sk-SK", {
    day: "numeric",
    month: "short",
  }).format(new Date(dateStr))
}

export function formatIban(iban: string): string {
  return iban.replace(/(.{4})/g, "$1 ").trim()
}
