// forge/hand/coquette/chart-area.mjs — a rose axis with a satin area standing on it and pearls on the peaks (the old area floated in mid-air)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[5, 18.9], [5, 13.6], [9.4, 8.6], [13.6, 12.2], [20.6, 5.6], [20.6, 18.9]], 0.5)),
    k.satin(k.tube('M6.4 12.5 L9.4 9 L13.6 12.4 L20 6.4', 1.9), { plate: 'K', ow: 0.42 }),
    k.pearl(9.4, 9, 1.35, { plate: 'K' }), k.pearl(13.6, 12.4, 1.35, { plate: 'K' }), k.pearl(20, 6.4, 1.35, { plate: 'K' }),
    k.rose(k.tube('M3.6 3.4 V18.2 A2 2 0 0 0 5.6 20.2 H20.8', 2.4), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
