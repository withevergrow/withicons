// forge/hand/coquette/avatar-teen.mjs: a teenager in a hoodie: the hood frames dark hair and a clear face, ribbon drawstrings
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { recolor } from '../../styles/_coquette-people.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = icon => {
  const P = (f, mat, plate, ow = 0.6) => ({ f, mat, plate, ow })
  return [
    P(k.path('M12 2 C17.6 2 20 6.4 19.6 11 C19.4 14 18.4 16 17 17.4 H7 C5.6 16 4.6 14 4.4 11 C4 6.4 6.4 2 12 2 Z'), 'cloth', 'A'),
    P(k.ellipse(12, 10.8, 5.6, 6.4), 'hair', 'A', 0.5), P(k.ellipse(12, 11.4, 4.8, 5.4), 'skin', 'K'),
    P(k.path('M6.8 11 C6.4 6.8 8.8 4.6 12 4.6 C15.2 4.6 17.6 6.8 17.2 11 C16.4 10.4 15.8 9.4 15.4 8.2 C13 9.6 9.8 9.4 8 9 C7.8 9.8 7.4 10.6 6.8 11 Z'), 'hair', 'A', 0.5),
    P(k.path('M3.8 21.6 C3.8 18.4 5.4 16.6 7.6 16 C9.4 18.4 14.6 18.4 16.4 16 C18.6 16.6 20.2 18.4 20.2 21.6 Z'), 'cloth', 'A'),
    P(k.union(k.tube('M10 18.4 V20.4', 1), k.tube('M14 18.4 V20.4', 1)), 'bowp', 'S', 0.3),
    k.ink(both(k.ellipse(9.9, 11.8, 0.65, 0.9)), 0), k.fill(k.union(k.disc(10.1, 11.4, 0.27), k.disc(14.3, 11.4, 0.27)), 'shine'),
    k.fill(k.tube('M10.2 14.2 C11 15.2 13 15.2 13.8 14.2', 0.85), 'tint'),
    k.bow(17.2, 5, 0.66, 20, { mat: 'bowp' }),
  ]
}
export default function render(icon) {
  return recolor(paint(parts(icon).flat(Infinity).filter(Boolean), { cast: 'ink' }), icon)
}
