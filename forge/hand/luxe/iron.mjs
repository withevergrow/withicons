// forge/hand/luxe/iron.mjs — a clothes iron in profile: a sapphire body with its pointed nose, an arched handle with a clear gap, a small dial and a polished gold soleplate (the generated wedge read as a shoe).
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

TUNE['iron'] = { wk: 2, wa: 1.6, cut: 0.8, aFront: true }

const BODY = 'M2.5 17 C3.25 13 6.75 10.75 11 10.75 H19.5 A1.5 1.5 0 0 1 21 12.25 V17 Z'
const SOLE = 'M2.5 17.25 H21 V18.5 A1 1 0 0 1 20 19.5 H3.25 A1 1 0 0 1 2.25 18.25 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M9.5 10.75 C9.5 7.5 10.75 5.75 13 5.75 H18.25 A1.5 1.5 0 0 1 19.75 7.25 V10.75', plate: 'K' },
    { d: SOLE, plate: 'A' },
  ],
  fills: [BODY, SOLE],
  cutouts: ['M17.75 14 A1.25 1.25 0 1 1 15.25 14 A1.25 1.25 0 1 1 17.75 14 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
