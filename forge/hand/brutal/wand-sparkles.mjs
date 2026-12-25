// forge/hand/brutal/wand-sparkles.mjs — a violet magic wand with a white tip throwing three four-point sparkles.
import { P, rot, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 45, 12, 12)
const spark = (x, y, r) => P(`M${x} ${y - r}Q${x + r * 0.28} ${y - r * 0.28} ${x + r} ${y}Q${x + r * 0.28} ${y + r * 0.28} ${x} ${y + r}Q${x - r * 0.28} ${y + r * 0.28} ${x - r} ${y}Q${x - r * 0.28} ${y - r * 0.28} ${x} ${y - r}Z`)
export default () => draw('VYPW', [
  { s: o(R(9.4, 8.2, 5.2, 16.2, 1.3)), c: 'V' }, { s: o(R(0, 0, 24, 12.4)), c: 'W', in: true, o: 1.2 },
  { s: spark(7, 6.6, 5), c: 'Y', g: 'a' }, { s: spark(18.6, 4.6, 3.6), c: 'P', g: 'a' }, { s: spark(19.4, 14.8, 3.6), c: 'Y', g: 'a' },
], { w: 1.2, at: [0.95, -0.2, 0.4] })
