// forge/hand/luxe/dhak.mjs — a sapphire barrel drum with a taut cream near head, gold hoops and a single rope zigzag, and one gold beating stick with a knob tip raised over it (the generated lattice and plume buried the drum).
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

TUNE['dhak'] = { wk: 0.6, wa: 0.95, cut: 0.8, aFront: true }
// the near head is a stretched cream skin (still the c1 / c3 / edge role variables)
TUNE['dhak:head'] = { tone: { c1: '#F1E4C6', c3: '#A08A5E', shadow: '#3A3324', edge: '#FFFFFF' }, wk: 0.6 }

const BODY = 'M6 10.5 C9.75 9.75 14.25 9.75 18 10.5 A2.25 5 0 0 1 18 20.5 C14.25 21.25 9.75 21.25 6 20.5 A2.25 5 0 0 1 6 10.5 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    // two gold hoops and one rope zigzag between them
    { d: 'M9 10.25 C9.75 13.25 9.75 17.75 9 20.75 M16.75 10.25 C17.5 13.25 17.5 17.75 16.75 20.75', plate: 'A' },
    { d: 'M9.5 11.5 L11.5 19.5 L13 11.5 L14.75 19.5 L16.25 11.5', plate: 'A' },
    // the beating stick, raised over the drum, its knob tip about to strike
    { d: 'M19.5 2.75 L12.75 8', plate: 'A' },
    { d: 'M13.25 8.25 A1.25 1.25 0 1 0 10.75 8.25 A1.25 1.25 0 1 0 13.25 8.25 Z', plate: 'A' },
  ],
  fills: [BODY, 'M13.25 8.25 A1.25 1.25 0 1 0 10.75 8.25 A1.25 1.25 0 1 0 13.25 8.25 Z'],
  cutouts: ['M18 11.5 A1.5 4 0 0 1 18 19.5'],
}
const HEAD = 'M8 15.5 A2 4.75 0 1 0 4 15.5 A2 4.75 0 1 0 8 15.5 Z'
const H = { paths: [{ d: HEAD, plate: 'K' }], fills: [HEAD], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':head', H))]
}
