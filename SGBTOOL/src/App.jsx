import { useMemo, useState } from 'react'
import { useData } from './lib/useData.js'
import {
  breakEvenG,
  computeTranche,
  DEFAULT_PARAMS,
  goldbeesCalibration,
  investorReturns,
  PAPER_REFERENCE_PRICE,
} from './lib/model.js'
import { crore, dateLabel, pct, rupee } from './lib/format.js'
import { Card, SectionTitle, Stat } from './components/ui.jsx'
import { Filters } from './components/Filters.jsx'
import {
  CagrByTranche,
  ExcessByTranche,
  IssuanceByYear,
  NormalisedGrowth,
  XirrComparison,
} from './components/Charts.jsx'
import { TrancheTable } from './components/TrancheTable.jsx'
import { ScenarioTable } from './components/ScenarioTable.jsx'
import { Methodology } from './components/Methodology.jsx'

const EMPTY = []

const NAV = [
  ['overview', 'Overview'],
  ['redeemed', 'Redeemed'],
  ['unredeemed', 'Unredeemed'],
  ['returns', 'Returns'],
  ['tranches', 'All tranches'],
  ['methodology', 'Methodology'],
]

export default function App() {
  const { loading, error, data } = useData()
  if (loading)
    return <p className="text-ink-2 p-10 text-center">Loading data…</p>
  if (error)
    return (
      <p className="text-critical p-10 text-center">
        Could not load the dashboard data: {error.message}
      </p>
    )
  return <Dashboard data={data} />
}

function Dashboard({ data }) {
  const tranches = data.tranches.tranches
  const goldbees = data.goldbees?.data ?? EMPTY
  const gsec = data.gsec?.data ?? null
  const minDate = tranches[0].issueDate
  const maxDate = tranches.at(-1).issueDate
  const asOf = goldbees.at(-1)?.[0] ?? maxDate

  const calibration = useMemo(
    () => goldbeesCalibration(tranches, goldbees),
    [tranches, goldbees]
  )
  const goldbeesPrice =
    calibration.ratio && goldbees.length
      ? calibration.ratio * goldbees.at(-1)[1]
      : null
  const intlPrice = useMemo(() => {
    const g = data.goldUsd?.data?.at(-1)
    const fx = data.usdInr?.data?.at(-1)
    return g && fx
      ? { price: (g[1] * fx[1]) / 31.1035, usd: g[1], fx: fx[1], date: g[0] }
      : null
  }, [data])

  const defaults = () => ({
    selected: new Set(tranches.map((t) => t.id)),
    from: minDate,
    to: maxDate,
    minDate,
    maxDate,
    ...DEFAULT_PARAMS,
    priceSource: goldbeesPrice ? 'goldbees' : 'paper',
    customPrice: Math.round(goldbeesPrice ?? PAPER_REFERENCE_PRICE),
  })
  const [f, setF] = useState(defaults)
  const set = (patch) =>
    setF((s) => (patch === 'reset' ? defaults() : { ...s, ...patch }))
  const params = useMemo(
    () => ({ rMode: f.rMode, rFixed: f.rFixed, tInc: f.tInc, tCg: f.tCg }),
    [f.rMode, f.rFixed, f.tInc, f.tCg]
  )

  const currentPrice =
    f.priceSource === 'custom'
      ? f.customPrice
      : f.priceSource === 'goldbees' && goldbeesPrice
        ? goldbeesPrice
        : PAPER_REFERENCE_PRICE
  const priceLabel =
    f.priceSource === 'custom'
      ? 'Custom price'
      : f.priceSource === 'goldbees' && goldbeesPrice
        ? `Live estimate, ${dateLabel(asOf)}`
        : 'Paper: IBJA March 2026'

  const all = useMemo(
    () =>
      tranches.map((t) => {
        const row = computeTranche(t, params, gsec, currentPrice)
        return {
          ...row,
          ret: investorReturns(row, goldbees, asOf, currentPrice),
        }
      }),
    [tranches, gsec, goldbees, asOf, currentPrice, params]
  )
  const rows = useMemo(
    () =>
      all.filter(
        (r) =>
          f.selected.has(r.id) && r.issueDate >= f.from && r.issueDate <= f.to
      ),
    [all, f.selected, f.from, f.to]
  )
  const red = rows.filter((r) => r.redeemed)
  const unr = rows.filter((r) => !r.redeemed)
  const sum = (a, k) => a.reduce((s, x) => s + (x[k] ?? 0), 0)
  const k = {
    raised: sum(rows, 'amount'),
    redRaised: sum(red, 'amount'),
    redExcess: sum(red, 'excess'),
    unrRaised: sum(unr, 'amount'),
    unrExcess: sum(unr, 'excess'),
  }
  // Break-even at the standard 2.50% coupon; with issue-month yields, the amount-weighted average.
  const gStar =
    f.rMode === 'fixed'
      ? breakEvenG(0.025, f.rFixed, params)
      : k.raised
        ? rows.reduce((s, r) => s + r.gStar * r.amount, 0) / k.raised
        : null

  const [normId, setNormId] = useState(1)
  const normRow = rows.find((r) => r.id === normId) ?? rows[0]

  return (
    <div className="min-h-screen">
      <header className="border-line bg-surface border-b">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <p className="text-accent text-xs font-semibold tracking-wider uppercase">
            Sovereign Gold Bonds · Fiscal cost tracker
          </p>
          <h1 className="text-ink mt-1 text-2xl font-semibold sm:text-3xl">
            Paper gold, hidden risks
          </h1>
          <p className="text-ink-2 mt-2 max-w-3xl text-sm">
            What each of the 67 SGB tranches cost the Government of India
            compared with borrowing the same money through G-secs: actual costs
            for tranches already redeemed, and estimates at today's gold price
            for those still outstanding. Based on CPF Working Paper
            CPF-WP-2026-02.
          </p>
          <div className="text-ink-2 mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs">
            <span>
              Gold price used:{' '}
              <b className="text-ink">{rupee(currentPrice)}/g</b> ({priceLabel})
            </span>
            {intlPrice && (
              <span>
                International parity (ex-duty): {rupee(intlPrice.price)}/g · US$
                {intlPrice.usd.toFixed(0)}/oz × ₹{intlPrice.fx.toFixed(2)}
              </span>
            )}
            <span>Market data to {dateLabel(asOf)}</span>
          </div>
          <nav
            className="mt-4 flex flex-wrap gap-1 text-sm"
            aria-label="Sections"
          >
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-ink-2 hover:bg-surface-2 hover:text-ink rounded-md px-2.5 py-1"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <Filters rows={all} f={f} set={set} priceInfo={{ goldbeesPrice }} />

        <SectionTitle
          id="overview"
          kicker="Overview"
          note={`${rows.length} of ${all.length} tranches selected, issued ${dateLabel(f.from)} to ${dateLabel(f.to)}.`}
        >
          Total cost of the selected tranches
        </SectionTitle>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat
            label="Amount raised"
            value={crore(k.raised, 0)}
            sub={`${rows.length} tranches`}
          />
          <Stat
            label="Redeemed: actual net excess cost"
            value={crore(k.redExcess, 0)}
            sub={`${red.length} tranches · ${k.redRaised ? pct(k.redExcess / k.redRaised, 0) : '–'} of ₹${Math.round(k.redRaised).toLocaleString('en-IN')} cr`}
            swatch="var(--series-1)"
          />
          <Stat
            label="Unredeemed: estimated net excess cost"
            value={crore(k.unrExcess, 0)}
            sub={`${unr.length} tranches · at ${rupee(currentPrice)}/g · ${k.unrRaised ? pct(k.unrExcess / k.unrRaised, 0) : '–'} of principal`}
            swatch="var(--series-2)"
          />
          <Stat
            label="Total net excess cost"
            value={crore(k.redExcess + k.unrExcess, 0)}
            sub={`${k.raised ? pct((k.redExcess + k.unrExcess) / k.raised, 0) : '–'} of amount raised · break-even g* ${pct(gStar, 2)}`}
          />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <IssuanceByYear rows={rows} />
          <Card
            title="How to read this"
            subtitle="The cost model in one paragraph"
          >
            <div className="text-ink-2 space-y-2 text-sm leading-relaxed">
              <p>
                An SGB repays the gold price at maturity, so its cost to the
                government rises with gold. Each year the government pays a
                coupon (less the income tax it recovers), owes the rise in the
                gold price, and forgoes capital-gains tax. Net excess cost is
                that total minus what an 8-year G-sec would have cost.
              </p>
              <p>
                SGBs are cheaper only if gold rises less than the break-even{' '}
                <b className="text-ink">g* = {pct(gStar, 2)}</b> a year. Every
                one of the 24 redeemed tranches realised 10.5–21.6%.
              </p>
              <p>
                Use the filters above to pick tranches, an issue-date range, the
                G-sec benchmark and the gold price.
              </p>
            </div>
          </Card>
        </div>

        <SectionTitle
          id="redeemed"
          kicker="Redeemed tranches"
          note="Actual costs, from RBI issue and redemption prices."
        >
          Cost of tranches already redeemed
        </SectionTitle>
        <div className="grid gap-4">
          <ExcessByTranche rows={rows} />
          <CagrByTranche rows={rows} />
        </div>

        <SectionTitle
          id="unredeemed"
          kicker="Unredeemed tranches"
          note="Prospective liability under alternative gold prices at maturity."
        >
          Cost of tranches still outstanding
        </SectionTitle>
        <ScenarioTable
          rows={unr}
          params={params}
          livePrice={currentPrice}
          livePriceLabel={priceLabel}
        />

        <SectionTitle
          id="returns"
          kicker="Comparison"
          note="Investor-side returns compared with the gold ETF and the government's borrowing rate."
        >
          SGB versus GOLDBEES and G-secs
        </SectionTitle>
        <div className="grid gap-4">
          <XirrComparison rows={rows} hasGoldbees={goldbees.length > 0} />
          <div>
            <label className="text-ink-2 mb-2 flex items-center gap-2 text-sm">
              Tranche for the growth chart:
              <select
                className="border-line bg-surface text-ink rounded-md border px-2 py-1 text-sm"
                value={normRow?.id ?? ''}
                onChange={(e) => setNormId(Number(e.target.value))}
              >
                {rows.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.status.toLowerCase()})
                  </option>
                ))}
              </select>
            </label>
            <NormalisedGrowth row={normRow} goldbees={goldbees} asOf={asOf} />
          </div>
        </div>

        <SectionTitle
          id="tranches"
          kicker="Data"
          note="Every tranche in the current selection, with the full cost calculation."
        >
          Tranche-level results
        </SectionTitle>
        <TrancheTable rows={rows} />

        <SectionTitle
          id="methodology"
          kicker="Methodology"
          note="How every number on this page is calculated, and where the data comes from."
        >
          Methodology and data sources
        </SectionTitle>
        <Methodology
          meta={data.meta}
          calibration={calibration}
          gsecInfo={data.gsec?.source}
          trancheSource={data.tranches.sourceTitle}
        />
      </main>
    </div>
  )
}
