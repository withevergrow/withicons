// forge/hand/brutal/rose.mjs — a single red rose: wrapped petals over a green calyx, stem and two leaves.
import { P, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RGP', [
  { t: P('M12 12V21.6'), w: 3.4, c: 'G' },
  { s: P('M12 20.4C8 20.8 5 18.6 4.4 14.8C8.4 14.4 11.4 16.4 12 20.4Z'), c: 'G' }, { s: P('M12 18.6C16 19 19 16.8 19.6 13C15.6 12.6 12.6 14.6 12 18.6Z'), c: 'G' },
  { s: P('M5.4 4.4C7 4.8 8 4 9 2.8C10.4 1.4 13.6 1.4 15 2.8C16 4 17 4.8 18.6 4.4C19.8 10 16.8 14 12 14C7.2 14 4.2 10 5.4 4.4Z'), c: 'R' },
  { s: P('M4 2C10.4 4.6 13.6 8.6 13 15H0Z'), c: 'P', in: true, o: 1.1 },
  { s: P('M20 3C15.4 4.6 11.4 9 10.8 15H24Z'), c: 'R', in: true, o: 1.1 },
  { i: P('M9.8 4.6C11.2 3.4 13.6 3.8 13.8 5.6'), w: 1.1 },
], { w: 1.35, at: [0.97, 0, -0.1] })
