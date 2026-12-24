// forge/hand/brutal/avatar-owl.mjs — a brown owl: big golden eyes in pale discs, tufts and a hooked beak
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'


export default () => draw('NCYO', [
  { s: P('M3.4 2.8C6 3 8 3.8 9.4 4.8C11 4.4 13 4.4 14.6 4.8C16 3.8 18 3 20.6 2.8C20.8 5 20.6 6.6 20 8.2C21 10 21.2 11.6 21.2 13C21.2 18 17.6 21.4 12 21.4C6.4 21.4 2.8 18 2.8 13C2.8 11.6 3 10 4 8.2C3.4 6.6 3.2 5 3.4 2.8Z'), c: 'N' },
  { s: P('M12 15.6C14.6 15.6 16.8 17 17.8 19.2L12 23L6.2 19.2C7.2 17 9.4 15.6 12 15.6Z'), c: 'C', bare: true, in: true },
  { s: both(C(7.9, 11.2, 3.9)), c: 'C' },
  { s: both(C(8.1, 11.2, 2)), c: 'Y', o: 0.9 },
  { i: P('M8.1 11.2h.01M15.9 11.2h.01'), dot: 0.95 }, { s: join(C(8.5, 10.8, 0.36), C(16.3, 10.8, 0.36)), c: 'W', bare: true },
  { s: P('M10.4 12.6Q12 11.8 13.6 12.6L12 16.2Z'), c: 'O', o: 1.1 },
  { i: P('M9.4 18.4L10.4 19.2L11.4 18.4M12.6 18.4L13.6 19.2L14.6 18.4'), w: 0.8 },
], { w: 1.35 })
