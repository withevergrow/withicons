// forge/hand/glass/wifi-low.mjs — Wi-Fi, weak signal: the full-size glass wifi fan (same centre and radii as wifi) with only
// the inner arc and the dot in solid glass and the two outer arcs ghosted as faint frosted tracks, so it fills the grid
// like wifi and wifi-off and still reads "one bar" at 16px.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'

const f2 = v => +v.toFixed(2)
const CX = 12, CY = 18.5, SPAN = 50 // the fan's centre (the dot) and half its angle (deg), as in wifi
const arc = r => {
  const pts = []
  for (let a = -SPAN; a <= SPAN + 0.01; a += 2.5) { const t = a * Math.PI / 180; pts.push([f2(CX + r * Math.sin(t)), f2(CY - r * Math.cos(t))]) }
  return pts
}
const LINES = [
  { pts: arc(4.75), closed: false, plate: 'K' },
  { pts: [[CX, CY]], closed: false, plate: 'K' },
]
// ghost arcs in the pane's frame (scaled about the centre, 0.5u up-left)
const P = ([x, y]) => `${f2(12 + (x - 12) * G.SCALE - 0.5)} ${f2(12 + (y - 12) * G.SCALE - 0.5)}`
const ghostD = r => 'M' + arc(r).map(P).join('L')

export default function render() {
  const L = softLayers({ name: 'hand-wifi-low', paths: [], lines: LINES, fills: [], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'wifi-low')
  const d = ghostD(8.75) + ghostD(12.75)
  const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const ghost = [
    ['path', { d, ...cap, stroke: 'currentColor', 'stroke-opacity': 0.1, 'stroke-width': 2.65, class: 'wm-deco' }],
    ['path', { d, ...cap, stroke: V.tint, 'stroke-opacity': 0.3, 'stroke-width': 2.15, class: 'wm-deco' }],
    ['path', { d, ...cap, stroke: V.c1, 'stroke-opacity': 0.2, 'stroke-width': 2.15, class: 'wm-deco' }],
  ]
  const nodes = out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const first = nodes.findIndex(n => n[1].class !== 'wm-shadow')
  nodes.splice(first, 0, ...ghost)
  return [['defs', {}, defs], ...nodes]
}
