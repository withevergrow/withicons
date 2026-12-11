// forge/hand/luxe/chart-network.mjs — four sapphire enamel nodes joined by clean enamel links above a polished gold axis
// (the generated tangle was unreadable at 24px).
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

TUNE['chart-network'] = { wk: 1.3 }

const node = (x, y, r = 1.4) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const N = [[8.25, 15.25], [11.5, 8], [16, 13.25], [19, 5.5]]
const G = {
  paths: [
    { d: 'M3.5 3.5 V20.5 H20.5', plate: 'A' },
    { d: 'M8.25 15.25 L11.5 8 L16 13.25 L19 5.5 M8.25 15.25 L16 13.25', plate: 'K' },
    ...N.map(([x, y]) => ({ d: node(x, y), plate: 'K' })),
  ],
  fills: N.map(([x, y]) => node(x, y)),
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
