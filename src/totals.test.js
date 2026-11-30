// Spuštění: npm test
import assert from 'node:assert/strict'
import { calcTotals } from './totals.js'

const t = calcTotals([
  { qty: 2, price: 100, vat: 21 },
  { qty: 1, price: 50, vat: 12 },
  { qty: 3, price: 0.1, vat: 0 },
])
assert.equal(t.base, 250.3)
assert.equal(t.vat, 48) // 200 * 21 % + 50 * 12 %
assert.equal(t.total, 298.3)
assert.deepEqual(t.byRate[21], { base: 200, vat: 42 })

assert.deepEqual(calcTotals([]), { byRate: {}, base: 0, vat: 0, total: 0 })

console.log('totals: OK')
