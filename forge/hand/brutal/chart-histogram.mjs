// forge/hand/brutal/chart-histogram.mjs — touching bars rising and falling on an L axis
import { art, rr, P, T } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('Y', rr(5.6, 13, 4.2, 7.4, 0.5)),
  P('P', rr(9.4, 7.6, 4.2, 12.8, 0.5)),
  P('B', rr(13.2, 3.8, 4.2, 16.6, 0.5)),
  P('G', rr(17, 10.4, 4.2, 10, 0.5)),
  T('K', 'M3.6 3.4 V18.2 Q3.6 20.4 5.8 20.4 H21', 2.5),
], 'PYBGK')
