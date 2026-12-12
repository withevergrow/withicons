// forge/hand/coquette/vacuum.mjs — an upright vacuum: a rose grip on a long blush handle, a gold hose looping from the body up to the handle, a round blush body with a cream dust bin, a rose floor head with a wheel, a small bow on the grip; replaces a wedge that read as a shoe or an iron.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.wire('M15.2 13.2 C20.2 13.2 20.6 6.4 13.4 5.8', 1.3, { plate: 'A' }),
    k.body(k.tube('M11 4 V11', 1.8), { plate: 'A' }),
    k.rose(k.pill(8.2, 2, 13.8, 4.6), { plate: 'A' }),
    k.rose(k.rr(5.4, 17.8, 19.6, 20.6, [1.4, 1.4, 1, 1]), { plate: 'K' }),
    k.body(k.rr(6.4, 9.2, 16, 18.8, 3.6)),
    k.cream(k.rr(8.4, 11.2, 14, 16, 1.5), { ow: 0.45 }),
    k.ink('M9.8 13.6 H12.6', 0.5),
    k.rose(k.disc(6.4, 19.4, 2.2), { plate: 'K' }),
    k.cream(k.disc(6.4, 19.4, 0.9), { ow: 0.3 }),
    k.bow(8.4, 3.2, 0.4, -15),
  ]].flat(Infinity).filter(Boolean))
}
