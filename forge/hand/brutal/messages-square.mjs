// forge/hand/brutal/messages-square.mjs — two overlapping speech bubbles with lines of chat
import { art, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('G', 'M4.6 2.8 H14 Q15.8 2.8 15.8 4.6 V10.6 Q15.8 12.4 14 12.4 H7 L2.8 16 V4.6 Q2.8 2.8 4.6 2.8 Z'),
  P('T', 'M10 8.2 H19.4 Q21.2 8.2 21.2 10 V21.4 L17 17.8 H10 Q8.2 17.8 8.2 16 V10 Q8.2 8.2 10 8.2 Z'),
  F('W', [['M11.4 11.8 H18 M11.4 14.6 H15.6', 1.3]]),
], 'TGW')
