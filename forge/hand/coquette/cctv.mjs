// forge/hand/coquette/cctv.mjs — a security camera: a blush body tilted down to the left with a rose hood, a cream
// lens with a red iris on its front face, a gold arm to a rose wall bracket, and a small bow on the body's back.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
const rot = (pts, cx, cy, deg) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(deg * D) - (y - cy) * Math.sin(deg * D), cy + (x - cx) * Math.sin(deg * D) + (y - cy) * Math.cos(deg * D)])

export default function render() {
  const body = k.poly(rot([[4.5, 5.8], [17.2, 5.8], [17.2, 11.6], [4.5, 11.6]], 11, 8.7, 20), 1.6)
  const hood = k.poly(rot([[2.8, 4.8], [7.4, 4.8], [7.4, 12.6], [2.8, 12.6]], 11, 8.7, 20), 1.2)
  return paint([[
    k.rose(k.rr(18.6, 11, 21.4, 20.5, 1.1), { plate: 'K' }),
    k.gold(k.tube('M12.8 11.5 V15.8 H19', 1.9), { plate: 'K', ow: 0.4 }),
    k.body(body),
    k.rose(hood, { plate: 'K', ow: 0.5 }),
    k.cream(k.disc(5.3, 7.8, 2.5), { ow: 0.45 }),
    k.satin(k.disc(5.3, 7.8, 1.15), { plate: 'K', ow: 0.3 }),
    k.bow(16.4, 7.4, 0.45, 24),
  ]].flat(Infinity).filter(Boolean))
}
