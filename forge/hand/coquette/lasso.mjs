// forge/hand/coquette/lasso.mjs — a tilted dashed satin selection loop whose tail falls from its lower-left end
// to a little rose knot, with a small blush pointer at the loop's lower edge; replaces a solid loop that read as
// a rope or a swirl.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const CX = 12.4, CY = 8.4, RX = 8.6, RY = 5.6, ROT = -8
const at = t => {
  const a = t * Math.PI / 180, r = ROT * Math.PI / 180
  const x = RX * Math.cos(a), y = RY * Math.sin(a)
  return [+(CX + x * Math.cos(r) - y * Math.sin(r)).toFixed(2), +(CY + x * Math.sin(r) + y * Math.cos(r)).toFixed(2)]
}
const arc = (a0, a1) => Array.from({ length: 9 }, (_, i) => at(a0 + (a1 - a0) * i / 8))

export default function render() {
  // dashes round the loop; the last dash runs straight on into the tail at 134 deg
  const spans = [[154, 180], [198, 226], [244, 272], [290, 318], [336, 364], [22, 50], [68, 96], [112, 134]]
  const dashes = k.union(spans.map(([a0, a1]) => k.tube(arc(a0, a1), 1.9)))
  const [tx, ty] = at(134)
  // the pointer: a small arrow, tip up-left, sitting on the loop's lower edge
  const P = (x, y) => [+(13.4 + x * 0.48).toFixed(2), +(12.9 + y * 0.48).toFixed(2)]
  const head = k.poly([P(0, 0), P(15, 10.4), P(7.4, 11.5), P(2.8, 18.2)], 0.7)
  const tail = k.seg(...P(7.3, 11.4), ...P(11.1, 18.4), 1.9)
  return paint([[
    k.body(dashes),
    k.rose(k.tube(`M${tx} ${ty} C${tx - 1.6} ${ty + 1.8} ${tx - 3.2} ${ty + 2.8} ${tx - 3.4} ${ty + 5.6}`, 1.6), { plate: 'K', ow: 0.4 }),
    k.satin(k.disc(tx - 3.4, ty + 6.7, 1.35), { plate: 'K', ow: 0.4 }),
    k.body(k.union(head, tail), { ow: 0.6 }),
  ]].flat(Infinity).filter(Boolean))
}
