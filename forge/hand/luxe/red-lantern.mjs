// forge/hand/luxe/red-lantern.mjs — a round ruby Chinese lantern with polished gold top and bottom caps, gold ribs curving over its body, a gold hanging loop and a gold tassel (the generated rib-only ball read as a balloon or an egg).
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

TUNE['red-lantern'] = { tone: { c1: '#C8203A', c3: '#6E0F1E', shadow: '#2A0610', edge: '#FFC4CC' }, wk: 0.6, wa: 0.8, aFront: true }

const BODY = 'M12 5.5 C17.5 5.5 20.5 8.5 20.5 12 C20.5 15.5 17.5 18.5 12 18.5 C6.5 18.5 3.5 15.5 3.5 12 C3.5 8.5 6.5 5.5 12 5.5 Z'
const TOP = 'M7.75 3.75 H16.25 V6.25 H7.75 Z'
const BOT = 'M8.25 17.75 H15.75 V20 H8.25 Z'
const TAS = 'M11 20.25 H13 L13.75 23 H10.25 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: TOP, plate: 'A' }, { d: BOT, plate: 'A' }, { d: TAS, plate: 'A' },
    { d: 'M12 1.25 V4', plate: 'A' },
    // ribs
    { d: 'M10.5 6.25 C9.5 9.5 9.5 14.5 10.5 17.75 M13.5 6.25 C14.5 9.5 14.5 14.5 13.5 17.75 M8 7 C5.75 9.75 5.75 14.25 8 17 M16 7 C18.25 9.75 18.25 14.25 16 17', plate: 'A' },
  ],
  fills: [BODY, TOP, BOT, TAS],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
