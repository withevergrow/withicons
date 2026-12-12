// forge/hand/coquette/fishing-rod.mjs — a sturdy blush rod on the diagonal with a rose grip and a big rose reel with a cream hub, a gold tip ring, an ink line dropping to a pearl bobber and a gold hook, and a small bow on the handle; replaces a spindly rod whose reel and line were lost.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.wire('M18.6 3.6 C20 4.4 20.2 5.4 20.2 7 V14.4', 0.7, { plate: 'A' }),
    k.wire('M20.2 14 V17.4 A1.6 1.6 0 0 1 17 17.4 V16.6', 1, { plate: 'A' }),
    k.pearl(20.2, 10.6, 1.25, { plate: 'A' }),
    k.body(k.tube('M3.6 20.4 L18.6 3.6', 1.9)),
    k.rose(k.tube('M3.4 20.6 L7.2 16.4', 2.8), { plate: 'K' }),
    k.gold(k.disc(18.6, 3.6, 1.1), { plate: 'K', ow: 0.35 }),
    k.rose(k.disc(10.4, 15.2, 2.6), { plate: 'K' }),
    k.cream(k.disc(10.4, 15.2, 1.15), { ow: 0.35 }),
    k.bow(4.4, 17.6, 0.42, -40),
  ]].flat(Infinity).filter(Boolean))
}
