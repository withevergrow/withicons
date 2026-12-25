// forge/hand/brutal/cctv.mjs — a bullet security camera on its wall bracket, lens and red light
import { art, ci, el, rr, P, T, F } from '../../styles/_brutal-hand-5.mjs'


const q = { r: [-20, 12, 10] }
export default () => art(1.4, [
  T('K', 'M14 11.4 L19.4 17', 2.6, { w: 1.25 }),
  P('K', rr(19, 12.8, 3, 8.6, 1)),
  P('W', 'M4.4 6 H17.4 Q19.6 6 19.6 8.2 V11.6 Q19.6 13.8 17.4 13.8 H4.4 Z', q),
  P('B', 'M2.8 4.2 H18.4 Q20.6 4.2 20.6 6.2 V7.8 H2.8 Z', q),
  P('K', el(4.4, 10.2, 2.4, 3.9), q),
  P('T', el(4.2, 10.3, 1.2, 2.2), { ...q, w: 1.1 }),
  P('R', ci(16.4, 10.9, 1), { ...q, w: 1 }),
], 'BKWTR')
