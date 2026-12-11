// forge/hand/gothic/hand-grab.mjs: a carved stone hand closing to grab, seen from the back: four knuckled fingers
// curled forward over the palm with carved seams between them, a thumb hooked in from the left, a ruby glass cuff.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { cut as sub } from '../../styles/_gothic-prim.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const fingers = g.union(g.rr(6.4, 4.4, 9.6, 13, 1.6), g.rr(9.6, 3.4, 12.8, 13, 1.6), g.rr(12.8, 3.8, 16, 13, 1.6), g.rr(16, 5.4, 19, 13, 1.5))
  const palm = g.rr(6.4, 8.6, 19, 18.4, 3.2)
  const thumb = g.stroke([[7.6, 16.4], [4.2, 13.4], [4.6, 10.4], [7.6, 10.4]], 2.6)
  const seams = g.union(g.seg(9.6, 5.6, 9.6, 11.6, 0.5), g.seg(12.8, 5, 12.8, 11.6, 0.5), g.seg(16, 6.4, 16, 11.6, 0.5),
    g.stroke([[7.2, 9.4], [9, 8.2], [10.6, 9.4], [12.2, 8.2], [13.8, 9.4], [15.4, 8.2], [17.2, 9.4], [18.4, 8.6]], 0.45))
  return paint([
    g.stone(sub(g.union(fingers, palm), seams)),
    g.cut(g.grow(thumb, 0.6)),
    g.stone(thumb, { thin: true }),
    g.glass(g.rr(8.6, 17.4, 16.8, 21.6, 1), 'c1', { outline: 0.42, tracery: [[[12.7, 17], [12.7, 22]]], glint: false }),
  ].flat(Infinity).filter(Boolean))
}
