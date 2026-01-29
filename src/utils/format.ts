export function formatMoney(n: number, compact = true): string {
  if (compact && n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (compact && n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (compact && n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function formatHours(n: number, compact = true): string {
  if (compact && n >= 1e6) return `${(n / 1e6).toFixed(1)}M h`;
  if (compact && n >= 1e3) return `${(n / 1e3).toFixed(1)}K h`;
  return `${Math.round(n).toLocaleString()} h`;
}

export function formatNumber(n: number, decimals = 0): string {
  return n.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals });
}
