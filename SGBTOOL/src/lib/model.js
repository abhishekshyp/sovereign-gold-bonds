// Fiscal-cost model from "Paper gold, hidden risks" (CPF-WP-2026-02), Section 3-4.
//
//   F = C(1 - t_inc) + g(1 + t_cg)          full fiscal impact, % of principal p.a.
//   E = F - R                                net excess over the G-sec counterfactual
//   Excess (Rs. crore) = E x principal x T
//   g* = (R - C(1 - t_inc)) / (1 + t_cg)     break-even gold appreciation
//   P*_T = P0 (1 + g*)^T                     break-even gold price at maturity
//
// All rates are decimals internally (0.07 = 7%).

export const TENURE = 8
export const DEFAULT_PARAMS = {
  rMode: 'fixed', // 'fixed' | 'gsec'
  rFixed: 0.07,
  tInc: 0.3,
  tCg: 0.125,
}
// Paper reference point: IBJA monthly average for 999 gold, March 2026.
export const PAPER_REFERENCE_PRICE = 15386

const DAY = 86400000

export function couponFor(tranche) {
  // The first five tranches (2015-I to 2016-17 Series II) carry 2.75%; the rest 2.50%.
  return tranche.id <= 5 ? 0.0275 : 0.025
}

export function fiscalYear(iso) {
  const [y, m] = iso.split('-').map(Number)
  return m >= 4 ? y + 1 : y
}

export function fyLabel(fy) {
  return `FY${fy}`
}

export function addYears(iso, n) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${y + n}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

export function yearsBetween(a, b) {
  return (Date.parse(b) - Date.parse(a)) / DAY / 365.25
}

export function cagr(p0, p1, years = TENURE) {
  return Math.pow(p1 / p0, 1 / years) - 1
}

export function fullImpact(c, g, p) {
  return c * (1 - p.tInc) + g * (1 + p.tCg)
}

export function breakEvenG(c, r, p) {
  return (r - c * (1 - p.tInc)) / (1 + p.tCg)
}

// Last value on or before `iso` in a sorted [[date, value]] series.
export function valueOn(series, iso) {
  if (!series?.length) return null
  let lo = 0
  let hi = series.length - 1
  if (series[0][0] > iso) return null
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (series[mid][0] <= iso) lo = mid
    else hi = mid - 1
  }
  return series[lo][1]
}

// Counterfactual borrowing rate for a tranche.
export function rateFor(tranche, params, gsec) {
  if (params.rMode === 'gsec' && gsec?.length) {
    const v = valueOn(gsec, tranche.issueDate.slice(0, 7))
    if (v != null) return v / 100
  }
  return params.rFixed
}

// Tranche-level result. `terminalPrice` is the redemption price for redeemed
// tranches, or the assumed price at maturity for unredeemed ones.
export function computeTranche(t, params, gsec, assumedPrice) {
  const redeemed = t.redemptionPrice != null
  const amount = (t.issuePrice * t.unitsSubscribed) / 1e7 // Rs. crore
  const c = couponFor(t)
  const r = rateFor(t, params, gsec)
  const terminalPrice = redeemed ? t.redemptionPrice : assumedPrice
  const g = terminalPrice ? cagr(t.issuePrice, terminalPrice) : null
  const f = g == null ? null : fullImpact(c, g, params)
  const e = f == null ? null : f - r
  const gStar = breakEvenG(c, r, params)
  return {
    ...t,
    redeemed,
    status: redeemed ? 'Redeemed' : 'Unredeemed',
    fy: fiscalYear(t.issueDate),
    maturityDate: addYears(t.issueDate, TENURE),
    amount,
    coupon: c,
    r,
    terminalPrice,
    g,
    f,
    e,
    excess: e == null ? null : e * amount * TENURE,
    excessPct: e == null ? null : e * TENURE,
    gStar,
    breakEvenPrice: t.issuePrice * Math.pow(1 + gStar, TENURE),
  }
}

// Cohort-level scenario, as in the paper's Table 4: one weighted-average issue
// price for the cohort, one implied g per terminal price.
export function cohortSummary(rows) {
  const units = rows.reduce((s, x) => s + x.unitsSubscribed, 0)
  const principal = rows.reduce((s, x) => s + x.amount, 0)
  const p0 = units
    ? rows.reduce((s, x) => s + x.issuePrice * x.unitsSubscribed, 0) / units
    : 0
  const r = principal
    ? rows.reduce((s, x) => s + x.r * x.amount, 0) / principal
    : 0
  const c = principal
    ? rows.reduce((s, x) => s + x.coupon * x.amount, 0) / principal
    : 0
  return { units, principal, p0, r, c, n: rows.length }
}

export function cohortScenario(cohort, price, params) {
  const g = cagr(cohort.p0, price)
  const f = fullImpact(cohort.c, g, params)
  const e = f - cohort.r
  return {
    price,
    g,
    f,
    e,
    excess: e * cohort.principal * TENURE,
    pct: e * TENURE,
  }
}

export function cohortBreakEvenPrice(cohort, params) {
  return (
    cohort.p0 * Math.pow(1 + breakEvenG(cohort.c, cohort.r, params), TENURE)
  )
}

// Same scenario summed tranche by tranche (each tranche's own issue price).
export function trancheByTrancheExcess(rows, price, params) {
  return rows.reduce((s, x) => {
    const g = cagr(x.issuePrice, price)
    return s + (fullImpact(x.coupon, g, params) - x.r) * x.amount * TENURE
  }, 0)
}

// ---------------------------------------------------------------------------
// Gold price estimate from GOLDBEES.
// The RBI redemption price is the simple average of the IBJA 999 closing price
// for the three business days before redemption. We compare each recent
// redemption price with the GOLDBEES average over the same three trading days,
// average that ratio over the latest redemptions, and apply it to the latest
// GOLDBEES close.
export function goldbeesCalibration(tranches, goldbees, n = 3) {
  const redeemed = tranches
    .filter((t) => t.redemptionPrice != null)
    .map((t) => ({
      date: addYears(t.issueDate, TENURE),
      price: t.redemptionPrice,
    }))
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .slice(-n)
  const points = []
  for (const r of redeemed) {
    const prior = goldbees.filter(([d]) => d < r.date).slice(-3)
    if (prior.length < 3) continue
    const avg = prior.reduce((s, [, v]) => s + v, 0) / prior.length
    points.push({ ...r, goldbeesAvg: avg, ratio: r.price / avg })
  }
  const ratio = points.length
    ? points.reduce((s, p) => s + p.ratio, 0) / points.length
    : null
  return { ratio, points }
}

// ---------------------------------------------------------------------------
// XIRR (annualised internal rate of return for dated cash flows).
export function xirr(flows) {
  if (flows.length < 2) return null
  const t0 = Date.parse(flows[0].date)
  const yrs = flows.map((f) => (Date.parse(f.date) - t0) / DAY / 365)
  const npv = (r) =>
    flows.reduce((s, f, i) => s + f.amount / Math.pow(1 + r, yrs[i]), 0)
  let lo = -0.99
  let hi = 10
  let fLo = npv(lo)
  if (fLo * npv(hi) > 0) return null
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    const fm = npv(mid)
    if (Math.abs(fm) < 1e-9) return mid
    if (fm * fLo > 0) {
      lo = mid
      fLo = fm
    } else hi = mid
  }
  return (lo + hi) / 2
}

function addMonths(iso, n) {
  const [y, m, d] = iso.split('-').map(Number)
  const total = y * 12 + (m - 1) + n
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

// Investor cash flows per gram: pay the issue price, receive C/2 of the issue
// price every six months, then the redemption price at maturity. Unredeemed
// tranches are marked to market at `asOf` with `currentPrice`.
export function sgbFlows(row, asOf, currentPrice) {
  const end = row.redeemed ? row.maturityDate : asOf
  const flows = [{ date: row.issueDate, amount: -row.issuePrice }]
  for (let k = 1; ; k++) {
    const d = addMonths(row.issueDate, 6 * k)
    if (d > end) break
    flows.push({ date: d, amount: (row.issuePrice * row.coupon) / 2 })
  }
  const terminal = row.redeemed ? row.redemptionPrice : currentPrice
  if (!terminal || end <= row.issueDate) return null
  flows.push({ date: end, amount: terminal })
  return flows
}

export function investorReturns(row, goldbees, asOf, currentPrice) {
  const end = row.redeemed ? row.maturityDate : asOf
  const years = yearsBetween(row.issueDate, end)
  const flows = sgbFlows(row, asOf, currentPrice)
  const sgbX = flows && years > 0.5 ? xirr(flows) : null
  const terminal = row.redeemed ? row.redemptionPrice : currentPrice
  const coupons = flows
    ? flows.slice(1, -1).reduce((s, f) => s + f.amount, 0)
    : 0
  const sgbAbs = terminal ? (terminal + coupons) / row.issuePrice - 1 : null
  const gb0 = valueOn(goldbees, row.issueDate)
  const gb1 = valueOn(goldbees, end)
  const etfAbs = gb0 && gb1 ? gb1 / gb0 - 1 : null
  const etfX =
    etfAbs != null && years > 0.5 ? Math.pow(1 + etfAbs, 1 / years) - 1 : null
  return {
    end,
    years,
    sgbXirr: sgbX,
    sgbAbs,
    etfXirr: etfX,
    etfAbs,
    marked: !row.redeemed,
  }
}
