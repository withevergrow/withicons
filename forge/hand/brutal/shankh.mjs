// forge/hand/brutal/shankh.mjs — a conch standing on its tail: stacked spire, cream body and a pink opening.
import { P, mv, rot, C, E, sm, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => mv(rot(s, 32, 12, 12), 0.4, 0)
export default () => draw('CPO', [
  { s: o(C(12, 2.6, 1.7)), c: 'O' }, { s: o(E(12, 4.9, 3.6, 2.1)), c: 'C' }, { s: o(E(12, 7.9, 5.7, 2.9)), c: 'C' },
  { s: o(sm([[12, 7.4], [17, 8.3], [19.4, 11.4], [18, 15.4], [14.4, 19], [12.4, 22.9], [10.6, 22.7], [10, 19], [6.4, 15.6], [4.8, 11.6], [7, 8.3]])), c: 'C' },
  { s: o(P('M17 11.2C17 15.4 13.4 17 11.8 21.4C10.8 17.4 12.6 12.6 17 11.2Z')), c: 'P', in: true, o: 1.1 },
  { i: o(P('M7.4 11.6C8.6 12.8 10.4 13 12 12.2')), w: 1.1 },
], { w: 1.35 })
