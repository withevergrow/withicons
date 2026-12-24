// forge/hand/coquette/bus.mjs: a city bus from the side: cream windows and door, a rose waistband, a bow on the roof
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const b = k.rr(1.8, 4.6, 22.2, 18, [2.8, 3.4, 1.6, 1.6])
  return [
    k.body(b),
    k.fill(k.inter(k.rect(1, 13.2, 24, 15.2), k.inset(b, 0.6)), 'c2'),
    k.cream(k.rr(3.6, 7, 7.6, 11.6, 0.9), { ow: 0.45 }), k.cream(k.rr(8.6, 7, 12.6, 11.6, 0.9), { ow: 0.45 }),
    k.cream(k.rr(13.8, 7, 17.2, 17.6, 0.9), { ow: 0.45, detail: k.tube('M15.5 7.6 V17', 0.5) }),
    k.cream(k.rr(18.4, 7, 22.2, 11.6, [0.9, 2, 0.4, 0.9]), { ow: 0.45 }),
    k.gold(k.disc(21, 14.2, 0.95), { plate: 'K' }),
    k.rose(k.disc(6.6, 18, 3)), k.cream(k.disc(6.6, 18, 1.3), { plate: 'A', ow: 0.4 }),
    k.rose(k.disc(17.8, 18, 3)), k.cream(k.disc(17.8, 18, 1.3), { plate: 'A', ow: 0.4 }),
    k.bow(4.4, 4.8, 0.55, -14),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
