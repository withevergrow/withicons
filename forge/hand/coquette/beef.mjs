// forge/hand/coquette/beef.mjs — a meat-on-the-bone: a rose steak with a cream fat rim and two marbling streaks on a
// cream bone whose knobbed ends stick out both sides, a small bow tied on the upper bone; replaces a ham-like blob.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const meat = k.union(k.ellipse(11.4, 12.6, 7.2, 5.4, -38), k.ellipse(9.4, 11.2, 4.4, 3.8, -20), k.ellipse(13.6, 14.4, 4.2, 3.6, -50))
  const bone = k.union(
    k.seg(4.2, 19.8, 19.8, 4.2, 2.3),
    k.disc(19.6, 2.9, 1.45), k.disc(21.1, 4.4, 1.45),
    k.disc(2.9, 19.6, 1.45), k.disc(4.4, 21.1, 1.45),
  )
  return paint([[
    k.cream(bone, { plate: 'K', ow: 0.5 }),
    k.cream(meat),
    k.rose(k.move(k.inset(meat, 1.3), -0.4, 0.4), { plate: 'K', ow: 0.42 }),
    k.fill(k.union(k.tube('M7 13 Q8.4 11.6 9.6 12 Q11 12.4 12.4 10.2', 1.1), k.tube('M10.6 16.4 Q11.6 14.6 13.2 15 Q14.6 15.2 15.4 13', 1.1)), 'edge'),
    k.bow(17.6, 6.4, 0.48, 45),
  ]].flat(Infinity).filter(Boolean))
}
