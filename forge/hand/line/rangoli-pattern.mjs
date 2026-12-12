// forge/hand/line/rangoli-pattern.mjs — a rangoli flower: one scalloped eight-petal bloom split by short petal lines
// around a solid centre dot, inside a single thin ring, replacing the fussy dotted ring with tiny inner petals.
const r2 = v => Math.round(v * 100) / 100
const pt = (r, a) => `${r2(12 + r * Math.cos(a))} ${r2(12 + r * Math.sin(a))}`
export default function render() {
  const N = 8, rv = 5, step = Math.PI * 2 / N, off = -Math.PI / 2 - step / 2
  const half = rv * Math.sin(step / 2), bulge = 2.75
  // arc radius through the two valley points and a tip bulging `bulge` past their chord
  const chord = rv * Math.cos(step / 2), R = (half * half + bulge * bulge) / (2 * bulge)
  let d = `M${pt(rv, off)}`
  for (let i = 1; i <= N; i++) d += `A${r2(R)} ${r2(R)} 0 0 1 ${pt(rv, off + i * step)}`
  d += 'Z'
  const lines = []
  for (let i = 0; i < N; i++) lines.push(`M${pt(rv, off + i * step)}L${pt(3.5, off + i * step)}`)
  void chord
  return [
    ['circle', { cx: 12, cy: 12, r: 10 }],
    ['path', { d }],
    ['path', { d: lines.join('') }],
    ['circle', { cx: 12, cy: 12, r: 1.5, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
