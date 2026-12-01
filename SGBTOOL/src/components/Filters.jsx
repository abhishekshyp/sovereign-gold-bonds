import { useMemo, useState } from 'react'
import { btnCls, Field, inputCls } from './ui.jsx'
import { fyLabel } from '../lib/model.js'
import { rupee } from '../lib/format.js'

function TranchePicker({ rows, selected, setSelected }) {
  const [q, setQ] = useState('')
  const groups = useMemo(() => {
    const m = new Map()
    for (const r of rows) {
      if (q && !r.name.toLowerCase().includes(q.toLowerCase())) continue
      if (!m.has(r.fy)) m.set(r.fy, [])
      m.get(r.fy).push(r)
    }
    return [...m.entries()]
  }, [rows, q])
  const toggle = (id) => {
    const s = new Set(selected)
    if (s.has(id)) s.delete(id)
    else s.add(id)
    setSelected(s)
  }
  const toggleGroup = (list) => {
    const s = new Set(selected)
    const all = list.every((r) => s.has(r.id))
    list.forEach((r) => (all ? s.delete(r.id) : s.add(r.id)))
    setSelected(s)
  }
  return (
    <details className="group relative">
      <summary
        className={`${inputCls} flex cursor-pointer list-none items-center justify-between gap-2`}
      >
        <span>
          {selected.size === rows.length
            ? 'All tranches'
            : `${selected.size} of ${rows.length} tranches`}
        </span>
        <span aria-hidden className="text-ink-2 group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="border-line bg-surface absolute z-30 mt-1 w-80 max-w-[90vw] rounded-lg border p-3 shadow-xl">
        <input
          className={`${inputCls} mb-2 w-full`}
          placeholder="Search tranches…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search tranches"
        />
        <div className="mb-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            className={btnCls}
            onClick={() => setSelected(new Set(rows.map((r) => r.id)))}
          >
            All
          </button>
          <button
            type="button"
            className={btnCls}
            onClick={() => setSelected(new Set())}
          >
            None
          </button>
          <button
            type="button"
            className={btnCls}
            onClick={() =>
              setSelected(
                new Set(rows.filter((r) => r.redeemed).map((r) => r.id))
              )
            }
          >
            Redeemed only
          </button>
          <button
            type="button"
            className={btnCls}
            onClick={() =>
              setSelected(
                new Set(rows.filter((r) => !r.redeemed).map((r) => r.id))
              )
            }
          >
            Unredeemed only
          </button>
        </div>
        <div className="max-h-72 overflow-y-auto pr-1">
          {groups.map(([fy, list]) => (
            <div key={fy} className="mb-2">
              <button
                type="button"
                className="text-ink-2 hover:text-ink mb-0.5 text-xs font-semibold"
                onClick={() => toggleGroup(list)}
              >
                {fyLabel(fy)} ({list.length})
              </button>
              {list.map((r) => (
                <label
                  key={r.id}
                  className="hover:bg-surface-2 flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={selected.has(r.id)}
                    onChange={() => toggle(r.id)}
                  />
                  <span className="text-ink flex-1">{r.name}</span>
                  <span
                    className={`size-2 rounded-full ${r.redeemed ? 'bg-s1' : 'bg-s2'}`}
                  />
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>
    </details>
  )
}

export function Filters({ rows, f, set, priceInfo }) {
  return (
    <div className="border-line bg-page/95 sticky top-0 z-20 -mx-4 border-b px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
        <div className="col-span-2 lg:col-span-2">
          <Field label="Tranches">
            <TranchePicker
              rows={rows}
              selected={f.selected}
              setSelected={(s) => set({ selected: s })}
            />
          </Field>
        </div>
        <Field label="Issued from">
          <input
            type="date"
            className={inputCls}
            value={f.from}
            min={f.minDate}
            max={f.to}
            onChange={(e) => set({ from: e.target.value || f.minDate })}
          />
        </Field>
        <Field label="Issued to">
          <input
            type="date"
            className={inputCls}
            value={f.to}
            min={f.from}
            max={f.maxDate}
            onChange={(e) => set({ to: e.target.value || f.maxDate })}
          />
        </Field>
        <Field label="G-sec rate (R)">
          <select
            className={inputCls}
            value={f.rMode}
            onChange={(e) => set({ rMode: e.target.value })}
          >
            <option value="fixed">Fixed (paper: 7%)</option>
            <option value="gsec">Issue-month G-sec yield</option>
          </select>
        </Field>
        {f.rMode === 'fixed' ? (
          <Field label="R, % p.a.">
            <input
              type="number"
              step="0.05"
              min="0"
              max="20"
              className={inputCls}
              value={(f.rFixed * 100).toFixed(2)}
              onChange={(e) =>
                set({ rFixed: Math.max(0, Number(e.target.value)) / 100 })
              }
            />
          </Field>
        ) : (
          <div />
        )}
        <Field label="Current gold price (999, ₹/g)">
          <select
            className={inputCls}
            value={f.priceSource}
            onChange={(e) => set({ priceSource: e.target.value })}
          >
            <option value="goldbees" disabled={!priceInfo.goldbeesPrice}>
              Live{' '}
              {priceInfo.goldbeesPrice
                ? rupee(priceInfo.goldbeesPrice)
                : '(unavailable)'}
            </option>
            <option value="paper">Paper ₹15,386</option>
            <option value="custom">Custom…</option>
          </select>
        </Field>
      </div>
      <div className="mx-auto mt-2 flex max-w-7xl flex-wrap items-end gap-3">
        <details className="text-ink-2 text-xs">
          <summary className="hover:text-ink cursor-pointer select-none">
            Tax parameters
          </summary>
          <div className="mt-2 flex gap-3">
            <Field label="Income tax on coupon, t_inc %">
              <input
                type="number"
                step="1"
                min="0"
                max="50"
                className={`${inputCls} w-28`}
                value={Math.round(f.tInc * 1000) / 10}
                onChange={(e) => set({ tInc: Number(e.target.value) / 100 })}
              />
            </Field>
            <Field label="Forgone capital-gains tax, t_cg %">
              <input
                type="number"
                step="0.5"
                min="0"
                max="50"
                className={`${inputCls} w-28`}
                value={Math.round(f.tCg * 1000) / 10}
                onChange={(e) => set({ tCg: Number(e.target.value) / 100 })}
              />
            </Field>
          </div>
        </details>
        {f.priceSource === 'custom' && (
          <Field label="Custom gold price, ₹/g">
            <input
              type="number"
              min="1"
              step="50"
              className={`${inputCls} w-36`}
              value={f.customPrice}
              onChange={(e) =>
                set({ customPrice: Math.max(1, Number(e.target.value)) })
              }
            />
          </Field>
        )}
        <button
          type="button"
          className={`${btnCls} ml-auto`}
          onClick={() => set('reset')}
        >
          Reset to paper defaults
        </button>
      </div>
    </div>
  )
}
