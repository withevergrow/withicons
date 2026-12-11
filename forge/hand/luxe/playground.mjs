// forge/hand/luxe/playground.mjs — a playground slide built from solid sapphire forms: a platform on two posts with gold ladder rungs, a broad sweeping slide and a gold swing hanging from a frame beside it (the generated thin outlines read as a letter A and a hook).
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

TUNE['playground'] = { wk: 1.7, wa: 1.2, aFront: false }

const DECK = 'M2.5 8 H10.5 V10 H2.5 Z'
const G = {
  paths: [
    { d: DECK, plate: 'K' },
    // ladder posts and the slide chute
    { d: 'M3.5 10 V21 M8.75 10 V21', plate: 'K' },
    { d: 'M10.25 9 C14 9 13.75 20.5 19.5 20.5 H21', plate: 'K' },
    // ladder rungs
    { d: 'M3.5 13 H8.75 M3.5 16 H8.75 M3.5 19 H8.75', plate: 'A' },
    // a pennant roof over the deck
    { d: 'M6.5 8 V3', plate: 'A' },
  ],
  fills: [DECK, 'M6.5 2.5 L10 4 L6.5 5.5 Z'],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
