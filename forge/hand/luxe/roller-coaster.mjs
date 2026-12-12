// forge/hand/luxe/roller-coaster.mjs — a sapphire enamel coaster track over one big hill and a dip, standing on evenly spaced polished gold posts, with a ruby cart riding the crest (the generated track tangled into an M over a fence).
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

TUNE['roller-coaster'] = { wk: 2, wa: 1.3, aFront: false }

const TRACK = 'M1.5 18.5 C4 18.5 5 7 9.5 7 C14 7 14 15.5 17.5 15.5 C19.75 15.5 20.75 12.5 22.5 12.5'
const CART = 'M7 3.25 H12 A0.75 0.75 0 0 1 12.75 4 V5.75 H6.25 V4 A0.75 0.75 0 0 1 7 3.25 Z'
const G = {
  paths: [
    { d: TRACK, plate: 'K' },
    { d: 'M5.5 13.25 V21 M9.5 8 V21 M13.5 12 V21 M17.5 16.5 V21 M21.25 13.25 V21 M1.5 21 H22.5', plate: 'A' },
    { d: CART, plate: 'S' },
  ],
  fills: [CART],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
