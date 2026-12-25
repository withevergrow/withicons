// forge/hand/brutal/cloud-lock.mjs — a cloud guarded by a padlock
import { art, ci, rr, P, I, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('T', [ci(7, 11.6, 4.6), ci(12.6, 8.4, 5.6), ci(17.6, 11.8, 4.2), rr(7, 9, 10.6, 7.05, 0.4)]),
  S(P('K', [['M9.4 15.6 V13.6 A2.8 2.8 0 0 1 15 13.6 V15.6', 2.2]], { w: 1.15 }), P('Y', rr(7.4, 14.8, 9.6, 7, 1.5)), I([ci(12.2, 17.8, 0.95), ['M12.2 18 V19.7', 0.95]])),
], 'TYK')
