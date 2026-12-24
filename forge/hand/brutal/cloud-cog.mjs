// forge/hand/brutal/cloud-cog.mjs — a whole cloud with a steel gear stuck on its corner.
import { spin, C, R, join, draw } from '../../styles/_brutal-hand-3.mjs'

const teeth = join(C(16.6, 16.4, 3.9), spin(R(15.2, 10.8, 2.8, 4, 0.6), 7, 16.6, 16.4))
export default () => draw('TKW', [
  { s: join(C(7, 12.2, 4.7), C(12.6, 8.6, 5.6), C(17.6, 11.8, 4.3), R(7, 10, 10.6, 6.1)), c: 'T' },
  { s: teeth, c: 'K', g: 's' }, { s: C(16.6, 16.4, 1.5), c: 'W', in: true, o: 1, g: 's' },
], { w: 1.35 })
