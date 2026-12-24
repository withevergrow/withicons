// forge/hand/brutal/champagne-toast.mjs — two champagne flutes clinking, golden wine, bubbles and a burst at the rims.
import { P, rot, mv, flip, draw } from '../../styles/_brutal-hand-3.mjs'

const g = s => mv(rot(P(s), 20, 0, 0), 6.9, 12.6)
const glass = f => [
  { t: f(g('M0 1V7')), w: 3, c: 'K' },
  { t: f(g('M-2.1 7.4H2.1')), w: 3.1, c: 'K' },
  { s: f(g('M-2.9 -8H2.9C3.3 -3 3 2 0 2C-3 2 -3.3 -3 -2.9 -8Z')), c: 'W' },
  { s: f(P('M-3 11.2L14 9.4V30H-3Z')), c: 'Y', in: true, o: 1 },
]
export default () => draw('YKWP', [
  ...glass(s => s), ...glass(s => flip(s)),
  { i: P('M7 12.6h.01M8.4 10.9h.01M17 12.6h.01M15.6 10.9h.01'), dot: 0.5 },
  { t: P('M12 1.9V3.4M7.4 2.4L8.2 3.6M16.6 2.4L15.8 3.6'), w: 3.2, c: 'P', o: 1, g: 's' },
], { w: 1.1, at: [0.96, 0, 0.2] })
