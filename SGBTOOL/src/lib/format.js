const inr0 = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const inr1 = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export const num = (v, d = 0) =>
  v == null || !Number.isFinite(v)
    ? '–'
    : d === 1
      ? inr1.format(v)
      : d === 0
        ? inr0.format(v)
        : v.toFixed(d)
export const crore = (v, d = 1) =>
  v == null || !Number.isFinite(v) ? '–' : `₹${num(v, d)} cr`
export const rupee = (v) =>
  v == null || !Number.isFinite(v) ? '–' : `₹${num(v, 0)}`
export const pct = (v, d = 1) =>
  v == null || !Number.isFinite(v) ? '–' : `${(v * 100).toFixed(d)}%`
export const pp = (v, d = 2) =>
  v == null || !Number.isFinite(v)
    ? '–'
    : `${v >= 0 ? '+' : ''}${(v * 100).toFixed(d)} pp`

const MON = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]
export const dateLabel = (iso) => {
  if (!iso) return '–'
  const [y, m, d] = iso.split('-')
  return d
    ? `${Number(d)} ${MON[Number(m) - 1]} ${y}`
    : `${MON[Number(m) - 1]} ${y}`
}
