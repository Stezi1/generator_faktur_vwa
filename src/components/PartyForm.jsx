import SavedList from './SavedList.jsx'
import { upsert } from '../saved.js'

// Jedna komponenta pro dodavatele i odběratele; kontakty jsou společné pro obě strany
export default function PartyForm({ title, data, onChange, contacts, onContactsChange }) {
  const set = (field) => (e) => onChange({ ...data, [field]: e.target.value })

  const save = () => {
    if (!data.name.trim()) return alert('Pro uložení kontaktu vyplňte název / jméno.')
    onContactsChange(upsert(contacts, data, (c) => c.name.trim()))
  }

  return (
    <div className="card">
      <h2>{title}</h2>
      <SavedList
        placeholder="Vybrat uložený kontakt…"
        items={contacts}
        itemLabel={(c) => c.name}
        onLoad={onChange}
        onSave={save}
        onDelete={(i) => onContactsChange(contacts.filter((_, j) => j !== i))}
      />
      <div className="grid-2">
        <label>
          Název / jméno
          <input value={data.name} onChange={set('name')} />
        </label>
        <label>
          Ulice a číslo
          <input value={data.street} onChange={set('street')} />
        </label>
        <label>
          Město a PSČ
          <input value={data.city} onChange={set('city')} />
        </label>
        <label>
          IČO
          <input value={data.ico} onChange={set('ico')} inputMode="numeric" />
        </label>
        <label>
          DIČ
          <input value={data.dic} onChange={set('dic')} />
        </label>
      </div>
    </div>
  )
}
