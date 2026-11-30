// Spuštění: npm test
import assert from 'node:assert/strict'
import { validate } from './validate.js'

const party = { name: 'Firma', street: '', city: '', ico: '12345678', dic: '' }
const ok = {
  header: { number: '2026001', issued: '2026-11-30', due: '2026-12-14' },
  supplier: party,
  customer: party,
  items: [{ name: 'Web', qty: 1, price: 100, vat: 21 }],
}
assert.deepEqual(validate(ok), [])

const bad = validate({
  header: { number: ' ', issued: '2026-11-30', due: '2026-11-01' },
  supplier: { ...party, ico: '123' },
  customer: { ...party, name: '' },
  items: [{ name: '', qty: 0, price: 0, vat: 21 }],
})
assert.equal(bad.length, 6)
assert.ok(bad.includes('IČO dodavatele musí mít 8 číslic.'))

console.log('validate: OK')
