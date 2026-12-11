// forge/hand/clay/cable-car.mjs — a clay cable car: a violet cabin with two recessed glass windows and a pressed waist
// seam, hanging from an orange grip arm off a diagonal orange cable. The generated cabin hung from a short rod with no
// cable, so it read as a lamp or a box; here the cable runs corner to corner and the hanger clamps onto it. Same model
// and light as the generator (_clay-core.mjs); only the geometry and the window tint are drawn here.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
// recolour the fallbacks of the given roles (palettes still set the roles)
function recolor(n, FB) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-([a-z0-9]+), (#[0-9A-Fa-f]+)\)/g, (m, r, h) => `var(--with-clay-${r}, ${FB[r] || h})`) : a[k]
  return kids ? [tag, b, kids.map(k => recolor(k, FB))] : [tag, b]
}

// the cable is a taut wire, drawn thinner than any clay tube (an orange rope with a lit top edge)
const CABLE = [[1.2, 6.9], [22.8, 2.1]]
// the hanger: up from the roof to a grip clamped on the cable
const HANGER = 'M12 8.4V5.4'
const GRIP = disc(12, 4.5, 0.75)
const CABIN = 'M7.4 8.8H16.6A2.4 2.4 0 0 1 19 11.2V18.2A2.4 2.4 0 0 1 16.6 20.6H7.4A2.4 2.4 0 0 1 5 18.2V11.2A2.4 2.4 0 0 1 7.4 8.8Z'
const WIN = [[6.9, 11.3], [12.7, 17.1]], WY = [10.7, 15.3]

export default function render(icon) {
  const name = (icon && icon.name) || 'cable-car'
  const nodes = build(skeleton(name, [
    { d: HANGER, plate: 'A' },
    { d: GRIP, plate: 'A', fill: true },
    { d: CABIN, plate: 'K', fill: true },
  ], WIN.map(([x0, x1]) => `M${x0} ${WY[0]}H${x1}V${WY[1]}H${x0}Z`)))
  if (!nodes) return nodes
  // the cable goes in behind everything but the ground shadow
  const [a, b] = CABLE.map(p => tf(...p))
  const wire = `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`
  const at = nodes.findIndex(n => n[0] !== 'defs' && !/wm-shadow/.test(n[1].class || ''))
  nodes.splice(at, 0,
    ['path', { d: wire, stroke: 'var(--with-clay-shadow, #24166B)', 'stroke-opacity': 0.35, 'stroke-width': 1.25, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: wire, stroke: 'var(--with-clay-c2, #FFB257)', 'stroke-width': 0.95, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: `M${a[0]} ${r2(a[1] - 0.2)}L${b[0]} ${r2(b[1] - 0.2)}`, stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-opacity': 0.55, 'stroke-width': 0.3, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }])
  // pale glass laid in the window recesses, with a diagonal shine streak
  const P = pts => 'M' + pts.map(p => tf(...p).join(' ')).join('L') + 'Z'
  for (const [x0, x1] of WIN.map(([u, v]) => [u + 0.4, v - 0.4])) {
    const y0 = WY[0] + 0.4, y1 = WY[1] - 0.4
    nodes.push(['path', { d: P([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), fill: 'var(--with-clay-tint, #E3DEFF)', 'fill-opacity': 0.9, class: 'wm-k' }])
    nodes.push(['path', { d: P([[x0 + 1, y0], [x0 + 2.1, y0], [x0, y0 + 2.6], [x0, y0 + 1.4]]), fill: 'var(--with-clay-shine, #FFFFFF)', 'fill-opacity': 0.75, class: 'wm-shine' }])
  }
  return nodes
}
