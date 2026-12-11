// forge/hand/luxe/rat.mjs — a side-view sapphire enamel rat on the arched egg-body skeleton: pointed snout with a
// polished gold nose, a round enamel ear with a gold inside set off the head by an engraved line, an engraved eye, two
// little legs and a long thin tail hooking down from the rump (the earlier drawing's gold coin ear and stick whiskers
// read as a piggy bank; the generated one as a hat).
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

TUNE['rat'] = { wk: 2, aFront: true, wa: 0.6 }
TUNE['rat:tail'] = { wk: 1.2 }

const BODY = 'M8.75 18 C5.5 18 4 15.75 4 13.25 C4 9.25 7.25 6.5 11.25 6.5 C14.25 6.5 16.25 8 17.75 10 L20.75 13.75 C21.25 14.75 20.75 15.75 19.75 16 L18 16.4 C17.25 17.5 16 18 14.75 18 Z'
const EAR = 'M16.5 5 A2.25 2.25 0 1 1 12 5 A2.25 2.25 0 1 1 16.5 5 Z'
const EAR_IN = 'M14.9 4.85 A0.65 0.65 0 1 1 13.6 4.85 A0.65 0.65 0 1 1 14.9 4.85 Z'
const NOSE = 'M20.95 14.4 A0.4 0.4 0 1 1 20.15 14.4 A0.4 0.4 0 1 1 20.95 14.4 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' }, { d: EAR, plate: 'K' }, { d: 'M11 18 V19.75 M15.5 18 V19.75', plate: 'K' },
    { d: EAR_IN, plate: 'A' }, { d: NOSE, plate: 'A' },
  ],
  fills: [BODY, EAR, EAR_IN, NOSE],
  cutouts: ['M17.55 11.6 A0.75 0.75 0 1 1 16.05 11.6 A0.75 0.75 0 1 1 17.55 11.6 Z', 'M12.5 6.65 C13.4 6.65 14.1 6.85 14.75 7.3'],
}
const TAIL = { paths: [{ d: 'M4.75 15.75 C2.5 16.25 1.75 17.75 2 19.25 C2.25 20.75 4 21.25 6 20.75', plate: 'K' }], fills: [], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name + ':tail', TAIL)), ...build(prep(icon.name, G))]
}
