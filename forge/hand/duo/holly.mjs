// forge/hand/duo/holly.mjs: a holly sprig: two big serrated tinted leaves splaying down from one stem point, with three bold solid accent berries clustered above it.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => Math.round(v * 100) / 100
// holly leaf along +x (0..L), two big spikes a side joined by scooped curves, baked from (bx,by) at angle deg
const leaf = (bx, by, deg, L = 9.5, w = 3.25) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const P = ([x, y]) => `${r2(bx + x * c - y * s)} ${r2(by + x * s + y * c)}`
  const top = [1, 2].map(i => [L * i / 3, -w])
  const pts = [[0, 0], ...top, [L, 0], ...top.slice().reverse().map(([x]) => [x, w])]
  let d = `M${P(pts[0])}`
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length]
    d += ` Q${P([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 * 0.5])} ${P(q)}`
  }
  return { d: d + ' Z', rib: `M${P([1.75, 0])} L${P([L - 2.25, 0])}` }
}
const L = leaf(11.5, 13.75, 150), R = leaf(12.5, 13.75, 30)
const BERRIES = [[12, 5.5], [9.5, 9.75], [14.5, 9.75]]
export default function render() {
  return [
    ['path', { d: `${L.d} ${R.d}`, ...TONE }],
    ['path', { d: `${L.d} ${R.d}` }],
    ['path', { d: `${L.rib} ${R.rib}` }],
    ...BERRIES.map(([cx, cy]) => ['circle', { cx, cy, r: 2.1, fill: ACC, stroke: 'none', class: 'wm-a' }]),
  ]
}
