import { calcTotals, formatCZK, lineTotal } from '../totals.js'

// 2026-12-12 → 12/12/2026
const formatDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '–')

function Party({ title, data }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>
        <strong>{data.name || '–'}</strong><br />
        {data.street}<br />
        {data.city}
      </p>
      {data.ico && <p>IČO: {data.ico}</p>}
      {data.dic && <p>DIČ: {data.dic}</p>}
    </div>
  )
}

export default function InvoicePreview({ header, supplier, customer, items }) {
  const totals = calcTotals(items)

  return (
    <article className="invoice">
      <header className="invoice-head">
        <h2>{header.type}</h2>
        <span>č. {header.number}</span>
      </header>

      <div className="invoice-parties">
        <Party title="Dodavatel" data={supplier} />
        <Party title="Odběratel" data={customer} />
      </div>

      <p className="invoice-dates">
        Datum vystavení: <strong>{formatDate(header.issued)}</strong>
        <br />
        Datum splatnosti: <strong>{formatDate(header.due)}</strong>
        <br />
        Způsob platby: <strong>{header.payment}</strong>
        {header.payment === 'Převodem' && (
          <>
            <br />
            Číslo účtu: <strong>{header.account || '–'}</strong>
            <br />
            Variabilní symbol: <strong>{header.vs || header.number}</strong>
          </>
        )}
      </p>

      <table className="invoice-items">
        <thead>
          <tr>
            <th>Položka</th>
            <th>Množství</th>
            <th>Cena/ks</th>
            <th>DPH</th>
            <th>Celkem bez DPH</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td>{item.name || '–'}</td>
              <td>{item.qty}</td>
              <td>{formatCZK(item.price)}</td>
              <td>{item.vat} %</td>
              <td>{formatCZK(lineTotal(item))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="totals">
        {Object.entries(totals.byRate).map(([rate, r]) => (
          <div key={rate} className="totals-row">
            <dt>DPH {rate} % ze {formatCZK(r.base)}</dt>
            <dd>{formatCZK(r.vat)}</dd>
          </div>
        ))}
        <dt>Celkem bez DPH</dt><dd>{formatCZK(totals.base)}</dd>
        <dt>Celkem k úhradě</dt><dd><strong>{formatCZK(totals.total)}</strong></dd>
      </dl>
    </article>
  )
}
