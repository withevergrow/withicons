// forge/hand/brutal/reindeer.mjs — a reindeer face: branching antlers, soft ears, a cream muzzle and a big red nose.
import { P, both, E, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('NRCD', [
  { t: both(P('M9.4 9C8.6 6.4 6.4 5.4 3.4 5.6M6.8 6L7.2 2.6M4.2 5.6L2.8 3')), w: 3, c: 'D' },
  { s: both(P('M8.6 10.4C6.4 8.4 3.6 8.4 1.8 9.8C3 12.6 6 13.4 8.6 12.6Z')), c: 'N' },
  { s: P('M12 7.4C15.6 7.4 17.6 9.6 17.4 12.8L16.6 17.6C16.2 20.6 14.4 22.2 12 22.2C9.6 22.2 7.8 20.6 7.4 17.6L6.6 12.8C6.4 9.6 8.4 7.4 12 7.4Z'), c: 'N' },
  { s: E(12, 18.2, 5.6, 4.2), c: 'C' },
  { i: P('M9.4 11.7h.01M14.6 11.7h.01'), dot: 0.9 },
  { s: E(12, 16.8, 2.4, 1.9), c: 'R', g: 's', flat: true },
], { w: 1.2 })
