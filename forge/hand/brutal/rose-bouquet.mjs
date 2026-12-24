// forge/hand/brutal/rose-bouquet.mjs — three red roses and leaves in a pink paper cone tied with a gold bow.
import { P, both, C, draw } from '../../styles/_brutal-hand-3.mjs'

const rose = (x, y, r) => [{ s: C(x, y, r), c: 'R' }, { i: P(`M${x - 1.7} ${y + 0.7}C${x - 2.2} ${y - 1.6} ${x + 0.6} ${y - 2.6} ${x + 1.5} ${y - 0.9}C${x + 2} ${y + 0.8} ${x} ${y + 1.5} ${x - 0.3} ${y + 0.1}`), w: 0.95 }]
export default () => draw('RPGYL', [
  { s: both(P('M7 12C2.6 13 1 10.6 1.4 7.4C5 7 7.4 8.6 7 12Z')), c: 'G' },
  ...rose(12, 5.4, 4), ...rose(6.8, 8.8, 3.9), ...rose(17.2, 8.8, 3.9),
  { s: P('M3.6 11.6L12 13.4L20.4 11.6L14 22H10Z'), c: 'P' },
  { s: P('M3.6 11.6L12 13.4L10 24Z'), c: 'L', in: true, o: 1.1 },
  { s: both(P('M12 17.4C10 15 7.6 14.8 7.4 16.6C7.2 18.8 9.6 19.6 12 17.4Z')), c: 'Y' }, { s: C(12, 17.4, 1.3), c: 'Y' },
], { w: 1.15, hex: { L: '#FFB3D1' }, at: [0.98, 0, 0] })
