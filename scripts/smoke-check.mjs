#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const root = path.resolve(__dirname, '..')
const dataPath = path.join(root, 'public', 'data', 'items.json')

function ok(msg) { console.log(`smoke: ${msg}`) }
function fail(msg) { console.error(`smoke: ${msg}`); process.exit(1) }

// Load dataset
let items
try {
  const raw = fs.readFileSync(dataPath, 'utf8')
  items = JSON.parse(raw)
  if (!Array.isArray(items)) throw new Error('items not array')
} catch (e) {
  fail(`Failed to load items.json: ${e.message}`)
}

// 1) Basic filters simulation
const haveCuisineCodes = new Set(items.map((it) => it.cuisineCode).filter(Boolean))
const sampleCuisine = [...haveCuisineCodes][0]
const price = 'mid'

const filtered = items.filter((it) => {
  const okCuisine = sampleCuisine ? it.cuisineCode === sampleCuisine : true
  const okPrice = it.price ? it.price === price : false
  return okCuisine && okPrice
})
if (!Array.isArray(filtered)) fail('Filtered result not an array')
ok(`Filter produced ${filtered.length} item(s) for cuisine=${sampleCuisine}, price=${price}`)

// 2) Random pick from eligible
function pickOne(list) {
  if (!list || list.length === 0) return null
  const idx = Math.floor(Math.random() * list.length)
  return list[idx] ?? null
}
const pick = pickOne(filtered)
if (filtered.length === 0 && pick !== null) fail('Random pick should be null for empty list')
if (filtered.length > 0 && !filtered.includes(pick)) fail('Random pick not in eligible list')
ok('Random pick validity OK')

// 3) Favorites/blacklist basic logic
const blacklist = new Set()
if (filtered[0]) blacklist.add(filtered[0].id)
const filtered2 = filtered.filter((it) => !blacklist.has(it.id))
if (filtered.length > 0 && filtered2.length === filtered.length) fail('Blacklist exclusion failed')
ok('Blacklist exclusion OK')

ok('Smoke checks passed')
