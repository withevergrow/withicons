// forge/hand/luxe/boxes.mjs — three separate sapphire enamel cubes stacked two-and-one, each with a polished gold top face
// (the generated wireframe cubes merged into a tangle). The top cube is the hopping part (wm-a).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}
// re-tag a built part's motion classes (the drawing's own plates stay the materials)
const retag = (nodes, map) => nodes.map(([t, a, c]) => [t, { ...a, class: map[a.class || 'wm-k'] || a.class || 'wm-k' }, ...(c ? [c] : [])])

TUNE['boxes'] = { aFront: true, cut: 0.8 }
TUNE['boxes:top'] = TUNE['boxes']

// one iso cube: hexagon outline, gold top rhombus, an engraved front edge
const cube = (x, y, h = 3.9, v = 2.25) => {
  const hex = `M${x} ${y - 2 * v} L${x + h} ${y - v} V${y + v} L${x} ${y + 2 * v} L${x - h} ${y + v} V${y - v} Z`
  // the gold top sits a hair inside the hexagon's rim, so it reads as its own polished plate
  const i = 0.85, top = `M${x} ${y - 2 * v + i * 0.6} L${x + h - i} ${y - v} L${x} ${y - i * 0.6} L${x - h + i} ${y - v} Z`
  return { hex, top, edge: `M${x} ${y + 0.75} V${y + 2 * v - 0.5}` }
}
const L = cube(7.25, 16.25, 3.75), R = cube(16.75, 16.25, 3.75), T = cube(12, 7.5, 3.75)
const part = cs => ({
  paths: cs.flatMap(c => [{ d: c.hex, plate: 'K' }, { d: c.top, plate: 'A' }]),
  fills: cs.flatMap(c => [c.hex, c.top]),
  cutouts: cs.map(c => c.edge),
})

export default function render(icon) {
  const base = retag(build(prep(icon.name, part([L, R]))), { 'wm-a': 'wm-k' })
  const top = retag(build(prep(icon.name + ':top', part([T]))), { 'wm-k': 'wm-a', 'wm-shine': 'wm-a' })
  return [...base, ...top]
}
