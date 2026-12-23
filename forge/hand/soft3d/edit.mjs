// forge/hand/soft3d/edit.mjs: a whole blue square slab with the yellow pencil of pencil.mjs (wm-a, tip near 9,15) lying on it; replaces a purple square chopped around a crayon. Roles: pencil c1, square c2, eraser c3, graphite ink.
const N = 'edit'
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
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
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
const BODY = v('c1', '#F7C531'), SLAB = v('c2', '#4A86F2'), ERASER = v('c3', '#F27BA5'), STEEL = v('c4', '#C3CAD5'), WOOD = v('edge', '#F6DDB4')
const q = axis(8, 16, 0.9), part = (a, r) => rpoly(a.map(p => q(...p)), r)
const PART = [[part([[0, 0], [4.7, -2.6], [4.7, 2.6]], [0.5, 0.3, 0.3]), WOOD], [part([[4.4, -2.6], [13.6, -2.6], [13.6, 2.6], [4.4, 2.6]], 0.25), BODY],
  [part([[13.4, -2.6], [15.5, -2.6], [15.5, 2.6], [13.4, 2.6]], 0.25), STEEL], [part([[15.3, -2.6], [18.6, -2.6], [18.6, 2.6], [15.3, 2.6]], [0.25, 1.2, 1.2, 0.25]), ERASER]]
export default function render() {
  return fin([GR,
    ...ground(11, 21.9, 9),
    ...solid(rr(2.2, 4.8, 16.2, 15.6, 3.2), SLAB, 'wm-k', { g: 1 }),
    S('M5.2 5.9H11', SN, 0.7, 0.65, 'wm-shine'),
    F(mv(part([[0.6, -0.4], [4.7, -2.4], [11.4, -2.4], [11.4, 2.6], [4.7, 2.6]], 0.3), 0.4, 1.6), SH, 0.24, 'wm-a'),
    ...PART.flatMap(([d, c]) => [F(wall(d, 0.3, 0.7), c, 1, 'wm-a'), F(wall(d, 0.3, 0.7), SH, 0.36, 'wm-a')]),
    ...PART.flatMap(([d, c]) => [F(d, c, 1, 'wm-a'), F(d, u(1), 1, 'wm-a')]),
    F(part([[0, 0], [1.9, -1.05], [1.9, 1.05]], [0.4, 0.15, 0.15]), INK, 1, 'wm-a'),
    S(seg(q, [14.2, -2.1], [14.2, 2.1]) + seg(q, [14.9, -2.1], [14.9, 2.1]), SH, 0.4, 0.3, 'wm-a'),
    S(seg(q, [5.2, -1.6], [12.8, -1.6]), SN, 0.65, 0.7, 'wm-shine'), S(seg(q, [16.2, -1.6], [17.4, -1.6]), SN, 0.55, 0.6, 'wm-shine'),
  ])
}
