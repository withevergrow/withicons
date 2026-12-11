// forge/hand/duo/megaphone-off.mjs: a muted megaphone (back cap, tinted flared horn, grip under the throat) crossed by the accent off-slash, with a clean gap cut out of every line the slash passes and the grip kept clear of it.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r }
// the slash is the diagonal y = x; s(p) is the signed offset from it, GAP the cut half-width (centreline to centreline)
const GAP = 2.5, s = p => (p[0] - p[1]) * Math.SQRT1_2
const arc = (cx, cy, r, a0, a1, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
const HORN = [[6.5, 9.75], [17.25, 4.6], ...arc(17.75, 5.9, 1.4, -110, 0), [19.15, 18.1], ...arc(17.75, 18.1, 1.4, 0, 110), [6.5, 15.25]]
const CAP = [[6.5, 9.75], [4.25, 9.75], ...arc(4.25, 11.25, 1.5, -90, -180).slice(1), ...arc(4.25, 13.75, 1.5, 180, 90), [6.5, 15.25]]
const GRIP = [[8, 15.95], [8, 19], ...arc(9.25, 19, 1.25, 180, 0).slice(1), [10.5, 17.15]]
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
function cut(pts) {
  const runs = []; let run = []
  const inGap = p => Math.abs(s(p)) < GAP
  pts.forEach((p, i) => {
    if (i > 0) {
      const q = pts[i - 1]
      for (const e of [-GAP, GAP]) {
        if ((s(q) - e) * (s(p) - e) < 0) {
          const x = lerp(q, p, (e - s(q)) / (s(p) - s(q)))
          if (inGap(q)) run = [x]; else { run.push(x); runs.push(run); run = [] }
        }
      }
    }
    if (!inGap(p)) run.push(p)
  })
  runs.push(run)
  return runs.filter(r => r.length > 1)
}
function clip(poly, keep, edge) {
  const out = []
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], ka = keep(s(a)), kb = keep(s(b))
    if (ka) out.push(a)
    if (ka !== kb) out.push(lerp(a, b, (edge - s(a)) / (s(b) - s(a))))
  })
  return out
}
const f = p => `${r2(p[0])} ${r2(p[1])}`
const poly = (pts, close) => 'M' + pts.map(f).join(' L') + (close ? ' Z' : '')
const T = 1.1
const BODY = [...CAP, ...HORN.slice(1, -1).reverse()]
const TINT = [clip(BODY, v => v <= -T, -T), clip(BODY, v => v >= T, T)].filter(p => p.length > 2).map(p => poly(p, true)).join(' ')
const INK = [...cut([...HORN, HORN[0]]), ...cut(CAP), ...cut(GRIP)].map(r => poly(r, false)).join(' ')
export default function render() {
  return [
    ['path', { d: TINT, ...TONE, class: 'wm-k' }],
    ['path', { d: INK, class: 'wm-k' }],
    ['path', { d: 'M3 3 L21 21', stroke: ACC, class: 'wm-s' }],
  ]
}
