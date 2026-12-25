// forge/hand/brutal/flag-checkered.mjs — a race flag rippling from its pole
import { art, P, T, I } from '../../styles/_brutal-hand-5.mjs'

const X = [5, 9, 13, 17, 21], Y = [-1.2, 0.3, -0.5, -1.3, 0]
const cell = (i, j) => `M${X[i]} ${3.6 + 3.3 * j + Y[i]} L${X[i + 1]} ${3.6 + 3.3 * j + Y[i + 1]} v3.3 L${X[i]} ${6.9 + 3.3 * j + Y[i]} Z`
const CELLS = [0, 1, 2, 3].flatMap(i => [0, 1, 2].filter(j => (i + j) % 2).map(j => cell(i, j)))

export default () => art(1.4, [
  P('W', 'M5 2.6 C8 3.4 10 4.4 13 3.1 C16 1.8 18.4 2.6 21 3.6 V13.6 C18.4 12.4 16 11.7 13 13 C10 14.3 8 13.4 5 12.4 Z'),
  I(CELLS, { in: 1 }),
  T('R', 'M4.6 3 V20.6', 2.8),
], 'WR')
