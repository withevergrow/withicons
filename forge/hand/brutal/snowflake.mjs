// forge/hand/brutal/snowflake.mjs — a six-armed ice crystal: fat cyan arms with one pair of branches each on a white core.
import { P, C, spin, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('TW', [
  { s: C(12, 12, 6.6), c: 'W', o: 1 },
  { t: spin(P('M12 12V3.2M9.5 3.8L12 6.3L14.5 3.8'), 6), w: 3.25, c: 'T' },
], { w: 0.95 })
