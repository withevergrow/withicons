// forge/hand/luxe/pichkari.mjs — a Holi pichkari pump aimed up-right: a sapphire barrel with gold bands, a gold nozzle, a gold plunger rod with its T handle, and a ruby spray of colour fanning from the nozzle (the generated tube read as a syringe).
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

TUNE['pichkari'] = { wk: 0.6, wa: 1.3, ws: 1.8, cut: 0.75 }

// drawn level about (12, 12), then aimed 30 degrees up (baked)
const A = -30 * Math.PI / 180, cs = Math.cos(A), sn = Math.sin(A)
const r2 = v => +v.toFixed(2)
const rot = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => {
  const dx = +x - 12.5, dy = +y - 11
  return `${r2(12 + dx * cs - dy * sn)} ${r2(13 + dx * sn + dy * cs)}`
})
const BARREL = rot('M6.5 8 L15.5 8 L15.5 14 L6.5 14 Z')
const NOZZLE = rot('M15.5 9.25 L19 10.25 L19 11.75 L15.5 12.75 Z')
const HANDLE = rot('M2.5 7.5 L4 7.5 L4 14.5 L2.5 14.5 Z')
const G = {
  paths: [
    { d: BARREL, plate: 'K' },
    { d: NOZZLE, plate: 'A' }, { d: HANDLE, plate: 'A' },
    { d: rot('M3.5 11 L6.5 11'), plate: 'A' },
    // the spray of colour
    { d: rot('M20.5 9 L22.25 6.25 M21 11 L24 11 M20.5 13 L22.25 15.75'), plate: 'S' },
  ],
  fills: [BARREL, NOZZLE, HANDLE],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
