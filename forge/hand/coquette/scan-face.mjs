// forge/hand/coquette/scan-face.mjs — a blush face inside four satin scan corners
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M2.8 7.6 V5 A2.2 2.2 0 0 1 5 2.8 H7.6 M16.4 2.8 H19 A2.2 2.2 0 0 1 21.2 5 V7.6 M21.2 16.4 V19 A2.2 2.2 0 0 1 19 21.2 H16.4 M7.6 21.2 H5 A2.2 2.2 0 0 1 2.8 19 V16.4', 2.5), { plate: 'K' }),
    k.body(k.disc(12, 12.2, 6.3)),
    k.ink(k.union(k.ellipse(9.8, 11, 0.85, 1.15), k.ellipse(14.2, 11, 0.85, 1.15), k.tube('M9.4 14 C10.4 15.9 13.6 15.9 14.6 14', 1.1)), 0, { plate: 'A' }),
    k.bow(12, 6.3, 0.5, 0),
  ].flat(Infinity).filter(Boolean))
}
