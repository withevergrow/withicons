// forge/hand/coquette/avatar-older-woman.mjs: a grandmother: silver bun with its bow, round gold spectacles, a kind smile
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { recolor } from '../../styles/_coquette-people.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = icon => {
  const P = (f, mat, plate, ow = 0.6) => ({ f, mat, plate, ow })
  return [
    P(k.disc(12, 4, 2.6), 'hair', 'A'),
    P(k.rr(10, 14, 14, 19.4, 1), 'skin', 'K', 0.5), P(k.path('M4.6 21.6 C4.6 18.8 6.6 17.6 9.4 17.4 C10.6 18.9 13.4 18.9 14.6 17.4 C17.4 17.6 19.4 18.8 19.4 21.6 Z'), 'cloth', 'A'),
    P(k.ellipse(12, 11, 6.3, 5.8), 'hair', 'A'), P(k.ellipse(12, 11.6, 5, 5.4), 'skin', 'K'),
    P(k.path('M5.8 11.8 C5.4 7.4 8.2 5 12 5 C15.8 5 18.6 7.4 18.2 11.8 C17.2 11.2 16.6 9.8 16 8.6 C14.6 8.8 13 8.2 12 7.2 C11 8.2 9.4 8.8 8 8.6 C7.4 9.8 6.8 11.2 5.8 11.8 Z'), 'hair', 'A'),
    k.fill(both(k.disc(9.6, 11.9, 1.7)), 'edge', { plate: 'A', op: 0.35 }), k.ink(k.union(both(k.ring(9.6, 11.9, 1.8, 0.6)), k.tube('M11.4 11.6 Q12 11.2 12.6 11.6', 0.6)), 0, { plate: 'A' }),
    k.ink(both(k.ellipse(9.7, 12, 0.6, 0.8)), 0), k.fill(k.union(k.disc(9.9, 11.7, 0.24), k.disc(14.5, 11.7, 0.24)), 'shine'),
    k.ink('M10.3 14.8 C11.1 15.7 12.9 15.7 13.7 14.8', 0.8),
    k.bow(16.6, 6.4, 0.6, 20, { mat: 'bowp' }),
  ]
}
export default function render(icon) {
  return recolor(paint(parts(icon).flat(Infinity).filter(Boolean), { cast: 'ink' }), icon)
}
