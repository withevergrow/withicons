// forge/hand/halloween/toaster.mjs — toaster: a pumpkin toaster with two crusty bread slices popping from dark slots, a purple dial on the front and a lever at the side, on little feet.
import { unionSets, differenceSets, intersectSets, translateSet, roundStrokeSet, setOf } from '../../kernel/bool.mjs'
import { setD, parsePath } from '../../kernel/geom.mjs'
import { C } from '../../styles/_halloween-palettes.mjs'

// --- the style's layer recipe (_halloween-core.mjs): halo, soft drop, candle-lit gradient bodies in a midnight outline --
const f2 = v => Math.round(v * 100) / 100
const MAT = {
  pumpkin: [C.c1, C.c1, C.c2], witch: [C.c3, C.c3, C.edge], night: [C.shadow, C.shadow, C.ink],
  slime: [C.c4, C.c4, C.c4], ember: [C.accent, C.c2, C.c2], bone: [C.shine, C.tint, C.accent], candle: [C.tint, C.accent, C.c1],
}
const circ = (x, y, r) => `M${f2(x - r)} ${f2(y)}A${r} ${r} 0 1 1 ${f2(x + r)} ${f2(y)}A${r} ${r} 0 1 1 ${f2(x - r)} ${f2(y)}Z`
const rr = (x0, y0, x1, y1, r) => `M${f2(x0 + r)} ${y0}H${f2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${f2(y0 + r)}V${f2(y1 - r)}A${r} ${r} 0 0 1 ${f2(x1 - r)} ${y1}H${f2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${f2(y1 - r)}V${f2(y0 + r)}A${r} ${r} 0 0 1 ${f2(x0 + r)} ${y0}Z`
const poly = pts => 'M' + pts.map(p => `${f2(p[0])} ${f2(p[1])}`).join('L') + 'Z'
const rot = (pts, cx, cy, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]) }
// a rotated ellipse as two arcs (no transform attribute)
const oval = (cx, cy, rx, ry, deg) => { const a = deg * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a)
  return `M${f2(cx - dx)} ${f2(cy - dy)}A${rx} ${ry} ${deg} 1 1 ${f2(cx + dx)} ${f2(cy + dy)}A${rx} ${ry} ${deg} 1 1 ${f2(cx - dx)} ${f2(cy - dy)}Z` }
const setOfD = d => setOf(parsePath(d, 0.15).map(s => s.pts))
const lineSet = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))

// parts back to front: { d, m: material, cls, sh: casts shadow (default true), g: [cx, cy, r] local light }
//                      { line: d, w, color, cls }  an outlined stroke (midnight rim round a coloured core)
//                      { raw: node }                any finished node (details, shines)
function build(name, parts) {
  const id = n => `wg-halloween-${name}-${n}`, url = n => `url(#${id(n)})`
  const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
  const defs = [['radialGradient', { id: id(0), cx: 12, cy: 12.6, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, C.accent, 0.36), st(0.55, C.accent, 0.16), st(1, C.accent, 0)]]]
  const gi = {}
  const grad = p => {
    const g = p.g || (p.m === 'candle' ? [12, 12, 6] : [12, 13, 13])
    const key = p.m + g.join(',')
    if (gi[key] === undefined) {
      gi[key] = defs.length
      const s = MAT[p.m], fx = p.m === 'candle' ? g[0] : f2(g[0] - g[2] * 0.26), fy = p.m === 'candle' ? g[1] : f2(g[1] - g[2] * 0.37)
      defs.push(['radialGradient', { id: id(defs.length), cx: g[0], cy: g[1], r: g[2], fx, fy, gradientUnits: 'userSpaceOnUse' }, [st(0, s[0]), st(0.45, s[1]), st(1, s[2])]])
    }
    return url(gi[key])
  }
  const shadowSets = []
  const body = []
  for (const p of parts) {
    if (p.raw) { body.push(p.raw); continue }
    if (p.line) {
      const w = p.w || 1.1
      if (p.sh !== false) shadowSets.push(lineSet(p.line, w + 0.72))
      const L = { d: p.line, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
      body.push(['path', { ...L, stroke: C.ink, 'stroke-width': f2(w + 0.72), class: p.cls || 'wm-k' }])
      body.push(['path', { ...L, stroke: p.color || C.c3, 'stroke-width': w, class: p.cls || 'wm-k' }])
      continue
    }
    if (p.sh !== false) shadowSets.push(setOfD(p.d))
    body.push(['path', { d: p.d, fill: grad(p), stroke: C.ink, 'stroke-width': p.sw || 0.72, 'stroke-linejoin': 'round', class: p.cls || 'wm-k' }])
  }
  const out = [['defs', {}, defs], ['path', { d: 'M0 0H24V24H0Z', fill: url(0), class: 'wm-deco' }]]
  if (shadowSets.length) out.push(['path', { d: setD(translateSet(unionSets(shadowSets), 0.15, 0.85)), fill: C.shadow, 'fill-opacity': 0.3, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  return out.concat(body)
}
const shine = (d, w = 0.6, op = 0.6) => ({ raw: ['path', { d, fill: 'none', stroke: C.shine, 'stroke-opacity': op, 'stroke-width': w, 'stroke-linecap': 'round', class: 'wm-shine' }] })
const ink = (d, w = 0.8, cls = 'wm-k', color = C.ink) => ({ raw: ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }] })
const dot = (x, y, r, fill = C.ink, cls = 'wm-k') => ({ raw: ['circle', { cx: x, cy: y, r, fill, class: cls }] })

// a bread slice: a square-ish body with two rounded shoulder lobes and a dipped crown, crust outside, crumb inside
const loaf = (cx, w, sh, top, k) => `M${f2(cx - w)} 11V${f2(top + 2.6 * k)}C${f2(cx - sh - 0.55 * k)} ${f2(top + 2.3 * k)} ${f2(cx - sh - 0.6 * k)} ${f2(top + 0.6 * k)} ${f2(cx - sh + 0.5 * k)} ${f2(top + 0.2 * k)}C${f2(cx - 1.4 * k)} ${f2(top - 0.15 * k)} ${f2(cx - 0.7 * k)} ${f2(top + 0.3 * k)} ${cx} ${f2(top + 0.3 * k)}C${f2(cx + 0.7 * k)} ${f2(top + 0.3 * k)} ${f2(cx + 1.4 * k)} ${f2(top - 0.15 * k)} ${f2(cx + sh - 0.5 * k)} ${f2(top + 0.2 * k)}C${f2(cx + sh + 0.6 * k)} ${f2(top + 0.6 * k)} ${f2(cx + sh + 0.55 * k)} ${f2(top + 2.3 * k)} ${f2(cx + w)} ${f2(top + 2.6 * k)}V11Z`
const slice = cx => loaf(cx, 2.7, 2.9, 3.5, 1)
const crumb = cx => loaf(cx, 1.75, 1.95, 4.5, 0.66)

export default function render(icon) {
  return build((icon && icon.name) || 'toaster', [
    { d: 'M4.5 18.5H7.5V21H4.5ZM15.5 18.5H18.5V21H15.5Z', m: 'night', g: [12, 20, 6] },
    { d: slice(7.25), m: 'ember', g: [12, 6, 8], cls: 'wm-a' },
    { d: crumb(7.25), m: 'bone', g: [12, 6, 8], cls: 'wm-a', sh: false, sw: 0.45 },
    { d: slice(15.75), m: 'ember', g: [12, 6, 8], cls: 'wm-a' },
    { d: crumb(15.75), m: 'bone', g: [12, 6, 8], cls: 'wm-a', sh: false, sw: 0.45 },
    { d: rr(19.75, 11.75, 23.25, 14, 1.1), m: 'witch', g: [22, 12.5, 3] },
    { d: rr(2, 9.5, 21, 20, 3), m: 'pumpkin', g: [12, 14, 12] },
    { d: rr(4, 9.6, 10.5, 10.9, 0.65), m: 'night', g: [12, 10, 6], sh: false },
    { d: rr(12.5, 9.6, 19, 10.9, 0.65), m: 'night', g: [12, 10, 6], sh: false },
    ink('M3.1 17.6H19.9', 0.6),
    { raw: ['circle', { cx: 15.75, cy: 14.25, r: 1.85, fill: C.c3, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }] },
    ink('M15.75 14.25L16.65 13.15', 0.6),
    { raw: ['circle', { cx: 5.75, cy: 14.25, r: 0.75, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }] },
    shine('M3.25 15V12.75A2 2 0 0 1 5 10.75', 0.6, 0.8),
  ])
}
