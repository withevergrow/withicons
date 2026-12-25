// forge/hand/brutal/mithai-box.mjs — an open pink sweet box with a gold band, filled with laddoo, barfi and peda.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('PYOG', [
  { s: C(6.3, 8.4, 3.7), c: 'O' }, { i: P('M5.2 7h.01M7.6 6.8h.01M6.4 8.8h.01'), dot: 0.45 },
  { s: C(17.7, 8.4, 3.7), c: 'Y' }, { i: C(17.7, 8, 1.1), w: 0.8 },
  { s: P('M12 2.6L16.6 8L12 13.4L7.4 8Z'), c: 'G' }, { s: P('M12 5.6L14 8L12 10.4L10 8Z'), c: 'W', bare: true },
  { s: R(2, 10.8, 20, 10.6, 1.5), c: 'P' },
  { s: R(9.6, 0, 4.8, 30), c: 'Y', in: true },
  { s: P('M0 0H24V13.4H0Z'), c: 'Y', in: true },
])
