// forge/hand/brutal/diya.mjs — a clay lamp: gold rim, dotted band and a two-tone flame standing on its wick.
import { P, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('NOY', [
  { s: P('M12 1.4C14.4 4.4 15.9 6.6 15.9 9C15.9 11.4 14.2 13 12 13C9.8 13 8.1 11.4 8.1 9C8.1 6.6 9.6 4.4 12 1.4Z'), c: 'O' },
  { s: P('M12 6.6C13.2 8.2 13.7 9 13.7 10C13.7 11 13 12.4 12 12.4C11 12.4 10.3 11 10.3 10C10.3 9 10.8 8.2 12 6.6Z'), c: 'Y', bare: true },
  { s: P('M8.4 18.6H15.6L17 21.7H7Z'), c: 'N' },
  { s: P('M1.7 11.8H22.3C21.4 17.2 17 20 12 20C7 20 2.6 17.2 1.7 11.8Z'), c: 'N' },
  { s: P('M0 0H24V14.4H0Z'), c: 'Y', in: true },
  { i: P('M8 16.9h.01M12 17.3h.01M16 16.9h.01'), dot: 0.65 },
], { at: [0.98, 0, 0.2] })
