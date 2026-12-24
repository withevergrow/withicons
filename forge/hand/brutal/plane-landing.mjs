// forge/hand/brutal/plane-landing.mjs — the same airliner gliding down to the runway, nose low, wheels out.
import { P, rot, sc, mv, draw } from '../../styles/_brutal-hand-3.mjs'

const q = s => mv(rot(sc(P(s), 0.86), 12), 0, -1.5)
export default () => draw('TBWKR', [
  { s: q('M12.4 9.4H16.2L11.2 4.2H8.8Z'), c: 'B' },
  { s: q('M3.6 10.6L1.8 4H5.4L10.4 9.6Z'), c: 'R' },
  { i: q('M17 14V17.4'), w: 1.3, out: true }, { s: q('M15.3 16.8A1.7 1.7 0 1 1 18.7 16.8A1.7 1.7 0 1 1 15.3 16.8Z'), c: 'K' },
  { s: q('M2.6 10.6C2.6 9.2 3.6 8.6 5 8.6H16.6C20 8.6 22.6 10.6 22.6 12.4C22.6 14 20.6 14.6 18 14.6H9C5.6 14.6 2.6 13 2.6 10.6Z'), c: 'T' },
  { s: q('M18 7H24V11.6H19.4Q18.3 11.6 18 10.4Z'), c: 'W', in: true, o: 1 },
  { i: q('M9.2 10.7h.01M11.6 10.7h.01M14 10.7h.01M16.2 10.7h.01'), dot: 0.62 },
  { s: q('M10.6 12.4H15.4L10 19H6.8Z'), c: 'B' },
  { t: P('M3.4 20.9H20.6'), w: 3.7, c: 'K', o: 1.1, g: 'a' },
], { w: 1.15 })
