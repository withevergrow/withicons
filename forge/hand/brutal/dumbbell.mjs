// forge/hand/brutal/dumbbell.mjs — a gym dumbbell: blue plates, lighter collars, one steel bar.
import { flip, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BKT', [
  { s: R(1.6, 10.4, 20.8, 3.2, 1.2), c: 'K' },
  ...[0, 1].flatMap(k => { const f = s => k ? flip(s) : s; return [
    { s: f(R(1.9, 7.2, 4.6, 9.6, 1.4)), c: 'T' },
    { s: f(R(5.6, 4.6, 3.8, 14.8, 1.4)), c: 'B' },
  ] }),
], { w: 1.45 })
