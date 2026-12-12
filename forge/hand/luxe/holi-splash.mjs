// forge/hand/luxe/holi-splash.mjs — a magenta enamel colour burst: a round core throwing eight tapered drips that end in droplets,
// with gold and teal-jewel specks of different sizes flying around it (the generated splat read as a stain).
import { parsePath, circle, polyD } from '../../kernel/geom.mjs'
import { setOf, unionSets, normalize } from '../../kernel/bool.mjs'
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

TUNE['holi-splash'] = { tone: { c1: '#D02A7E', c3: '#6E0C40', shadow: '#22030F', edge: '#FFB6DC', c2: '#14A39A' }, wk: 0.4, wa: 0.6, ws: 0.6 }

const C = [12, 12], R0 = 4.6
// spokes: [angle (deg), reach, droplet radius]
const SPOKES = [[-92, 8.4, 1.35], [-40, 6.9, 1.1], [4, 8.6, 1.3], [50, 6.8, 1.05], [94, 8.3, 1.3], [140, 7, 1.1], [182, 8.5, 1.3], [-136, 6.9, 1.05]]
const parts = [normalize(circle(C[0], C[1], R0, 0.15))]
for (const [a, r, dr] of SPOKES) {
  const t = a * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), nx = -uy, ny = ux
  const w0 = 1.9, w1 = 0.55, s0 = R0 - 1, s1 = r - dr * 0.5
  const ring = [
    [C[0] + ux * s0 + nx * w0, C[1] + uy * s0 + ny * w0], [C[0] + ux * s1 + nx * w1, C[1] + uy * s1 + ny * w1],
    [C[0] + ux * s1 - nx * w1, C[1] + uy * s1 - ny * w1], [C[0] + ux * s0 - nx * w0, C[1] + uy * s0 - ny * w0],
  ]
  parts.push(normalize(ring), normalize(circle(C[0] + ux * r, C[1] + uy * r, dr, 0.15)))
}
// a few drops flung clear of the burst, between its arms
for (const [a, r, dr] of [[-66, 9.4, 0.75], [27, 9.2, 0.65], [117, 9.3, 0.7], [-160, 9.2, 0.6]]) {
  const t = a * Math.PI / 180
  parts.push(normalize(circle(C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r, dr, 0.15)))
}
const BURST = unionSets(parts)
const ringD = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const GOLD = [[19.6, 3.4, 0.85], [21.4, 17.6, 0.6], [3.4, 16.2, 0.65]]
const TEAL = [[3.9, 4.4, 1], [18.2, 21, 0.95]]
const G = {
  paths: [
    ...BURST.map(r => ({ d: polyD(r, true), plate: 'K' })),
    ...GOLD.map(([x, y, r]) => ({ d: ringD(x, y, r), plate: 'A' })),
    ...TEAL.map(([x, y, r]) => ({ d: ringD(x, y, r), plate: 'S' })),
  ],
  fills: [BURST, ...GOLD.map(([x, y, r]) => ringD(x, y, r)), ...TEAL.map(([x, y, r]) => ringD(x, y, r))],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
