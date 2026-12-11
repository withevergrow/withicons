// forge/hand/glass/rose-bouquet.mjs — a bouquet in glass: three round roses in pink-bodied glass, each with a bold
// etched spiral (the centre rose a little larger and in front), two pointed violet glass leaves between them, all in a
// frosted paper cone with a crease, tied with a luminous accent bow. The generated drawing was a cloud of lumpy blobs
// on a small cone. Roses + leaves wm-a (parts.A sway), cone + bow wm-k.
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify, area as ringArea } from '../../kernel/geom.mjs'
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
  const gPane = ([a, b, c, d], k = 1) => grad('linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [stop(0, V.frost, f2(0.62 * frost * k)), stop(0.4, V.tint, f2(0.56 * frost * k)), stop(1, V.tint, f2(0.44 * frost * k))])
  const gAcc = grad('linearGradient', { x1: 3, y1: 2, x2: 18, y2: 14 }, [stop(0, V.accent), stop(1, V.shadow)])
  const box = s => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const r of s) for (const [x, y] of r) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y) } return [a, b, c, d] }
  const ps = pieces.map(p => ({ ...p, f: place(p.set) }))
  const all = tidy(unionSets(ps.map(p => p.f)))
  const out = []
  out.push(['path', { d: D(translateSet(dilate(all, 0.9), 0.4, 1.0), 0.3), fill: V.shadow, 'fill-opacity': 0.06, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  out.push(['path', { d: D(translateSet(dilate(all, 0.35), 0.4, 1.0), 0.25), fill: V.shadow, 'fill-opacity': 0.08, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  for (const p of ps) {
    const bd = D(translateSet(tidy(erode(p.f, 0.15)), OFF, OFF), 0.06)
    out.push(['path', { d: bd, fill: p.solid ? V.shadow : (p.body === 'accent' ? gAcc : gBack), 'fill-opacity': p.solid ? 0.5 : 1, 'fill-rule': 'evenodd', class: p.cls }])
    if (!p.solid) out.push(['path', { d: bd, fill: gGlow, 'fill-rule': 'evenodd', class: p.cls }])
  }
  // a solid piece is colour glass all through (deep gradient, ink hairline); the rest are frosted panes
  for (const p of ps) out.push(['path', p.solid ? { d: D(p.f), fill: gBack, stroke: V.etch, 'stroke-opacity': 0.5, 'stroke-width': 0.45, 'stroke-linejoin': 'round', 'fill-rule': 'evenodd', class: p.cls } : { d: D(p.f), fill: gPane(box(p.f), p.frost), ...EDGE, 'fill-rule': 'evenodd', class: p.cls }])
  for (const p of ps) out.push(['path', { d: D(rimOf(p.f), 0.06), fill: V.shine, 'fill-opacity': 0.85, class: p.cls === 'wm-k' ? 'wm-shine' : p.cls }])
  return { defs, out, grad }
}

// skeleton coords
const ROSES = [[7.2, 9.8, 3.1], [16.8, 9.8, 3.1], [12, 7.1, 3.6]]
const LEAVES = ['M9.2 6.6 C7.6 7 5 6 3.9 3.2 C6.9 2.6 8.9 4.2 9.2 6.6 Z', 'M14.8 6.6 C16.4 7 19 6 20.1 3.2 C17.1 2.6 15.1 4.2 14.8 6.6 Z']
const CONE = 'M4.4 11.9 C7 13 9.5 13.3 12 13.3 C14.5 13.3 17 13 19.6 11.9 L13.5 21.5 C12.9 22.4 11.1 22.4 10.5 21.5 Z'
const BOW = 'M12 16.5 C10.9 15.1 8.8 14.6 8.5 15.9 C8.2 17.2 10.5 17.6 12 16.5 Z M12 16.5 C13.1 15.1 15.2 14.6 15.5 15.9 C15.8 17.2 13.5 17.6 12 16.5 Z'
const TAILS = 'M11.5 16.9 L10.5 19.4 M12.5 16.9 L13.5 19.4'
const circ = (cx, cy, r) => `M${cx - r} ${cy} C${cx - r} ${f2(cy - r * 0.552)} ${f2(cx - r * 0.552)} ${cy - r} ${cx} ${cy - r} C${f2(cx + r * 0.552)} ${cy - r} ${cx + r} ${f2(cy - r * 0.552)} ${cx + r} ${cy} C${cx + r} ${f2(cy + r * 0.552)} ${f2(cx + r * 0.552)} ${cy + r} ${cx} ${cy + r} C${f2(cx - r * 0.552)} ${cy + r} ${cx - r} ${f2(cy + r * 0.552)} ${cx - r} ${cy} Z`
// an inward spiral: from the rim-side opening to a curl at the heart (skeleton coords)
function spiral(cx, cy, r) {
  const o = []
  for (let i = 0; i <= 40; i++) { const t = i / 40, a = -2.2 + t * 2 * Math.PI * 1.55, rr = r * (0.18 + 0.58 * t); o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]) }
  return o
}

export default function render(icon) {
  const name = (icon && icon.name) || 'rose-bouquet'
  const roses = ROSES.map(([x, y, r]) => ({ set: area(circ(x, y, r)), cls: 'wm-a', body: 'accent', frost: 0.4 }))
  const bow = unionSets([area(BOW), rod(TAILS, 1.1), area(circ(12, 16.5, 0.95))])
  const { defs, out } = glass(name, [
    ...LEAVES.map(d => ({ set: area(d), cls: 'wm-a', solid: true })),
    roses[0], roses[1], roses[2],
    { set: area(CONE), cls: 'wm-k' },
  ], [13, 15, 8])
  // the cone's paper crease and the leaf midribs (light)
  const etch = { fill: 'none', stroke: V.etch, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  out.push(['path', { d: tf('M14.8 13.2 L12.6 21.4'), ...etch, 'stroke-opacity': 0.3, 'stroke-width': 0.6, class: 'wm-k' }])
  out.push(['path', { d: tf('M8.6 6.1 C7.3 5.6 6 4.7 5 3.5 M15.4 6.1 C16.7 5.6 18 4.7 19 3.5'), fill: 'none', stroke: V.shine, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, 'stroke-width': 0.45, class: 'wm-a' }])
  // the rose spirals
  out.push(['path', { d: ROSES.map(([x, y, r]) => ptsD(spiral(x, y, r).map(([a, b]) => [X(a), X(b)]))).join(''), ...etch, 'stroke-opacity': 0.8, 'stroke-width': 0.72, class: 'wm-a' }])
  // the bow: luminous accent glass with a glint
  const bw = place(bow)
  out.push(['path', { d: D(translateSet(bw, 0.3, 0.3)), fill: V.shadow, 'fill-opacity': 0.35, class: 'wm-k' }])
  out.push(['path', { d: D(bw), fill: V.accent, stroke: V.etch, 'stroke-opacity': 0.3, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-k' }])
  out.push(['path', { d: D(rimOf(bw), 0.06), fill: V.shine, 'fill-opacity': 0.7, class: 'wm-shine' }])
  return [['defs', {}, defs], ...out]
}
