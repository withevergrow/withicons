// forge/hand/luxe/snail.mjs — a sapphire enamel snail: a long foot tapering to a point, a raised head with two eye stalks, and a round shell sitting clear of the body with a polished gold spiral (the generated shell and body fused into a lumpy slab).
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

TUNE['snail'] = { wa: 1.3, aFront: true }
TUNE['snail:shell'] = { wa: 1.4, aFront: true }

const FOOT = 'M1.5 19.75 C3 18.5 5 18 7.5 18 H15 C16 18 16.5 17.25 16.75 16 L17.5 11 C17.75 9.5 18.5 8.75 19.5 8.75 C20.75 8.75 21.5 9.75 21.25 11.25 L20.75 16.5 C20.5 19 19 20.25 16.5 20.25 H2 C1.6 20.25 1.3 20 1.5 19.75 Z'
const SHELL = 'M15.25 11.25 A6.25 6.25 0 1 1 2.75 11.25 A6.25 6.25 0 1 1 15.25 11.25 Z'
const G = {
  paths: [{ d: FOOT, plate: 'K' }, { d: 'M18.75 9.25 L17.5 4.25 M20.5 9.25 L22 4.5', plate: 'K' }],
  fills: [FOOT],
  cutouts: ['M20.15 11.75 A0.55 0.55 0 1 1 19.05 11.75 A0.55 0.55 0 1 1 20.15 11.75 Z'],
}
const S = {
  paths: [{ d: SHELL, plate: 'K' }, { d: 'M9.5 11.5 C9.5 10.5 8 10.5 8 11.75 C8 13.25 10.75 13.25 10.75 11.25 C10.75 8.75 6.75 8.75 6.5 11.5 C6.25 14.5 9.25 15.75 11.5 14.75 C13.25 14 13.75 12 13.25 10', plate: 'A' }],
  fills: [SHELL],
  cutouts: [],
}

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':shell', S))]
}
