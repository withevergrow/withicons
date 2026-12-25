// forge/hand/coquette/spider.mjs: a plump spider on a fine thread: rose abdomen with a red heart, bright eyes, eight slim legs
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  const legs = k.union(k.tube('M9.8 10 C7.4 9.4 6 7.4 6.4 4', 1.5), k.tube('M9.4 11.2 C6.2 11.6 3.8 10.2 2.6 7.4', 1.5), k.tube('M9 13.4 C6 13 3.6 14.2 2.4 17', 1.5), k.tube('M9.4 15.6 C7 16 5.6 18 5.8 21.4', 1.5))
  return [
    k.ink('M12 1 V8', 0.8),
    k.rose(both(legs), { ow: 0.4 }),
    k.body(k.ellipse(12, 15.6, 5.2, 5.6)), k.heart(12, 17, 4.4, 0, { plate: 'K' }),
    k.rose(k.disc(12, 9.4, 3.5), { plate: 'K' }),
    k.fill(both(k.disc(10.6, 9.3, 1.05)), 'edge'), k.ink(both(k.disc(10.8, 9.5, 0.6)), 0),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
