// Vrací seznam chyb; prázdné pole = faktura je kompletní
export function validate({ header, supplier, customer, items }) {
  const errors = []
  if (!header.number.trim()) errors.push('Vyplňte číslo faktury.')
  if (header.due < header.issued) errors.push('Splatnost nesmí být dříve než datum vystavení.')
  if (header.payment === 'Převodem' && !header.account.trim()) errors.push('Vyplňte číslo účtu.')
  if (header.vs && !/^\d{1,10}$/.test(header.vs)) errors.push('Variabilní symbol může mít jen 1–10 číslic.')

  for (const [label, party] of [['dodavatele', supplier], ['odběratele', customer]]) {
    if (!party.name.trim()) errors.push(`Vyplňte název ${label}.`)
    if (party.ico && !/^\d{8}$/.test(party.ico)) errors.push(`IČO ${label} musí mít 8 číslic.`)
  }

  if (items.length === 0) errors.push('Přidejte alespoň jednu položku.')
  items.forEach((item, i) => {
    if (!item.name.trim()) errors.push(`Položka ${i + 1}: vyplňte název.`)
    if (item.qty <= 0) errors.push(`Položka ${i + 1}: množství musí být větší než 0.`)
  })
  return errors
}
