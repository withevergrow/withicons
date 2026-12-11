// forge/hand/luxe/banana.mjs — a curved golden-yellow enamel banana with an engraved ridge, a polished gold stem and a dark tip
// (the generated crescent read as a smile or a boat).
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

// banana-yellow enamel (still the c1 / c3 / edge role variables)
TUNE['banana'] = { tone: { c1: '#F2C531', c3: '#9C6E0C', shadow: '#3A2604', edge: '#FFF4B8' }, cut: 0.7, wa: 1.7 }

const FRUIT = 'M16.75 6.25 C18.5 6.25 20 7.5 20 10.5 C20 16 15.25 20.25 9 20.25 C6.5 20.25 4.5 19.5 3.5 18.25 C3.1 17.75 3.5 17 4.25 17 C10.5 16.75 15 13.25 15.25 7.75 C15.3 6.9 15.9 6.25 16.75 6.25 Z'
const G = {
  paths: [{ d: FRUIT, plate: 'K' }, { d: 'M17.25 6.75 L18 3.25', plate: 'A' }],
  fills: [FRUIT],
  cutouts: ['M17.75 9.5 C17.75 14.25 14 17.75 8.5 18.5', 'M5 17.5 A0.9 0.9 0 1 1 4.99 17.5 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
