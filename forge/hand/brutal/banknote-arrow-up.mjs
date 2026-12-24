// forge/hand/brutal/banknote-arrow-up.mjs — a banknote with its coin seal, a green up badge on the corner
import { art, ci, rr, P, F, badge } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('G', rr(2.2, 5, 19.6, 13, 1.8)),
  F('C', [['M5.4 8.1 V14.9 M5.4 8.1 H18.6 V14.9 H5.4', 0.85]]),
  P('Y', ci(12, 11.5, 2.9), { w: 1.25 }),
  badge('up', 18, 17.6, 4.2, 'T'),
], 'GYC')
