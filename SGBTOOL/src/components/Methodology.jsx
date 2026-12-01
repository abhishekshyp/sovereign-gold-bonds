import { Card } from './ui.jsx'
import { dateLabel, rupee } from '../lib/format.js'

const Eq = ({ children }) => (
  <p className="bg-surface-2 text-ink my-2 overflow-x-auto rounded-md px-3 py-2 font-mono text-sm">
    {children}
  </p>
)

export function Methodology({ meta, calibration, gsecInfo, trancheSource }) {
  const m = meta ?? {}
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="1. Cost of a redeemed tranche">
        <div className="text-ink-2 space-y-2 text-sm leading-relaxed">
          <p>
            For each tranche, the government's annual cost as a share of
            principal has three parts: the coupon net of the income tax it
            recovers, the rise in the gold price it must pay at redemption, and
            the capital-gains tax it forgoes because SGB redemption gains are
            exempt.
          </p>
          <Eq>g = (Redemption price ÷ Issue price)^(1/8) − 1</Eq>
          <Eq>F = C × (1 − t_inc) + g × (1 + t_cg)</Eq>
          <Eq>
            E = F − R &nbsp;&nbsp;·&nbsp;&nbsp; Net excess cost (₹ cr) = E ×
            Amount raised × 8
          </Eq>
          <p>
            C is the coupon (2.75% for the first five tranches, 2.50%
            thereafter), t_inc = 30% is the investor's marginal income-tax rate
            on coupons, t_cg = 12.5% is the long-term capital-gains rate, and R
            is the yield the government would have paid on an 8-year G-sec.
            Amount raised = issue price × grams subscribed ÷ 10⁷. Worked example
            (2015-I): g = (6,132 ÷ 2,684)^(1/8) − 1 = 10.88%; F = 1.925 + 10.88
            × 1.125 = 14.17%; E = 7.17 pp; excess = 245.2 × 7.17% × 8 = ₹140.5
            crore.
          </p>
        </div>
      </Card>
      <Card title="2. Break-even">
        <div className="text-ink-2 space-y-2 text-sm leading-relaxed">
          <p>
            Setting E = 0 gives the gold appreciation at which SGBs cost the
            same as G-sec borrowing, and the matching gold price at maturity:
          </p>
          <Eq>
            g* = (R − C × (1 − t_inc)) ÷ (1 + t_cg) &nbsp;&nbsp;·&nbsp;&nbsp;
            P*₈ = Issue price × (1 + g*)^8
          </Eq>
          <p>
            With C = 2.50%, R = 7%, g* = 5.25 ÷ 1.125 = 4.67% a year. Excluding
            forgone capital-gains tax, the cash break-even is R − C(1 − t_inc) =
            5.25%. At 4% inflation, 4.67% is a real gold return of about 0.6% a
            year.
          </p>
        </div>
      </Card>
      <Card title="3. Unredeemed tranches and scenarios">
        <div className="text-ink-2 space-y-2 text-sm leading-relaxed">
          <p>
            Tranches not yet redeemed have no redemption price. The dashboard
            assumes each one is redeemed at the selected current gold price and
            applies the same formula over the full 8-year tenure. The scenario
            table follows the paper's Table 4: it treats the selected unredeemed
            tranches as one cohort with a weighted-average issue price (weighted
            by grams subscribed) and computes the cost for each gold price at
            maturity. Principal is measured as the amount raised; premature
            redemptions are ignored, as in the paper.
          </p>
          <p>
            The dashboard uses exact values (for example a weighted price of
            ₹5,306.5 and g* = 4.6667%), so cohort figures differ from the
            paper's rounded ones by under 0.1%: ₹56,089 crore against ₹56,081
            crore at ₹15,386/g.
          </p>
        </div>
      </Card>
      <Card title="4. Current gold price and investor returns">
        <div className="text-ink-2 space-y-2 text-sm leading-relaxed">
          <p>
            The RBI sets the SGB redemption price as the simple average of the
            IBJA 999-purity closing price over the three business days before
            redemption. IBJA prices are not available through a free, scriptable
            feed, so the live estimate scales the latest GOLDBEES close by the
            ratio of recent RBI redemption prices to the GOLDBEES average over
            the same three days.
            {calibration?.ratio ? (
              <>
                {' '}
                Current ratio:{' '}
                <b className="text-ink">
                  {calibration.ratio.toFixed(2)}
                </b> (from{' '}
                {calibration.points
                  .map((p) => `${dateLabel(p.date)} ${rupee(p.price)}`)
                  .join('; ')}
                ).
              </>
            ) : null}{' '}
            It is an estimate; use the custom price for an exact figure.
          </p>
          <p>
            SGB XIRR uses the investor's cash flows per gram: the issue price
            paid, a coupon of C ÷ 2 on the issue price every six months, and the
            redemption price at maturity. Unredeemed tranches are marked to
            market today at the selected gold price. GOLDBEES return is the
            change in its closing price between the issue date and the
            redemption date (or today), annualised.
          </p>
        </div>
      </Card>
      <Card title="Data sources" className="lg:col-span-2">
        <ul className="text-ink-2 space-y-2 text-sm">
          <li>
            <b className="text-ink">Tranche data</b>: Reserve Bank of India,
            tranche-wise SGB data (issue date, issue price, grams subscribed,
            final redemption price, units redeemed).{' '}
            {trancheSource ? `File: "${trancheSource}".` : ''} Updated manually:
            replace <code>src/data/SOVERIGNGOLDBONDS.xlsx</code> and run{' '}
            <code>npm run data:tranches</code>.
          </li>
          <li>
            <b className="text-ink">GOLDBEES</b>: Nippon India ETF Gold BeES
            (NSE: GOLDBEES), daily close from Yahoo Finance (GOLDBEES.NS),
            adjusted for the December 2019 1:100 split.{' '}
            {m['goldbees.json'] &&
              `Latest observation ${dateLabel(m['goldbees.json'].lastObservation)}.`}
          </li>
          <li>
            <b className="text-ink">G-sec yield</b>:{' '}
            {gsecInfo ?? 'FRED series INDIRLTLT01STM'}, monthly.
            {m['gsec.json'] &&
              ` Latest observation ${dateLabel(m['gsec.json'].lastObservation)}.`}{' '}
            No free daily 8-year series is available, so the 10-year benchmark
            is used as the proxy when "Issue-month G-sec yield" is selected. The
            paper's default is a fixed R = 7%, the approximate 8-year yield over
            2015–18.
          </li>
          <li>
            <b className="text-ink">International gold</b>: COMEX gold futures
            (GC=F) and USD/INR (INR=X), Yahoo Finance, shown for reference only.
          </li>
          <li>
            <b className="text-ink">Paper</b>: Paper gold, hidden risks: fiscal
            costs and policy lessons from India's sovereign gold bond programme,
            Centre for Public Finance Working Paper CPF-WP-2026-02, 30 November
            2026.
          </li>
          <li>
            <b className="text-ink">Refresh</b>: a scheduled GitHub Actions job
            fetches the market data every day and rebuilds the site; the page
            itself makes no calls to third-party APIs.{' '}
            {m['goldbees.json']?.updatedAt &&
              `Last refreshed ${new Date(m['goldbees.json'].updatedAt).toLocaleString('en-IN')}.`}
          </li>
        </ul>
        <p className="text-ink-2 mt-3 text-xs">
          Not investment advice. Figures are estimates of the government's
          fiscal cost under the stated assumptions.
        </p>
      </Card>
    </div>
  )
}
