// forge/hand/coquette/person-cycling.mjs — a rider on a bicycle: two rose wheels with cream hubs, a rose frame, and a chunky blush rider leaning forward (head with a small bow, thick torso, arm to the bars, leg on the pedal); replaces a tiny gold rider with the bow on the rear wheel.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.union(k.ring(5.6, 17.2, 3.5, 1.6), k.ring(18.4, 17.2, 3.5, 1.6)), { plate: 'K' }),
    k.rose(k.tube('M5.6 17.2 L9.4 12.2 L12 17.2 Z M9.4 12.2 L15.8 12.2 L18.4 17.2 M12 17.2 L15.8 12.2 M15.8 12.2 L15.2 10 L17 9.4', 1.2), { plate: 'K', ow: 0.4 }),
    k.cream(k.union(k.disc(5.6, 17.2, 1), k.disc(18.4, 17.2, 1)), { ow: 0.4 }),
    k.body(k.tube('M10 11.4 L12.8 13.8 L12 17', 2.4)),
    k.body(k.tube('M9.8 11.2 L13.2 6.8', 3.6)),
    k.body(k.tube('M13 7.6 L15 9.6 L16.6 9.6', 2)),
    k.body(k.disc(15.2, 4.4, 2.2)),
    k.bow(16.8, 2.4, 0.4, 20),
  ]].flat(Infinity).filter(Boolean))
}
