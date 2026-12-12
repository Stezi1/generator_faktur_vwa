import { useState } from 'react'
import InvoiceHeader from './components/InvoiceHeader.jsx'
import PartyForm from './components/PartyForm.jsx'
import ItemsTable, { emptyItem } from './components/ItemsTable.jsx'
import InvoicePreview from './components/InvoicePreview.jsx'
import PaymentForm from './components/PaymentForm.jsx'
import { validate } from './validate.js'
import { addDays } from './dates.js'

export default function App() {
  const [header, setHeader] = useState({
    type: 'Faktura',
    number: `${new Date().getFullYear()}001`,
    issued: addDays(null, 0),
    due: addDays(null, 14),
    payment: 'Převodem',
    account: '',
    vs: '', // prázdný = použije se číslo faktury
  })
  const emptyParty = { name: '', street: '', city: '', ico: '', dic: '' }
  const [supplier, setSupplier] = useState(emptyParty)
  const [customer, setCustomer] = useState(emptyParty)
  const [items, setItems] = useState([emptyItem()])
  const errors = validate({ header, supplier, customer, items })

  return (
    <>
      <header className="app-header">
        <h1>Generátor faktur</h1>
        <div className="actions">
          <button className="btn" onClick={() => window.print()}>Tisk / PDF</button>
        </div>
      </header>

      <main className="layout">
        <section>
          <InvoiceHeader data={header} onChange={setHeader} />
          <PartyForm title="Dodavatel" data={supplier} onChange={setSupplier} />
          <PartyForm title="Odběratel" data={customer} onChange={setCustomer} />
          <ItemsTable items={items} onChange={setItems} />
          <PaymentForm data={header} onChange={setHeader} />
        </section>

        <section className="card preview">
          {errors.length > 0 ? (
            <div className="errors" role="alert">
              <strong>Faktura zatím není kompletní:</strong>
              <ul>{errors.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
          ) : (
            <p className="ok">✓ Faktura je kompletní</p>
          )}
          <InvoicePreview header={header} supplier={supplier} customer={customer} items={items} />
        </section>
      </main>
    </>
  )
}
