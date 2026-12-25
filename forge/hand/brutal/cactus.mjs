// forge/hand/brutal/cactus.mjs — a potted saguaro with spines and a pink bloom
import { art, ci, rr, pg, P, L, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('G', [['M12 6.6 V17', 5.4], ['M12 13.6 H8.4 Q5.4 13.6 5.4 11 V9.6', 3.2], ['M12 12.2 H15.8 Q18.6 12.2 18.6 9.6 V7.4', 3.2]]),
  F('A', [['M10.9 6.8 V9.4 M10.9 11.4 V14 M5 9.7 V10.9 M18.2 7.6 V9', 0.95]]),
  L('M13.4 6.6 V7.6 M13.4 9.8 V10.8', 0.8),
  P('P', [ci(10.6, 3.4, 1.3), ci(13.4, 3.4, 1.3), ci(12, 2.5, 1.3)], { w: 1.15 }),
  P('O', pg('7,17.4 17,17.4 15.8,21.8 8.2,21.8', 0.7)),
  P('O', rr(6, 15.6, 12, 2.6, 0.8)),
], 'GOPA')
