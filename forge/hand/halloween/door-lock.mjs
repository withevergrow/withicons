// forge/hand/halloween/door-lock.mjs — a pumpkin-orange door with an arched top, inset panels and a knob, locked by a witch-purple padlock with a cream shackle and a candle-lit keyhole overlapping its lower-right corner.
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


export default function render(icon) {
  const name = (icon && icon.name) || 'door-lock'
  const door = shape('M3.5 21.5V6.5C3.5 4.2 5.5 2.5 9.75 2.5C14 2.5 16 4.2 16 6.5V21.5Z')
  const shackle = tube('M14.9 15V13.1C14.9 11.6 16 10.6 17.5 10.6C19 10.6 20.1 11.6 20.1 13.1V15', 1.3)
  const lock = rrect(12.75, 14.25, 22.25, 21.75, 1.4)
  const hole = 'M17.5 16.2A1.05 1.05 0 0 1 18.05 18.15L18.35 19.9H16.65L16.95 18.15A1.05 1.05 0 0 1 17.5 16.2Z'
  return paint(name, [
    { set: door, mat: 'pumpkin' },
    { nodes: [
      line('M6 8.5V6.9C6 5.6 7.4 4.9 9.75 4.9C12.1 4.9 13.5 5.6 13.5 6.9V8.5Z', { stroke: C.c2, 'stroke-width': 0.8 }),
      line('M6 11.5H11V19.5H6Z', { stroke: C.c2, 'stroke-width': 0.8 }),
      dot(13.5, 10.6, 0.95, C.tint, { stroke: INK, 'stroke-width': 0.5 }),
    ] },
    { set: shackle, mat: 'bone', cls: 'wm-a', shine: false },
    { set: lock, mat: 'witch', cls: 'wm-s' },
    { nodes: [['path', { d: hole, fill: C.tint, stroke: INK, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-s' }]] },
  ])
}
