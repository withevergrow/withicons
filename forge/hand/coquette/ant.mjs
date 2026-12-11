// forge/hand/coquette/ant.mjs — a side-view ant in blush satin: a big round abdomen, a thorax and a round head with elbowed antennae, three wine near legs and three rose far legs, and a small bow tied at the waist; replaces a spindly bean that read as a deer.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.fill(k.tube('M11.6 12.8 L10.2 15.4 L9.6 18.4 M12.6 13 L13.8 15.6 L13.8 18.6 M13.4 12.6 L16.2 14.4 L18.2 17.4', 1), 'c2', { plate: 'K' }),
    k.ink('M11 13.4 L8.6 16.2 L7.4 19.6 M12.2 13.8 L12.4 16.8 L11.2 20 M13 13.6 L15.4 15.8 L16.6 19.4', 1.25),
    k.body(k.union(k.ellipse(6.4, 13.2, 4, 3.2, -10), k.ellipse(12, 12.6, 2.4, 1.8, -12), k.seg(9.4, 13, 12.4, 12.6, 1.2))),
    k.ink('M16.4 8.6 L16.8 5.2 L19 3.4 M18 8.8 L20.2 7 L21.6 5', 1, { plate: 'A' }),
    k.body(k.disc(17, 10.6, 2.6), { plate: 'A' }),
    k.fill(k.disc(18.3, 10.2, 0.55), 'ink', { plate: 'A' }),
    k.bow(9.8, 10.8, 0.4, -10),
  ]].flat(Infinity).filter(Boolean))
}
