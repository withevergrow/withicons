// forge/hand/brutal/shoe.mjs — a high-top sneaker: toe cap, laces, thick sole
import { art, ci, rr, P, F, L } from '../../styles/_brutal-hand-5.mjs'


export default () => art(1.4, [
  P('R', 'M3.8 4.6 Q3.8 3.8 4.6 3.8 H10.2 Q11 3.8 11.2 4.6 L12 8 C13.2 10.6 15.2 11.4 17.4 11.8 C20.2 12.4 21.8 14 21.8 16.6 V18 H3 C3.6 13 3.8 9 3.8 4.6 Z'),
  P('W', 'M16.4 19 C16.2 15.4 17.4 12.8 19 11 H24 V19 Z', { in: 1, w: 1.15 }),
  P('Y', 'M2 9 H6.2 V19 H2 Z', { in: 1, w: 1.15 }),
  F('W', [['M8.6 7 L11 6.4 M9.2 10 L12 8.8 M11 12.8 L13.8 11', 1.25]], { free: 1 }),
  P('W', rr(2.2, 16.6, 20, 3.8, 1.7)),
], 'RWY')
