// forge/hand/luxe/heater.mjs — a wide sapphire panel radiator with engraved fins, a gold top pipe with its valve knob and two feet,
// three ruby heat waves rising above it (the generated four tall bars read as a fence).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a fill is a path string or a ready region set (rings of points)
function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(x => x.pts)) }
  })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['heater'] = { ws: 1.45, wa: 1.6 }

const PANEL = 'M4.5 11 H19.5 A1.5 1.5 0 0 1 21 12.5 V18.25 A1.5 1.5 0 0 1 19.5 19.75 H4.5 A1.5 1.5 0 0 1 3 18.25 V12.5 A1.5 1.5 0 0 1 4.5 11 Z'
const G = {
  paths: [
    { d: PANEL, plate: 'K' },
    { d: 'M5.5 19.75 V21.5 M18.5 19.75 V21.5', plate: 'K' },
    { d: 'M3.75 12 H20.25', plate: 'A' },
    { d: 'M7.5 3 Q6.5 4.5 7.5 6 Q8.5 7.5 7.5 9 M12 3 Q11 4.5 12 6 Q13 7.5 12 9 M16.5 3 Q15.5 4.5 16.5 6 Q17.5 7.5 16.5 9', plate: 'S' },
  ],
  fills: [PANEL],
  cutouts: ['M6 14.25 V18 M9 14.25 V18 M12 14.25 V18 M15 14.25 V18 M18 14.25 V18'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
