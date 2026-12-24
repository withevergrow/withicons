// forge/hand/brutal/chopsticks.mjs — red chopsticks with gold ends pinching a maki roll.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

const stick = (a, b, c, d) => [{ t: P(`M${a} ${b}L${c} ${d}`), w: 3.2, c: 'R' }, { s: C(a, b, 3.6), c: 'Y', in: true, o: 1 }]
export default () => draw('RYGWO', [
  ...stick(21, 8.4, 7.4, 21),
  { s: C(8, 14.8, 6), c: 'G' }, { s: C(8, 14.8, 4), c: 'W', in: true, o: 1 }, { s: C(8, 14.8, 1.9), c: 'O', in: true, o: 1 },
  ...stick(17.6, 2.8, 4.6, 10.2),
], { w: 1.2 })
