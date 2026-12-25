// forge/hand/coquette/chocolate-box.mjs: an open heart box of chocolates: satin hearts, gold truffles and rose creams in a cream tray
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  const swirl = (x, y) => k.tube(`M${x - 0.9} ${y + 0.3} Q${x} ${y - 1.1} ${x + 0.9} ${y + 0.3}`, 0.5)
  return [
    k.rose(k.heartShape(12, 12.6, 21), { plate: 'K' }), k.cream(k.heartShape(12, 12.5, 17), { ow: 0.5 }),
    k.gold(k.union(both(k.disc(7.6, 9, 2.2)), k.disc(12, 18.4, 1.8)), { ow: 0.5 }),
    k.satin(k.heartShape(12, 11.4, 4.2), { plate: 'A', ow: 0.5 }),
    k.rose(both(k.rr(7.5, 12.6, 11, 16.1, 0.9)), { ow: 0.5 }),
    k.fill(k.union(swirl(7.6, 9), swirl(16.4, 9), swirl(9.25, 14.4), swirl(14.75, 14.4), swirl(12, 18.5)), 'edge', { plate: 'A' }),
    k.bow(18.9, 5, 0.62, 22),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
