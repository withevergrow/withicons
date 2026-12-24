// forge/hand/coquette/mithai-box.mjs: an open sweet box: rose lid, gold laddoos and a barfi on lace, a satin ribbon with its bow
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.rr(3.6, 2.4, 20.4, 13, 2), { plate: 'K' }), k.cream(k.rr(5.4, 4.2, 18.6, 13, 1), { ow: 0.45 }),
    k.gold(k.disc(7.4, 10.4, 3)), k.gold(k.disc(16.6, 10.4, 3)),
    k.body(k.poly([[12, 5.6], [15.2, 9], [12, 12.4], [8.8, 9]], 0.5), { plate: 'A' }), k.pearl(12, 8.6, 1, { plate: 'A' }),
    k.fill(k.union(k.disc(6.8, 9.2, 0.45), k.disc(8.4, 10, 0.45), k.disc(16, 9.2, 0.45), k.disc(17.6, 10, 0.45)), 'c3', { plate: 'A' }),
    k.body(k.rr(2.2, 12.4, 21.8, 21.6, 1.8)),
    k.lace('M3.4 13 H20.6', 1, { plate: 'K', eyelets: false, noShade: true }),
    k.satin(k.rect(10.8, 12.8, 13.2, 21.2), { plate: 'K', ow: 0.4 }), k.bow(12, 15.6, 0.78),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
