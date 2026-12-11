// forge/hand/halloween/dragon-head.mjs — dragon-head: a bold pumpkin dragon in profile with a long snout, two swept purple horns, neck spikes, a candle eye and bone fangs.
import { unionSets, differenceSets, intersectSets, translateSet, roundStrokeSet, setOf } from '../../kernel/bool.mjs'
import { setD, parsePath } from '../../kernel/geom.mjs'
import { C } from '../../styles/_halloween-palettes.mjs'

// --- the style's layer recipe (_halloween-core.mjs): halo, soft drop, candle-lit gradient bodies in a midnight outline --
const f2 = v => Math.round(v * 100) / 100
const MAT = {
  pumpkin: [C.c1, C.c1, C.c2], witch: [C.c3, C.c3, C.edge], night: [C.shadow, C.shadow, C.ink],
  slime: [C.c4, C.c4, C.c4], bone: [C.shine, C.tint, C.accent], candle: [C.tint, C.accent, C.c1],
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

export default function render(icon) {
  return build((icon && icon.name) || 'dragon-head', [
    { d: 'M7 7.5C5.75 5.5 4.5 4 2.75 3C5.25 3 8 4.25 9.75 6.25Z', m: 'witch', g: [6, 5, 5], cls: 'wm-a' },
    { d: 'M10.25 6.5C9.75 4.5 8.75 3 7.25 1.75C9.75 2 12.25 3.75 13 6.75Z', m: 'witch', g: [10, 4, 5], cls: 'wm-a' },
    { d: 'M4.5 12.5L1.75 13.25L4.25 15ZM4.5 16.25L2 17.25L4.75 18.75Z', m: 'witch', g: [3, 15, 4] },
    { d: 'M4.75 21.25C4.25 17.5 3.5 13.25 4.5 10.25C5.25 7.75 7.25 6.25 9.75 6.25C11.75 6.25 12.75 7 13.75 7.75C15.75 8.75 18.75 9.5 20.5 10.25C21.5 10.75 21.75 12.25 21 13.25L14.25 14.25L19.25 14.75C19.75 15.25 19.5 16.5 18.75 16.75C16.25 17.5 13.25 17.75 11.25 18.75C10.75 19.5 10.5 20.5 10.5 21.25Z', m: 'pumpkin', g: [11, 12, 11] },
    { raw: ['path', { d: 'M15.75 13.95L16.4 15.5L17.1 13.8ZM18.5 13.55L19.1 14.9L19.75 13.45Z', fill: C.shine, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-k' }] },
    { raw: ['path', { d: 'M10.75 9.75C11.5 9.25 13 9.25 13.75 10C13 11 11.5 11 10.75 9.75Z', fill: C.tint, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }] },
    dot(12.3, 10, 0.45),
    ink('M10.25 8.75Q12 8 14.25 9.25', 0.6),
    dot(19.4, 10.9, 0.45),
    ink('M6.25 14.5Q7.5 16.5 9.75 17.25', 0.5),
    shine('M5.6 10.2Q6.4 8 8.6 7.3', 0.65, 0.8),
  ])
}
