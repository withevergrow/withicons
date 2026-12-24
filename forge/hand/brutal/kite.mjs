// forge/hand/brutal/kite.mjs — a four-colour diamond kite on a ribbon tail with two bows.
import { P, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYBGP', [
  { t: P('M9.8 16.2C8.4 19.4 5.4 16.8 3.6 20.8'), w: 3.6, c: 'P' },
  { s: P('M15.4 1.8L21.8 8.6L9.6 17.2L6 5.6Z'), c: 'R' },
  { s: P('M15.4 1.8L21.8 8.6L13.2 7.2Z'), c: 'Y', in: true, o: 1.1 },
  { s: P('M21.8 8.6L9.6 17.2L13.2 7.2Z'), c: 'B', in: true, o: 1.1 },
  { s: P('M9.6 17.2L6 5.6L13.2 7.2Z'), c: 'G', in: true, o: 1.1 },
], { w: 1.3 })
