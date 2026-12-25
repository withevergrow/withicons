// forge/hand/brutal/rakhi.mjs — a rakhi: a red thread with gold beads and forked ends, a scalloped medallion and a sky gem.
import { P, rot, both, C, scallop, join, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, -35)
export default () => draw('RYPT', [
  { t: o(join(P('M3 12H21'), both(P('M3.6 12L0.8 9.9M3.6 12L0.8 14.1')))), w: 3, o: 1, c: 'R' },
  { s: o(C(5, 12, 1.9)), c: 'Y' }, { s: o(C(19, 12, 1.9)), c: 'Y' },
  { s: scallop(12, 12, 6.1, 0.6, 10), c: 'Y' },
  { s: C(12, 12, 4.3), c: 'P', in: true, o: 1.1 },
  { s: C(12, 12, 1.9), c: 'T' }, { s: C(11.4, 11.4, 0.5), c: 'W', bare: true },
], { w: 1.15, at: [0.93, 0, 0] })
