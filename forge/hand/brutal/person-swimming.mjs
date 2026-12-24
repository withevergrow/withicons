// forge/hand/brutal/person-swimming.mjs — a front-crawl swimmer in cap and goggles, arm reaching over the water
import { art, ci, P, T, I, F } from '../../styles/_brutal-hand-5.mjs'


export default () => art(1.4, [
  T('F', 'M3.6 15.4 L11 13.4', 4),
  T('F', 'M8.6 13 L10 6 Q10.4 3.9 12.6 4 L20.2 5.2', 2.9),
  P('F', ci(17, 12, 3.7)),
  P('R', 'M13.3 12.4 A3.7 3.7 0 1 1 20.3 10.3 Z', { w: 1.2 }),
  I(ci(18.9, 12.8, 0.75)),
  P('T', 'M1.8 16.2 C3.6 14.2 5.4 14.2 7.2 15.8 C9 17.4 10.6 17.4 12.4 15.8 C14.2 14.2 15.8 14.2 17.6 15.8 C19 17 20.4 17.2 22 16.4 V19.6 Q22 21.4 20.2 21.4 H3.6 Q1.8 21.4 1.8 19.6 Z'),
  F('W', [['M4.6 18.8 C5.8 17.8 7 17.8 8.2 18.8 M14 18.8 C15.2 17.8 16.4 17.8 17.6 18.8', 1.05]]),
], 'TFRW')
