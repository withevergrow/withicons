// forge/hand/luxe/dices.mjs — two clearly separate dice: a tilted sapphire die behind with three engraved pips and an ivory enamel die in front with five (the generated pair merged into a puzzle piece).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a fill is a path string or a ready region set (rings of points)
function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(x => x.pts)) }
  })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['dices'] = { cut: 0.8 }
TUNE['dices:front'] = { tone: { c1: '#F1F3FA', c3: '#8D97BC', edge: '#FFFFFF' }, cut: 0.8 }

const pip = (x, y, r = 0.85) => `M${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} Z`
const BACK = 'M12.42 3.35 L20.15 5.42 L18.08 13.15 L10.35 11.08 Z'
const FRONT = 'M3 10.75 H12.75 V20.5 H3 Z'
const B = { paths: [{ d: BACK, plate: 'K' }], fills: [BACK], cutouts: [pip(13.84, 5.8, 0.95), pip(15.25, 8.25, 0.95), pip(16.66, 10.7, 0.95)] }
const F = {
  paths: [{ d: FRONT, plate: 'K' }],
  fills: [FRONT],
  cutouts: [pip(5.5, 13.25, 1), pip(10.25, 13.25, 1), pip(7.88, 15.63, 1), pip(5.5, 18, 1), pip(10.25, 18, 1)],
}

export default function render(icon) {
  return [...build(prep(icon.name, B)), ...build(prep(icon.name + ':front', F))]
}
