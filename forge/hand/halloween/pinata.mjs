// forge/hand/halloween/pinata.mjs — a donkey pinata in profile hanging from a rope: pumpkin paper body with purple and slime fringe stripes, pointed ears, a short snout, four stubby legs and a fringed tail.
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
const rot = (set, deg, cx = 12, cy = 12) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return set.map(r => r.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c])) }
const gap = (a, b, r = 0.6) => differenceSets(a, dilate(b, r))
const band = (y0, y1) => shape(`M0 ${y0}H24V${y1}H0Z`)

export default function render(icon) {
  const name = (icon && icon.name) || 'pinata'
  const body = rrect(4.6, 9.6, 16.2, 15.4, 2)
  const neck = shape('M12.6 10.6L14.8 5.6H18.2L16.8 11.6Z')
  const head = rrect(14.6, 4.4, 21.4, 8.2, 1.7)
  const ears = unionSets([shape('M15.3 5L15.4 1.8C15.4 1.4 15.9 1.3 16.1 1.6L17.3 4.6Z'), shape('M16.9 4.7L17.9 2C18.1 1.6 18.6 1.7 18.6 2.1L18.5 4.8Z')])
  const legs = unionSets([rrect(5.6, 14, 7.8, 20.2, 0.6), rrect(8.8, 14, 11, 20.2, 0.6), rrect(10.6 + 0.6, 14, 13.4, 20.2, 0.6), rrect(14.2, 14, 16.2, 20.2, 0.6)].slice(0, 4))
  const sil = unionSets([body, neck, head, ears, legs])
  const zig = (y, h) => { let d = `M0 ${y}`; for (let x = 0; x < 24; x += 1.2) d += `L${f2(x + 0.6)} ${f2(y + 0.55)}L${f2(x + 1.2)} ${y}`; d += `V${f2(y + h)}`; for (let x = 24; x > 0; x -= 1.2) d += `L${f2(x - 0.6)} ${f2(y + h + 0.55)}L${f2(x - 1.2)} ${f2(y + h)}`; return shape(d + 'Z') }
  const purple = intersectSets(sil, unionSets([zig(6.2, 1), zig(12.4, 1.1), zig(17.4, 1)]))
  const slime = intersectSets(sil, unionSets([zig(9.6, 1.05), zig(15, 1)]))
  const tail = tube('M4.8 11C3.4 11.4 2.8 12.6 2.9 14.6', 1.1)
  const rope = tube('M10.4 1.2V9.6', 0.7)
  return paint(name, [
    { set: rope, mat: 'bone', shine: false },
    { set: tail, mat: 'witch', cls: 'wm-a', shine: false },
    { set: sil, mat: 'pumpkin' },
    { nodes: [
      ['path', { d: setD(purple), fill: C.c3, class: 'wm-k' }],
      ['path', { d: setD(slime), fill: C.c4, class: 'wm-k' }],
      ['path', { d: setD(sil), fill: 'none', stroke: INK, 'stroke-width': 0.72, 'stroke-linejoin': 'round', class: 'wm-k' }],
      ...eye(18.4, 5.9, 0.7),
      line('M2.3 14.4L2.1 15.8M3 14.6L3.1 16M3.7 14.5L4 15.7', { 'stroke-width': 0.5, class: 'wm-a' }),
    ] },
  ])
}
