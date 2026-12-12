// forge/hand/luxe/mithai-box.mjs — an open sapphire sweet box with its lid tipped back and tied with a gold ribbon, four gold sweets (two round laddoos, two diamond katli) sitting in it (the generated box with gold lumps read as a chest or a cake).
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

TUNE['mithai-box'] = { wk: 0.6, wa: 1.0, cut: 0.8, aFront: true }
TUNE['mithai-box:sweets'] = { wk: 0.6, wa: 0.8, noShadow: true }

const BOX = 'M3 12.75 H21 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 Z'
const LID = 'M4.5 7.25 L5.75 2.25 H18.25 L19.5 7.25 Z'
// the lid tipped back, tied with a gold ribbon and its bow
const L = {
  paths: [{ d: LID, plate: 'K' }, { d: 'M12 2.5 V7', plate: 'A' }, { d: 'M12 4.75 L9.75 3.5 V6 Z M12 4.75 L14.25 3.5 V6 Z', plate: 'A' }],
  fills: [LID, 'M12 4.75 L9.75 3.5 V6 Z', 'M12 4.75 L14.25 3.5 V6 Z'], cutouts: [],
}
// four sweets standing in the box: two round laddoos and two diamond katli
const c = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} Z`
const SW = [c(5.75, 10.5, 1.85), 'M10 8.5 L11.75 10.75 L10 13 L8.25 10.75 Z', 'M14 8.5 L15.75 10.75 L14 13 L12.25 10.75 Z', c(18.25, 10.5, 1.85)]
const S = { paths: SW.map(d => ({ d, plate: 'A' })), fills: SW, cutouts: [] }
const B = { paths: [{ d: BOX, plate: 'K' }, { d: 'M3.5 16.5 H20.5', plate: 'A' }], fills: [BOX], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name, L)), ...build(prep(icon.name + ':sweets', S)), ...build(prep(icon.name, B))]
}
