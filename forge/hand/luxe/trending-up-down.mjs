// forge/hand/luxe/trending-up-down.mjs — two crossing trend arrows: a sapphire one climbing to the upper right and a gold one falling to the lower right, broken around the crossing so each reads on its own (the generated zigzags tangled into an X).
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
// every node of one build moves as one motion part (its cast shadow stays a shadow)
const retag = (nodes, c) => nodes.map(([t, a, k]) => [t, { ...a, class: a.class === 'wm-shadow' ? 'wm-shadow' : c }, ...(k ? [k] : [])])

TUNE['trending-up-down'] = { wk: 2.25, wa: 2.25 }

const G = {
  paths: [
    { d: 'M3.5 19.5 L19.5 3.5 M13.5 3.5 H19.5 V9.5', plate: 'K' },
    { d: 'M3.5 4.5 L9 10 M14 15 L19.5 20.5 M19.5 14.5 V20.5 H13.5', plate: 'A' },
  ],
  fills: [],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
