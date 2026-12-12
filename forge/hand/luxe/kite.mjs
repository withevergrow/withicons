// forge/hand/luxe/kite.mjs — a fighter kite: a sapphire diamond with two polished gold panels, a curved ruby string trailing from its
// tail with two little ruby bows (the generated gold cross and triangle read as a sign or a compass).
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

TUNE['kite'] = { ws: 1.2, wk: 1.4, wa: 0.5, aFront: true }

const KITE = 'M12 1.75 L19.75 8.75 L12 16.5 L4.25 8.75 Z'
const UL = 'M11.4 3.2 L5.9 8.2 H11.4 Z'
const LR = 'M12.6 9.3 H18.1 L12.6 14.9 Z'
const BOW1 = 'M11.9 19.25 L9.5 18 V20.5 Z M12.6 19.25 L15 18 V20.5 Z'
const G = {
  paths: [
    { d: KITE, plate: 'K' },
    { d: UL, plate: 'A' }, { d: LR, plate: 'A' },
    { d: 'M12 16.5 C13.5 17.5 11 18.25 12.25 19.25 C13.25 20 11.5 21 13 22', plate: 'S' },
    { d: BOW1, plate: 'S' },
  ],
  fills: [KITE, UL, LR, BOW1],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
