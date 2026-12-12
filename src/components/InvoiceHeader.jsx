import { addDays } from '../dates.js'

const TYPES = ['Faktura', 'Zálohová faktura', 'Dobropis']

export default function InvoiceHeader({ data, onChange }) {
  const set = (field) => (e) => onChange({ ...data, [field]: e.target.value })

  return (
    <div className="card">
      <h2>Hlavička dokladu</h2>
      <div className="grid-2">
        <label>
          Typ dokladu
          <select value={data.type} onChange={set('type')}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          Číslo faktury
          <input value={data.number} onChange={set('number')} />
        </label>
        <label>
          Datum vystavení
          <input
            type="date"
            value={data.issued}
            // splatnost se posune na +14 dní od nového data vystavení (jde pak ručně změnit)
            onChange={(e) => {
              const issued = e.target.value
              onChange({ ...data, issued, due: issued ? addDays(issued, 14) : data.due })
            }}
          />
        </label>
        <label>
          Datum splatnosti
          <input type="date" value={data.due} onChange={set('due')} />
        </label>
      </div>
    </div>
  )
}
