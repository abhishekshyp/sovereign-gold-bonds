import { useMemo, useState } from 'react'
import { btnCls, Card } from './ui.jsx'
import { crore, dateLabel, num, pct, rupee } from '../lib/format.js'
import { fyLabel } from '../lib/model.js'

const COLS = [
  {
    k: 'name',
    label: 'Tranche',
    fmt: (r) => r.name,
    csv: (r) => r.name,
    left: true,
  },
  {
    k: 'issueDate',
    label: 'Issue date',
    fmt: (r) => dateLabel(r.issueDate),
    csv: (r) => r.issueDate,
    left: true,
  },
  { k: 'fy', label: 'FY', fmt: (r) => fyLabel(r.fy), csv: (r) => r.fy },
  {
    k: 'status',
    label: 'Status',
    fmt: (r) => r.status,
    csv: (r) => r.status,
    left: true,
  },
  {
    k: 'issuePrice',
    label: 'Issue price (₹/g)',
    fmt: (r) => num(r.issuePrice),
    csv: (r) => r.issuePrice,
  },
  {
    k: 'terminalPrice',
    label: 'Redemption / assumed price (₹/g)',
    fmt: (r) =>
      r.redeemed ? num(r.terminalPrice) : <i>{num(r.terminalPrice)}</i>,
    csv: (r) => r.terminalPrice?.toFixed(0),
  },
  {
    k: 'unitsSubscribed',
    label: 'Units (g)',
    fmt: (r) => num(r.unitsSubscribed),
    csv: (r) => r.unitsSubscribed,
  },
  {
    k: 'amount',
    label: 'Amount raised (₹ cr)',
    fmt: (r) => num(r.amount, 1),
    csv: (r) => r.amount.toFixed(2),
  },
  {
    k: 'coupon',
    label: 'Coupon',
    fmt: (r) => pct(r.coupon, 2),
    csv: (r) => (r.coupon * 100).toFixed(2),
  },
  {
    k: 'g',
    label: 'CAGR g',
    fmt: (r) => pct(r.g, 2),
    csv: (r) => (r.g * 100).toFixed(3),
  },
  {
    k: 'f',
    label: 'Full fiscal impact F',
    fmt: (r) => pct(r.f, 2),
    csv: (r) => (r.f * 100).toFixed(3),
  },
  {
    k: 'r',
    label: 'G-sec R',
    fmt: (r) => pct(r.r, 2),
    csv: (r) => (r.r * 100).toFixed(3),
  },
  {
    k: 'e',
    label: 'Net excess E (pp p.a.)',
    fmt: (r) => (r.e == null ? '–' : (r.e * 100).toFixed(2)),
    csv: (r) => (r.e * 100).toFixed(3),
  },
  {
    k: 'breakEvenPrice',
    label: 'Break-even price (₹/g)',
    fmt: (r) => num(r.breakEvenPrice),
    csv: (r) => r.breakEvenPrice.toFixed(0),
  },
  {
    k: 'excess',
    label: 'Net excess cost (₹ cr)',
    fmt: (r) => num(r.excess, 1),
    csv: (r) => r.excess.toFixed(2),
  },
  {
    k: 'excessPct',
    label: '% of principal',
    fmt: (r) => pct(r.excessPct, 0),
    csv: (r) => (r.excessPct * 100).toFixed(1),
  },
  {
    k: 'sgbXirr',
    label: 'SGB XIRR',
    fmt: (r) => pct(r.ret?.sgbXirr),
    csv: (r) =>
      r.ret?.sgbXirr == null ? '' : (r.ret.sgbXirr * 100).toFixed(2),
    get: (r) => r.ret?.sgbXirr,
  },
  {
    k: 'etfXirr',
    label: 'GOLDBEES ann.',
    fmt: (r) => pct(r.ret?.etfXirr),
    csv: (r) =>
      r.ret?.etfXirr == null ? '' : (r.ret.etfXirr * 100).toFixed(2),
    get: (r) => r.ret?.etfXirr,
  },
]

function downloadCsv(rows) {
  const head = COLS.map((c) => `"${c.label.replace(/₹/g, 'Rs.')}"`).join(',')
  const body = rows
    .map((r) => COLS.map((c) => `"${c.csv(r) ?? ''}"`).join(','))
    .join('\n')
  const blob = new Blob([`${head}\n${body}\n`], {
    type: 'text/csv;charset=utf-8',
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'sgb-tranche-costs.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}

export function TrancheTable({ rows }) {
  const [sort, setSort] = useState({ k: 'issueDate', dir: 1 })
  const sorted = useMemo(() => {
    const col = COLS.find((c) => c.k === sort.k)
    const get = col.get ?? ((r) => r[sort.k])
    return [...rows].sort((a, b) => {
      const x = get(a)
      const y = get(b)
      if (x == null) return 1
      if (y == null) return -1
      return (x < y ? -1 : x > y ? 1 : 0) * sort.dir
    })
  }, [rows, sort])
  const totals = useMemo(
    () => ({
      amount: rows.reduce((s, r) => s + r.amount, 0),
      units: rows.reduce((s, r) => s + r.unitsSubscribed, 0),
      excess: rows.reduce((s, r) => s + (r.excess ?? 0), 0),
    }),
    [rows]
  )
  return (
    <Card
      title="All tranches"
      subtitle="Click a column heading to sort. Italic prices are the assumed price at maturity for tranches not yet redeemed."
      actions={
        <button
          type="button"
          className={btnCls}
          onClick={() => downloadCsv(sorted)}
          disabled={!rows.length}
        >
          Download CSV
        </button>
      }
    >
      <div className="border-line max-h-[560px] overflow-auto rounded-lg border">
        <table className="w-full min-w-[1400px] border-collapse text-xs">
          <thead className="bg-surface-2 text-ink-2 sticky top-0 z-10">
            <tr>
              {COLS.map((c) => (
                <th
                  key={c.k}
                  scope="col"
                  aria-sort={
                    sort.k === c.k
                      ? sort.dir > 0
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                  className={`border-line border-b px-2 py-2 font-semibold ${c.left ? 'text-left' : 'text-right'}`}
                >
                  <button
                    type="button"
                    className="hover:text-ink"
                    onClick={() =>
                      setSort((s) => ({
                        k: c.k,
                        dir: s.k === c.k ? -s.dir : 1,
                      }))
                    }
                  >
                    {c.label}
                    {sort.k === c.k ? (sort.dir > 0 ? ' ▲' : ' ▼') : ''}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr
                key={r.id}
                className="border-line hover:bg-surface-2 border-b last:border-0"
              >
                {COLS.map((c) => (
                  <td
                    key={c.k}
                    className={`px-2 py-1.5 whitespace-nowrap tabular-nums ${c.left ? 'text-left' : 'text-right'} ${c.k === 'name' ? 'text-ink font-medium whitespace-nowrap' : 'text-ink'}`}
                  >
                    {c.k === 'status' ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`size-2 rounded-full ${r.redeemed ? 'bg-s1' : 'bg-s2'}`}
                        />
                        {r.status}
                      </span>
                    ) : (
                      c.fmt(r)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot className="bg-surface-2 text-ink sticky bottom-0 font-semibold">
              <tr>
                <td className="px-2 py-2" colSpan={6}>
                  Total ({rows.length} tranches)
                </td>
                <td className="px-2 py-2 text-right tabular-nums">
                  {num(totals.units)}
                </td>
                <td className="px-2 py-2 text-right tabular-nums">
                  {num(totals.amount, 1)}
                </td>
                <td colSpan={6} />
                <td className="px-2 py-2 text-right tabular-nums">
                  {num(totals.excess, 1)}
                </td>
                <td className="px-2 py-2 text-right tabular-nums">
                  {pct(totals.excess / totals.amount, 0)}
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      <p className="text-ink-2 mt-2 text-xs">
        Totals: {crore(totals.amount)} raised; net excess cost{' '}
        {crore(totals.excess)}. Weighted issue price{' '}
        {rupee(
          totals.units
            ? rows.reduce((s, r) => s + r.issuePrice * r.unitsSubscribed, 0) /
                totals.units
            : null
        )}
        /g.
      </p>
    </Card>
  )
}
