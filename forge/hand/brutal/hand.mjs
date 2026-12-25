// forge/hand/brutal/hand.mjs — an open palm with four fingers, a thumb, the palm crease and a blue cuff.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

const fingers = P('M5.7 12.4L5 7.6M9.1 12L8.7 4.6M12.5 12L12.7 3.9M15.8 12.4L16.7 6M14.6 17L20.2 12.2')
const palm = P('M4.05 11.6H17.45L18 15C17.6 17.4 16.2 19.4 14.6 20.4H7.4C5.4 19.4 4.4 17 4.2 14.6Z')

export default () => draw('FB', [
  { s: palm, t: fingers, w: 4.55, c: 'F' },
  { i: P('M8 15.2Q10.4 14.2 13 15.4'), w: 1.1 },
  { s: R(5.2, 18.5, 11.6, 3.5, 1), c: 'B' },
], { w: 1.3 })
