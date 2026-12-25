// forge/hand/coquette/avatar-woman-bun.mjs: a woman with a top bun and swept fringe: a real face now, the bow tied round the bun
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { recolor } from '../../styles/_coquette-people.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = icon => {
  const P = (f, mat, plate, ow = 0.6) => ({ f, mat, plate, ow })
  return [
    P(k.disc(12, 4.4, 2.9), 'hair', 'A'),
    P(k.rr(10, 14, 14, 19.4, 1), 'skin', 'K', 0.5), P(k.path('M4.6 21.6 C4.6 18.8 6.6 17.6 9.4 17.4 C10.6 18.9 13.4 18.9 14.6 17.4 C17.4 17.6 19.4 18.8 19.4 21.6 Z'), 'cloth', 'A'),
    P(k.ellipse(12, 11.2, 6, 5.9), 'hair', 'A'), P(k.ellipse(12, 11.6, 4.9, 5.4), 'skin', 'K'),
    P(k.path('M6.2 11.6 C5.8 7.4 8.4 5.2 12 5.2 C15.6 5.2 18.2 7.4 17.8 11.6 C17 10.6 16.6 9.9 16.2 8.9 C13.8 9.7 10.4 9.6 8.4 8.2 C8 9.6 7.2 10.8 6.2 11.6 Z'), 'hair', 'A'),
    k.ink(both(k.ellipse(9.9, 12, 0.62, 0.85)), 0), k.fill(k.union(k.disc(10.1, 11.7, 0.25), k.disc(14.3, 11.7, 0.25)), 'shine'),
    k.ink('M10.2 14.4 C11 15.4 13 15.4 13.8 14.4', 0.85),
    k.bow(12, 6, 0.6, 0, { mat: 'bowp' }),
  ]
}
export default function render(icon) {
  return recolor(paint(parts(icon).flat(Infinity).filter(Boolean), { cast: 'ink' }), icon)
}
