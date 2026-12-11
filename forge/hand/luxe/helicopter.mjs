// forge/hand/luxe/helicopter.mjs — a rounded sapphire cabin with an engraved bubble window, a tapering tail boom with its fin, a
// polished gold rotor bar on its mast and gold landing skids (the generated one tangled rotor, tail and body).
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

TUNE['helicopter'] = { wa: 1.6 }

const CABIN = 'M15 7.5 C18.5 7.5 21 9.6 21 12.25 C21 14.9 18.9 16.5 15.75 16.5 H13.25 C11.1 16.5 9.75 14.9 9.75 12.5 C9.75 9.6 11.75 7.5 15 7.5 Z'
const BOOM = 'M10.5 10.5 L3.25 11.4 V13.1 L10.5 14.25 Z'
const WIN = 'M16 9.5 C18 9.65 19.3 10.7 19.45 12.25 H16 Z'
const G = {
  paths: [
    { d: CABIN, plate: 'K' }, { d: BOOM, plate: 'K' },
    { d: 'M3.25 7.75 V13.5', plate: 'K' },
    { d: WIN, plate: 'A' },
    { d: 'M5.5 3.5 H22 M15.25 3.5 V7.75', plate: 'A' },
    { d: 'M9 20 H19.75 A1.75 1.75 0 0 0 21.5 18.5 M12.25 16 V20 M18 16 V20', plate: 'A' },
  ],
  fills: [CABIN, BOOM, WIN],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
