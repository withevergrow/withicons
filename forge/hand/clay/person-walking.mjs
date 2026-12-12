// forge/hand/clay/person-walking.mjs — a chunky violet clay walker in mid-stride: a big round head, a thick upright torso,
// the arms swinging forward and back and the legs spread in a long step. The generated figure had thin stick limbs and a
// tiny head; here every limb is a plump capsule (a filled bar under the house tube) so it matches person-cycling's
// weight. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
function bar([ax, ay], [bx, by], h) {
  const L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L * h, ny = (bx - ax) / L * h
  return `M${r2(ax + nx)} ${r2(ay + ny)}L${r2(bx + nx)} ${r2(by + ny)}L${r2(bx - nx)} ${r2(by - ny)}L${r2(ax - nx)} ${r2(ay - ny)}Z`
}
const limb = (pts, h, plate = 'K') => pts.slice(1).map((p, i) => ({ d: bar(pts[i], p, h), plate, fill: true }))
// the torso: a bar that widens from the shoulders (h0) to the hips (h1)
function taper([ax, ay], [bx, by], h0, h1) {
  const L = Math.hypot(bx - ax, by - ay), ux = -(by - ay) / L, uy = (bx - ax) / L
  return `M${r2(ax + ux * h0)} ${r2(ay + uy * h0)}L${r2(bx + ux * h1)} ${r2(by + uy * h1)}L${r2(bx - ux * h1)} ${r2(by - uy * h1)}L${r2(ax - ux * h0)} ${r2(ay - uy * h0)}Z`
}

const HEAD = disc(13.8, 3.2, 1.95)
const NECK = [13, 9.9], HIP = [12, 14.2]

export default function render(icon) {
  const name = (icon && icon.name) || 'person-walking'
  return build(skeleton(name, [
    { d: HEAD, fill: true },
    { d: taper(NECK, HIP, 0.35, 0.75), fill: true },
    ...limb([[13.6, 10.4], [16.2, 12.6], [18.8, 12.2]], 0.3, 'A'),  // arm swinging forward
    ...limb([[12.2, 10.4], [9.4, 12.2], [7.6, 14.8]], 0.3, 'A'),    // arm swinging back
    ...limb([HIP, [14.6, 17.2], [16.2, 21]], 0.4),                  // front leg
    ...limb([HIP, [10, 17.4], [7, 20.6]], 0.4),                     // back leg
  ]))
}
