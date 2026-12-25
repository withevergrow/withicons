// forge/hand/brutal/volcano.mjs — an erupting cone: lava spill, fountain and ash cloud
import { art, ci, pg, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('K', [ci(8.2, 5.6, 2.5), ci(12.2, 4.7, 2.9), ci(16, 5.7, 2.4)]),
  P('R', 'M9.4 11.4 C10.6 10 10.2 9 10.8 7.4 C11.8 8.6 12.6 8.4 13 6.8 C14.2 8.2 13.6 10 14.8 11.4 Z'),
  P('N', pg('8.4,10.4 15.6,10.4 21.8,21.2 2.2,21.2', 1)),
  P('R', 'M6 8 H18 L17.2 13 C17.2 15 15.2 15 15 13.6 C14.8 12.6 13.6 12.8 13.6 14 V17 C13.6 18.8 11.2 18.8 11.2 17 V14.4 C11.2 13.2 9.8 13.2 9.6 14.4 C9.2 16.2 6.8 16 7 14 Z', { in: 1, w: 1.2 }),
  F('Y', [['M10.2 11.8 H13.8', 0.95]]),
], 'NRYK')
