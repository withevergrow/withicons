// forge/hand/brutal/gavel.mjs — a judge's gavel with brass bands, struck above its sound block.
import { rot, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, -45, 9.4, 8.6)
export default () => draw('NYD', [
  { s: R(1.8, 18.2, 11.4, 3.4, 1.2), c: 'D' },
  { s: o(R(7.9, 9, 3, 16.6, 1.4)), c: 'N', g: 'a' },
  { s: o(R(3.2, 4.4, 12.4, 8.4, 1)), c: 'N', g: 'a' },
  { s: o(R(5.3, 0, 2, 18)), c: 'Y', in: true, o: 1, g: 'a' }, { s: o(R(11.5, 0, 2, 18)), c: 'Y', in: true, o: 1, g: 'a' },
], { w: 1.3 })
