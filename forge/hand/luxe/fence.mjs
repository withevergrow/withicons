// forge/hand/luxe/fence.mjs — four separate pointed sapphire pickets with two thin polished gold rails running behind them (the generated pickets fused with thick bars into a grille).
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

TUNE['fence'] = { wk: 0.5, wa: 1.35, aFront: false }

const pk = x => `M${x} 20.5 V8 L${x + 1.5} 4.5 L${x + 3} 8 V20.5 Z`
const PK = [3, 8, 13, 18].map(pk)
const G = {
  paths: [...PK.map(d => ({ d, plate: 'K' })), { d: 'M1.5 10.5 H22.5 M1.5 16.5 H22.5', plate: 'A' }],
  fills: PK,
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
