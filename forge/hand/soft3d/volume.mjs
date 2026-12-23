// forge/hand/soft3d/volume.mjs: the shared speaker (magnet box, flaring cone with its dark round mouth) and two even blue sound waves (wm-a); replaces a lumpy orange blob. Roles: speaker c1, waves c2.
const N = 'volume'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], ri = Array.isArray(r) ? r[i] : r
  const k = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(ri, l / 2) / l; return `${f(p[0] + (q[0] - p[0]) * t)} ${f(p[1] + (q[1] - p[1]) * t)}` }
  return `${i ? 'L' : 'M'}${k(a)}Q${f(p[0])} ${f(p[1])} ${k(b)}`
}).join('') + 'Z'
// move an absolute path; wall() stacks moved copies into the thickness towards the lower right
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness wall (its colour, shaded), the face, its light (gradient g), a faint rim
const solid = (d, c, cls = 'wm-k', { g = 0, dx = 0.35, dy = 0.7, rim = 0.16, dark = 0.34 } = {}) => {
  const w = wall(d, dx, dy)
  return [F(w, c, 1, cls), F(w, SH, dark, cls), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, INK, 0.3, rim, cls)] : [])]
}
// the shared speaker: a magnet box and a flaring cone as one body, with the dark round mouth of the cone facing right
const speaker = (c, x = 0) => [
  ...solid(rpoly([[2.2, 8.3], [6.6, 8.3], [12.2, 3.9], [12.2, 19.1], [6.6, 14.7], [2.2, 14.7]].map(p => [p[0] + x, p[1]]), [1.5, 0.8, 0.9, 0.9, 0.8, 1.5]), c),
  F(mv(ell(12 + x, 11.5, 2.3, 8.6), 0.3, 0.6), SH, 0.45), F(ell(12 + x, 11.5, 2.3, 8.6), c), F(ell(12 + x, 11.5, 2.3, 8.6), SN, 0.42),
  F(ell(12.2 + x, 11.5, 1.6, 7.3), INK, 0.85), F(ell(12.5 + x, 11.6, 0.95, 2.9), c), F(ell(12.5 + x, 11.6, 0.95, 2.9), u(0)),
  S(`M${f(3.6 + x)} 9.4H${f(6.6 + x)}L${f(9.4 + x)} 6.8`, SN, 0.6, 0.6, 'wm-shine'),
]
// a sound wave: an arc band with round ends around (cx, cy)
const band = (cx, cy, R, w, a) => {
  const h = w / 2, t = a * Math.PI / 180, p = (r, s) => `${f(cx + r * Math.cos(t))} ${f(cy + s * r * Math.sin(t))}`
  return `M${p(R + h, -1)}A${R + h} ${R + h} 0 0 1 ${p(R + h, 1)}A${h} ${h} 0 0 1 ${p(R - h, 1)}A${R - h} ${R - h} 0 0 0 ${p(R - h, -1)}A${h} ${h} 0 0 1 ${p(R + h, -1)}Z`
}
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const BODY = v('c1', '#6B7896'), WAVE = v('c2', '#3B82F6')
export default function render() {
  return fin([GR,
    ...ground(11, 22, 8.6),
    ...speaker(BODY),
    ...solid(band(10.6, 11.5, 7, 2, 36), WAVE, 'wm-a', { dx: 0.3, dy: 0.5 }),
    ...solid(band(10.6, 11.5, 10.6, 2, 42), WAVE, 'wm-a', { dx: 0.3, dy: 0.5 }),
  ])
}
