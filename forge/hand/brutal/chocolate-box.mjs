// forge/hand/brutal/chocolate-box.mjs — an open heart box of assorted chocolates on cream paper.
import { C, R, heart, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RCDNP', [
  { s: heart(12, 12, 20.4), c: 'R' }, { s: heart(12, 12, 16), c: 'C', in: true, o: 1.1 },
  { s: C(8.2, 8.4, 2.1), c: 'D' }, { s: R(13.8, 6.4, 4, 4, 0.9), c: 'N' },
  { s: C(12, 12.2, 2), c: 'P' },
  { s: C(16, 12.8, 1.9), c: 'D' }, { s: C(8, 13, 1.8), c: 'N' }, { s: heart(12, 17, 4), c: 'D' },
], { w: 1.15 })
