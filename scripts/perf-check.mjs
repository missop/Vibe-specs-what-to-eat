#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const root = path.resolve(__dirname, '..')
const dataPath = path.join(root, 'public', 'data', 'items.json')

const MAX_SIZE_BYTES = 50 * 1024 // 50KB budget per requirements
const MAX_TOTAL_MS = 100 // simple budget for micro-benchmark on small dataset

function fail(msg) {
  console.error(`perf-check: ${msg}`)
  process.exit(1)
}

function ok(msg) {
  console.log(`perf-check: ${msg}`)
}

// 1) Size budget
const stat = fs.statSync(dataPath)
if (stat.size > MAX_SIZE_BYTES) {
  fail(`items.json too large: ${stat.size} bytes (budget ${MAX_SIZE_BYTES})`)
} else {
  ok(`items.json size OK: ${stat.size} bytes (budget ${MAX_SIZE_BYTES})`)
}

// 2) Parse and simple filter micro-benchmark
const raw = fs.readFileSync(dataPath, 'utf8')
let items
try {
  items = JSON.parse(raw)
  if (!Array.isArray(items)) throw new Error('items not array')
} catch (e) {
  fail(`Failed to parse items.json: ${e.message}`)
}

// Build cuisine code set
const cuisines = Array.from(new Set(items.map((it) => it.cuisineCode).filter(Boolean)))

function runBenchmark(iter = 2000) {
  const start = performance.now()
  for (let i = 0; i < iter; i++) {
    // pseudo-random cuisine pick
    const code = cuisines[(i * 9301 + 49297) % (cuisines.length || 1)]
    const budget = ['low', 'mid', 'high'][(i * 233 + 12345) % 3]
    // simple filter
    const filtered = items.filter((it) => {
      const okCuisine = code ? it.cuisineCode === code : true
      const okPrice = budget ? it.price === budget : true
      return okCuisine && okPrice
    })
    // consume result to avoid DCE
    if (filtered.length < 0) console.log('noop')
  }
  return performance.now() - start
}

const totalMs = runBenchmark(2000)
if (totalMs > MAX_TOTAL_MS) {
  fail(`Filter micro-benchmark too slow: ${totalMs.toFixed(2)}ms (budget ${MAX_TOTAL_MS}ms)`)
} else {
  ok(`Filter micro-benchmark OK: ${totalMs.toFixed(2)}ms (budget ${MAX_TOTAL_MS}ms) on ${items.length} items`)
}

ok('Performance checks passed')
