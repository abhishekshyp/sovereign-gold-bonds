// Checks the cost model against figures published in the working paper
// (CPF-WP-2026-02, Tables 3-4). Fails the build if they stop matching.
// The checks use the paper's 24 redeemed tranches (ids 1-24), so they keep
// passing as more tranches mature.
import { readFileSync } from 'node:fs'
import * as M from '../src/lib/model.js'

const T = JSON.parse(readFileSync('public/data/tranches.json', 'utf8')).tranches
const P = M.DEFAULT_PARAMS
const rows = T.map((t) => M.computeTranche(t, P, null, M.PAPER_REFERENCE_PRICE))
const paper24 = rows.filter((r) => r.id <= 24)
const later = T.filter((t) => t.id > 24).map((t) =>
  M.computeTranche(
    { ...t, redemptionPrice: null },
    P,
    null,
    M.PAPER_REFERENCE_PRICE
  )
)
const sum = (a, k) => a.reduce((s, x) => s + x[k], 0)
const cohort = M.cohortSummary(later)

const checks = [
  ['2015-I net excess cost, Rs. cr', rows[0].excess, 140.5, 0.05],
  ['24 redeemed: amount raised, Rs. cr', sum(paper24, 'amount'), 7124.2, 0.05],
  [
    '24 redeemed: net excess cost, Rs. cr',
    sum(paper24, 'excess'),
    6009.1,
    0.05,
  ],
  ['Break-even g*, %', M.breakEvenG(0.025, 0.07, P) * 100, 4.67, 0.005],
  ['43 unredeemed: principal, Rs. cr', cohort.principal, 65150, 0.5],
  ['43 unredeemed: weighted issue price', cohort.p0, 5307, 1],
  [
    '43 unredeemed: break-even price',
    M.cohortBreakEvenPrice(cohort, P),
    7646,
    5,
  ],
  // The paper rounds P0 to 5,307 and g* to 4.67%; exact values land within 0.05%.
  [
    'Excess at Rs. 15,386/g, Rs. cr',
    M.cohortScenario(cohort, 15386, P).excess,
    56081,
    30,
  ],
  [
    'Excess at Rs. 20,000/g, Rs. cr',
    M.cohortScenario(cohort, 20000, P).excess,
    78404,
    30,
  ],
]

let failed = 0
for (const [label, got, want, tol] of checks) {
  const ok = Math.abs(got - want) <= tol
  if (!ok) failed++
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${label}: ${got.toFixed(2)} (paper ${want})`
  )
}
if (failed) {
  console.error(`${failed} check(s) failed`)
  process.exit(1)
}
