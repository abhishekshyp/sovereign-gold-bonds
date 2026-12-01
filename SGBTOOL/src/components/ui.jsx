export function Card({ title, subtitle, children, actions, className = '' }) {
  return (
    <section
      className={`border-line bg-surface rounded-xl border p-4 sm:p-5 ${className}`}
    >
      {(title || actions) && (
        <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            {title && (
              <h3 className="text-ink text-base font-semibold">{title}</h3>
            )}
            {subtitle && (
              <p className="text-ink-2 mt-0.5 text-sm">{subtitle}</p>
            )}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}

export function SectionTitle({ id, kicker, children, note }) {
  return (
    <div id={id} className="mt-10 mb-4 scroll-mt-24">
      {kicker && (
        <p className="text-accent text-xs font-semibold tracking-wider uppercase">
          {kicker}
        </p>
      )}
      <h2 className="text-ink text-xl font-semibold sm:text-2xl">{children}</h2>
      {note && <p className="text-ink-2 mt-1 max-w-3xl text-sm">{note}</p>}
    </div>
  )
}

export function Stat({ label, value, sub, swatch }) {
  return (
    <div className="border-line bg-surface rounded-xl border p-4">
      <p className="text-ink-2 flex items-center gap-2 text-xs font-medium">
        {swatch && (
          <span
            className="inline-block size-2.5 rounded-full"
            style={{ background: swatch }}
          />
        )}
        {label}
      </p>
      <p className="text-ink mt-1 text-2xl font-semibold tabular-nums">
        {value}
      </p>
      {sub && <p className="text-ink-2 mt-1 text-xs">{sub}</p>}
    </div>
  )
}

export function Field({ label, children, hint }) {
  return (
    <label className="text-ink-2 flex flex-col gap-1 text-xs font-medium">
      {label}
      {children}
      {hint && <span className="font-normal">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'rounded-md border border-line bg-surface px-2 py-1.5 text-sm text-ink focus:border-s1 focus:outline-none focus:ring-2 focus:ring-s1/30'

export const btnCls =
  'rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-surface-2 focus:outline-none focus:ring-2 focus:ring-s1/30'

export function Legend({ items }) {
  return (
    <ul className="text-ink-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-1.5">
          <span
            className={
              it.line
                ? 'inline-block h-0.5 w-4'
                : 'inline-block size-2.5 rounded-sm'
            }
            style={{
              background: it.dashed ? 'transparent' : it.color,
              borderTop: it.dashed ? `2px dashed ${it.color}` : undefined,
            }}
          />
          {it.label}
        </li>
      ))}
    </ul>
  )
}

export function TooltipBox({ title, rows }) {
  return (
    <div className="border-line bg-surface rounded-lg border px-3 py-2 text-xs shadow-lg">
      <p className="text-ink mb-1 font-semibold">{title}</p>
      {rows.map(([k, v, color]) => (
        <p
          key={k}
          className="text-ink-2 flex items-center justify-between gap-4"
        >
          <span className="flex items-center gap-1.5">
            {color && (
              <span
                className="inline-block size-2 rounded-full"
                style={{ background: color }}
              />
            )}
            {k}
          </span>
          <span className="text-ink font-medium tabular-nums">{v}</span>
        </p>
      ))}
    </div>
  )
}
