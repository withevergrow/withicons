// forge/hand/clay/person-dancing.mjs — a chunky violet clay dancer mid-move: a big round head, a thick leaning torso, one
// arm flung up overhead and the other out to the side, one leg planted and the other kicked out bent at the knee. The
// generated figure was a spindly stick man with a tiny head; here every limb is a plump capsule (a filled bar under the
// house tube) so it sits next to person-cycling at the same weight. Same model and light as the generator (_clay-core.mjs).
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
// a limb: a bar of half-width h along a-b (the house tube rounds its ends and joints)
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

const HEAD = disc(11.4, 3.2, 1.95)
const NECK = [12.5, 9.9], HIP = [11.6, 14.2]

export default function render(icon) {
  const name = (icon && icon.name) || 'person-dancing'
  return build(skeleton(name, [
    { d: HEAD, fill: true },
    { d: taper(NECK, HIP, 0.35, 0.75), fill: true },
    ...limb([[13.2, 10.2], [16.6, 7.8], [18.6, 3.8]], 0.3, 'A'),    // arm flung up overhead
    ...limb([[11.6, 10.4], [7.8, 11.4], [5.4, 14]], 0.3, 'A'),      // arm out to the side, bent down
    ...limb([HIP, [10.6, 17.8], [10.2, 21.2]], 0.4),                   // planted leg
    ...limb([HIP, [16, 14.8], [16.6, 19.2]], 0.4),                // kicked leg, bent at the knee
  ]))
}
