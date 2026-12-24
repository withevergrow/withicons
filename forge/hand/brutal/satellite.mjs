// forge/hand/brutal/satellite.mjs — a gold-bodied satellite with two gridded blue solar wings, a dish and a signal.
import { P, rot, flip, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 45, 12, 12)
export default () => draw('YBKR', [
  { t: o(P('M4 12H20')), w: 2.9, c: 'K' }, { t: o(P('M12 14V18')), w: 2.9, c: 'K' },
  ...[0, 1].flatMap(k => { const f = s => o(k ? flip(s) : s); return [{ s: f(R(-1, 8.8, 7, 6.4, 0.7)), c: 'B' }, { i: f(P('M2.5 9V15M-1 12H6')), w: 0.9 }] }),
  { s: o(R(8.6, 8, 6.8, 7.4, 1.2)), c: 'Y' },
  { s: o(P('M7.6 21C7.6 18.2 9.4 16.8 12 16.8C14.6 16.8 16.4 18.2 16.4 21Z')), c: 'K' }, { s: o(C(12, 22.2, 1.2)), c: 'R' },
], { w: 1.1, at: [0.89, 0, 0] })
