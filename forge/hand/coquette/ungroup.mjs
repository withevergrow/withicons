// forge/hand/coquette/ungroup.mjs — two same-size rounded squares, blush and rose, pulled apart on a diagonal with a
// clear gap, rose corner brackets in the free corners and a small bow on the first square; replaces a mismatched pair.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.fill(k.tube('M17.2 2.8 H21.2 V6.8 M2.8 17.2 V21.2 H6.8', 1.3), 'c2'),
    k.body(k.rr(2.8, 2.8, 11.4, 11.4, 2.2)),
    k.rose(k.rr(12.6, 12.6, 21.2, 21.2, 2.2), { plate: 'A' }),
    k.bow(3.8, 3.6, 0.48, -20),
  ]].flat(Infinity).filter(Boolean))
}
