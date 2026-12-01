// Converts the RBI tranche-wise SGB workbook into public/data/tranches.json.
//
//   npm run data:tranches            (reads src/data/SOVERIGNGOLDBONDS.xlsx)
//   node scripts/convert-tranches.mjs path/to/file.xlsx
//
// Expected layout (as downloaded from RBI): header row with "Tranche",
// "Issue Date", "Issue price/unit", "Number of units subscribed",
// "Final Redemption Price/Unit", "Number of units redeemed",
// "Units outstanding". Columns are located by header text, not position.
import ExcelJS from 'exceljs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const src = process.argv[2] ?? 'src/data/SOVERIGNGOLDBONDS.xlsx'
const out = 'public/data/tranches.json'

const MONTHS = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
}

function cellValue(cell) {
  const v = cell.value
  if (v && typeof v === 'object') {
    if ('result' in v) return v.result
    if ('richText' in v) return v.richText.map((t) => t.text).join('')
    if (v instanceof Date) return v
  }
  return v
}

function parseDate(v) {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  const s = String(v).replace(/\s+/g, ' ').trim()
  const m = s.match(/^([A-Za-z]+) (\d{1,2}), (\d{4})$/)
  if (!m) throw new Error(`Unrecognised date: "${v}"`)
  const mm = MONTHS[m[1].toLowerCase()]
  if (!mm) throw new Error(`Unrecognised month: "${v}"`)
  return `${m[3]}-${String(mm).padStart(2, '0')}-${m[2].padStart(2, '0')}`
}

function normaliseName(v) {
  // "2020-21, Series VI " -> "2020-21 Series VI"
  return String(v).replace(/,/g, '').replace(/\s+/g, ' ').trim()
}

const wb = new ExcelJS.Workbook()
await wb.xlsx.readFile(src)
const ws = wb.worksheets[0]

let headerRow = null
const col = {}
ws.eachRow((row, r) => {
  if (headerRow) return
  row.eachCell((cell, c) => {
    const t = String(cellValue(cell) ?? '').toLowerCase()
    if (t.startsWith('tranche')) col.name = c
    if (t.startsWith('isin')) col.isin = c
    if (t.startsWith('issue date')) col.date = c
    if (t.startsWith('issue price')) col.issuePrice = c
    if (t.includes('units subscribed')) col.units = c
    if (t.includes('redemption price')) col.redemptionPrice = c
    if (t.includes('units redeemed')) col.unitsRedeemed = c
    if (t.includes('units outstanding')) col.unitsOutstanding = c
  })
  if (col.name && col.date && col.issuePrice) headerRow = r
})
for (const k of ['name', 'date', 'issuePrice', 'units', 'redemptionPrice']) {
  if (!col[k]) throw new Error(`Column for "${k}" not found in ${src}`)
}

const tranches = []
for (let r = headerRow + 1; r <= ws.rowCount; r++) {
  const row = ws.getRow(r)
  const name = cellValue(row.getCell(col.name))
  const issuePrice = cellValue(row.getCell(col.issuePrice))
  if (!name || typeof issuePrice !== 'number') continue
  const units = Number(cellValue(row.getCell(col.units)))
  const redeemed = Number(cellValue(row.getCell(col.unitsRedeemed)) ?? 0) || 0
  const outstanding = units - redeemed
  const sheetOutstanding = col.unitsOutstanding
    ? cellValue(row.getCell(col.unitsOutstanding))
    : null
  if (
    typeof sheetOutstanding === 'number' &&
    sheetOutstanding !== outstanding
  ) {
    console.warn(
      `Row ${r} (${name}): sheet shows ${sheetOutstanding} outstanding, computed ${outstanding}`
    )
  }
  const rp = cellValue(row.getCell(col.redemptionPrice))
  tranches.push({
    id: tranches.length + 1,
    name: normaliseName(name),
    isin: col.isin ? String(cellValue(row.getCell(col.isin)) ?? '').trim() : '',
    issueDate: parseDate(cellValue(row.getCell(col.date))),
    issuePrice,
    unitsSubscribed: units,
    unitsRedeemed: redeemed,
    unitsOutstanding: outstanding,
    redemptionPrice: typeof rp === 'number' ? rp : null,
  })
}

const title = String(cellValue(ws.getCell('B2')) ?? '').trim()
await mkdir(path.dirname(out), { recursive: true })
await writeFile(
  out,
  JSON.stringify(
    {
      source: 'Reserve Bank of India, tranche-wise SGB data',
      sourceTitle: title,
      generatedAt: new Date().toISOString(),
      tranches,
    },
    null,
    1
  ) + '\n'
)
console.log(`Wrote ${tranches.length} tranches to ${out}`)
