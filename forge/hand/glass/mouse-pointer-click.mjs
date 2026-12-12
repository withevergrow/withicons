// forge/hand/glass/mouse-pointer-click.mjs — a click in glass: a big classic arrow pointer (vertical left edge, notched
// head, round-ended tail) as one frosted glass silhouette, and three short luminous accent rays fanned evenly outside its
// tip. The generated drawing crowded the cursor with spark pills that blurred into it. Arrow wm-k, rays wm-s (parts.S).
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

// the arrow in its own frame (tip at 0,0, axis +y), turned so the left edge stands vertical, tip at TIP
const TIP = [8.2, 6.8], AX = [0.465, 0.885], PX = [0.885, -0.465]
const W = ([x, y]) => [TIP[0] + x * PX[0] + y * AX[0], TIP[1] + x * PX[1] + y * AX[1]]
const HEAD = [[0, 0], [-7, 13.3], [0, 10.4], [7, 13.3]]
const TAIL = [[0, 9.6], [0, 15]]
const RAYS = [187.3, 242.3, 297.3]

export default function render(icon) {
  const name = (icon && icon.name) || 'mouse-pointer-click'
  const arrow = tidy(unionSets([poly(HEAD.map(W)), setOf(roundStrokeSet(TAIL.map(W), 3.3))]))
  const { defs, out } = glass(name, [{ set: arrow, cls: 'wm-k' }], [13, 15, 8])
  const rays = RAYS.map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [[TIP[0] + c * 2.1, TIP[1] + s * 2.1], [TIP[0] + c * 5.2, TIP[1] + s * 5.2]] })
  const rd = rays.map(r => ptsD(r.map(([x, y]) => [X(x), X(y)]))).join('')
  // the rays: luminous accent pills with a faint ink edge and a glint near their lit end
  out.push(['path', { d: rd, fill: 'none', stroke: V.etch, 'stroke-opacity': 0.16, 'stroke-width': 1.95, 'stroke-linecap': 'round', class: 'wm-s' }])
  out.push(['path', { d: rd, fill: 'none', stroke: V.accent, 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-s' }])
  const gl = rays.map(([[x0, y0], [x1, y1]]) => ptsD([[X(x1 + (x0 - x1) * 0.15 - 0.25), X(y1 + (y0 - y1) * 0.15 - 0.25)], [X(x1 + (x0 - x1) * 0.45 - 0.25), X(y1 + (y0 - y1) * 0.45 - 0.25)]])).join('')
  out.push(['path', { d: gl, fill: 'none', stroke: V.shine, 'stroke-opacity': 0.75, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-s' }])
  return [['defs', {}, defs], ...out]
}
