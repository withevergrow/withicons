// forge/hand/soft3d/pen-tool.mjs: a real fountain-pen nib pointing to the lower left: a gold nib with a breather hole and slit, a steel collar and a dark grip; replaces a yellow blob in a pink bracket. Roles: nib c1, collar c2, slit c3, grip c4.
const N = 'pen-tool'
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
// a pen lies on its diagonal: u runs from the tip (tx, ty) to the upper right, w across it (towards the lower right)
const axis = (tx, ty, s = 1) => (a, w) => [tx + (a + w) * s * Math.SQRT1_2, ty + (w - a) * s * Math.SQRT1_2]
const seg = (q, a, b) => `M${q(...a).map(f).join(' ')}L${q(...b).map(f).join(' ')}`
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const GOLD = v('c1', '#F0BC45'), STEEL = v('c2', '#D5DBE6'), DEEP = v('c3', '#7A5410'), GRIP = v('c4', '#3A4258')
const q = axis(2.6, 21), p = (a, w) => q(a, w).map(f).join(' '), part = (a, r) => rpoly(a.map(k => q(...k)), r)
const NIB = `M${p(0.5, -0.35)}C${p(4, -1.6)} ${p(5.6, -5.6)} ${p(9.4, -5.5)}C${p(12, -5.4)} ${p(13.4, -4.2)} ${p(15, -3.5)}L${p(15, 3.5)}C${p(13.4, 4.2)} ${p(12, 5.4)} ${p(9.4, 5.5)}C${p(5.6, 5.6)} ${p(4, 1.6)} ${p(0.5, 0.35)}Q${p(0, 0)} ${p(0.5, -0.35)}Z`
const COLLAR = part([[14.2, -4.1], [17, -4.1], [17, 4.1], [14.2, 4.1]], 0.7), END = part([[16.8, -3.5], [21.6, -3.5], [21.6, 3.5], [16.8, 3.5]], [0.3, 1.5, 1.5, 0.3])
const HOLE = q(9.2, 0)
export default function render() {
  return fin([GR,
    ...ground(11.6, 22.2, 8.4),
    ...solid(END, GRIP), ...solid(NIB, GOLD), ...solid(COLLAR, STEEL),
    S(seg(q, [1.6, 0], [8.4, 0]), DEEP, 0.7),
    F(ell(HOLE[0], HOLE[1], 1.5), DEEP), S(`M${f(HOLE[0] - 1)} ${f(HOLE[1] + 1.2)}A1.55 1.55 0 0 0 ${f(HOLE[0] + 1.4)} ${f(HOLE[1] + 0.6)}`, SN, 0.45, 0.6),
    S(`M${p(5.4, -2.9)}Q${p(7, -4.5)} ${p(9.6, -4.5)}`, SN, 0.8, 0.75, 'wm-shine'),
    S(seg(q, [17.8, -2.4], [20.2, -2.4]), SN, 0.7, 0.55, 'wm-shine'),
  ])
}
