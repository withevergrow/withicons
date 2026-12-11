// forge/hand/luxe/bed-double.mjs — a sapphire enamel double bed seen from its foot: a tall headboard, two polished gold pillows side by side, a deep mattress with an engraved blanket fold and two short legs (the generated bed read as a sofa or console).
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

TUNE['bed-double'] = { aFront: true, cut: 0.9 }

const HB = 'M5 3.5 H19 A2 2 0 0 1 21 5.5 V12 H3 V5.5 A2 2 0 0 1 5 3.5 Z'
const MAT = 'M3 11.5 H21 A1.5 1.5 0 0 1 22.5 13 V18 H1.5 V13 A1.5 1.5 0 0 1 3 11.5 Z'
const PL = 'M6.25 7.25 H9.25 A1.25 1.25 0 0 1 10.5 8.5 V9.75 A1.25 1.25 0 0 1 9.25 11 H6.25 A1.25 1.25 0 0 1 5 9.75 V8.5 A1.25 1.25 0 0 1 6.25 7.25 Z'
const PR = 'M14.75 7.25 H17.75 A1.25 1.25 0 0 1 19 8.5 V9.75 A1.25 1.25 0 0 1 17.75 11 H14.75 A1.25 1.25 0 0 1 13.5 9.75 V8.5 A1.25 1.25 0 0 1 14.75 7.25 Z'
const G = {
  paths: [{ d: HB, plate: 'K' }, { d: MAT, plate: 'K' }, { d: 'M3 18 V20.5 M21 18 V20.5', plate: 'K' }, { d: PL, plate: 'A' }, { d: PR, plate: 'A' }],
  fills: [HB, MAT, PL, PR],
  cutouts: ['M1.5 14.25 H22.5'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
