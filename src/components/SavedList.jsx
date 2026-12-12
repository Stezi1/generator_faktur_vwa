import { useState } from 'react'

// Výběr z uložených záznamů + tlačítka Uložit a Smazat (kontakty i faktury)
export default function SavedList({ placeholder, items, itemLabel, onLoad, onSave, onDelete }) {
  const [selected, setSelected] = useState('')

  return (
    <div className="saved">
      <select
        value={selected}
        aria-label={placeholder}
        onChange={(e) => {
          setSelected(e.target.value)
          if (e.target.value !== '') onLoad(items[e.target.value])
        }}
      >
        <option value="">{placeholder}</option>
        {items.map((item, i) => <option key={i} value={i}>{itemLabel(item)}</option>)}
      </select>
      <button type="button" className="btn" onClick={onSave}>Uložit</button>
      <button
        type="button"
        className="btn-remove"
        title="Smazat vybraný"
        aria-label="Smazat vybraný"
        disabled={selected === ''}
        onClick={() => {
          onDelete(Number(selected))
          setSelected('')
        }}
      >
        ×
      </button>
    </div>
  )
}
