// forge/hand/brutal/list.mjs — three bold rows, each led by its own coloured bullet.
import { C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const row = [5.2, 12, 18.8]
export default () => draw('VYPT', [
  { s: row.flatMap(y => R(8.6, y - 2.05, 13.4, 4.1, 1.7)), c: 'V' },
  ...row.map((y, k) => ({ s: C(4.2, y, 2.35), c: 'YPT'[k], g: 'a', o: 1.05 })),
], { w: 1.1 })
