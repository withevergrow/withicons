// forge/hand/brutal/globe-lock.mjs — a whole globe with a small gold padlock on its corner.
import { P, C, E, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BTYK', [
  { s: C(10.8, 10.8, 8.8), c: 'B' }, { s: E(10.8, 10.8, 4, 8.8), c: 'T', in: true, o: 1.1 }, { i: P('M2.2 10.8H19.4'), w: 1.1 },
  { t: P('M14.6 16V13.6C14.6 10.2 19.4 10.2 19.4 13.6V16'), w: 3, c: 'K', g: 's' },
  { s: R(12.4, 14.6, 9.2, 7, 1.5), c: 'Y', g: 's' }, { i: P('M17 17.4V18.8'), w: 1.4, g: 's' },
], { w: 1.3 })
