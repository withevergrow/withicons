// forge/hand/liquid/hand-grab.mjs — a gripping fist head-on: four curled fingers parted by clear grooves over a palm, and a violet glass thumb wrapped across their front.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// a prepared skeleton for the liquid glass model: [d, plate] centrelines, fill masses, cut-through cutouts
function glass(name, paths, fills = [], cutouts = []) {
  const ps = paths.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  return {
    name, paths: ps,
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fills: fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } }),
    cutouts: cutouts.map(d => ({ d, subs: parsePath(d) })),
  }
}
const circ = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const PALM = 'M5 12 H17.25 V15.5 A3.5 3.5 0 0 1 13.75 19 H8.5 A3.5 3.5 0 0 1 5 15.5 Z'
// four curled fingers: round knuckle pads in a row, the pinky a little lower
const FINGERS = [circ(5.5, 10.25, 0.85), circ(9.25, 9.5, 0.85), circ(13, 9.5, 0.85), circ(16.75, 10.25, 0.85)]
export default function render(icon) {
  return build(glass((icon && icon.name) || 'hand-grab', [
    ...FINGERS.map(d => [d, 'K']), [PALM, 'K'],
    ['M3.75 15 H11.5', 'A'],
  ], [PALM, ...FINGERS], ['M7.4 7 V12 M11.15 6.5 V12 M14.9 7 V12'])) || []
}
