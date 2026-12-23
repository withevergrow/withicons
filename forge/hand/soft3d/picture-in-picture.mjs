// forge/hand/soft3d/picture-in-picture.mjs: a soft3d screen slab with a pale recessed picture area and a smaller raised amber mini-player window floating in its lower-right corner (light play triangle, cast shadow); replaces a teal slab with a dark camera-like blob.
const N = 'picture-in-picture'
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
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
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
// the window: a soft slab in the frame colour, its wall dropped below, a lit top lip and a pale recessed content well
const FRAME = (c) => [
  ...ground(12, 21.7, 9.8, 1.3),
  ...solid(rr(2.2, 2.9, 19.6, 16.6, 2.8), c, { dy: 0.9, g: 1, dark: 0.4 }),
  S('M5 3.9H19', SN, 0.6, 0.55, 'wm-shine'),
]
const WELL = (x, y, w, h, c = LIGHT) => [F(rr(x, y - 0.4, w, h + 0.4, 1.3), SH, 0.35), F(rr(x, y, w, h, 1.3), c), F(rr(x, y, w, h, 1.3), url(1))]
// a raised tinted panel with a lit top edge
const SLAB = (x, y, w, h, c, cls = 'wm-k') => [
  F(rr(x, y + 0.7, w, h, 1.3), SH, 0.4, cls), F(rr(x, y, w, h, 1.3), c, 1, cls), F(rr(x, y, w, h, 1.3), url(1), 1, cls),
  S(`M${f(x + 1.2)} ${f(y + 0.55)}H${f(x + w - 1.2)}`, SN, 0.55, 0.6, 'wm-shine'),
]
const row = (x1, x2, y, c = EDGE, o = 0.7, w = 0.9, cls = 'wm-k') => S(`M${f(x1)} ${f(y)}H${f(x2)}`, c, w, o, cls)
const LIGHT = v('c4', '#EEF0FA'), EDGE = v('edge', '#FFFFFF'), INK = v('c3', '#9AA3C7')
const BODY = v('c1', '#1FA594'), MINI = v('c2', '#F5A524')
export default function render() {
  return done([GRADS(),
    ...FRAME(BODY),
    ...WELL(4, 5.1, 16, 12.6),
    row(5.8, 10.6, 7.6, INK, 0.5, 1), row(5.8, 8.8, 10, INK, 0.35, 1),
    F(rr(11.2, 11.4, 8.8, 6.4, 1.4), SH, 0.22, 'wm-a'),
    ...SLAB(10.6, 10.4, 8.6, 6.2, MINI, 'wm-a'),
    P('M14 11.9L17 13.5L14 15.1Z', { fill: EDGE, 'fill-opacity': 0.95, stroke: EDGE, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }, 'wm-a'),
  ])
}
