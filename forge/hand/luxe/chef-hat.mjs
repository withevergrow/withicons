// forge/hand/luxe/chef-hat.mjs — a puffy sapphire toque with three round lobes and engraved pleats on a straight polished gold band (the generated hat read as a mushroom cloud with a smile).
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

TUNE['chef-hat'] = { tone: { c1: '#F1F3FA', c3: '#8D97BC', edge: '#FFFFFF' }, cut: 1.05 }

const HAT = 'M7.25 16.75 V13.74 A3.5 3.5 0 0 1 7.81 6.76 A4.25 4.25 0 0 1 16.19 6.76 A3.5 3.5 0 0 1 16.75 13.74 V16.75 Z'
const BAND = 'M6.75 17.5 H17.25 V19.75 A1.25 1.25 0 0 1 16 21 H8 A1.25 1.25 0 0 1 6.75 19.75 Z'
const G = {
  paths: [{ d: HAT, plate: 'K' }, { d: BAND, plate: 'A' }],
  fills: [HAT, BAND],
  cutouts: ['M9.75 15.75 V12.75', 'M14.25 15.75 V12.75', 'M12 15.75 V11.75'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
