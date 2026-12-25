// forge/hand/brutal/worm.mjs — a plump earthworm arching along, ringed, with a pale saddle
import { art, ci, P, L, I, F } from '../../styles/_brutal-hand-5.mjs'


const ring = (x, y, r0, r1, list) => list.map(a => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return `M${(x + r0 * c).toFixed(2)} ${(y + r0 * s).toFixed(2)} L${(x + r1 * c).toFixed(2)} ${(y + r1 * s).toFixed(2)}` }).join(' ')
export default () => art(1.4, [
  P('P', [['M3.2 18.6 C5.8 18.6 5.9 17 5.9 14.6 A3.6 3.6 0 0 1 13.1 14.6 V15.4 A2.9 2.9 0 0 0 18.9 15.4 V8', 4.6], ci(18.9, 7, 3.2)]),
  F('C', 'M9.5 14.6 L5.5 5 H13.5 Z'),
  L(ring(9.5, 14.6, 1, 7, [-165, -113, -67, -15]) + ' ' + ring(16, 15.4, 0.6, 6, [118, 62]) + ' M16 13 H22', 0.95, { in: 1 }),
  I([ci(17.7, 6.7, 0.85), ci(20.5, 6.7, 0.85)]), F('W', [ci(17.95, 6.4, 0.3), ci(20.75, 6.4, 0.3)], { free: 1 }),
  L('M18 8.8 C18.6 9.6 19.6 9.6 20.2 8.8', 0.8),
], 'PCW')
