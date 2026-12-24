// forge/hand/coquette/flame.mjs — a two-tongued blush flame with a rose inner flame and a red heart for its core
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.path('M12.8 1.8 C13.2 5.6 19.8 8.6 19.8 14.4 A7.8 7.8 0 0 1 4.2 14.4 C4.2 11 5.8 9 7.2 6.8 C7.8 8.6 8.8 9.6 10 10 C9.6 6.6 10.6 3.8 12.8 1.8 Z')),
    k.rose(k.path('M12.6 9.8 C13 12 16.6 13 16.6 16.2 A4.6 4.6 0 0 1 7.4 16.2 C7.4 14.4 8.4 13.4 9.2 12.4 C9.8 13.4 10.6 13.8 11.4 13.8 C11.2 12.2 11.6 10.8 12.6 9.8 Z')),
    k.heart(12, 17.2, 4.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
