// forge/hand/coquette/vr-headset.mjs — a head-on visor with a glossy red screen, nose dip and an over-the-head strap; the old slab looked like a cassette
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const face = k.path('M6.4 7 H17.6 A4.6 4.6 0 0 1 22.2 11.6 V14.6 A4.2 4.2 0 0 1 18 18.8 H16.8 C14.6 18.8 14.2 16.2 12 16.2 C9.8 16.2 9.4 18.8 7.2 18.8 H6 A4.2 4.2 0 0 1 1.8 14.6 V11.6 A4.6 4.6 0 0 1 6.4 7 Z')

export default function render() {
  return paint([
    k.rose(k.tube('M4.8 9.4 C5.6 3 18.4 3 19.2 9.4', 2.8), { plate: 'K' }),
    k.body(face),
    k.satin(k.path('M7 9.2 H17 A2.9 2.9 0 0 1 19.9 12.1 A2.6 2.6 0 0 1 17.3 14.7 C15.4 14.7 14.4 14 12 14 C9.6 14 8.6 14.7 6.7 14.7 A2.6 2.6 0 0 1 4.1 12.1 A2.9 2.9 0 0 1 7 9.2 Z'), { plate: 'A', ow: 0.5 }),
    k.bow(12, 4.6, 0.58, 0),
  ].flat(Infinity).filter(Boolean))
}
