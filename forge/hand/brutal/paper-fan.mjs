// forge/hand/brutal/paper-fan.mjs — an open folding fan: red and cream pleats, wooden ribs and a gold rivet with a tassel.
import { C, join, draw } from '../../styles/_brutal-hand-3.mjs'

const [X, Y] = [12, 17.2], pt = (r, a) => [X + r * Math.cos(a * Math.PI / 180), Y + r * Math.sin(a * Math.PI / 180)]
const wedge = (r0, r1, a, b) => [{ p: [...Array.from({ length: 9 }, (_, k) => pt(r1, a + (b - a) * k / 8)), ...Array.from({ length: 9 }, (_, k) => pt(r0, b - (b - a) * k / 8))], z: true }]
export default () => draw('RCNY', [
  { s: wedge(0, 6, -166, -14), c: 'N' }, { i: join(...[-128, -90, -52].map(a => [{ p: [pt(0, a), pt(5, a)], z: false }])), w: 0.95 },
  { s: wedge(4.8, 14, -170, -10), c: 'R' },
  ...[1, 3, 5].map(k => ({ s: wedge(0, 20, -170 + k * 160 / 7, -170 + (k + 1) * 160 / 7), c: 'C', in: true, o: 1.1 })),
  { s: C(X, Y, 1.9), c: 'Y' },
], { w: 1.25, at: [0.76, 0, 1.6] })
