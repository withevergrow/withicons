// forge/hand/brutal/api.mjs — an API block wired to three endpoints.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BWYPG', [
  { t: P('M12 13V19M5.2 13V19M18.8 13V19'), w: 2.9, c: 'K', o: 1 },
  { s: R(2, 2.8, 20, 11.4, 2.3), c: 'B' },
  { t: P('M5 11.2L7.2 5.8L9.4 11.2M5.8 9.6H8.6M12 11.2V5.9H14A1.75 1.75 0 0 1 14 9.4H12M18.6 5.9V11.1'), w: 1.5, c: 'W', bare: true },
  ...[5.2, 12, 18.8].map((x, k) => ({ s: C(x, 19.5, 2.3), c: 'YPG'[k], g: 'a' })),
], { w: 1.3 })
