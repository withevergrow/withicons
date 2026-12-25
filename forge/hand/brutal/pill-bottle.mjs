// forge/hand/brutal/pill-bottle.mjs — an amber pill bottle with ridged cap, label and a capsule
import { art, rr, P, L, F, T } from '../../styles/_brutal-hand-5.mjs'


export default () => art(1.4, [
  P('O', rr(4.4, 6, 12.8, 15.4, 2.2)),
  P('W', 'M2 10.4 H20 V17.4 H2 Z', { in: 1, w: 1.2 }),
  F('R', [['M8 12 V15.8 M6.1 13.9 H9.9', 1.6]], { free: 1 }),
  L('M12.2 12.8 H14.8 M12.2 15 H14', 1),
  P('W', rr(3.2, 2.4, 15.2, 4.6, 1.2)),
  L('M6.6 3.6 V5.8 M9.4 3.6 V5.8 M12.2 3.6 V5.8 M15 3.6 V5.8', 1),
  T('B', 'M15 20 L19.6 15.4', 4.4, { w: 1.25 }),
  P('Y', 'M12.4 12.8 L22.2 22.6 V26 H8 V12.8 Z', { in: 1, w: 1.1 }),
], 'OWBYR')
