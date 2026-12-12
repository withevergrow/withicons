// forge/hand/coquette/kayak.mjs — a long blush kayak lying level with a wine deck seam and a rose cockpit ring, a gold double-bladed paddle crossing it on the diagonal with rose blades, and rose water lines beneath; replaces a leaf-shaped hull with gold blades that read as a leaf or scissors.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const HULL = 'M1.6 12.6 C6 10 18 10 22.4 12.6 C18 15.6 6 15.6 1.6 12.6 Z'

export default function render() {
  return paint([[
    k.fill(k.tube('M10.4 18.8 Q12 17.6 13.6 18.8 T16.8 18.8 T20 18.8 M14.6 21.2 Q16.2 20 17.8 21.2 T21 21.2', 0.9), 'c2'),
    k.body(k.path(HULL)),
    k.ink('M3.6 12.6 H8.6 M15.4 12.6 H20.4', 0.5),
    k.rose(k.ellipse(12, 12.4, 3, 1.5), { plate: 'K' }),
    k.fill(k.ellipse(12, 12.5, 1.8, 0.7), 'ink'),
    k.wire('M6.8 19.4 L17.2 4.6', 1.4),
    k.rose(k.union(k.ellipse(18.2, 3.2, 1.3, 2.6, 35), k.ellipse(5.8, 20.8, 1.3, 2.6, 35)), { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
