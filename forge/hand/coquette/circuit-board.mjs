// forge/hand/coquette/circuit-board.mjs: a blush board: a satin chip with gold traces running to pearl solder points
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const pts = [[6.2, 6.2], [11.4, 5.8], [17.4, 6.4], [6.2, 11.8], [6.6, 17.6]]
  return [
    k.body(k.rr(2.8, 2.8, 21.2, 21.2, 2.8)),
    k.gold(k.union(k.tube('M12.6 13 L6.2 6.6', 1.35), k.tube('M14 13 V8.6 L11.4 6', 1.35), k.tube('M17.4 13 V6.4', 1.35), k.tube('M12 15 H9.4 L6.2 11.8', 1.35), k.tube('M12 17.6 H6.6', 1.35)), { ow: 0.32 }),
    k.satin(k.rr(11.4, 11.6, 19, 19.2, 1.4), { plate: 'K' }), k.fill(k.heartShape(15.2, 15.5, 3.4), 'edge'),
    pts.map(p => k.pearl(...p, 1.35, { plate: 'A' })),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
