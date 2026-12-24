// forge/hand/brutal/chart-radar.mjs — a radar chart: pentagon grid with a filled score shape
import { art, ci, pg, P, F } from '../../styles/_brutal-hand-5.mjs'

const V = [0, 72, 144, 216, 288].map(a => [Math.sin(a * Math.PI / 180), -Math.cos(a * Math.PI / 180)])
const at = r => V.map(([x, y], i) => `${(12 + x * r[i % r.length]).toFixed(2)},${(12.6 + y * r[i % r.length]).toFixed(2)}`)

export default () => art(1.4, [
  P('W', pg(at([10]).join(' '), 0.8)),
  F('K', at([10]).map(q => [`M12 12.6 L${q}`, 0.7]).concat([[pg(at([6]).join(' '), 0.3), 0.7]])),
  P('B', pg(at([7.4, 6, 3.6, 7.6, 4.4]).join(' '), 0.7)),
  P('P', at([7.4, 6, 3.6, 7.6, 4.4]).map(q => ci(...q.split(',').map(Number), 1.25)), { w: 1.1 }),
], 'WBKP')
