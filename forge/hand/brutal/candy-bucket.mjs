// forge/hand/brutal/candy-bucket.mjs — a pumpkin trick-or-treat pail heaped with a lollipop, candy corn and a wrapped sweet.
import { P, C, R, rot, draw } from '../../styles/_brutal-hand-3.mjs'

const q = s => rot(P(s), -24, 16.2, 6.6)
export default () => draw('OPTYW', [
  { t: P('M8.6 6V13'), w: 3, c: 'W' },
  { s: P('M12.4 2.2Q13.2 1.6 13.8 2.4L17 11H9.6Z'), c: 'Y' },
  { s: P('M9 1H17V5H9Z'), c: 'W', in: true, o: 1 },
  { s: C(7.6, 6, 3.7), c: 'P' }, { i: P('M7.5 6.2C8.6 5.2 9.6 7 8.1 7.7C6 8.6 5 5.8 6.8 4.7'), w: 0.95 },
  { s: q('M18.2 5.6L21 3.8V9.6L18.2 8Z'), c: 'T' },
  { s: q('M13.2 6.8A2.9 2.7 0 1 1 19 6.8A2.9 2.7 0 1 1 13.2 6.8Z'), c: 'T' },
  { i: q('M15 4.9Q16 6.8 15 8.7'), w: 0.9 },
  { s: P('M4 11.4H20C20.4 15.8 19.8 19 17.4 21.4C16.8 21.9 16.2 22 15.4 22H8.6C7.8 22 7.2 21.9 6.6 21.4C4.2 19 3.6 15.8 4 11.4Z'), c: 'O' },
  { i: P('M8.2 14.3L10.4 16.6H6.5ZM15.8 14.3L17.5 16.6H13.6ZM6.6 17.9L8.8 18.5L9.8 18L11 18.8L12 18.2L13 18.8L14.2 18L15.2 18.5L17.4 17.9C16.6 19.9 14.6 20.7 12 20.7C9.4 20.7 7.4 19.9 6.6 17.9Z'), fill: true },
  { s: R(2.5, 10, 19, 3.2, 1.5), c: 'Y' },
], { w: 1.15 })
