// forge/hand/brutal/cloud-drizzle.mjs — a cloud letting go of three light drops.
import { P, mv, draw } from '../../styles/_brutal-hand-3.mjs'

const cloud = P('M6.6 13.8A4.1 4.1 0 0 1 6 5.7A5.9 5.9 0 0 1 17.4 5.9A4 4 0 0 1 17.6 13.8Z')

const drop = P('M0 -2.7C1.1 -1.3 1.8 -.4 1.8 .7A1.8 1.8 0 0 1 -1.8 .7C-1.8 -.4 -1.1 -1.3 0 -2.7Z')
export default () => draw('TB', [
  { s: mv(cloud, 0, 0.6), c: 'T' },
  { s: [[6.4, 18.6], [12, 20], [17.6, 18.6]].flatMap(([x, y]) => mv(drop, x, y)), c: 'B', o: 1.1, g: 'a' },
], { w: 1.4 })
