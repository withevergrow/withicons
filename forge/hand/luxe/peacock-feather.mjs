// forge/hand/luxe/peacock-feather.mjs — a tall peacock feather leaning right: a sapphire vane with a bold gold-ringed eye and a ruby centre, gold barbs fanning off both sides of a gold quill (the generated small eye on a thin stem read as a key).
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

TUNE['peacock-feather'] = { wk: 0.6, wa: 0.95, ws: 1.4, aFront: true }

// drawn upright about (12, 12), then leaned 40 degrees clockwise (baked)
const A = 40 * Math.PI / 180, cs = Math.cos(A), sn = Math.sin(A)
const r2 = v => +v.toFixed(2)
const rot = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => {
  const dx = +x - 12, dy = +y - 12
  return `${r2(12 + dx * cs - dy * sn)} ${r2(12 + dx * sn + dy * cs)}`
})
const circ = (x, y, r) => { const [cx, cy] = rot(`${x} ${y}`).split(' ').map(Number); return `M${r2(cx + r)} ${cy} A${r} ${r} 0 1 0 ${r2(cx - r)} ${cy} A${r} ${r} 0 1 0 ${r2(cx + r)} ${cy} Z` }
const VANE = rot('M12 1.25 C16.75 1.25 18.25 5.25 17.75 8.75 C17.25 12.5 14.5 15.75 12 18.5 C9.5 15.75 6.75 12.5 6.25 8.75 C5.75 5.25 7.25 1.25 12 1.25 Z')
const EYE = circ(12, 6.75, 3), GEM = circ(12, 6.75, 1.3)
const G = {
  paths: [
    { d: VANE, plate: 'K' },
    { d: EYE, plate: 'A' },
    { d: rot('M12 10.5 L12 22.5'), plate: 'A' },
    // barbs on both sides of the quill
    { d: rot('M12 11.75 L9 9.75 M12 11.75 L15 9.75 M12 14.25 L9.75 12.5 M12 14.25 L14.25 12.5 M12 18.25 L9.25 15.75 M12 18.25 L14.75 15.75 M12 20.5 L10.5 18.75 M12 20.5 L13.5 18.75'), plate: 'A' },
    { d: GEM, plate: 'S' },
  ],
  fills: [VANE, GEM],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
