// forge/hand/brutal/worm.mjs — a plump earthworm arching over the soil, segments and a friendly eye
import { art, ci, P, L, I } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('P', [['M3.8 18.2 C6.4 18.6 7.4 16.6 7.8 13.6 C8.4 9.4 14 9.4 14.4 13.4 C14.8 17.4 19 17.6 19 13.4 V7.4', 5.2]]),
  L('M4.6 15 L4.4 21 M4.8 13.6 L10.8 15 M7.4 8.4 L10 13.6 M14.6 8.2 L12.2 13 M12 14.8 L17 13.2 M16.8 15 L15.8 20 M16 12.6 L22 12.8', 0.95, { in: 1 }),
  I([ci(18, 7.2, 0.8), ci(20.2, 7.2, 0.8)]),
  L('M18.4 9.3 C18.8 9.8 19.4 9.8 19.8 9.3', 0.75),
], 'PFN')
