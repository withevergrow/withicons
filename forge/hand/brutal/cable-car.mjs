// forge/hand/brutal/cable-car.mjs — a red gondola hanging from its cable
import { art, ci, P, T, F } from '../../styles/_brutal-hand-5.mjs'


export default () => art(1.4, [
  T('K', 'M2 6 L22 2.6', 2, { w: 1.15 }),
  T('K', 'M12 5 V10', 2, { w: 1.2 }),
  P('Y', ci(12, 4.4, 2)),
  P('R', 'M7 8.8 H17 Q19 8.8 19.4 10.6 L20.6 16.4 Q21 21.4 16.6 21.4 H7.4 Q3 21.4 3.4 16.4 L4.6 10.6 Q5 8.8 7 8.8 Z'),
  F('W', 'M2 17.6 H22 V19.2 H2 Z'),
  P('T', ['M6.9 11 H10.8 V16 H5.8 Z', 'M13.2 11 H17.1 L18.2 16 H13.2 Z'], { w: 1.2 }),
  F('W', [['M8.2 13 L7.7 14.6 M15 12.6 V14.4', 0.9]]),
], 'RTKYW')
