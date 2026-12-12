// yyyy-mm-dd (formát <input type="date">) posunuté o `days` dní; bez `iso` počítá od dneška
export function addDays(iso, days) {
  const d = iso ? new Date(`${iso}T00:00`) : new Date()
  d.setDate(d.getDate() + days)
  return d.toLocaleDateString('sv-SE')
}
