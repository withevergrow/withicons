// forge/hand/luxe/elephant.mjs — a side-view sapphire enamel elephant: domed head, a big round ear laid over the shoulder, trunk curling down with a polished gold tusk, four legs with a belly gap and a small tail (the generated one read as an arch).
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

TUNE['elephant'] = { wk: 2.3, wa: 1.5, aFront: true }
TUNE['elephant:ear'] = { cut: 0.9 }

const BODY = 'M9 5.75 C11 5 14 5 17 5.75 C20 6.5 21.5 8.5 21.5 11.5 V14.5 C21.5 15.5 21 16 20 16 H8 C7.25 16 6.75 15.5 6.75 14.75 V14 C4.5 13.75 3 12 3 9.75 C3 7 5.5 5.25 9 5.75 Z'
const EAR = 'M12.75 6.25 C15.25 6.25 16.75 8.25 16.75 10.5 C16.75 13 15 14.75 12.5 14.75 C10.75 14.75 9.5 13.5 9.5 11.5 V9.25 C9.5 7.5 10.75 6.25 12.75 6.25 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' }, { d: 'M8 15 V19.75 M11.75 15 V19.75 M16.25 15 V19.75 M20 15 V19.75', plate: 'K' },
    { d: 'M4.25 12 C4 14.5 4 16.5 4.25 18.25 C4.4 19.5 3.25 20 2.5 19', plate: 'K' },
    { d: 'M21.25 9.75 C22.25 10.75 22.5 12.25 22.25 13.5', plate: 'K' },
    { d: 'M6 13.5 C6.25 15 7.25 15.75 8.5 15.5', plate: 'A' },
  ],
  fills: [BODY],
  cutouts: ['M6.6 9 A0.6 0.6 0 1 1 5.4 9 A0.6 0.6 0 1 1 6.6 9 Z'],
}
const E = { paths: [{ d: EAR, plate: 'K' }], fills: [EAR], cutouts: ['M12.5 8.5 C14.25 8.75 14.75 10.25 14.5 11.5'] }

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':ear', E))]
}
