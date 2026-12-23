// forge/hand/soft3d/clock-check.mjs: the family clock with a green check badge standing on the lower right corner.
const N = 'clock-check'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// an arc of radius r around (cx, cy) from angle a0 to a1 (degrees, clockwise from +x)
const arc = (cx, cy, r, a0, a1) => {
  const p = a => `${f(cx + r * Math.cos(a * Math.PI / 180))} ${f(cy + r * Math.sin(a * Math.PI / 180))}`
  return `M${p(a0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p(a1)}`
}
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
// keep only the gradients the drawing uses
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.75, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// the family badge: a small raised disc with a light halo standing on top of the whole object, and a white glyph
const badge = (cx, cy, r, c, glyph, w = 1.5, cls = 'wm-s') => [
  F(ell(cx + 0.4, cy + 0.9, r + 0.5), SH, 0.18, cls), F(ell(cx, cy, r + 0.55), SN, 0.94, cls),
  ...solid(ell(cx, cy, r), c, { dy: 0.55, cls, rim: 0 }),
  S(arc(cx, cy, r - 0.65, 195, 255), SN, 0.5, 0.6, 'wm-shine'),
  S(mv(glyph, cx, cy + 0.35), SH, w, 0.25, cls), S(mv(glyph, cx, cy), SN, w, 1, cls),
]
const CHECK = 'M-1.8 0.1L-0.5 1.4L1.9 -1.2'
// a round clock seen from the front: raised rim, recessed cream face, four hour dots, dark hands on a pin
const dial = (cx, cy, R, rim, face, hand, hands, { cls = 'wm-k', hcls = 'wm-a', inr = 0.76, hw = 1.25, pin = rim } = {}) => {
  const r = R * inr
  return [
    ...solid(ell(cx, cy, R), rim, { cls }),
    F(ell(cx + 0.15, cy + 0.3, r + 0.15), SH, 0.2, cls),
    F(ell(cx, cy, r), face, 1, cls), F(ell(cx, cy, r), url(1), 1, cls),
    F([0, 90, 180, 270].map(a => { const t = a * Math.PI / 180; return ell(cx + r * 0.79 * Math.sin(t), cy - r * 0.79 * Math.cos(t), R * 0.065) }).join(''), hand, 0.42, cls),
    ...hands.map(([x, y]) => S(`M${f(cx)} ${f(cy + 0.35)}L${f(cx + x)} ${f(cy + y + 0.35)}`, SH, hw, 0.16, hcls)),
    ...hands.map(([x, y]) => S(`M${f(cx)} ${f(cy)}L${f(cx + x)} ${f(cy + y)}`, hand, hw, 1, hcls)),
    F(ell(cx, cy, hw * 0.7), pin, 1, hcls),
    S(arc(cx, cy, R * (1 + inr) / 2, 198, 258), SN, R * 0.1, 0.7, 'wm-shine'),
  ]
}
const CLOCK = (cx, cy, R) => dial(cx, cy, R, v('c2', '#3D7EE0'), v('c1', '#FFF8EE'), v('ink', '#3A3F50'), [[0, -R * 0.5], [R * 0.37, R * 0.16]])
export default function render() { return done([GRADS(), ...ground(12, 22.1, 8.4, 1), ...CLOCK(12, 12, 9.4), ...badge(18.6, 18, 3.5, v('accent', '#2EA66B'), CHECK, 1.45)]) }
