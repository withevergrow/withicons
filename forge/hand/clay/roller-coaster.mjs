// forge/hand/clay/roller-coaster.mjs — a clay roller coaster in side view: a violet track that climbs from the left into a
// full loop and levels out, held up by orange posts standing on a ground bar, with a pink candy cart riding up the
// climb. The generated drawing floated a pink blob above wavy pillars that fused with the track, so no ride
// read; here track, posts, ground and cart are each their own clay piece. Same model and light as _clay-core.mjs.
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
// a rounded box of half-size (w, h) about c, turned by deg (corners left square: the tube rounds them)
function cart([cx, cy], deg, w, h) {
  const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  const P = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => [r2(cx + x * c - y * s), r2(cy + x * s + y * c)])
  return 'M' + P.map(p => p.join(' ')).join('L') + 'Z'
}

// the track: a run that climbs from the left into a full loop, then levels out to the right
const TRACK = 'M2.2 16.6C5.6 16.6 8.6 12.6 14.8 12.6H21.8M19.4 8.1A4.5 4.5 0 1 1 10.4 8.1A4.5 4.5 0 1 1 19.4 8.1Z'
const GROUND = 'M2.4 21.4H21.6'
// posts from under the track down to the ground bar
const POSTS = 'M5.6 16.6V20.2M10.4 14.4V20.2M15.2 14V20.2M20.2 14V20.2'
// the cart: a rounded tub riding up the climb, tilted to the rail
const CART = cart([5.3, 12.1], -28, 2, 0.75)

export default function render(icon) {
  const name = (icon && icon.name) || 'roller-coaster'
  return build(skeleton(name, [
    { d: TRACK, plate: 'K' },
    { d: GROUND, plate: 'K' },
    { d: POSTS, plate: 'A' },
    { d: CART, plate: 'S', fill: true },
  ]))
}
