import assert from 'node:assert/strict'
import { addDays } from './dates.js'

assert.equal(addDays('2026-12-12', 14), '2026-12-26')
assert.equal(addDays('2026-12-25', 14), '2027-01-08') // přes konec roku
assert.equal(addDays('2026-02-20', 14), '2026-03-06') // přes únor
console.log('dates: OK')
