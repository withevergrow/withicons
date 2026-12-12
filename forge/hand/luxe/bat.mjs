// forge/hand/luxe/bat.mjs — a sapphire enamel bat with wide scalloped wings, a small eared head and gold finger bones fanning across each wing
// (the earlier drawing had gold wings dwarfing a vase-like body).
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

TUNE['bat'] = { wa: 0.9, aFront: true }

// wings: a leading edge that rises to the wrist and falls to the tip, three deep scallops along the trailing edge
const WL = 'M10.75 10 C9.25 7.5 7.5 5.75 5.75 5.25 C4 4.75 2.25 5 0.75 6 C1.75 8.25 2 10.5 1.75 13 Q3.5 11 5 13.25 Q6.75 11.5 7.75 15 Q9 12.75 10.75 14 Z'
const WR = 'M13.25 10 C14.75 7.5 16.5 5.75 18.25 5.25 C20 4.75 21.75 5 23.25 6 C22.25 8.25 22 10.5 22.25 13 Q20.5 11 19 13.25 Q17.25 11.5 16.25 15 Q15 12.75 13.25 14 Z'
const BODY = 'M9.75 9.5 L9.75 4.5 L11.1 6.25 H12.9 L14.25 4.5 L14.25 9.5 C14.75 10.5 14.6 11.5 14.4 12.5 C14.4 15.5 13.4 18 12 18 C10.6 18 9.6 15.5 9.6 12.5 C9.4 11.5 9.25 10.5 9.75 9.5 Z'
const G = {
  paths: [
    { d: WL, plate: 'K' }, { d: WR, plate: 'K' }, { d: BODY, plate: 'K' },
    // gold finger bones fanning from each wrist to the scallop points
    { d: 'M5.75 6.5 L2.75 11.25 M5.75 6.5 L5 11.5 M6.25 6.75 L7.75 12.75', plate: 'A' },
    { d: 'M18.25 6.5 L21.25 11.25 M18.25 6.5 L19 11.5 M17.75 6.75 L16.25 12.75', plate: 'A' },
  ],
  fills: [WL, WR, BODY],
  cutouts: ['M11.55 8.75 A0.55 0.55 0 1 1 10.45 8.75 A0.55 0.55 0 1 1 11.55 8.75 Z', 'M13.55 8.75 A0.55 0.55 0 1 1 12.45 8.75 A0.55 0.55 0 1 1 13.55 8.75 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
