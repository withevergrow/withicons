// forge/hand/brutal/command.mjs — the command key: a chunky keycap carrying the looped square.
import { P, R, sc, draw } from '../../styles/_brutal-hand-3.mjs'

const loop = 'M9.6 9.2H14.4V14H9.6ZM9.6 9.2H7.7A1.9 1.9 0 1 1 9.6 7.3ZM14.4 9.2V7.3A1.9 1.9 0 1 1 16.3 9.2ZM14.4 14H16.3A1.9 1.9 0 1 1 14.4 15.9ZM9.6 14V15.9A1.9 1.9 0 1 1 7.7 14Z'
export default () => draw('YO', [
  { s: R(2.4, 2.4, 19.2, 19.2, 3.6), c: 'O' },
  { s: R(2.4, 2.4, 19.2, 16.2, 3.4), c: 'Y' },
  { i: sc(P(loop), 0.9, 0.9, 12, 1.4), w: 1.45 },
], { w: 1.35 })
