# SGB fiscal cost tracker

A static web dashboard for the working paper _Paper gold, hidden risks: fiscal costs and policy lessons from India's
sovereign gold bond programme_ (CPF-WP-2026-02). For each of the 67 Sovereign Gold Bond tranches it shows what the
Government of India paid, or is likely to pay, compared with borrowing the same money through 8-year G-secs.

- **Redeemed tranches**: actual net excess cost from RBI issue and redemption prices.
- **Unredeemed tranches**: estimated cost at the current gold price, plus the paper's scenario table with a box for
  your own gold price.
- Issuance by fiscal year, redemption-price CAGR against the break-even, amount raised and net excess cost per tranche,
  totals.
- Filters: tranche picker, issue-date range, counterfactual G-sec rate (fixed or issue-month yield), tax parameters,
  gold price source.
- Investor returns: SGB XIRR against GOLDBEES and the G-sec yield, and a normalised growth-of-₹100 chart.
- Methodology and data sources at the end of the page.

There is no backend. The page reads JSON files from `public/data/`; a scheduled GitHub Actions job refreshes them daily
and redeploys.

## Commands

```sh
npm install
npm run dev            # local dev server
npm run build          # production build in dist/
npm run check          # checks the model reproduces the paper's figures
npm run lint           # oxlint
npm run format         # prettier
npm run data:tranches  # src/data/SOVERIGNGOLDBONDS.xlsx -> public/data/tranches.json
npm run data:market    # fetch GOLDBEES, gold, USD/INR, G-sec yield -> public/data/*.json
```

## Data

| File                        | Source                                                        | Refresh                                               |
| --------------------------- | ------------------------------------------------------------- | ----------------------------------------------------- |
| `public/data/tranches.json` | RBI tranche-wise SGB data (`src/data/SOVERIGNGOLDBONDS.xlsx`) | Manual: replace the xlsx, run `npm run data:tranches` |
| `public/data/goldbees.json` | Yahoo Finance, GOLDBEES.NS daily close (split-adjusted)       | Daily (workflow)                                      |
| `public/data/gold_usd.json` | Yahoo Finance, GC=F (COMEX gold, US$/oz)                      | Daily (workflow)                                      |
| `public/data/usdinr.json`   | Yahoo Finance, INR=X                                          | Daily (workflow)                                      |
| `public/data/gsec.json`     | FRED INDIRLTLT01STM (India 10-year G-sec yield, monthly)      | Daily check (workflow)                                |

When a tranche matures, add its final redemption price to the xlsx and run `npm run data:tranches`; it then moves from
the unredeemed to the redeemed cohort automatically.

**Current gold price.** IBJA prices have no free scriptable feed, so the live estimate scales the latest GOLDBEES close by
the ratio of the latest RBI redemption prices to GOLDBEES over the same three trading days. Users can switch to the
paper's March 2026 IBJA reference (₹15,386/g) or enter their own price.

**G-sec yield.** No free 8-year series is available; the 10-year OECD/FRED series is the proxy when "Issue-month G-sec
yield" is selected. The default is the paper's fixed R = 7%.

## Deploying to GitHub Pages

The workflow is at the repository root, `.github/workflows/sgbtool-pages.yml` (GitHub only runs workflows from there),
and builds this `SGBTOOL/` folder.

1. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (any change under `SGBTOOL/`), or run the workflow from the **Actions** tab. The site is published at
   `https://<user>.github.io/<repo>/`.
3. On weekdays at 19:00 IST the workflow fetches new market data, commits it and redeploys. It also runs `npm run check`
   and stops if the model no longer matches the paper.
