// Fetches daily market data into public/data/ for the static dashboard.
// Run by the scheduled GitHub Actions workflow (and locally with
// `npm run data:market`). The browser never calls these APIs directly:
// Yahoo Finance and FRED do not allow cross-origin requests.
//
//   goldbees.json  Nippon India ETF Gold BeES (GOLDBEES.NS), daily close, split-adjusted
//   gold_usd.json  COMEX gold futures (GC=F), USD per troy ounce, daily close
//   usdinr.json    USD/INR (INR=X), daily close
//   gsec.json      India long-term government bond yield (FRED INDIRLTLT01STM), monthly, % p.a.
//   meta.json      timestamps of the last successful update of each file
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const DIR = 'public/data'
const START = Math.floor(Date.UTC(2015, 0, 1) / 1000)
const UA = 'Mozilla/5.0 (compatible; sgb-dashboard-data/1.0)'

async function getJSON(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`)
  return res.json()
}

async function yahoo(symbol) {
  const q = `period1=${START}&period2=${Math.floor(Date.now() / 1000)}&interval=1d&events=split`
  let json
  for (const host of ['query1', 'query2']) {
    try {
      json = await getJSON(
        `https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?${q}`
      )
      break
    } catch (e) {
      console.warn(`${symbol} via ${host}: ${e.message}`)
    }
  }
  const r = json?.chart?.result?.[0]
  if (!r) throw new Error(`No data for ${symbol}`)
  const offset = r.meta.gmtoffset ?? 0
  const close = r.indicators.quote[0].close
  const byDate = new Map()
  r.timestamp.forEach((t, i) => {
    const c = close[i]
    if (c == null || !Number.isFinite(c)) return
    const d = new Date((t + offset) * 1000).toISOString().slice(0, 10)
    byDate.set(d, Math.round(c * 10000) / 10000)
  })
  const data = [...byDate.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1))
  if (data.length < 100)
    throw new Error(`Too few rows for ${symbol}: ${data.length}`)
  return {
    symbol,
    currency: r.meta.currency,
    source: `Yahoo Finance chart API (${symbol})`,
    data,
  }
}

async function fred(id) {
  const res = await fetch(
    `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${id}`,
    {
      headers: { 'User-Agent': UA },
    }
  )
  if (!res.ok) throw new Error(`${res.status} for FRED ${id}`)
  const text = await res.text()
  const data = text
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((l) => l.split(','))
    .filter(([d, v]) => d >= '2015-01-01' && v && v !== '.')
    .map(([d, v]) => [d.slice(0, 7), Number(v)])
  if (data.length < 24) throw new Error(`Too few rows for FRED ${id}`)
  return {
    id,
    source: `FRED, series ${id} (OECD Main Economic Indicators: long-term government bond yields, 10-year, India)`,
    frequency: 'monthly',
    unit: '% p.a.',
    data,
  }
}

async function readMeta() {
  try {
    return JSON.parse(await readFile(`${DIR}/meta.json`, 'utf8'))
  } catch {
    return {}
  }
}

const jobs = {
  'goldbees.json': () => yahoo('GOLDBEES.NS'),
  'gold_usd.json': () => yahoo('GC=F'),
  'usdinr.json': () => yahoo('INR=X'),
  'gsec.json': () => fred('INDIRLTLT01STM'),
}

await mkdir(DIR, { recursive: true })
const meta = await readMeta()
let failures = 0
for (const [file, job] of Object.entries(jobs)) {
  try {
    const payload = await job()
    const last = payload.data.at(-1)
    await writeFile(`${DIR}/${file}`, JSON.stringify(payload) + '\n')
    meta[file] = {
      updatedAt: new Date().toISOString(),
      lastObservation: last[0],
      rows: payload.data.length,
    }
    console.log(
      `${file}: ${payload.data.length} rows, last ${last[0]} = ${last[1]}`
    )
  } catch (e) {
    failures++
    console.error(`${file}: FAILED - ${e.message} (previous file kept)`)
  }
}
await writeFile(`${DIR}/meta.json`, JSON.stringify(meta, null, 1) + '\n')
if (failures === Object.keys(jobs).length) process.exit(1)
