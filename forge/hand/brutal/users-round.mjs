// forge/hand/brutal/users-round.mjs — two round people: the second stands behind, whole.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BFO', [
  { s: P('M13 20.6V18.2C13 14.8 15 13 17.4 13C20.4 13 22.2 15.2 22.2 18.4V20.6Z'), c: 'O' },
  { s: C(17, 8, 3.4), c: 'F' },
  { s: P('M1.8 20.6V19.4C1.8 15.6 4.8 13.4 8.7 13.4C12.6 13.4 15.6 15.6 15.6 19.4V20.6Z'), c: 'B' },
  { s: C(8.7, 7.6, 4.3), c: 'F' },
], { w: 1.4 })
