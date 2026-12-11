// forge/hand/glass/alpana.mjs — an alpana floor motif in glass, in one strong centred symmetry: eight frosted glass
// petals (pointed lobes) radiate from a bold luminous accent flower at the heart, with eight clean accent dots set in
// the gaps between the petal tips. The earlier drawing was a busy pinwheel of small spirals with scattered dots.
// Petals wm-k (the whole motif spins), centre flower wm-a (parts.A twinkle), dots wm-deco.
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify, circle, area as ringArea } from '../../kernel/geom.mjs'
import { unionSets, erode, dilate, translateSet, differenceSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'

// ---- glass frame: skeleton coords scaled about the centre, front pane 0.5u up-left; colour body OFF down-right ----
const S = 0.94, OFF = 0.6
const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * S - 0.5)
const tidy = set => set.map(r => simplify(r.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3]), 0.01, true)).filter(r => r.length > 2)
const place = set => tidy(set.map(r => r.map(([x, y]) => [12 + (x - 12) * S - 0.5, 12 + (y - 12) * S - 0.5])))
const area = d => unionSets(parsePath(d, 0.15).map(s => setOf([s.pts])))
const poly = pts => setOf([pts])
const rod = (d, w) => unionSets(parsePath(d, 0.15).map(s => setOf(roundStrokeSet(s.pts, w))))
const D = (s, t = 0.04) => setD(s.filter(r => Math.abs(ringArea(r)) > 0.05), t)
const stop = (offset, color, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': color } : { offset, 'stop-color': color, 'stop-opacity': op }]
const rimOf = F => { const e = tidy(erode(F, 0.1)); return differenceSets(e, translateSet(e, 0.3, 0.45)) }
const EDGE = { stroke: 'currentColor', 'stroke-opacity': 0.32, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
// absolute M L H V C Q Z path in skeleton coords -> glass frame (uniform scale, so x and y map alike)
const tf = d => d.replace(/([MLHVCQZ])([^MLHVCQZ]*)/g, (m, c, a) => c + (a.match(/-?\d*\.?\d+/g) || []).map(Number).map(X).join(' '))
const ptsD = (pts, closed = false) => 'M' + pts.map(([x, y]) => `${f2(x)} ${f2(y)}`).join('L') + (closed ? 'Z' : '')

// the style's paint recipe: soft cast shadow, colour body (back gradient + accent glow) behind, frosted pane in front
// with a currentColor hairline, light rim on the lit edges. pieces: [{ set (skeleton coords), cls, body?, solid? }]
function glass(name, pieces, glow, frost = 1) {
  let n = 0
  const defs = []
  const grad = (tag, a, stops) => { const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return `url(#${id})` }
  const gBack = grad('linearGradient', { x1: 2, y1: 2, x2: 22, y2: 23 }, [stop(0, V.c1), stop(1, V.shadow)])
  const gGlow = grad('radialGradient', { cx: X(glow[0]) + OFF, cy: X(glow[1]) + OFF, r: glow[2] }, [stop(0, V.accent, 0.6), stop(0.5, V.accent, 0.22), stop(1, V.accent, 0)])
  // each pane frosts from its own lit corner (top-left) to a clearer tint
  const gPane = ([a, b, c, d]) => grad('linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [stop(0, V.frost, f2(0.62 * frost)), stop(0.4, V.tint, f2(0.56 * frost)), stop(1, V.tint, f2(0.44 * frost))])
  const box = s => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const r of s) for (const [x, y] of r) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y) } return [a, b, c, d] }
  const ps = pieces.map(p => ({ ...p, f: place(p.set) }))
  const all = tidy(unionSets(ps.map(p => p.f)))
  const out = []
  out.push(['path', { d: D(translateSet(dilate(all, 0.9), 0.4, 1.0), 0.3), fill: V.shadow, 'fill-opacity': 0.06, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  out.push(['path', { d: D(translateSet(dilate(all, 0.35), 0.4, 1.0), 0.25), fill: V.shadow, 'fill-opacity': 0.08, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  for (const p of ps) {
    const bd = D(translateSet(tidy(erode(p.f, 0.15)), OFF, OFF), 0.06)
    out.push(['path', { d: bd, fill: p.solid ? V.shadow : (p.body || gBack), 'fill-opacity': p.solid ? 0.5 : 1, 'fill-rule': 'evenodd', class: p.cls }])
    if (!p.solid) out.push(['path', { d: bd, fill: gGlow, 'fill-rule': 'evenodd', class: p.cls }])
  }
  // a solid piece is colour glass all through (deep gradient, ink hairline); the rest are frosted panes
  for (const p of ps) out.push(['path', p.solid ? { d: D(p.f), fill: gBack, stroke: V.etch, 'stroke-opacity': 0.5, 'stroke-width': 0.45, 'stroke-linejoin': 'round', 'fill-rule': 'evenodd', class: p.cls } : { d: D(p.f), fill: gPane(box(p.f)), ...EDGE, 'fill-rule': 'evenodd', class: p.cls }])
  for (const p of ps) out.push(['path', { d: D(rimOf(p.f), 0.06), fill: V.shine, 'fill-opacity': 0.85, class: p.cls === 'wm-k' ? 'wm-shine' : p.cls }])
  return { defs, out, grad }
}

// one petal in local coords (heart at 0,0, pointing up -y): a slim base, a full belly, a pointed tip
const PETAL = 'M0 -3.1 C1.35 -3.8 2.2 -5.4 2.05 -7 C1.9 -8.4 0.9 -9.4 0 -10.2 C-0.9 -9.4 -1.9 -8.4 -2.05 -7 C-2.2 -5.4 -1.35 -3.8 0 -3.1 Z'
const rot = (pts, deg, r0 = 0) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [12 + x * c - (y - r0) * s, 12 + x * s + (y - r0) * c]) }

export default function render(icon) {
  const name = (icon && icon.name) || 'alpana'
  const petal = parsePath(PETAL, 0.15)[0].pts
  const petals = unionSets([0, 1, 2, 3, 4, 5, 6, 7].map(k => poly(rot(petal, k * 45))))
  const { defs, out } = glass(name, [{ set: petals, cls: 'wm-k' }], [13, 13, 9])
  // a fine etched vein down each petal
  const veins = [0, 1, 2, 3, 4, 5, 6, 7].map(k => ptsD(rot([[0, -4.6], [0, -8.2]], k * 45).map(([x, y]) => [X(x), X(y)]))).join('')
  out.push(['path', { d: veins, fill: 'none', stroke: V.etch, 'stroke-opacity': 0.35, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }])
  // the centre flower: eight round petals on a core, luminous accent glass with a glint and an ink heart
  const flower = tidy(unionSets([setOf([circle(12, 12, 2.05, 0.1)]), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = (k * 45 + 22.5) * Math.PI / 180; return setOf([circle(12 + Math.cos(a) * 2.25, 12 + Math.sin(a) * 2.25, 1.05, 0.1)]) })]))
  const fl = place(flower)
  out.push(['path', { d: D(translateSet(fl, 0.35, 0.45)), fill: V.shadow, 'fill-opacity': 0.4, class: 'wm-a' }])
  out.push(['path', { d: D(fl), fill: V.accent, stroke: V.etch, 'stroke-opacity': 0.3, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-a' }])
  out.push(['path', { d: D(rimOf(fl), 0.06), fill: V.shine, 'fill-opacity': 0.75, class: 'wm-a' }])
  out.push(['circle', { cx: X(12), cy: X(12), r: 0.95, fill: V.etch, 'fill-opacity': 0.75, class: 'wm-a' }])
  // the dots between the petal tips
  for (let k = 0; k < 8; k++) {
    const a = (k * 45 + 22.5 - 90) * Math.PI / 180, x = X(12 + Math.cos(a) * 9), y = X(12 + Math.sin(a) * 9)
    out.push(['circle', { cx: x, cy: y, r: 0.85, fill: V.accent, stroke: V.etch, 'stroke-opacity': 0.25, 'stroke-width': 0.3, class: 'wm-deco' }])
    out.push(['circle', { cx: f2(x - 0.2), cy: f2(y - 0.22), r: 0.32, fill: V.shine, 'fill-opacity': 0.75, class: 'wm-deco' }])
  }
  return [['defs', {}, defs], ...out]
}
