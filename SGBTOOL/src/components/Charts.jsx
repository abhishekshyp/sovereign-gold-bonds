import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts'
import { Card, Legend, TooltipBox } from './ui.jsx'
import { crore, dateLabel, num, pct, rupee } from '../lib/format.js'
import { addYears, fyLabel, valueOn } from '../lib/model.js'

const C1 = 'var(--series-1)'
const C2 = 'var(--series-2)'
const C3 = 'var(--series-3)'
const REF = 'var(--ref)'
const axis = { fontSize: 11, tickLine: false, axisLine: false }
const statusColor = (r) => (r.redeemed ? C1 : C2)
const shortName = (n) =>
  n.replace(' Series ', ' ').replace(/^20(\d\d)-(\d\d)/, '$1-$2')

// First sample of each calendar year, so each year is labelled once.
function yearTicks(data) {
  const seen = new Set()
  return data
    .filter(
      (d) => !seen.has(d.date.slice(0, 4)) && seen.add(d.date.slice(0, 4))
    )
    .map((d) => d.date)
    .slice(1)
}

function NoData() {
  return (
    <p className="text-ink-2 py-10 text-center text-sm">
      No tranches match the current filters.
    </p>
  )
}

// ---------------------------------------------------------------------------
export function IssuanceByYear({ rows }) {
  const data = useMemo(() => {
    const m = new Map()
    for (const r of rows) {
      const o = m.get(r.fy) ?? {
        fy: r.fy,
        redeemed: 0,
        unredeemed: 0,
        n: 0,
        excess: 0,
      }
      o[r.redeemed ? 'redeemed' : 'unredeemed'] += r.amount
      o.n += 1
      o.excess += r.excess ?? 0
      m.set(r.fy, o)
    }
    return [...m.values()].sort((a, b) => a.fy - b.fy)
  }, [rows])
  return (
    <Card
      title="Amount raised by year of issuance"
      subtitle="Rs. crore, by Indian fiscal year (April–March)"
      actions={
        <Legend
          items={[
            { label: 'Redeemed', color: C1 },
            { label: 'Unredeemed', color: C2 },
          ]}
        />
      }
    >
      {!data.length ? (
        <NoData />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
            barCategoryGap="22%"
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="fy" tickFormatter={fyLabel} {...axis} />
            <YAxis tickFormatter={(v) => num(v)} width={56} {...axis} />
            <Tooltip
              cursor={{ fill: 'var(--surface-2)' }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <TooltipBox
                    title={`${fyLabel(payload[0].payload.fy)} · ${payload[0].payload.n} tranches`}
                    rows={[
                      ['Redeemed', crore(payload[0].payload.redeemed), C1],
                      ['Unredeemed', crore(payload[0].payload.unredeemed), C2],
                      ['Net excess cost', crore(payload[0].payload.excess)],
                    ]}
                  />
                ) : null
              }
            />
            <Bar
              isAnimationActive={false}
              dataKey="redeemed"
              stackId="a"
              fill={C1}
              stroke="var(--surface)"
              strokeWidth={2}
            />
            <Bar
              isAnimationActive={false}
              dataKey="unredeemed"
              stackId="a"
              fill={C2}
              radius={[4, 4, 0, 0]}
              stroke="var(--surface)"
              strokeWidth={2}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}

// ---------------------------------------------------------------------------
function TrancheTooltip({ active, payload, extra }) {
  if (!active || !payload?.length) return null
  const r = payload[0].payload
  return (
    <TooltipBox
      title={`${r.name} · ${r.status}`}
      rows={[
        ['Issued', dateLabel(r.issueDate)],
        ['Issue price', rupee(r.issuePrice)],
        [
          r.redeemed ? 'Redemption price' : 'Assumed price at maturity',
          rupee(r.terminalPrice),
        ],
        ['Amount raised', crore(r.amount)],
        ...extra(r),
      ]}
    />
  )
}

export function ExcessByTranche({ rows }) {
  return (
    <Card
      title="Net excess fiscal cost by tranche"
      subtitle="Rs. crore over the 8-year tenure, versus borrowing the same amount through G-secs. Unredeemed tranches assume redemption at the selected current gold price."
      actions={
        <Legend
          items={[
            { label: 'Redeemed (actual)', color: C1 },
            { label: 'Unredeemed (estimate)', color: C2 },
          ]}
        />
      }
    >
      {!rows.length ? (
        <NoData />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={rows}
            margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
            barCategoryGap={rows.length > 40 ? 1 : '15%'}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickFormatter={shortName}
              interval="preserveStartEnd"
              minTickGap={12}
              {...axis}
            />
            <YAxis tickFormatter={(v) => num(v)} width={56} {...axis} />
            <ReferenceLine y={0} stroke={REF} />
            <Tooltip
              cursor={{ fill: 'var(--surface-2)' }}
              content={(p) => (
                <TrancheTooltip
                  {...p}
                  extra={(r) => [
                    ['Net excess cost', crore(r.excess)],
                    ['As % of principal', pct(r.excessPct)],
                  ]}
                />
              )}
            />
            <Bar
              isAnimationActive={false}
              dataKey="excess"
              radius={[4, 4, 0, 0]}
            >
              {rows.map((r) => (
                <Cell key={r.id} fill={statusColor(r)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}

// ---------------------------------------------------------------------------
export function CagrByTranche({ rows }) {
  return (
    <Card
      title="Gold appreciation (redemption-price CAGR) against the break-even"
      subtitle="Annualised rise from issue price to redemption price (redeemed) or to the selected current price over 8 years (unredeemed). SGBs cost more than G-secs wherever the bar clears the dashed line."
      actions={
        <Legend
          items={[
            { label: 'Redeemed', color: C1 },
            { label: 'Unredeemed', color: C2 },
            {
              label: 'Break-even g*',
              color: 'var(--text)',
              line: true,
              dashed: true,
            },
          ]}
        />
      }
    >
      {!rows.length ? (
        <NoData />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart
            data={rows}
            margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
            barCategoryGap={rows.length > 40 ? 1 : '15%'}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickFormatter={shortName}
              interval="preserveStartEnd"
              minTickGap={12}
              {...axis}
            />
            <YAxis tickFormatter={(v) => pct(v, 0)} width={44} {...axis} />
            <ReferenceLine y={0} stroke={REF} />
            <Tooltip
              cursor={{ fill: 'var(--surface-2)' }}
              content={(p) => (
                <TrancheTooltip
                  {...p}
                  extra={(r) => [
                    ['CAGR, g', pct(r.g, 2)],
                    ['Break-even g*', pct(r.gStar, 2)],
                    ['Break-even price', rupee(r.breakEvenPrice)],
                  ]}
                />
              )}
            />
            <Bar isAnimationActive={false} dataKey="g" radius={[4, 4, 0, 0]}>
              {rows.map((r) => (
                <Cell key={r.id} fill={statusColor(r)} />
              ))}
            </Bar>
            <Line
              isAnimationActive={false}
              dataKey="gStar"
              type="stepAfter"
              stroke="var(--text)"
              strokeDasharray="6 4"
              strokeWidth={2}
              dot={false}
              activeDot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}

// ---------------------------------------------------------------------------
export function XirrComparison({ rows, hasGoldbees }) {
  const data = rows.filter((r) => r.ret?.sgbXirr != null)
  return (
    <Card
      title="Investor returns: SGB XIRR versus GOLDBEES and the G-sec yield"
      subtitle="SGB XIRR includes the semi-annual coupon. GOLDBEES is bought on the issue date and sold on the redemption date (or today for unredeemed tranches, marked to market). The G-sec line is the counterfactual rate R used in the cost model."
      actions={
        <Legend
          items={[
            { label: 'SGB XIRR', color: C2 },
            { label: 'GOLDBEES annualised', color: C1 },
            { label: 'G-sec yield (R)', color: C3, line: true },
          ]}
        />
      }
    >
      {!data.length ? (
        <NoData />
      ) : (
        <>
          {!hasGoldbees && (
            <p className="text-critical mb-2 text-xs">
              GOLDBEES data not loaded; ETF returns unavailable.
            </p>
          )}
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart
              data={data}
              margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
              barGap={1}
              barCategoryGap={data.length > 40 ? 1 : '18%'}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="name"
                tickFormatter={shortName}
                interval="preserveStartEnd"
                minTickGap={12}
                {...axis}
              />
              <YAxis tickFormatter={(v) => pct(v, 0)} width={44} {...axis} />
              <ReferenceLine y={0} stroke={REF} />
              <Tooltip
                cursor={{ fill: 'var(--surface-2)' }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  const r = payload[0].payload
                  return (
                    <TooltipBox
                      title={`${r.name}${r.ret.marked ? ' · marked to market' : ''}`}
                      rows={[
                        [
                          'Holding period',
                          `${dateLabel(r.issueDate)} – ${dateLabel(r.ret.end)}`,
                        ],
                        ['SGB XIRR', pct(r.ret.sgbXirr), C2],
                        ['SGB absolute return', pct(r.ret.sgbAbs)],
                        ['GOLDBEES annualised', pct(r.ret.etfXirr), C1],
                        ['GOLDBEES absolute return', pct(r.ret.etfAbs)],
                        ['G-sec yield (R)', pct(r.r, 2), C3],
                        [
                          'SGB minus GOLDBEES',
                          r.ret.etfXirr == null
                            ? '–'
                            : `${((r.ret.sgbXirr - r.ret.etfXirr) * 100).toFixed(1)} pp`,
                        ],
                      ]}
                    />
                  )
                }}
              />
              <Bar
                isAnimationActive={false}
                dataKey={(r) => r.ret.sgbXirr}
                name="SGB"
                fill={C2}
                radius={[3, 3, 0, 0]}
              />
              <Bar
                isAnimationActive={false}
                dataKey={(r) => r.ret.etfXirr}
                name="GOLDBEES"
                fill={C1}
                radius={[3, 3, 0, 0]}
              />
              <Line
                isAnimationActive={false}
                dataKey="r"
                type="stepAfter"
                stroke={C3}
                strokeWidth={2}
                dot={false}
                activeDot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </>
      )}
    </Card>
  )
}

// ---------------------------------------------------------------------------
// Normalised growth of Rs. 100 from the issue date of one tranche.
export function NormalisedGrowth({ row, goldbees, asOf }) {
  const data = useMemo(() => {
    if (!row || !goldbees?.length) return []
    const end = row.redeemed ? row.maturityDate : asOf
    const gb0 = valueOn(goldbees, row.issueDate)
    if (!gb0) return []
    const pts = goldbees.filter(([d]) => d >= row.issueDate && d <= end)
    const step = Math.max(1, Math.floor(pts.length / 260))
    const sampled = pts.filter((_, i) => i % step === 0 || i === pts.length - 1)
    const couponPerHalf = (row.coupon / 2) * 100
    return sampled.map(([d, v]) => {
      const yrs =
        (Date.parse(d) - Date.parse(row.issueDate)) / 86400000 / 365.25
      const halves = Math.floor(yrs * 2 + 1e-9)
      // SGB value: gold price path (GOLDBEES as the proxy) plus coupons received.
      // At maturity the actual RBI redemption price replaces the proxy.
      const isEnd = row.redeemed && d === sampled.at(-1)[0]
      const goldIdx = isEnd
        ? (row.redemptionPrice / row.issuePrice) * 100
        : (v / gb0) * 100
      return {
        date: d,
        etf: (v / gb0) * 100,
        sgb: goldIdx + halves * couponPerHalf,
        gsec: 100 * Math.pow(1 + row.r, yrs),
      }
    })
  }, [row, goldbees, asOf])

  return (
    <Card
      title={row ? `Growth of ₹100 invested in ${row.name}` : 'Growth of ₹100'}
      subtitle="Index, issue date = 100. SGB = gold-price value plus coupons received (not reinvested); the gold path between issue and maturity is tracked with GOLDBEES. G-sec = ₹100 compounding at the counterfactual yield R."
      actions={
        <Legend
          items={[
            { label: 'SGB (gold + coupons)', color: C2, line: true },
            { label: 'GOLDBEES ETF', color: C1, line: true },
            {
              label: `G-sec at ${row ? pct(row.r, 2) : 'R'}`,
              color: C3,
              line: true,
            },
          ]}
        />
      }
    >
      {!data.length ? (
        <NoData />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              ticks={yearTicks(data)}
              tickFormatter={(d) => d.slice(0, 4)}
              {...axis}
            />
            <YAxis width={44} {...axis} domain={['auto', 'auto']} />
            <ReferenceLine y={100} stroke={REF} />
            <Tooltip
              cursor={{ stroke: REF, strokeWidth: 1 }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <TooltipBox
                    title={dateLabel(payload[0].payload.date)}
                    rows={[
                      ['SGB', num(payload[0].payload.sgb, 1), C2],
                      ['GOLDBEES', num(payload[0].payload.etf, 1), C1],
                      ['G-sec', num(payload[0].payload.gsec, 1), C3],
                    ]}
                  />
                ) : null
              }
            />
            <Line
              isAnimationActive={false}
              dataKey="sgb"
              stroke={C2}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--surface)' }}
            />
            <Line
              isAnimationActive={false}
              dataKey="etf"
              stroke={C1}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--surface)' }}
            />
            <Line
              isAnimationActive={false}
              dataKey="gsec"
              stroke={C3}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--surface)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
      {row && (
        <p className="text-ink-2 mt-2 text-xs">
          {row.redeemed
            ? `Redeemed on ${dateLabel(row.maturityDate)} at ${rupee(row.redemptionPrice)}/g; the last point uses the actual redemption price.`
            : `Not yet redeemed: matures ${dateLabel(addYears(row.issueDate, 8))}; shown to ${dateLabel(asOf)}.`}
        </p>
      )}
    </Card>
  )
}
