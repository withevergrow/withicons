// forge/hand/coquette/scan-barcode.mjs — a real barcode label, bars of different widths, inside rose scan corners; the old three rods could be anything
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M2.8 7.4 V5 A2.2 2.2 0 0 1 5 2.8 H7.4 M16.6 2.8 H19 A2.2 2.2 0 0 1 21.2 5 V7.4 M21.2 16.6 V19 A2.2 2.2 0 0 1 19 21.2 H16.6 M7.4 21.2 H5 A2.2 2.2 0 0 1 2.8 19 V16.6', 2.2), { plate: 'K' }),
    k.cream(k.rr(4.9, 6.4, 19.1, 17.6, 1.3)),
    k.fill(k.union([[6.6, 1.1], [8.6, 0.6], [10, 1.6], [12.4, 0.6], [13.8, 1.1], [15.7, 1.6]].map(([x, w]) => k.rect(x, 8.2, x + w, 15.8))), 'ink', { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
