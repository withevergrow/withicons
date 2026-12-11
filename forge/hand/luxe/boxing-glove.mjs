// forge/hand/luxe/boxing-glove.mjs — a sapphire boxing glove: a rounded fist with an engraved thumb split, a solid gold cuff band and a ruby lace (the generated glove carried a noisy gold squiggle).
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

TUNE['boxing-glove'] = { wk: 0.6, wa: 0.6, ws: 1.6, cut: 0.85, aFront: true }

const FIST = 'M8 14.5 C5 14.5 3.25 13 3.25 10.75 C3.25 9 4.5 7.75 6.5 7.75 C7 4.5 9.5 2.5 13 2.5 C17.25 2.5 20 5.25 20 9.5 V14 C20 15.25 19.25 16.25 18 16.75 H8.5 Z'
const CUFF = 'M8 16.5 H18 A0.75 0.75 0 0 1 18.75 17.25 V20.75 A0.75 0.75 0 0 1 18 21.5 H8 A0.75 0.75 0 0 1 7.25 20.75 V17.25 A0.75 0.75 0 0 1 8 16.5 Z'
const G = {
  paths: [
    { d: FIST, plate: 'K' }, { d: CUFF, plate: 'A' },
  ],
  fills: [FIST, CUFF],
  cutouts: ['M6.25 7.75 C9.25 7.75 10.5 10.25 9.5 13', 'M11.75 17.75 L14.25 20.25 M14.25 17.75 L11.75 20.25'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
