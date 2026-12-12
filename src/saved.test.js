import assert from 'node:assert/strict'
import { upsert } from './saved.js'

const byName = (x) => x.name
const list = [{ name: 'A', city: '1' }, { name: 'B', city: '2' }]
assert.deepEqual(upsert(list, { name: 'C', city: '3' }, byName).map(byName), ['A', 'B', 'C'])
assert.deepEqual(upsert(list, { name: 'A', city: '9' }, byName), [{ name: 'A', city: '9' }, list[1]])
assert.equal(list[0].city, '1') // původní seznam se nemění
console.log('saved: OK')
