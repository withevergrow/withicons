// forge/hand/brutal/handshake.mjs — two hands of different skin tones locked in a firm shake, blue and orange cuffs.
import { P, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('FNBO', [
  { s: P('M19 6L13.6 5.4L9.4 8.4L11 14L15.4 18.2L18.6 16.4L21 12.6Z'), c: 'N' },
  { t: P('M7 13L8.8 15.8'), w: 3.9, c: 'F' },
  { t: P('M9 12.4L11.6 17.2'), w: 3.9, c: 'F' },
  { t: P('M10.8 11L14.6 16.6'), w: 3.9, c: 'F' },
  { s: P('M4.6 7.4L10.4 5.8L12.6 7.2L17 12Q18 13.4 17 14.2Q15.8 14.8 14.8 13.8L11.8 11L9 14.6L5 13.6Z'), c: 'F' },
  { t: P('M16.4 7.4L13.2 7.2L9.4 10.4'), w: 4.1, c: 'N' },
  { s: P('M1.9 7L4.9 5.2L7.4 13.2L4 15.2Z'), c: 'B' },
  { s: P('M22.1 7L19.1 5.2L18.2 13L21 14.8Z'), c: 'O' },
], { w: 1.1 })
