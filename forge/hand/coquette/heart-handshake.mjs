// forge/hand/coquette/heart-handshake.mjs — the clasped hands of handshake under one ribbon-red heart: a kind deal, two clear ideas
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const RIGHT = 'M18.6 12.4 C16.8 11.3 14.8 10.5 12.6 10.7 C11 10.9 9.8 11.6 8.4 13.3 C7.6 14.3 8.4 15.4 9.6 14.8 L11.8 13.6 L17 17.6 C17.8 18.2 18.6 17.8 18.9 17.2 L20 15.2 Z'
const KNUCKLES = [[8.6, 16.5], [10.1, 17.9], [11.7, 19.1], [13.3, 20]]

export default function render() {
  return paint([
    k.body(k.poly([[5.4, 13.2], [8.4, 12.4], [13.6, 15.4], [15.6, 19], [13.8, 21.4], [9.8, 21], [6.4, 18.4], [4.6, 16.6]], 1)),
    k.ink('M13.4 16 L16.2 18.2 M12.8 17.8 L14.8 19.4', 0.7),
    k.body(k.path(RIGHT)),
    KNUCKLES.map(([x, y]) => k.body(k.seg(x + 0.75, y - 0.95, x - 0.55, y + 0.65, 2), { ow: 0.5 })),
    k.rose(k.poly([[1.1, 16.2], [4.4, 10.3], [6.9, 11.8], [3.6, 17.7]], 0.5), { plate: 'K' }),
    k.rose(k.poly([[22.9, 16.2], [19.6, 10.3], [17.1, 11.8], [20.4, 17.7]], 0.5), { plate: 'K' }),
    k.heart(12, 5.7, 8.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
