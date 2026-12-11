// forge/hand/coquette/pichkari.mjs — a Holi pichkari pump: a blush barrel with rose collars on a diagonal, a gold
// plunger rod and T handle at the back, a rose nozzle at the front and red and pearl spray drops flying out.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
// a rectangle along the diagonal (axis -45deg), centre (cx, cy), half length hl, half width hw
const bar = (cx, cy, hl, hw, r) => {
  const ux = Math.cos(-45 * D), uy = Math.sin(-45 * D), vx = -uy, vy = ux
  return k.poly([[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map(([a, b]) => [cx + a * ux + b * vx, cy + a * uy + b * vy]), r)
}

export default function render() {
  return paint([[
    k.gold(k.union(k.seg(7, 17, 3.6, 20.4, 1.4), k.seg(2, 18.8, 5.2, 22, 1.6)), { plate: 'A', ow: 0.4 }),
    k.rose(k.poly([[13.8, 7.6], [16.4, 10.2], [19.7, 5.4], [18.6, 4.3]], 0.5), { plate: 'K', ow: 0.45 }),
    k.body(bar(11.5, 12.5, 5.4, 2.9, 1.2)),
    k.rose(k.union(bar(7.9, 16.1, 0.9, 3.4, 0.5), bar(15.1, 8.9, 0.9, 3.4, 0.5)), { plate: 'K', ow: 0.45 }),
    k.heart(11.5, 12.6, 2.8, 45, { plate: 'K' }),
    k.satin(k.union(k.disc(21.3, 3.4, 1), k.disc(21.6, 7, 0.8)), { plate: 'S', ow: 0.35 }),
    k.pearl(18.2, 1.9, 0.8, { plate: 'S' }),
  ]].flat(Infinity).filter(Boolean))
}
