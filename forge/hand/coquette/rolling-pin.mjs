// forge/hand/coquette/rolling-pin.mjs — a level rolling pin: a long blush barrel with rose handles on both ends and
// a small satin bow tied on the right handle; replaces a short tilted tube hidden under its bow.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.union(k.pill(1.2, 10.3, 6.8, 13.7), k.pill(17.2, 10.3, 22.8, 13.7)), { plate: 'K', ow: 0.5 }),
    k.body(k.rr(5.4, 7.8, 18.6, 16.2, 2.4)),
    k.ink('M7.8 8.9 V15.1 M16.2 8.9 V15.1', 0.55),
    k.bow(20.2, 11, 0.5, 0),
  ]].flat(Infinity).filter(Boolean))
}
