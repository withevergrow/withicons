// forge/hand/brutal/mistletoe.mjs — a hanging sprig: a red bow, three long green leaves and white berries.
import { P, rot, both, C, draw } from '../../styles/_brutal-hand-3.mjs'

const leaf = P('M12 9C8.6 11.4 8.4 17.4 12 21.8C15.6 17.4 15.4 11.4 12 9Z')
export default () => draw('GRW', [
  ...[52, -52, 0].flatMap(a => [{ s: rot(leaf, a, 12, 8.4), c: 'G' }, { i: rot(P('M12 14.6V18.4'), a, 12, 8.4), w: 0.95 }]),
  { s: C(9.1, 11.4, 2.4), c: 'W' }, { s: C(14.9, 11.4, 2.4), c: 'W' }, { s: C(12, 14, 2.4), c: 'W' },
  { s: both(P('M12 6C9.6 2.4 6.4 1.2 5.2 2.4C4 3.8 4.6 8 6 9C7.4 9.8 10.4 8.4 12 6Z')), c: 'R' },
  { s: C(12, 6, 1.9), c: 'R' },
], { w: 1.25, at: [0.98, 0, 0] })
