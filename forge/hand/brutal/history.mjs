// forge/hand/brutal/history.mjs — a clock face with one real circular arrow winding back around it.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BW', [
  { s: C(12.2, 12, 7), c: 'W' },
  { t: P('M6.02 17A7.8 7.8 0 1 0 5.85 7.2'), w: 4.2, c: 'B' },
  { s: P('M2.3 5.9L9 9L4 13.4Z'), c: 'B' },
  { i: P('M12.2 8.6V12.4L15 14'), w: 1.4, out: true, flat: true, g: 'a' },
], { w: 1.3 })
