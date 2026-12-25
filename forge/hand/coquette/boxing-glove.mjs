// forge/hand/coquette/boxing-glove.mjs — a padded red boxing glove with its thumb tucked across, stitched seam and a blush cuff tied with a bow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.satin(k.path('M7.4 16.4 C5.6 14.6 4.6 11.8 4.8 8.8 C5 4.4 8.2 1.6 12.8 1.6 C17.8 1.6 20.8 4.8 20.8 9.4 C20.8 12.2 19.8 14.4 18.8 16.4 Z'), { plate: 'K' }),
    k.fill(k.tube('M17.6 13.6 C18.8 11 18.6 8 17 6', 0.75), 'ink', { op: 0.7 }),
    k.satin(k.tube('M5.6 9.6 C5.6 12.4 7.6 13.2 12.4 12.2', 4.4), { plate: 'A' }),
    k.body(k.rr(6.6, 15.2, 19.4, 22.2, [1, 1, 2, 2])),
    k.cream(k.rr(6.2, 15, 19.8, 17.3, 1), { ow: 0.5 }),
    k.bow(13, 19.3, 0.52, 0),
  ].flat(Infinity).filter(Boolean))
}
