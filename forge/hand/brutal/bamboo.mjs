// forge/hand/brutal/bamboo.mjs — three bamboo canes with raised nodes and slim leaves.
import { P, rot, R, draw } from '../../styles/_brutal-hand-3.mjs'

const cane = (x, y, ns) => [{ s: R(x - 2, y, 4, 21.6 - y, 0.7), c: 'G' }, ...ns.map(n => ({ s: R(x - 2.6, n, 5.2, 1.9, 0.9), c: 'L', o: 1.1 }))]
const leaf = (x, y, a, l) => ({ s: rot(P(`M${x} ${y}C${x + l * 0.3} ${y - 3.2} ${x + l * 0.7} ${y - 2.4} ${x + l} ${y}C${x + l * 0.7} ${y + 1.6} ${x + l * 0.3} ${y + 1.8} ${x} ${y}Z`), a, x, y), c: 'L' })
export default () => draw('GL', [
  ...cane(18.4, 9.4, [14.6]), ...cane(5.6, 11.4, [16]),
  leaf(13.6, 7.6, -28, 8.4), leaf(10.4, 9.8, 205, 8.4),
  ...cane(12, 2.2, [7.2, 14.4]),
], { w: 1.2, hex: { L: '#A6E05A' } })
