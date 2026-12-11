// forge/hand/glass/cable.mjs — a USB cable in glass: one clean S-curved glass cord, point-symmetric, ending in a USB-A
// plug at each end (frosted housing, strain relief, a clear metal tip with two etched windows), at one even weight.
// The generated drawing was a tangle of plug pieces and a loose cord. Cord + housings wm-k, tips wm-a (parts.A pulse).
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

// skeleton coords: plug A top-left pointing up, plug B bottom-right pointing down, the cord an S between them
const CORD = 'M6 10.5 C6 16.2 12 16.7 12 12 C12 7.3 18 7.8 18 13.5'
const HOUSE_A = 'M3.2 5.2 H8.8 V9.4 C8.8 10.5 8.3 11 7.2 11 H4.8 C3.7 11 3.2 10.5 3.2 9.4 Z'
const TIP_A = 'M4 5.2 V1.9 C4 1.6 4.1 1.5 4.4 1.5 H7.6 C7.9 1.5 8 1.6 8 1.9 V5.2 Z'
const HOUSE_B = 'M20.8 18.8 H15.2 V14.6 C15.2 13.5 15.7 13 16.8 13 H19.2 C20.3 13 20.8 13.5 20.8 14.6 Z'
const TIP_B = 'M20 18.8 V22.1 C20 22.4 19.9 22.5 19.6 22.5 H16.4 C16.1 22.5 16 22.4 16 22.1 V18.8 Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'cable'
  const hA = area(HOUSE_A), hB = area(HOUSE_B)
  const { defs, out } = glass(name, [
    { set: differenceSets(rod(CORD, 2.4), unionSets([hA, hB])), cls: 'wm-k', solid: true },
    { set: hA, cls: 'wm-k' }, { set: hB, cls: 'wm-k' },
    { set: area(TIP_A), cls: 'wm-a' }, { set: area(TIP_B), cls: 'wm-a' },
  ], [12, 12, 9])
  // the USB windows on each tip, a grip line on each housing
  const win = (x, y) => `M${x} ${y} H${x + 1} V${y + 1.1} H${x} Z`
  out.push(['path', { d: tf(win(4.9, 2.6) + win(6.1, 2.6) + win(16.9, 20.3) + win(18.1, 20.3)), fill: V.etch, 'fill-opacity': 0.85, class: 'wm-a' }])
  out.push(['path', { d: tf('M4.8 7.2 H7.2 M16.8 16.8 H19.2'), fill: 'none', stroke: V.etch, 'stroke-opacity': 0.5, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }])
  return [['defs', {}, defs], ...out]
}
