// forge/hand/halloween/shrimp.mjs — a curled pumpkin shrimp: clean C-curve body of four outlined segments, a rounded head with a pointed rostrum, eye and two antennae, a fanned tail and small legs; no drip.
import { unionSets, differenceSets, intersectSets, translateSet, erode, dilate, normalize, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
import { area, setD, circle, parsePath } from '../../kernel/geom.mjs'
import { C } from '../../styles/_halloween-palettes.mjs'

const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const shape = d => setOf(parsePath(d, 0.15).map(s => s.pts))
const tube = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const rrect = (x0, y0, x1, y1, r) => { const k = r * 0.45; return shape(`M${x0 + r} ${y0}H${x1 - r}C${x1 - k} ${y0} ${x1} ${y0 + k} ${x1} ${y0 + r}V${y1 - r}C${x1} ${y1 - k} ${x1 - k} ${y1} ${x1 - r} ${y1}H${x0 + r}C${x0 + k} ${y1} ${x0} ${y1 - k} ${x0} ${y1 - r}V${y0 + r}C${x0} ${y0 + k} ${x0 + k} ${y0} ${x0 + r} ${y0}Z`) }
const oval = (cx, cy, rx, ry, deg) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), pts = []
  for (let i = 0; i < 72; i++) { const t = i / 72 * 2 * Math.PI, x = rx * Math.cos(t), y = ry * Math.sin(t); pts.push([cx + x * c - y * s, cy + x * s + y * c]) }
  return normalize(pts)
}
const soften = (s, r) => dilate(erode(s, r), r)

// the style's layer recipe (_halloween-core.mjs) drawn from hand-made region sets
const MAT = {
  pumpkin: { stops: [C.c1, C.c1, C.c2], shine: 0.55 }, witch: { stops: [C.c3, C.c3, C.edge], shine: 0.45 },
  slime: { stops: [C.c4, C.c4, C.c4], shine: 0.45 }, bone: { stops: [C.shine, C.tint, C.accent], shine: 0.6 },
  dark: { stops: [C.shadow, C.shadow, C.ink], shine: 0.3 }, ember: { stops: [C.c2, C.c2, C.c2], shine: 0.5 },
}
const f2 = v => Math.round(v * 100) / 100
const bboxOf = set => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const r of set) for (const [x, y] of r) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
  return [x0, y0, x1, y1]
}
const crescent = set => {
  const inner = erode(set, 0.62)
  return differenceSets(inner, translateSet(inner, 0.5, 0.62)).filter(r => Math.abs(area(r)) > 0.12)
}
// bodies back to front: { set, mat, cls, shine:false } or { nodes } (emitted as they are)
function paint(name, bodies) {
  const id = n => `wg-halloween-${name}-${n}`, url = n => `url(#${id(n)})`
  const sets = bodies.filter(b => b.set)
  const all = unionSets(sets.map(b => b.set))
  const [x0, y0, x1, y1] = bboxOf(all)
  const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.max(w, h)
  const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
  const mats = [...new Set(sets.map(b => b.mat))]
  const defs = [['radialGradient', { id: id(0), cx: 12, cy: f2(cy + 0.65), r: 12, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent, 0.36), st(0.55, C.accent, 0.162), st(1, C.accent, 0)]]]
  const gi = {}
  for (const m of mats) {
    gi[m] = defs.length
    const s = MAT[m].stops
    defs.push(['radialGradient', { id: id(defs.length), cx: f2(cx), cy: f2(cy + h * 0.08), r: f2(R * 0.66), fx: f2(cx - w * 0.16), fy: f2(cy - h * 0.18), gradientUnits: 'userSpaceOnUse' },
      [st(0, s[0]), st(0.45, s[1]), st(1, s[2])]])
  }
  const out = [['defs', {}, defs]]
  out.push(['path', { d: 'M0 0H24V24H0Z', fill: url(0), class: 'wm-deco' }])
  out.push(['path', { d: setD(translateSet(all, 0.15, 0.85)), fill: C.shadow, 'fill-opacity': 0.3, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  for (const b of bodies) {
    if (b.nodes) { out.push(...b.nodes); continue }
    out.push(['path', { d: setD(b.set), fill: url(gi[b.mat]), 'fill-rule': 'evenodd', stroke: b.line || C.ink, 'stroke-width': 0.72, 'stroke-linejoin': 'round', class: b.cls || 'wm-k' }])
    if (b.shine === false) continue
    const sh = crescent(b.set)
    if (sh.length) out.push(['path', { d: setD(sh), fill: C.shine, 'fill-opacity': MAT[b.mat].shine, class: b.cls === 'wm-a' || b.cls === 'wm-s' ? b.cls : 'wm-shine' }])
  }
  return out
}
const INK = C.ink
const line = (d, o = {}) => ['path', { d, fill: 'none', stroke: INK, 'stroke-width': 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k', ...o }]
const dot = (x, y, r, fill, o = {}) => ['circle', { cx: x, cy: y, r, fill, class: 'wm-k', ...o }]
const eye = (x, y, r = 0.95, cls = 'wm-k') => [dot(x, y, r, C.tint, { stroke: INK, 'stroke-width': 0.5, class: cls }), dot(f2(x + r * 0.2), f2(y + r * 0.1), f2(r * 0.55), INK, { class: cls })]


const CX = 13.25, CY = 12.25, R = 5.1
const pt = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)]
// annular sector between angles a0..a1 with half-widths w0..w1
const sector = (a0, a1, w0, w1) => {
  const n = 18, o = [], i = []
  for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n, w = w0 + (w1 - w0) * k / n; o.push(pt(a, R + w)); i.push(pt(a, R - w)) }
  return normalize([...o, ...i.reverse()])
}
export default function render(icon) {
  const name = (icon && icon.name) || 'shrimp'
  const segs = [[-100, -52, 2.75, 2.55], [-52, -4, 2.55, 2.3], [-4, 44, 2.3, 2], [44, 92, 2, 1.6]].map(s => soften(sector(...s), 0.25))
  const head = soften(unionSets([sector(-188, -98, 2.9, 2.8), shape('M8.9 13.3L4.6 16.4L8.2 11.2Z')]), 0.2)
  const tl = pt(94, R)
  const fan = shape(`M${f2(tl[0] + 0.3)} ${f2(tl[1] - 1.2)}C${f2(tl[0] - 2.8)} ${f2(tl[1] - 2.8)} ${f2(tl[0] - 4.6)} ${f2(tl[1] - 0.8)} ${f2(tl[0] - 4.2)} ${f2(tl[1] + 0.9)}C${f2(tl[0] - 2.4)} ${f2(tl[1] + 0.5)} ${f2(tl[0] - 1.2)} ${f2(tl[1] + 2.6)} ${f2(tl[0] - 1.6)} ${f2(tl[1] + 3.4)}C${f2(tl[0] + 0.4)} ${f2(tl[1] + 2.8)} ${f2(tl[0] + 1)} ${f2(tl[1] + 0.8)} ${f2(tl[0] + 0.3)} ${f2(tl[1] - 1.2)}Z`)
  const legs = [-30, 10, 50].map(a => { const p = pt(a, R - 2.1), q = pt(a + 8, R - 3.3); return `M${f2(p[0])} ${f2(p[1])}L${f2(q[0])} ${f2(q[1])}` }).join('')
  return paint(name, [
    { set: fan, mat: 'ember', shine: false },
    { nodes: [line(legs, { 'stroke-width': 0.6 })] },
    ...segs.map(s => ({ set: s, mat: 'pumpkin' })),
    { set: head, mat: 'pumpkin' },
    { nodes: [
      ...eye(9.6, 9.3, 1),
      line('M6.6 10.6C4.4 9.6 2.8 7.4 3 4.2M7.6 9.1C6.6 7 6.8 4.6 8.6 2.6', { 'stroke-width': 0.55 }),
    ] },
  ])
}
