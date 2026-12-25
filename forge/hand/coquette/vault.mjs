// forge/hand/coquette/vault.mjs — a bank safe: framed door on gold hinges with a spoked gold wheel; the old dial was a small splat
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.rr(4.6, 18, 8.2, 22, 1), k.rr(15.8, 18, 19.4, 22, 1)), { plate: 'K' }),
    k.body(k.rr(2.2, 2.2, 21.8, 20.4, 2.8)),
    k.cream(k.rr(5, 5, 19.6, 17.6, 1.5), { ow: 0.55 }),
    k.gold(k.union(k.pill(3.4, 6.6, 6.2, 9), k.pill(3.4, 13.6, 6.2, 16)), { plate: 'K', ow: 0.42 }),
    k.gold(k.union(k.ring(13, 11.3, 3.1, 1.7), [30, 90, 150].map(a => { const c = 4.9 * Math.cos(a * Math.PI / 180), s = 4.9 * Math.sin(a * Math.PI / 180); return k.seg(13 - c, 11.3 - s, 13 + c, 11.3 + s, 1.4) })), { ow: 0.42 }),
    k.satin(k.disc(13, 11.3, 1.5), { plate: 'A', ow: 0.38 }),
  ].flat(Infinity).filter(Boolean))
}
