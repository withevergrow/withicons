// forge/hand/luxe/chart-scatter.mjs — six distinct sapphire and gold dots rising in a diagonal trend above a polished gold axis
// (the generated berries were muddy, with no clear scatter).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

const dot = (x, y, r = 0.7) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const KD = [[7.25, 16.25], [13.75, 15], [18.5, 11.5]], AD = [[10.5, 12.25], [15, 9.25], [19, 5.25]]
const G = {
  paths: [
    { d: 'M3.5 3.5 V20.5 H20.5', plate: 'A' },
    ...KD.map(([x, y]) => ({ d: dot(x, y), plate: 'K' })),
    ...AD.map(([x, y]) => ({ d: dot(x, y), plate: 'A' })),
  ],
  fills: [...KD, ...AD].map(([x, y]) => dot(x, y)),
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
