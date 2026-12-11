// forge/hand/glass/circle-dashed.mjs — a dashed ring: eight evenly spaced glass arc dashes at circle's rod weight around a
// faint frosted disc, so it carries the same glass body, shadow and sheen as circle and circle-dot instead of loose pills.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'

const f2 = v => +v.toFixed(2)
const R = 9.35, HALF = 9.4 // ring radius; half the angle a dash spans (deg)
const arc = c => {
  const pts = []
  for (let a = c - HALF; a <= c + HALF + 0.01; a += HALF / 4) { const t = a * Math.PI / 180; pts.push([f2(12 + R * Math.cos(t)), f2(12 + R * Math.sin(t))]) }
  return pts
}
const LINES = Array.from({ length: 8 }, (_, i) => ({ pts: arc(-90 + 22.5 + i * 45), closed: false, plate: 'K' }))
// the faint disc behind the dashes, in the pane's frame (scaled about the centre, 0.5u up-left)
const disc = r => { const c = 11.5; return `M${f2(c - r)} ${c}A${r} ${r} 0 1 0 ${f2(c + r)} ${c}A${r} ${r} 0 1 0 ${f2(c - r)} ${c}Z` }

export default function render() {
  const L = softLayers({ name: 'hand-circle-dashed', paths: [], lines: LINES, fills: [], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'circle-dashed')
  const back = [
    ['path', { d: disc(8.4), fill: V.c1, 'fill-opacity': 0.13, class: 'wm-k' }],
    ['path', { d: disc(8.4), fill: V.tint, 'fill-opacity': 0.14, stroke: 'currentColor', 'stroke-opacity': 0.08, 'stroke-width': 0.5, class: 'wm-k' }],
  ]
  const tagged = out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const at = tagged.findIndex(n => n[1].class !== 'wm-shadow')
  tagged.splice(at, 0, ...back)
  return [['defs', {}, defs], ...tagged]
}
