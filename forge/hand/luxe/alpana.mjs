// forge/hand/luxe/alpana.mjs — a round sapphire alpana medallion: a gold eight-petal lotus around a gold centre stud, inside a
// ring of twelve gold dots (the generated drawing was a cluster of loops and dots that read as a berry).
// Built with the Luxe recipe (_luxe-core build): the navy floor is one enamel piece, the motifs polished gold pieces set on it (the twinkle part).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// the gold motifs are their own fills: a hairline outline keeps petals and dots apart
TUNE['alpana-gold'] = { wa: 0.3 }

const r2 = v => +v.toFixed(2)
const circ = (cx, cy, r) => `M${r2(cx + r)} ${r2(cy)} A${r} ${r} 0 1 1 ${r2(cx - r)} ${r2(cy)} A${r} ${r} 0 1 1 ${r2(cx + r)} ${r2(cy)} Z`
const DISC = circ(12, 12, 9.75)
const CORE = circ(12, 12, 1.5)
// one petal pointing up (base r 2.9, widest at r 4.6, tip r 6.6), turned to each of eight directions
const rot = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a), dx = x - 12, dy = y - 12; return [r2(12 + dx * c - dy * s), r2(12 + dx * s + dy * c)] }
const petal = a => {
  const P = (x, y) => rot(x, y, a).join(' ')
  return `M${P(12, 9.1)} C${P(10.9, 8.6)} ${P(10.65, 7.1)} ${P(12, 5.4)} C${P(13.35, 7.1)} ${P(13.1, 8.6)} ${P(12, 9.1)} Z`
}
const PETALS = Array.from({ length: 8 }, (_, k) => petal(k * Math.PI / 4))
const DOTS = Array.from({ length: 12 }, (_, k) => { const a = (k * 30 + 15) * Math.PI / 180; return circ(12 + 7.8 * Math.cos(a), 12 + 7.8 * Math.sin(a), 0.75) })
const FLOOR = { paths: [{ d: DISC, plate: 'K' }], fills: [DISC], cutouts: [] }
const GOLD = { paths: [CORE, ...PETALS, ...DOTS].map(d => ({ d, plate: 'A' })), fills: [CORE, ...PETALS, ...DOTS], cutouts: [] }

function prep(G, name) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

export default function render(icon) {
  // the navy floor, then the gold motifs set proud on it as their own pieces (no second cast shadow)
  const floor = build(prep(FLOOR, icon.name)).map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const gold = build(prep(GOLD, 'alpana-gold')).filter(([, a]) => a.class !== 'wm-shadow')
  return [...floor, ...gold]
}
