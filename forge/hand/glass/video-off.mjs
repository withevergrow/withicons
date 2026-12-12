// forge/hand/glass/video-off.mjs — video camera off, drawn like the glass video-camera: a frosted body with the lens wedge
// joined on, a clean corridor cut through both, and a slim accent slash in it (wm-s), so it sits with the other glass icons
// (the old override fell back to a hard currentColor outline).
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { setOf, unionSets, differenceSets, dilate, erode } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const S = r => setOf([r])
const rr = (x0, y0, x1, y1, r) => {
  const pts = []
  for (const [cx, cy, a0] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= 8; i++) { const a = (a0 + i * 11.25) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]) }
  return pts
}
const A0 = [2.6, 2.6], A1 = [21.4, 21.4] // the slash
const W = 1.85                         // half-width of the corridor cut for it
const corridor = () => {
  const dx = A1[0] - A0[0], dy = A1[1] - A0[1], l = Math.hypot(dx, dy), nx = -dy / l * W, ny = dx / l * W, ex = dx / l * 4, ey = dy / l * 4
  return [[A0[0] - ex + nx, A0[1] - ey + ny], [A1[0] + ex + nx, A1[1] + ey + ny], [A1[0] + ex - nx, A1[1] + ey - ny], [A0[0] - ex - nx, A0[1] - ey - ny]]
}
// slash in the pane's frame (the drawing is scaled about the centre, the pane sits 0.5u up-left)
const F = v => f2(12 + (v - 12) * G.SCALE - 0.5)

export default function render() {
  const body = S(rr(1, 5, 16.2, 19, 3))
  const lens = dilate(erode(S([[15.2, 9.8], [23, 5.7], [23, 18.3], [15.2, 14.2]]), 0.9), 0.9)
  const cam = differenceSets(unionSets([body, lens]), S(corridor()))
  const L = softLayers({ name: 'hand-video-off', paths: [], lines: [], fills: [{ set: cam }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'video-off')
  const d = `M${F(A0[0])} ${F(A0[1])}L${F(A1[0])} ${F(A1[1])}`
  const o = 0.38 * 0.7
  const dl = `M${f2(F(A0[0]) - o)} ${f2(F(A0[1]) + o)}L${f2(F(A1[0]) - o)} ${f2(F(A1[1]) + o)}`
  const cap = { fill: 'none', 'stroke-linecap': 'round' }
  const slash = [
    ['path', { d, ...cap, stroke: V.shadow, 'stroke-opacity': 0.12, 'stroke-width': 3.4, class: 'wm-shadow' }],
    ['path', { d, ...cap, stroke: 'currentColor', 'stroke-opacity': 0.14, 'stroke-width': 2.7, class: 'wm-s' }],
    ['path', { d, ...cap, stroke: V.accent, 'stroke-width': 2.1, class: 'wm-s' }],
    ['path', { d: dl, ...cap, stroke: V.shine, 'stroke-opacity': 0.55, 'stroke-width': 0.7, class: 'wm-s' }],
  ]
  const nodes = out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const rim = nodes.findIndex(n => n[1].class === 'wm-shine')
  nodes.splice(rim >= 0 ? rim : nodes.length, 0, ...slash)
  return [['defs', {}, defs], ...nodes]
}
