// forge/hand/luxe/octopus.mjs — a sapphire enamel octopus: a round head with two engraved eyes and four plump wavy tentacles of the body's weight, the outer two curling outward, each set with a polished gold suction bead (the generated tentacles were spindly gold drips).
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

TUNE['octopus'] = { wk: 2.5, wa: 1.15, aFront: true }

const HEAD = 'M17.75 8.5 C17.75 11 16 12.5 12 12.5 C8 12.5 6.25 11 6.25 8.5 C6.25 4.75 8.75 2.25 12 2.25 C15.25 2.25 17.75 4.75 17.75 8.5 Z'
const ARM = [
  [[7.75, 10.75], [5.25, 12], [3, 13.75], [2.75, 16.25], [2.5, 18.5], [4.75, 19.25], [5.75, 17.75]],
  [[10.25, 12], [9.75, 14.5], [8.25, 16.25], [7.75, 18.5], [7.4, 20.1], [8.75, 21.25], [10, 20.25]],
]
const mir = a => a.map(([x, y]) => [24 - x, y])
const ARMS = [...ARM, ...ARM.map(mir)]
const f = v => Math.round(v * 100) / 100
const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(k => f(u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])) }
const D = a => `M${a[0].join(' ')} C${a.slice(1, 4).map(p => p.join(' ')).join(' ')} C${a.slice(4).map(p => p.join(' ')).join(' ')}`
// two beads down the middle of each tentacle
const BEADS = ARMS.flatMap(a => [bez(a[0], a[1], a[2], a[3], 0.7)]).map(([x, y]) => `M${x} ${y} L${x} ${y}`).join(' ')
const G = {
  paths: [{ d: HEAD, plate: 'K' }, { d: ARMS.map(D).join(' '), plate: 'K' }, { d: BEADS, plate: 'A' }],
  fills: [HEAD],
  cutouts: ['M10.35 8 A0.85 0.85 0 1 1 8.65 8 A0.85 0.85 0 1 1 10.35 8 Z', 'M15.35 8 A0.85 0.85 0 1 1 13.65 8 A0.85 0.85 0 1 1 15.35 8 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
