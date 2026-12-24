// forge/hand/brutal/chili.mjs — a red chili curling to its tip, green cap and stem
import { art, P, T, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('R', 'M6.4 7 C9.4 5.2 12.6 6.6 13 9.8 C13.6 14.4 16.4 17 21.4 17.6 C16.8 21.6 9.8 20.6 7 15.6 C5.4 12.6 5 9.4 6.4 7 Z'),
  F('W', [['M8.8 11.6 C9.2 13.6 10 15 11.4 16.2', 1.15]]),
  T('G', 'M9.4 6.4 C9 4.6 9.8 3.4 11.8 2.8', 2.6),
  P('G', 'M5.4 8.6 C5.4 6 7.2 4.8 9.4 4.8 C11.8 4.8 13.6 6 13.8 8.6 C12.4 9.8 11.4 8 10.4 8.6 C9.4 10 8.6 8.6 7.8 8.4 C7 8.4 6.4 9.6 5.4 8.6 Z'),
], 'RGW')
