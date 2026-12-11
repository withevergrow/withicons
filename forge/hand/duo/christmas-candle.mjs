// forge/hand/duo/christmas-candle.mjs: a lit Christmas candle: tinted pillar, flickering flame on a wick, and at its foot two big spaced holly leaves with two solid accent berries.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => Math.round(v * 100) / 100
// holly leaf along +x (0..L), two spikes a side joined by scooped curves, baked from (bx,by) at angle deg
const leaf = (bx, by, deg, L = 7, w = 2.6) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const P = ([x, y]) => `${r2(bx + x * c - y * s)} ${r2(by + x * s + y * c)}`
  const top = [1, 2].map(i => [L * i / 3, -w])
  const pts = [[0, 0], ...top, [L, 0], ...top.slice().reverse().map(([x]) => [x, w])]
  let d = `M${P(pts[0])}`
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length]
    d += ` Q${P([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 * 0.5])} ${P(q)}`
  }
  return { d: d + ' Z', rib: `M${P([1.5, 0])} L${P([L - 2, 0])}` }
}
const L = leaf(8.75, 19.5, 190), R = leaf(15.25, 19.5, -10)
const BODY = 'M9.75 9 H14.25 A1 1 0 0 1 15.25 10 V17 H8.75 V10 A1 1 0 0 1 9.75 9 Z'
const FLAME = 'M12 2 C13.25 3.25 14 4.25 14 5.25 A2 2 0 0 1 10 5.25 C10 4.25 10.75 3.25 12 2 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: FLAME, ...TONE, class: 'wm-a' }],
    ['path', { d: `${L.d} ${R.d}`, ...TONE }],
    ['path', { d: BODY }],
    ['path', { d: 'M12 7.25 V9' }],
    ['path', { d: FLAME, class: 'wm-a' }],
    ['path', { d: `${L.d} ${R.d}` }],
    ['path', { d: `${L.rib} ${R.rib}` }],
    ['circle', { cx: 10.6, cy: 20.5, r: 1.35, fill: ACC, stroke: 'none', class: 'wm-deco' }],
    ['circle', { cx: 13.4, cy: 20.5, r: 1.35, fill: ACC, stroke: 'none', class: 'wm-deco' }],
  ]
}
