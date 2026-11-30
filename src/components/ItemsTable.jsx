import { calcTotals, formatCZK } from '../totals.js'

const VAT_RATES = [21, 12, 0]

export const emptyItem = () => ({ name: '', qty: 1, price: 0, vat: 21 })

export default function ItemsTable({ items, onChange }) {
  const totals = calcTotals(items)
  const update = (i, field, value) =>
    onChange(items.map((item, idx) => (idx === i ? { ...item, [field]: value } : item)))

  return (
    <div className="card">
      <h2>Položky</h2>
      <table className="items">
        <thead>
          <tr>
            <th>Název</th>
            <th>Množství</th>
            <th>Cena/ks</th>
            <th>DPH</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td>
                <input aria-label="Název položky" value={item.name} onChange={(e) => update(i, 'name', e.target.value)} />
              </td>
              <td>
                <input aria-label="Množství" type="number" min="0" step="any" value={item.qty}
                  onChange={(e) => update(i, 'qty', e.target.valueAsNumber || 0)} />
              </td>
              <td>
                <input aria-label="Cena za kus" type="number" min="0" step="any" value={item.price}
                  onChange={(e) => update(i, 'price', e.target.valueAsNumber || 0)} />
              </td>
              <td>
                <select aria-label="Sazba DPH" value={item.vat} onChange={(e) => update(i, 'vat', Number(e.target.value))}>
                  {VAT_RATES.map((r) => <option key={r} value={r}>{r} %</option>)}
                </select>
              </td>
              <td>
                <button type="button" className="btn-remove" aria-label="Odebrat položku"
                  onClick={() => onChange(items.filter((_, idx) => idx !== i))}>×</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="btn" onClick={() => onChange([...items, emptyItem()])}>
        + Přidat položku
      </button>
      <dl className="totals">
        <dt>Bez DPH</dt><dd>{formatCZK(totals.base)}</dd>
        <dt>DPH</dt><dd>{formatCZK(totals.vat)}</dd>
        <dt>Celkem k úhradě</dt><dd><strong>{formatCZK(totals.total)}</strong></dd>
      </dl>
    </div>
  )
}
