// forge/hand/brutal/avatar-panda.mjs — a giant panda: dark round ears and eye patches on a white face
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'


export default () => draw('WMP', [
  { s: join(C(5.2, 5.8, 3.3), C(18.8, 5.8, 3.3)), c: 'M' },
  { s: P('M12 3.8C17.6 3.8 21 7.6 21 12.8C21 18 17.4 21 12 21C6.6 21 3 18 3 12.8C3 7.6 6.6 3.8 12 3.8Z'), c: 'W' },
  { s: both(E(8, 12, 2.3, 2.9, 32)), c: 'M', bare: true },
  { s: both(E(6.2, 16.2, 1.2, 0.8)), c: 'P', bare: true },
  { i: P('M8.3 11.8h.01M15.7 11.8h.01'), dot: 1, out: true, flat: true, g: 'a' }, { s: join(C(8.65, 11.4, 0.36), C(16.05, 11.4, 0.36)), c: 'W', bare: true, g: 'a' },
  { i: E(12, 15.2, 1.5, 1), fill: true }, { i: P('M12 15.4V16.8M9.8 17C10.4 18.2 11.6 18.2 12 16.8C12.4 18.2 13.6 18.2 14.2 17'), w: 0.85 },
], { w: 1.4 })
