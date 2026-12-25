// forge/hand/brutal/alpana.mjs — rice-paste floor art: white petals, curls and dots painted on a round of red earth.
import { P, C, scallop, spin, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RWY', [
  { s: C(12, 12, 10), c: 'R' },
  { t: spin(P('M12 8.2C9.8 6.8 9.9 5 12 3.6C14.1 5 14.2 6.8 12 8.2Z'), 8), w: 1, c: 'W', bare: true },
  { s: spin(C(12, 3.9, 0.62), 8, 12, 12, 22.5), c: 'W', bare: true },
  { s: scallop(12, 12, 2.7, 0.35, 6), c: 'Y', o: 1.1, g: 'a', flat: true },
  { s: C(12, 12, 1), c: 'R', o: 0.9, g: 'a' },
], { w: 1.35, hex: { R: '#E2553D' } })
