// forge/hand/brutal/bat.mjs — a little bat on the wing: scalloped wings, pricked ears, yellow eyes and two fangs.
import { P, C, both, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('VUPY', [
  { s: both(P('M12 9.4C9.6 8.8 8 7.4 7.4 5.6C5 5.6 2.8 7.4 1.8 10.6C1.6 12.6 1.8 14.4 2.2 16C3.4 14.6 5 14.4 6.2 15.6C7.2 14.6 8.6 14.8 9.4 16.4L12 17Z')), c: 'V' },
  { i: both(P('M7.4 5.9C6.8 9 6.4 12 6.2 15.2')), w: 1 },
  { s: P('M12 6.6C15 6.6 16.4 8.8 16 11.6C15.6 15.4 14 18.8 12 20.2C10 18.8 8.4 15.4 8 11.6C7.6 8.8 9 6.6 12 6.6Z'), c: 'U' },
  { s: both(P('M8.2 10L8.2 4.2L11.6 7.2Z')), c: 'P' },
  { s: P('M12 6.6C15.2 6.6 16.8 8.4 16.6 10.8C16.4 13.2 14.6 14.4 12 14.4C9.4 14.4 7.6 13.2 7.4 10.8C7.2 8.4 8.8 6.6 12 6.6Z'), c: 'U' },
  { s: both(C(10, 10, 1.15)), c: 'Y', bare: true }, { i: P('M10.2 10.1h.01M13.8 10.1h.01'), dot: 0.5 },
  { i: P('M9.8 11.9Q12 13 14.2 11.9'), w: 0.9 }, { s: P('M10.3 12.4L11 14L11.6 12.7ZM13.7 12.4L13 14L12.4 12.7Z'), c: 'W', bare: true },
], { w: 1.2, hex: { U: '#7443E0' } })
