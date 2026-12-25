// forge/hand/coquette/rabbit.mjs — a bunny face with tall rose-lined ears, soft cheeks and a bow by one ear
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.ellipse(8.4, 6.6, 2.7, 5.4, -8), k.ellipse(15.6, 6.6, 2.7, 5.4, 8), k.ellipse(12, 15.4, 8, 6.4))),
    k.rose(k.union(k.ellipse(8.3, 6.6, 1.2, 3.6, -8), k.ellipse(15.7, 6.6, 1.2, 3.6, 8)), { plate: 'K', ow: 0 }),
    k.fill(k.union(k.ellipse(6.6, 17, 1.3, 0.85), k.ellipse(17.4, 17, 1.3, 0.85)), 'c2'),
    k.ink(k.union(k.ellipse(8.8, 14.4, 0.95, 1.2), k.ellipse(15.2, 14.4, 0.95, 1.2), k.tube('M10.2 18.2 C10.6 19 11.6 19 12 18.2 C12.4 19 13.4 19 13.8 18.2 M12 17.4 V18.2', 0.75)), 0, { plate: 'A' }),
    k.fill(k.union(k.disc(9.1, 14, 0.36), k.disc(15.5, 14, 0.36)), 'edge', { plate: 'A' }),
    k.heart(12, 16.7, 2.4, 0, { plate: 'A', ow: 0.3 }),
    k.bow(17, 10.6, 0.62, 18),
  ].flat(Infinity).filter(Boolean))
}
