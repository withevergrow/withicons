// forge/hand/brutal/peacock-feather.mjs — a peacock plume: green vane with cut barbs, a bronze, sky and blue eye, and a gold quill.
import { P, rot, both, C, E, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 38, 12, 12)
export default () => draw('GOTBY', [
  { t: o(P('M12 15V23')), w: 3.6, c: 'Y' },
  { s: o(P('M12 .8C16.8 1.6 19.2 5 19 9.2C18.8 13.4 15.6 17.2 12 19C8.4 17.2 5.2 13.4 5 9.2C4.8 5 7.2 1.6 12 .8Z')), c: 'G' },
  { i: o(both(P('M18.8 14L15.4 13.4M16.6 17L13.8 15.8'))), w: 1 },
  { s: o(E(12, 7.8, 4.6, 5.1)), c: 'O', in: true, o: 1.1 },
  { s: o(E(12, 8.6, 3, 3.6)), c: 'T', in: true, o: 1.1 },
  { s: o(C(12, 9.4, 1.5)), c: 'B', bare: true },
], { w: 1.3 })
