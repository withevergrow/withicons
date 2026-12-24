// forge/hand/brutal/printer-check.mjs — a printer with paper in and out, a green check on the corner
import { art, rr, pg, dot, P, L, F, badge } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('W', rr(6.4, 2.6, 11.2, 7, 0.9)),
  P('K', rr(2.2, 7.6, 19.6, 9.6, 2.2)),
  F('G', [[dot(5.6, 10.7), 1.5]]),
  P('W', pg('6,13.2 18,13.2 18,21.2 6,21.2', 0.8)),
  L('M8.8 16 H13 M8.8 18.6 H12', 1),
  badge('check', 18, 17.8, 4.1),
], 'KWG')
