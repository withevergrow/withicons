// forge/hand/brutal/red-lantern.mjs — a round red paper lantern with lit ribs, gold caps, a hanging loop and a tassel.
import { P, E, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYO', [
  { t: P('M12 2.3V4'), w: 3, c: 'Y' },
  { t: P('M12 18V21'), w: 3.6, c: 'R' },
  { s: E(12, 11, 10, 6.9), c: 'R' }, { s: E(12, 11, 6.2, 7.4), c: 'O', in: true, o: 1.1 }, { s: E(12, 11, 2.6, 7.4), c: 'R', in: true, o: 1.1 },
  { s: R(7.4, 2.9, 9.2, 2.8, 0.9), c: 'Y' }, { s: R(7.4, 16.4, 9.2, 2.8, 0.9), c: 'Y' },
], { w: 1.3 })
