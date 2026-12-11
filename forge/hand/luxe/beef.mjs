// forge/hand/luxe/beef.mjs — a ruby enamel T-bone steak with a polished gold bone ring and an engraved marbling line
// (the generated swirl read as a snail shell).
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

// ruby enamel for the meat (still the c1 / c3 / edge role variables)
TUNE['beef'] = { tone: { c1: '#C22A43', c3: '#6E1222', shadow: '#2A0610', edge: '#FFC4CC' }, wa: 1.6 }

const STEAK = 'M3.5 11 C3.5 6.8 7 4 11.75 4 C16.75 4 20.5 7.25 20.5 11.75 C20.5 16.75 16.5 20 11.75 20 C9.5 20 8.25 18.75 7.25 17.25 C6.25 15.75 3.5 15 3.5 11 Z'
const BONE = 'M10.5 9.25 A2 2 0 1 1 6.5 9.25 A2 2 0 1 1 10.5 9.25 Z'
const G = {
  paths: [{ d: STEAK, plate: 'K' }, { d: BONE, plate: 'A' }],
  fills: [STEAK],
  cutouts: ['M10.5 16.25 C12.75 15.5 13.5 13.25 15.75 12.75 C16.75 12.5 17.5 11.75 17.75 10.75', 'M13.25 7.25 C14.5 7.5 15.5 8.25 16 9.25'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
