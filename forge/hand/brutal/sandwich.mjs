// forge/hand/brutal/sandwich.mjs — a triangle-cut sandwich: toast on top, lettuce, tomato, cheese
import { art, rr, pg, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.2, [
  P('N', pg('2.4,10.4 15.6,3 21.6,10.4', 1.1)),
  P('C', rr(2.6, 17.6, 18.8, 3.7, 1.2)),
  P('R', rr(3.2, 14.2, 17.6, 3.6, 1.2)),
  P('Y', pg('9,14.6 20.4,14.6 15.4,19.4', 0.5)),
  P('G', 'M2.2 12.4 H21.8 V13.6 C21.8 15.8 19 15.9 18.4 14.6 C17.7 16.1 15.4 16.1 14.7 14.6 C14 16.1 11.6 16.1 10.9 14.6 C10.2 16.1 7.9 16.1 7.2 14.6 C6.3 16.1 2.2 15.9 2.2 13.6 Z'),
  P('C', rr(2.4, 9.2, 19.2, 3.6, 1.2)),
], 'NCGRY')
