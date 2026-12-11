// forge/hand/clay/crutch.mjs — a teal clay underarm crutch leaning to the right (the crutch emoji's pose): a padded
// top bar, two rails that run down and merge into one shaft, an orange hand grip run across the open frame and a rubber
// tip at the foot. The generated crutch stood bolt upright with rails fused round a small slot, so it read as a hook or
// a key; leant over with a wide open frame it reads as a crutch. (A forearm crutch's cuff turned into a wrench jaw or a
// letter f at clay's tube weight, so the underarm form is used.) Same model
// and light as the generator (_clay-core.mjs).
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

// natural fallbacks: the house medical teal (as syringe and stethoscope), orange grip and tip
const FB = { c1: '#2CCDB6', tint: '#D0F7F0', shadow: '#09474E', c2: '#FFB257', c3: '#E0782A' }
// drawn upright about (12, 12), then leant 24 degrees to the right like a crutch propped against a wall
const T = 24 * Math.PI / 180, CO = Math.cos(T), SI = Math.sin(T)
const rot = ([x, y]) => [r2(12 + (x - 12) * CO - (y - 12) * SI), r2(12 + (x - 12) * SI + (y - 12) * CO)]
const poly = (pts, close) => 'M' + pts.map(p => rot(p).join(' ')).join('L') + (close ? 'Z' : '')
// two rails that run down from the pad and meet in one shaft (curve sampled so it rotates exactly)
const rail = side => {
  const pts = [[12 + side * 3.5, 2.4], [12 + side * 3.5, 10.4]]
  for (let i = 1; i <= 6; i++) { const t = i / 6, u = 1 - t; pts.push([12 + side * (u * u * u * 3.5 + 3 * u * u * t * 3.5 + 3 * u * t * t * 1.2), u * u * u * 10.4 + 3 * u * u * t * 12.6 + 3 * u * t * t * 13.8 + t * t * t * 15.2]) }
  return pts
}
const RAILS = poly(rail(-1)) + poly(rail(1)) + poly([[12, 15.2], [12, 19.8]])
// the underarm pad on top, the hand grip between the rails, the rubber tip at the foot
const PAD = poly([[8.2, 1.6], [15.8, 1.6], [15.8, 2.2], [8.2, 2.2]], true)
const GRIP = poly([[7.4, 9.4], [16.6, 9.4]])
const TIP = poly([[11, 20.6], [13, 20.6], [13, 21.8], [11, 21.8]], true)

export default function render(icon) {
  const name = (icon && icon.name) || 'crutch'
  const nodes = build(skeleton(name, [
    { d: RAILS, plate: 'K' },
    { d: PAD, plate: 'K', fill: true },
    { d: GRIP, plate: 'A' },
    { d: TIP, plate: 'A', fill: true },
  ]))
  return nodes ? nodes.map(n => recolor(n, FB)) : nodes
}
