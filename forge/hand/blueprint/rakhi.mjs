// forge/hand/blueprint/rakhi.mjs — the drafted rakhi: an eight-petal medallion with a ring and a jewel at its heart, and
// a clean thread leaving it left and right to a knot and a short tassel at each end (the earlier drawing ran a diagonal
// thread with crossed tails and stray ticks through the flower, so the silhouette was a tangle). The knots are the
// blueprint's open node rings; the dimension line spans the tassels.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const node = (cx, cy, cls) => ['circle', { cx, cy, r: 0.8, color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: cls }]
const f = v => Math.round(v * 100) / 100

// n petals bulging by b outside radius r
function petals(cx, cy, r, n, b) {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a0 = (i - 0.5) * 2 * Math.PI / n, a1 = (i + 0.5) * 2 * Math.PI / n, am = i * 2 * Math.PI / n
    const q = (a, R) => `${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}`
    d += (i ? '' : `M${q(a0, r)}`) + `Q${q(am, r + 2 * b)} ${q(a1, r)}`
  }
  return d + 'Z'
}

export default function render() {
  return [
    ['path', { d: 'M2 22.75H22M2 21.45V23.05M22 21.45V23.05', ...con(0.5) }],
    ['path', { d: 'M1.35 23.4L2.65 22.1M21.35 23.4L22.65 22.1', ...tick }],
    // the thread, tied off in a knot at each end
    ['path', { d: 'M3.6 12H6.85M17.15 12H20.4', class: 'wm-k' }],
    node(2.8, 12, 'wm-k'), node(21.2, 12, 'wm-k'),
    // tassels hanging from the knots
    ['path', { d: 'M2.3 12.7L1.6 17.25M3.3 12.7L4 17.25M20.7 12.7L20 17.25M21.7 12.7L22.4 17.25', class: 'wm-a' }],
    // medallion
    ['path', { d: petals(12, 12, 4.25, 8, 0.85), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 12, r: 2.2, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 12, r: 0.85, fill: 'currentColor', class: 'wm-s' }],
  ]
}
