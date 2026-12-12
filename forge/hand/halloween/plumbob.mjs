// forge/hand/halloween/plumbob.mjs — a floating slime-green faceted crystal (tall double pyramid, slightly turned: lit left facets, shaded right facets, a girdle) in the candle halo with the style's midnight outline and a twinkle.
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


// tall upper pyramid, shorter lower one, front ridge a little left of centre (the gem is turned)
const T = [12, 1.25], B = [12, 22.5], L = [5.75, 13.25], R = [18.25, 13.25], F = [10.75, 14.15]
const P = (...pts) => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z'
export default function render(icon) {
  const name = (icon && icon.name) || 'plumbob'
  const id = n => `wg-halloween-${name}-${n}`, url = n => `url(#${id(n)})`
  const G = (r, h) => `var(--with-halloween-${r}, ${h})`
  const lime = G('tint', '#D8FF8A'), green = G('c4', '#4CC93A'), deep = G('shadow', '#145C2A')
  const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
  const lg = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const defs = [
    ['radialGradient', { id: id(0), cx: 12, cy: 12.5, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, C.accent, 0.36), st(0.55, C.accent, 0.162), st(1, C.accent, 0)]],
    lg(1, 7, 4, 11.5, 13, [st(0, lime), st(1, green)]),               // lit upper-left facet
    lg(2, 12, 2, 16, 13, [st(0, green), st(1, deep, 0.9)]),           // shaded upper-right facet
    lg(3, 7, 13, 11.5, 21, [st(0, green), st(1, deep, 0.75)]),         // lower-left facet
    lg(4, 12, 14, 15, 21, [st(0, deep), st(1, deep)]),                 // lower-right facet, deepest
  ]
  const ol = { stroke: INK, 'stroke-width': 0.72, 'stroke-linejoin': 'round' }
  return [
    ['defs', {}, defs],
    ['path', { d: 'M0 0H24V24H0Z', fill: url(0), class: 'wm-deco' }],
    ['ellipse', { cx: 12, cy: 22.9, rx: 3.2, ry: 0.6, fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-shadow' }],
    ['path', { d: P(T, L, F), fill: green, class: 'wm-k' }],
    ['path', { d: P(T, L, F), fill: url(1), class: 'wm-k' }],
    ['path', { d: P(T, F, R), fill: green, class: 'wm-k' }],
    ['path', { d: P(T, F, R), fill: url(2), class: 'wm-k' }],
    ['path', { d: P(L, F, B), fill: green, class: 'wm-k' }],
    ['path', { d: P(L, F, B), fill: url(3), class: 'wm-k' }],
    ['path', { d: P(F, R, B), fill: green, class: 'wm-k' }],
    ['path', { d: P(F, R, B), fill: url(4), class: 'wm-k' }],
    // inner facet edges: centre ridge and the girdle
    ['path', { d: `M${T.join(' ')}L${F.join(' ')}L${B.join(' ')}M${L.join(' ')}L${F.join(' ')}L${R.join(' ')}`, fill: 'none', stroke: INK, 'stroke-width': 0.45, 'stroke-opacity': 0.7, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: P(T, R, B, L), fill: 'none', ...ol, class: 'wm-k' }],
    // thin highlight edge down the lit side, and a glint at the girdle
    ['path', { d: 'M11.2 3.3L6.95 12.65', fill: 'none', stroke: C.shine, 'stroke-opacity': 0.85, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M7.9 14.3L10.2 18.6', fill: 'none', stroke: C.shine, 'stroke-opacity': 0.4, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M19.5 3.2L19.9 4.6L21.3 5L19.9 5.4L19.5 6.8L19.1 5.4L17.7 5L19.1 4.6Z', fill: C.accent, stroke: INK, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
