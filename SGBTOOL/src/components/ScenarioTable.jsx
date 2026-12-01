import { useMemo, useState } from 'react'
import { btnCls, Card, Stat, inputCls } from './ui.jsx'
import { crore, num, pct, rupee } from '../lib/format.js'
import {
  cohortBreakEvenPrice,
  cohortScenario,
  cohortSummary,
  PAPER_REFERENCE_PRICE,
  trancheByTrancheExcess,
} from '../lib/model.js'

const PRESETS = [8000, 10000, 13000, 16000, 20000]
// Avoid "-0.00" at the break-even row.
const clean = (v) => (Math.abs(v) < 1e-9 ? 0 : v)

export function ScenarioTable({ rows, params, livePrice, livePriceLabel }) {
  const [userPrices, setUserPrices] = useState([])
  const [draft, setDraft] = useState('')
  const cohort = useMemo(() => cohortSummary(rows), [rows])
  const be = cohort.n ? cohortBreakEvenPrice(cohort, params) : null

  const lines = useMemo(() => {
    if (!cohort.n) return []
    const list = [
      { price: be, label: 'Break-even', kind: 'be' },
      ...PRESETS.map((p) => ({ price: p, label: '', kind: 'preset' })),
      {
        price: PAPER_REFERENCE_PRICE,
        label: 'Paper: IBJA March 2026',
        kind: 'paper',
      },
    ]
    if (livePrice)
      list.push({ price: livePrice, label: livePriceLabel, kind: 'live' })
    userPrices.forEach((p) =>
      list.push({ price: p, label: 'Your price', kind: 'user' })
    )
    return list
      .sort((a, b) => a.price - b.price)
      .map((l) => ({
        ...l,
        ...cohortScenario(cohort, l.price, params),
        tbt: trancheByTrancheExcess(rows, l.price, params),
      }))
  }, [cohort, be, rows, params, livePrice, livePriceLabel, userPrices])

  const add = (e) => {
    e.preventDefault()
    const v = Number(draft)
    if (v > 0 && !userPrices.includes(v)) setUserPrices([...userPrices, v])
    setDraft('')
  }
  const live = lines.find((l) => l.kind === 'live')
  const highlight = {
    be: 'bg-surface-2',
    live: 'bg-s2/10',
    paper: 'bg-surface-2',
    user: 'bg-s1/10',
  }

  return (
    <Card
      title="Scenario analysis: unredeemed tranches"
      subtitle="Net excess cost of the selected unredeemed tranches under alternative gold prices at maturity, using the paper's cohort method (one weighted-average issue price, 8-year tenure). Add your own gold price below."
    >
      {!cohort.n ? (
        <p className="text-ink-2 py-8 text-center text-sm">
          No unredeemed tranches in the current selection.
        </p>
      ) : (
        <>
          <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat
              label="Principal at risk"
              value={crore(cohort.principal, 0)}
              sub={`${cohort.n} tranches`}
            />
            <Stat
              label="Weighted-average issue price"
              value={rupee(cohort.p0)}
              sub="Weighted by grams subscribed"
            />
            <Stat
              label="Cohort break-even price"
              value={rupee(be)}
              sub={`At R = ${pct(cohort.r, 2)}, coupon ${pct(cohort.c, 2)}`}
            />
            <Stat
              label="Excess at current price"
              value={live ? crore(live.excess, 0) : '–'}
              sub={
                live
                  ? `${pct(live.pct, 0)} of principal at ${rupee(live.price)}/g`
                  : 'Live price unavailable'
              }
              swatch="var(--series-2)"
            />
          </div>
          <div className="border-line overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead className="bg-surface-2 text-ink-2 text-xs">
                <tr>
                  {[
                    'Gold price at maturity (₹/g)',
                    'Implied g (CAGR)',
                    'Full fiscal impact (% p.a.)',
                    'Net excess over R (pp p.a.)',
                    'Total excess cost (₹ cr)',
                    'As % of principal',
                    'Tranche-by-tranche total (₹ cr)',
                  ].map((h, i) => (
                    <th
                      key={h}
                      scope="col"
                      className={`border-line border-b px-3 py-2 font-semibold ${i ? 'text-right' : 'text-left'}`}
                    >
                      {h}
                    </th>
                  ))}
                  <th className="border-line border-b" />
                </tr>
              </thead>
              <tbody>
                {lines.map((l, i) => (
                  <tr
                    key={`${l.kind}-${l.price}-${i}`}
                    className={`border-line border-b last:border-0 ${highlight[l.kind] ?? ''}`}
                  >
                    <td className="px-3 py-1.5 tabular-nums">
                      <span className="text-ink font-medium">
                        {rupee(l.price)}
                      </span>
                      {l.label && (
                        <span className="text-ink-2 ml-2 text-xs">
                          {l.label}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      {pct(l.g, 2)}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      {pct(l.f, 2)}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      {clean(l.e * 100).toFixed(2)}
                    </td>
                    <td className="px-3 py-1.5 text-right font-medium tabular-nums">
                      {num(Math.abs(l.excess) < 0.5 ? 0 : l.excess)}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      {pct(clean(Math.round(l.pct * 100) / 100), 0)}
                    </td>
                    <td className="text-ink-2 px-3 py-1.5 text-right tabular-nums">
                      {num(l.tbt)}
                    </td>
                    <td className="px-2 text-right">
                      {l.kind === 'user' && (
                        <button
                          type="button"
                          className="text-ink-2 hover:text-critical text-xs"
                          aria-label={`Remove ${rupee(l.price)}`}
                          onClick={() =>
                            setUserPrices(
                              userPrices.filter((p) => p !== l.price)
                            )
                          }
                        >
                          ✕
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <form
            onSubmit={add}
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            <label htmlFor="userPrice" className="text-ink text-sm">
              Try a gold price:
            </label>
            <input
              id="userPrice"
              type="number"
              min="1"
              step="any"
              placeholder="e.g. 18000"
              className={`${inputCls} w-36`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className={btnCls}>
              Add to table
            </button>
          </form>
          <p className="text-ink-2 mt-2 text-xs">
            Negative values mean SGBs would have been cheaper than G-sec
            borrowing. The last column sums the same scenario tranche by
            tranche, using each tranche's own issue price; it differs from the
            cohort figure because CAGR is not linear in price.
          </p>
        </>
      )}
    </Card>
  )
}
