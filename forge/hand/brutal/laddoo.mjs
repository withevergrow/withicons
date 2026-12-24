// forge/hand/brutal/laddoo.mjs — three round laddoos, grainy with a pistachio on top, piled on a gold plate.
import { P, C, E, draw } from '../../styles/_brutal-hand-3.mjs'

const ball = (x, y) => [{ s: C(x, y, 4.6), c: 'O' }, { i: P(`M${x - 2} ${y - 1}h.01M${x + 0.2} ${y - 2.3}h.01M${x + 2.2} ${y - 0.6}h.01M${x} ${y + 0.4}h.01`), dot: 0.42 }]
export default () => draw('OYG', [
  { s: P('M1.8 17.6H22.2C21.4 20.4 19 21.6 16.4 21.6H7.6C5 21.6 2.6 20.4 1.8 17.6Z'), c: 'Y' },
  ...ball(12, 6.8), { s: E(12, 3.2, 1.9, 1.2, -20), c: 'G' },
  ...ball(7.4, 13.8), ...ball(16.6, 13.8),
  { s: P('M1.8 17H22.2C21.4 20.4 19 21.6 16.4 21.6H7.6C5 21.6 2.6 20.4 1.8 17Z'), c: 'Y' },
], { w: 1.3 })
