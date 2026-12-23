// forge/hand/soft3d/volume-off.mjs: the shared speaker of volume.mjs, whole, with the red X badge (wm-s) on its lower-right corner. Roles: speaker c1, badge c2.
const N = 'volume-off'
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
// the family badge: a small raised 3D disc on the lower-right corner, with a white glyph
const badge = (c, ring, glyph, cls = 'wm-s') => {
  const x = 17.5, y = 17.5, r = 4.35
  return [F(ell(x + 0.4, y + 0.7, r + 0.15), SH, 0.3, cls), F(ell(x, y, r + 0.55), ring, 1, cls), F(ell(x, y, r + 0.55), SN, 0.55, cls),
    F(ell(x + 0.25, y + 0.55, r), c, 1, cls), F(ell(x + 0.25, y + 0.55, r), SH, 0.4, cls), F(ell(x, y, r), c, 1, cls), F(ell(x, y, r), u(0), 1, cls),
    S('M13.9 16.9A3.75 3.75 0 0 1 18.1 13.9', SN, 0.5, 0.55, cls), S(mv(glyph, 0.12, 0.28), SH, 1.25, 0.35, cls), S(glyph, SN, 1.25, 1, cls)]
}
// the shared speaker: a magnet box and a flaring cone as one body, with the dark round mouth of the cone facing right
const speaker = (c, x = 0) => [
  ...solid(rpoly([[2.2, 8.3], [6.6, 8.3], [12.2, 3.9], [12.2, 19.1], [6.6, 14.7], [2.2, 14.7]].map(p => [p[0] + x, p[1]]), [1.5, 0.8, 0.9, 0.9, 0.8, 1.5]), c),
  F(mv(ell(12 + x, 11.5, 2.3, 8.6), 0.3, 0.6), SH, 0.45), F(ell(12 + x, 11.5, 2.3, 8.6), c), F(ell(12 + x, 11.5, 2.3, 8.6), SN, 0.42),
  F(ell(12.2 + x, 11.5, 1.6, 7.3), INK, 0.85), F(ell(12.5 + x, 11.6, 0.95, 2.9), c), F(ell(12.5 + x, 11.6, 0.95, 2.9), u(0)),
  S(`M${f(3.6 + x)} 9.4H${f(6.6 + x)}L${f(9.4 + x)} 6.8`, SN, 0.6, 0.6, 'wm-shine'),
]
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const BODY = v('c1', '#6B7896'), BADGE = v('c2', '#E5484D')
export default function render() {
  return fin([GR,
    ...ground(11.6, 22, 8.6),
    ...speaker(BODY, 2),
    ...badge(BADGE, BODY, 'M15.7 15.7L19.3 19.3M19.3 15.7L15.7 19.3'),
  ])
}
