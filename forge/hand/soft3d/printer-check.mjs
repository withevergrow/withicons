// forge/hand/soft3d/printer-check.mjs: the soft3d printer (same drawing as printer.mjs) seen from the front: a white sheet standing in the feed at the back, a light grey rounded body with a green status light, and a dark output slot from which a printed sheet with blue lines slides down (wm-a), plus a green check badge on the lower right (wm-s); replaces the dark muddy printer that the badge hid.
const N = 'printer-check'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z` }
// a polygon with rounded corners (r: one radius or one per corner)
const rpoly = (pts, r) => {
  const n = pts.length, tw = (p, q, t) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + (q[0] - p[0]) * t / l, p[1] + (q[1] - p[1]) * t / l] }
  return pts.map((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    const t = Math.min(ri, Math.hypot(p[0] - a[0], p[1] - a[1]) / 2, Math.hypot(p[0] - b[0], p[1] - b[1]) / 2)
    const s = tw(p, a, t), e = tw(p, b, t)
    return `${i ? 'L' : 'M'}${f(s[0])} ${f(s[1])}Q${f(p[0])} ${f(p[1])} ${f(e[0])} ${f(e[1])}`
  }).join('') + 'Z'
}
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light, 2 glass
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.75), stop(0.3, SN, 0.15), stop(0.6, SH, 0.05), stop(1, SH, 0.45)]],
]]
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.8, g = 0, cls = 'wm-k', rim = 0, dark = 0.36 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// a round tube: contact shade, body, dark lower core, lit ridge
const tube = (d, c, w, cls = 'wm-k', shine = 0.6) => [S(mv(d, 0.2, 0.45), SH, w + 0.2, 0.2, cls), S(d, c, w, 1, cls),
  S(mv(d, 0.16, 0.32), SH, w * 0.62, 0.12, cls), S(mv(d, 0.24, 0.46), SH, w * 0.3, 0.1, cls),
  S(mv(d, -0.1, -0.18), SN, w * 0.6, shine * 0.16, 'wm-shine'), S(mv(d, -0.16, -0.3), SN, w * 0.28, shine * 0.3, 'wm-shine')]
const OK = v('c4', '#3FB463')
const BODY = v('c1', '#C6CFDB'), PAPER = v('edge', '#FBFCFE'), DARK = v('c3', '#3A404C'), INK = v('c2', '#3D7EE0'), LED = v('accent', '#4FB463')
export default function render() {
  return done([GRADS(),
    ...ground(12, 21.3, 9.8, 1),
    // the sheet waiting in the feed
    ...solid(rr(6.3, 2.4, 11.4, 8, 0.8), PAPER, { dy: 0.3, g: 1, rim: 0.28 }),
    // the body
    ...solid(rr(2.4, 8, 19.2, 9.6, 2.4), BODY, { dx: 0.3, dy: 1.1, g: 1, rim: 0.22, dark: 0.32 }),
    S('M3.3 15.6V10.6Q3.3 8.9 5 8.9H19', SN, 0.55, 0.75, 'wm-shine'),
    ...solid(ell(18.7, 10.8, 0.75), LED, { dy: 0.25, g: 0 }),
    // the output slot
    F(rr(5, 12.9, 14, 1.9, 0.95), DARK, 1), F(rr(5, 12.9, 14, 1.9, 0.95), url(1), 0.6),
    // the printed sheet sliding out
    F(rr(6.9, 14.4, 10.6, 7, 0.8), SH, 0.2, 'wm-a'),
    ...solid(rpoly([[6.6, 13.9], [17.4, 13.9], [17.4, 20.9], [6.6, 20.9]], [0, 0, 0.8, 0.8]), PAPER, { dy: 0, g: 1, rim: 0.28, cls: 'wm-a' }),
    S('M8.4 16.2H15.6M8.4 17.9H13.2M8.4 19.5H12', INK, 0.75, 0.85, 'wm-a'),
    S('M5.6 13.9H18.4', SH, 0.5, 0.5),
    // the done badge
    F(ell(18.5, 18.6, 4.3), SH, 0.2, 'wm-s'),
    ...solid(ell(18.2, 18.1, 3.9), OK, { dx: 0.2, dy: 0.5, g: 0, cls: 'wm-s', rim: 0.15 }),
    S('M16.4 18.2L17.7 19.5L20.1 17', SH, 1.3, 0.18, 'wm-s'),
    S('M16.3 17.9L17.6 19.2L20 16.7', v('shine', '#FFFFFF'), 1.2, 1, 'wm-s'),
  ])
}
