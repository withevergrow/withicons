// forge/hand/luxe/mehndi-hand.mjs — an open palm in warm henna-tan enamel with five clearly parted fingers, a polished gold henna mandala at the palm centre and gold henna bands across the fingers (the generated hand was lumpy with merged fingers).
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

TUNE['mehndi-hand'] = { tone: { c1: '#B8673E', c3: '#5E2A12', shadow: '#2A1006', edge: '#FFD2B0' }, wk: 0.4, wa: 0.9, cut: 0.7, aFront: true }

const cap = (x0, x1, t, b) => { const r = (x1 - x0) / 2; return `M${x0} ${b} V${t + r} A${r} ${r} 0 0 1 ${x1} ${t + r} V${b} Z` }
const PALM = 'M6 11 H18 V15.5 C18 18.25 16.25 19.75 14.5 20 V22.5 H9.5 V20 C7.5 19.5 6 18 6 15.75 Z'
const F1 = cap(6, 8.5, 4.5, 12), F2 = cap(9.25, 11.75, 2, 12), F3 = cap(12.5, 15, 3, 12), F4 = cap(15.75, 18, 6, 12)
const THUMB = 'M8 13.5 L4.6 9.6 A1.3 1.3 0 0 0 2.5 11.1 L6 17 Z'
const RING = 'M14.5 15.5 A2.5 2.5 0 1 0 9.5 15.5 A2.5 2.5 0 1 0 14.5 15.5 Z'
const DOT = 'M12.9 15.5 A0.9 0.9 0 1 0 11.1 15.5 A0.9 0.9 0 1 0 12.9 15.5 Z'
const G = {
  paths: [
    { d: PALM, plate: 'K' }, { d: F1, plate: 'K' }, { d: F2, plate: 'K' }, { d: F3, plate: 'K' }, { d: F4, plate: 'K' }, { d: THUMB, plate: 'K' },
    // the gold henna mandala: a ring round a bead, four petals, and a fine band at each fingertip
    { d: RING, plate: 'A' }, { d: DOT, plate: 'A' },
    { d: 'M7.25 7 H7.25 M10.5 4.5 H10.5 M13.75 5.5 H13.75 M16.9 8.25 H16.9', plate: 'A' },
  ],
  fills: [PALM, F1, F2, F3, F4, THUMB, DOT],
  cutouts: ['M8.875 4.5 V11.25', 'M12.125 3 V11.25', 'M15.375 5.25 V11.25'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
