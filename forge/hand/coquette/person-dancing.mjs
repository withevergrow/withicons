// forge/hand/coquette/person-dancing.mjs — a chunky dancer in pinks: a blush head with a small bow, a thick rounded torso in a little rose tutu, one arm raised high, one arm out, a standing leg and a kicked leg in rose, a gold sparkle; replaces a thin stick figure with a bow for a head.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.tube('M11.4 13.4 L8.2 15.6 L4.8 15', 2.8), { plate: 'K' }),
    k.rose(k.tube('M12.4 8.6 L9.2 9.8 L6.4 8.6', 2.3), { plate: 'K' }),
    k.body(k.tube('M13.4 7.8 L11.8 13.2', 4)),
    k.body(k.tube('M11.8 13.6 L12.8 17.4 L12 20.8', 2.8)),
    k.rose(k.ellipse(11.9, 13.4, 3.6, 1.4, -12), { plate: 'K' }),
    k.body(k.tube('M13.4 8.6 L16.4 7.2 L18.2 3.6', 2.3)),
    k.body(k.disc(13.4, 4, 2.3)),
    k.bow(11.2, 2.4, 0.4, -20),
    k.sparkle(19.6, 11.4, 1.8),
  ]].flat(Infinity).filter(Boolean))
}
