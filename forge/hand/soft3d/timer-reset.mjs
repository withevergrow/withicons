// forge/hand/soft3d/timer-reset.mjs: the family stopwatch, whole, with a blue turn-back arrow badge standing on the lower right corner.
const N = 'timer-reset'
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
// rounded rect, r a number or per corner [tl, tr, br, bl]
const rr = (x, y, w, h, r) => {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r], arc = (k, X, Y) => (k ? `A${f(k)} ${f(k)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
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
// the stopwatch: crown button on a stem, a side button, a round amber case with a cream dial, one red hand
const STOPWATCH = (cx, cy, R) => {
  const C = v('c1', '#F5A524'), MET = v('c4', '#4A5164'), RED = v('c3', '#E5483B'), k = R / 7.9, u = Math.SQRT1_2, at = q => `${f(cx + u * q)} ${f(cy - u * q)}`, r = R * 0.76, w = r * 0.86
  return [
    S(`M${at(R)}L${at(R + 1.3 * k)}`, MET, 1.7 * k), S(`M${at(R + 1.2 * k)}L${at(R + 1.35 * k)}`, SH, 1.7 * k, 0.2),
    F(rr(cx - 1.1 * k, cy - R - 2 * k, 2.2 * k, 3 * k, 0.4), MET), F(rr(cx - 1.1 * k, cy - R - 2 * k, 2.2 * k, 3 * k, 0.4), SH, 0.3),
    ...solid(rr(cx - 2.7 * k, cy - R - 3.4 * k, 5.4 * k, 2.2 * k, 1 * k), MET, { dy: 0.4 }),
    S(`M${f(cx - 1.7 * k)} ${f(cy - R - 2.75 * k)}H${f(cx + 0.6 * k)}`, SN, 0.45, 0.6, 'wm-shine'),
    ...solid(ell(cx, cy, R), C),
    F(ell(cx + 0.15, cy + 0.3, r + 0.15), SH, 0.2),
    F(ell(cx, cy, r), v('c2', '#FFF8EE')), F(ell(cx, cy, r), url(1)),
    F(`M${f(cx)} ${f(cy)}V${f(cy - w)}A${f(w)} ${f(w)} 0 0 1 ${f(cx + w * u)} ${f(cy - w * u)}Z`, RED, 0.28),
    F([90, 135, 180, 225, 270, 315].map(a => { const t = a * Math.PI / 180; return ell(cx + r * 0.8 * Math.sin(t), cy - r * 0.8 * Math.cos(t), (a % 90 ? 0.32 : 0.5) * k) }).join(''), MET, 0.5),
    S(`M${f(cx)} ${f(cy + 0.35)}L${f(cx + 2.9 * k)} ${f(cy - 2.9 * k + 0.35)}`, SH, 1.3 * k, 0.16, 'wm-a'),
    S(`M${f(cx)} ${f(cy)}L${f(cx + 2.9 * k)} ${f(cy - 2.9 * k)}`, RED, 1.3 * k, 1, 'wm-a'),
    F(ell(cx, cy, 1.05 * k), MET, 1, 'wm-a'),
    S(arc(cx, cy, R * 0.88, 198, 258), SN, 0.8 * k, 0.75, 'wm-shine'),
  ]
}
export default function render() { return done([GRADS(), ...ground(12, 22.3, 7.6, 0.9), ...STOPWATCH(12, 13.5, 7.9), ...badge(18.2, 18, 3.8, v('accent', '#3D7EE0'), 'M-1.75 -0.9A1.95 1.95 0 1 1 -1.7 1M-2 -2.3V-0.7H-0.4', 1.05)]) }
