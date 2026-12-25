// forge/hand/brutal/watermelon.mjs — a juicy wedge: striped rind, white pith, red flesh, seeds
import { art, drop, P, F, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('G', 'M1.8 6.4 H22.2 A10.2 12.6 0 0 1 1.8 6.4 Z'),
  F('D', [['M6.4 14.6 L4.9 16 M9.6 16.4 L9 18.6 M14.4 16.4 L15 18.6 M17.6 14.6 L19.1 16', 1.1]]),
  F('W', 'M3.9 0 H20.1 V6.4 A8.1 9.9 0 0 1 3.9 6.4 Z'),
  F('R', 'M5.2 0 H18.8 V6.4 A6.8 8.3 0 0 1 5.2 6.4 Z'),
  S(F('M', [[8.4, 9], [12, 9], [15.6, 9], [10.2, 12], [13.8, 12]].map(([x, y]) => drop(x, y, 0.6)))),
], 'RGWD')
