// forge/hand/brutal/zap-off.mjs — a whole lightning bolt struck out by one clean red bar.
import { P, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('YR', [
  { s: P('M15.4 1.6L4 13.4H9.8L7.8 22.4L20 10.4H14.2Z'), c: 'Y' },
  { t: P('M3.2 3.2L20.8 20.8'), w: 3.5, c: 'R', o: 1.05, g: 's' },
], { w: 1.4 })
