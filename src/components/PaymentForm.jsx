const METHODS = ['Převodem', 'Hotově']

// Platební údaje jsou součástí hlavičky (data = header)
export default function PaymentForm({ data, onChange }) {
  const set = (field) => (e) => onChange({ ...data, [field]: e.target.value })

  return (
    <div className="card">
      <h2>Platební údaje</h2>
      <div className="grid-2">
        <label>
          Způsob platby
          <select value={data.payment} onChange={set('payment')}>
            {METHODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
        <label>
          Číslo účtu
          <input value={data.account} onChange={set('account')} placeholder="123456789/0100" />
        </label>
        <label>
          Variabilní symbol
          <input value={data.vs} onChange={set('vs')} placeholder={data.number} inputMode="numeric" />
        </label>
      </div>
    </div>
  )
}
