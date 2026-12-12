// forge/hand/glass/flag-checkered.mjs — a chequered finish flag in glass: a waving frosted cloth carrying a bold 4x3
// checker (six deep-ink cells against six clear glass cells that follow the wave) on a sturdy round-ended glass pole.
// The generated drawing was a mosaic of tiny cutouts that speckled at 24px. Cloth + checker wm-k, pole wm-a (parts.A).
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

// the cloth (skeleton coords): x 6.2..20.6, a full wave along its top edge, 11.4u tall
const XL = 6.2, XR = 20.6, HGT = 11.4
const top = x => 2.7 - 0.75 * Math.sin(2 * Math.PI * (x - XL) / (XR - XL))
const edgeAt = (j, x) => top(x) + HGT * j / 3
const run = (x0, x1, j) => { const o = []; for (let k = 0; k <= 12; k++) { const x = x0 + (x1 - x0) * k / 12; o.push([x, edgeAt(j, x)]) } return o }
const quad = (x0, x1, j0, j1) => [...run(x0, x1, j0), ...run(x0, x1, j1).reverse()]
const POLE = 'M3.8 3.2 C3.8 1.6 6.2 1.6 6.2 3.2 V20.8 C6.2 22.4 3.8 22.4 3.8 20.8 Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'flag-checkered'
  const cloth = poly(quad(XL, XR, 0, 3))
  const { defs, out, grad } = glass(name, [{ set: cloth, cls: 'wm-k' }, { set: area(POLE), cls: 'wm-a' }], [15, 9, 7])
  const gInk = grad('linearGradient', { x1: 5, y1: 2, x2: 20, y2: 15 }, [stop(0, V.etch, 0.82), stop(1, V.etch, 0.95)])
  const W = (XR - XL) / 4
  const cells = []
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if ((i + j) % 2 === 0) cells.push(quad(XL + i * W, XL + (i + 1) * W, j, j + 1))
  out.push(['path', { d: cells.map(c => ptsD(place([c])[0], true)).join(''), fill: gInk, class: 'wm-k' }])
  // a light glint along the top of the cloth and down the pole
  const glint = []; for (let x = 7.2; x <= 12.21; x += 0.5) glint.push([x, top(x) + 0.6])
  out.push(['path', { d: ptsD(place([glint])[0]), fill: 'none', stroke: V.shine, 'stroke-opacity': 0.9, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }])
  out.push(['path', { d: tf('M4.45 3.6 V12'), fill: 'none', stroke: V.shine, 'stroke-opacity': 0.9, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-a' }])
  return [['defs', {}, defs], ...out]
}
