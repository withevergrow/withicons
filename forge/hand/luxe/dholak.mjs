// forge/hand/luxe/dholak.mjs — a clear sapphire barrel drum lying on its side, its near head a cream skin, two gold hoops and one simple gold zigzag of lacing (the generated cross-lacing hid the body).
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

TUNE['dholak'] = { wk: 0.6, wa: 0.95, cut: 0.8, aFront: true }
// the near head is a stretched cream skin (still the c1 / c3 / edge role variables)
TUNE['dholak:head'] = { tone: { c1: '#F1E4C6', c3: '#A08A5E', shadow: '#3A3324', edge: '#FFFFFF' }, wk: 0.6 }

const BODY = 'M5 6.5 C9.5 5.5 14.5 5.5 19 6.5 A2.25 5.5 0 0 1 19 17.5 C14.5 18.5 9.5 18.5 5 17.5 A2.25 5.5 0 0 1 5 6.5 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    // two gold hoops and one simple zigzag of lacing between them
    { d: 'M8.5 6.25 C9.25 9.5 9.25 14.5 8.5 17.75 M16.75 6 C17.5 9.5 17.5 14.5 16.75 18', plate: 'A' },
    { d: 'M9 7.5 L11 16.5 L12.75 7.5 L14.5 16.5 L16.25 7.5', plate: 'A' },
  ],
  fills: [BODY],
  cutouts: ['M19 7.5 A1.5 4.5 0 0 1 19 16.5'],
}
const HEAD = 'M7 12 A2 5.25 0 1 0 3 12 A2 5.25 0 1 0 7 12 Z'
const H = { paths: [{ d: HEAD, plate: 'K' }], fills: [HEAD], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':head', H))]
}
