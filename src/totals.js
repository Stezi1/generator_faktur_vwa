// zaokrouhlení na haléře, aby 0.1 + 0.2 nedávalo 0.30000000000000004
const round = (n) => Math.round(n * 100) / 100

export const lineTotal = (item) => round(item.qty * item.price)

// Součty bez DPH, DPH po sazbách a celkem
export function calcTotals(items) {
  const byRate = {}
  for (const item of items) {
    const base = lineTotal(item)
    byRate[item.vat] ??= { base: 0, vat: 0 }
    byRate[item.vat].base = round(byRate[item.vat].base + base)
  }
  let base = 0
  let vat = 0
  for (const rate in byRate) {
    byRate[rate].vat = round((byRate[rate].base * rate) / 100)
    base += byRate[rate].base
    vat += byRate[rate].vat
  }
  return { byRate, base: round(base), vat: round(vat), total: round(base + vat) }
}

export const formatCZK = (n) =>
  new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK' }).format(n)
