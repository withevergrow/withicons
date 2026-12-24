// forge/hand/brutal/kalash.mjs — a gold kalash with a red band, a crown of mango leaves and a coconut.
import { P, rot, E, R, draw } from '../../styles/_brutal-hand-3.mjs'

const leaf = P('M12 11.4C8.7 8.6 8.6 4.6 12 .8C15.4 4.6 15.3 8.6 12 11.4Z')
export default () => draw('YGNR', [
  ...[-74, 74, -40, 40].map(a => ({ s: rot(leaf, a, 12, 11.4), c: 'G' })),
  { s: P('M12 1.7C15 3 15.7 5.4 15.5 7.4C15.2 9.8 13.8 11 12 11C10.2 11 8.8 9.8 8.5 7.4C8.3 5.4 9 3 12 1.7Z'), c: 'N' },
  { i: P('M12 3.4V6.6'), w: 1 },
  { s: R(8, 19.4, 8, 2.6, 1), c: 'Y' },
  { s: E(12, 16, 8, 5), c: 'Y' },
  { s: R(0, 14.5, 24, 3), c: 'R', in: true, o: 1.1 },
  { s: R(6.9, 9.6, 10.2, 2.8, 1.3), c: 'Y' },
], { w: 1.25 })
