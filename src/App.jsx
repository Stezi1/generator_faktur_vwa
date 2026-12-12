import { useEffect, useState } from 'react'
import InvoiceHeader from './components/InvoiceHeader.jsx'
import PartyForm from './components/PartyForm.jsx'
import ItemsTable, { emptyItem } from './components/ItemsTable.jsx'
import InvoicePreview from './components/InvoicePreview.jsx'
import PaymentForm from './components/PaymentForm.jsx'
import { validate } from './validate.js'
import { addDays } from './dates.js'

const newHeader = () => ({
  type: 'Faktura',
  number: `${new Date().getFullYear()}001`,
  issued: addDays(null, 0),
  due: addDays(null, 14),
  payment: 'Převodem',
  account: '',
  vs: '', // prázdný = použije se číslo faktury
})
const emptyParty = { name: '', street: '', city: '', ico: '', dic: '' }

// useState, který si hodnotu pamatuje v localStorage (přežije zavření prohlížeče)
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial // poškozená data → začneme načisto
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

export default function App() {
  const [header, setHeader] = useStored('faktura.header', newHeader())
  const [supplier, setSupplier] = useStored('faktura.supplier', emptyParty)
  const [customer, setCustomer] = useStored('faktura.customer', emptyParty)
  const [items, setItems] = useStored('faktura.items', [emptyItem()])
  const [contacts, setContacts] = useStored('faktura.contacts', [])
  const errors = validate({ header, supplier, customer, items })

  const reset = () => {
    if (!confirm('Opravdu začít novou fakturu? Vyplněné údaje se smažou.')) return
    setHeader(newHeader())
    setSupplier(emptyParty)
    setCustomer(emptyParty)
    setItems([emptyItem()])
  }

  return (
    <>
      <header className="app-header">
        <h1>Generátor faktur</h1>
        <div className="actions">
          <button className="btn" onClick={reset}>Nová faktura</button>
          <button className="btn" onClick={() => window.print()}>Tisk / PDF</button>
        </div>
      </header>

      <main className="layout">
        <section>
          <InvoiceHeader data={header} onChange={setHeader} />
          <PartyForm title="Dodavatel" data={supplier} onChange={setSupplier} contacts={contacts} onContactsChange={setContacts} />
          <PartyForm title="Odběratel" data={customer} onChange={setCustomer} contacts={contacts} onContactsChange={setContacts} />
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
