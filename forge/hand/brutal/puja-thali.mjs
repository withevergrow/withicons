// forge/hand/brutal/puja-thali.mjs — an aarti plate: a gold thali with a lit clay lamp, a pink flower and red kumkum.
import { P, C, E, scallop, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('YONPR', [
  { s: E(12, 16, 10.4, 5.4), c: 'Y' }, { s: E(12, 15.4, 7.8, 3.3), c: 'O', in: true, o: 1.1 },
  { s: P('M12 1.8C14 4.4 14.9 5.8 14.9 7.6C14.9 9.6 13.6 10.8 12 10.8C10.4 10.8 9.1 9.6 9.1 7.6C9.1 5.8 10 4.4 12 1.8Z'), c: 'Y' },
  { s: P('M12 5.8C13 7 13.2 7.6 13.2 8.4C13.2 9.2 12.7 9.9 12 9.9C11.3 9.9 10.8 9.2 10.8 8.4C10.8 7.6 11 7 12 5.8Z'), c: 'O', bare: true },
  { s: P('M7 10.2H17C16.6 14 14.6 15.6 12 15.6C9.4 15.6 7.4 14 7 10.2Z'), c: 'N' },
  { s: scallop(5.8, 14.6, 2.7, 0.5, 5), c: 'P' }, { s: C(5.8, 14.6, 0.75), c: 'Y', bare: true },
  { s: P('M15.4 15.6C16 13 17.2 12 18.2 12C19.2 12 20.4 13 21 15.6C19.6 17 16.8 17 15.4 15.6Z'), c: 'R' },
], { w: 1.2 })
