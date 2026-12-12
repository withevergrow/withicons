// forge/hand/luxe/dental-chair.mjs — a reclined sapphire dental chair (headrest, back, seat and leg rest on a pedestal) with a gold lamp on a pivoting arm above and a gold spit bowl on its post at the side (the generated blocks read as a recliner or robot arm).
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

TUNE['dental-chair'] = { wk: 2.4, wa: 1.2, aFront: false }
TUNE['dental-chair:bowl'] = { wa: 1.2 }

const LAMP = 'M7.75 6.75 A2.5 1.75 0 0 1 12.75 6.75 Z'
const BOWL = 'M18.5 10.5 H22.5 C22.5 12.25 21.75 13 20.5 13 C19.25 13 18.5 12.25 18.5 10.5 Z'
const G = {
  paths: [
    // headrest, reclined back, seat and leg rest in one sweep, then the pedestal
    { d: 'M3.25 4.75 L4.25 6 M5 8 L8 13.5 H14 L17.5 17.25', plate: 'K' },
    { d: 'M11 14 V20 M7.5 20.5 H21', plate: 'K' },
    // the lamp hangs from a pivot top-right on a jointed arm
    { d: 'M19.5 2.5 H15 L10.25 5.25', plate: 'A' },
    { d: LAMP, plate: 'A' },
  ],
  fills: [LAMP],
  cutouts: [],
}
// the spit bowl on its post: its own gold piece, so it stays put while the lamp arm swings
const S = { paths: [{ d: BOWL, plate: 'A' }, { d: 'M20.5 13 V19.75', plate: 'A' }], fills: [BOWL], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name + ':bowl', S)), ...build(prep(icon.name, G))]
}
