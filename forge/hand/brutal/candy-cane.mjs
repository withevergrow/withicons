// forge/hand/brutal/candy-cane.mjs — a fat white cane with even red stripes slanting round the hook.
import { draw } from '../../styles/_brutal-hand-3.mjs'

const pts = [[7, 19], [7, 9.4]].concat(Array.from({ length: 25 }, (_, k) => { const a = Math.PI + k / 24 * Math.PI; return [12 + 5 * Math.cos(a), 9.4 + 5 * Math.sin(a)] }), [[17, 11.8]])
// a stripe across the tube at distance u along the cane, slanted
const L = pts.slice(1).reduce((a, p, i) => [...a, a[i] + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])], [0])
const at = (u, side) => { let i = L.findIndex(l => l >= u); if (i < 1) i = u <= 0 ? 1 : pts.length - 1; const [a, b] = [pts[i - 1], pts[i]], h = L[i] - L[i - 1], t = (u - L[i - 1]) / h, dx = (b[0] - a[0]) / h, dy = (b[1] - a[1]) / h; return [a[0] + (b[0] - a[0]) * t - dy * side, a[1] + (b[1] - a[1]) * t + dx * side] }
const stripe = u => [{ p: [at(u - 1.4, -3.6), at(u + 1.4, -3.6), at(u + 2, 0), at(u + 3.4, 3.6), at(u + 0.6, 3.6), at(u - 0.8, 0)], z: true }]
export default () => draw('RW', [
  { t: [{ p: pts, z: false }], w: 6.8, c: 'W' },
  ...[1, 6.6, 12.2, 17.8, 23.4, 29].map(u => ({ s: stripe(u), c: 'R', in: true, o: 1.1 })),
], { w: 1.4 })
