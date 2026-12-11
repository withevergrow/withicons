// forge/hand/coquette/caravan.mjs — a vintage camper facing left: a rounded blush shell with a rose belt line, one cream window, a rose door with a gold knob, a gold hitch bar and a rose wheel, a small bow on the roof corner; replaces a cramped box that read as a radio.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.wire('M19 15.8 H22.4', 1.2, { plate: 'K' }),
    k.body(k.rr(1.6, 5.4, 19.6, 17.6, [5.2, 3, 1.4, 1.8])),
    k.fill(k.rect(1.9, 13, 12.6, 14.2), 'c2'),
    k.cream(k.rr(3.8, 7.8, 9.6, 11.4, 1.4), { ow: 0.45 }),
    k.rose(k.rr(12.6, 8, 16.6, 17.6, [1.4, 1.4, 0, 0]), { plate: 'K' }),
    k.fill(k.disc(15.4, 13, 0.5), 'accent'),
    k.rose(k.disc(7.4, 18, 2.8), { plate: 'K' }),
    k.cream(k.disc(7.4, 18, 1.1), { ow: 0.35 }),
    k.bow(16.8, 5.6, 0.42, 10),
  ]].flat(Infinity).filter(Boolean))
}
