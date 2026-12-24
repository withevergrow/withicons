// forge/hand/brutal/mic-vocal.mjs — a stage microphone: steel mesh head, gold collar and a tapering violet handle.
import { P, rot, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 45, 12, 12)
export default () => draw('KVY', [
  { s: o(P('M8.8 10H15.2L13.8 23.6C13.6 24.6 10.4 24.6 10.2 23.6Z')), c: 'V' }, { i: o(P('M12 15.4V17.6')), w: 1.3 },
  { s: o(C(12, 4.2, 5.6)), c: 'K' }, { i: o(P('M9.6 0V8M12 -1V9M14.4 0V8M7 2.4H17M7 5H17')), w: 0.75 },
  { s: o(R(7.4, 8, 9.2, 3.2, 1.2)), c: 'Y' },
], { w: 1.35, at: [0.95, -0.4, 0.4] })
