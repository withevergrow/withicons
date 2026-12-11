// forge/hand/coquette/cable-car.mjs — a cable car: an ink cable across the top, a gold pulley and hanger centred over a blush cabin with a rose roof and floor band and a row of three cream windows, a small bow on the cabin corner; replaces an off-centre cable with no hanger.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.wire('M1.4 5 L22.6 2.6', 0.9, { plate: 'K' }),
    k.wire('M12 4 V9', 1.2, { plate: 'K' }),
    k.gold(k.disc(12, 3.8, 1.5), { plate: 'K', ow: 0.4 }),
    k.body(k.rr(4.4, 8.6, 19.6, 20.6, 2.6)),
    k.rose(k.inter(k.rr(4.4, 8.6, 19.6, 20.6, 2.6), k.rect(0, 0, 24, 10.8)), { plate: 'K', ow: 0 }),
    k.rose(k.inter(k.rr(4.4, 8.6, 19.6, 20.6, 2.6), k.rect(0, 18.2, 24, 24)), { plate: 'K', ow: 0 }),
    [6.2, 10.4, 14.6].map(x => k.cream(k.rr(x, 12, x + 3.2, 15.8, 0.9), { ow: 0.4 })),
    k.bow(18.4, 9.4, 0.42, 12),
  ]].flat(Infinity).filter(Boolean))
}
