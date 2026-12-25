// forge/hand/brutal/traffic-cone.mjs — a road cone: orange with two white bands on a square foot.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('OW', [
  { s: R(2.2, 17.9, 19.6, 3.7, 1.3), c: 'O' },
  { s: P('M10.6 2.4H13.4C13.9 2.4 14.2 2.7 14.4 3.2L18.6 18.4H5.4L9.6 3.2C9.8 2.7 10.1 2.4 10.6 2.4Z'), c: 'O' },
  { s: R(0, 6.9, 24, 3), c: 'W', in: true, o: 1.2 },
  { s: R(0, 12.8, 24, 3), c: 'W', in: true, o: 1.2 },
], { w: 1.4 })
