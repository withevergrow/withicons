// forge/hand/brutal/santa-hat.mjs — a red hat folding over to a white pompom, with a fat fur brim.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RW', [
  { s: P('M4 17.4C4.4 9.4 8.2 2.8 13.4 2.8C17.8 2.8 20.4 6.6 20.8 11.4L17.4 12.2C16.8 10 16 9 14.8 8.8C15.8 11.6 18.4 13.6 19 17.4Z'), c: 'R' },
  { i: P('M14.8 8.8C13.8 8.2 12.8 8.2 11.8 8.6'), w: 1.2 },
  { s: C(19, 12.2, 2.9), c: 'W' },
  { s: R(1.8, 15.6, 19.4, 5.8, 2.7), c: 'W' },
], { w: 1.5 })
