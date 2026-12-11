// forge/hand/glass/heater.mjs — a space heater as a clean glass radiator: four wide rounded vertical fins joined by short
// header pipes, two feet, and two small wavy accent heat lines rising above (wm-s), so it no longer reads as a
// cake with candles.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const S = r => setOf([r])
const rr = (x0, y0, x1, y1, r) => {
  const pts = []
  for (const [cx, cy, a0] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= 8; i++) { const a = (a0 + i * 11.25) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]) }
  return pts
}
const FIN = 3.55, GAP = 1.45, X0 = 12 - (4 * FIN + 3 * GAP) / 2
const P = ([x, y]) => `${f2(12 + (x - 12) * G.SCALE - 0.5)} ${f2(12 + (y - 12) * G.SCALE - 0.5)}`
// a small rising heat wave, as a smooth polyline in the pane's frame
const wave = (x, y0, y1) => {
  const pts = []
  for (let y = y1; y >= y0 - 0.01; y -= 0.25) pts.push([x + 0.85 * Math.sin((y1 - y) / (y1 - y0) * 2 * Math.PI), y])
  return 'M' + pts.map(P).join('L')
}

export default function render() {
  const parts = []
  for (let i = 0; i < 4; i++) { const x = X0 + i * (FIN + GAP); parts.push(S(rr(x, 7.8, x + FIN, 19.6, 1.7))) }
  for (const y of [9.6, 16.6]) parts.push(S(rr(X0 + 1, y, X0 + 4 * FIN + 3 * GAP - 1, y + 1.4, 0.5)))
  parts.push(S(rr(X0 + 0.8, 19, X0 + 2.8, 21.6, 0.8)), S(rr(X0 + 4 * FIN + 3 * GAP - 2.8, 19, X0 + 4 * FIN + 3 * GAP - 0.8, 21.6, 0.8)))
  const L = softLayers({ name: 'hand-heater', paths: [], lines: [], fills: [{ set: unionSets(parts) }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'heater')
  const d = wave(9.4, 1.4, 5.9) + wave(14.6, 1.4, 5.9)
  const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const heat = [
    ['path', { d, ...cap, stroke: 'currentColor', 'stroke-opacity': 0.14, 'stroke-width': 2.2, class: 'wm-s' }],
    ['path', { d, ...cap, stroke: V.accent, 'stroke-width': 1.6, class: 'wm-s' }],
  ]
  return [['defs', {}, defs], ...out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }]), ...heat]
}
