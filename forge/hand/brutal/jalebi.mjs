// forge/hand/brutal/jalebi.mjs — a fried jalebi coil: one fat orange tube winding out, turns sharing a line, with syrup glints.
import { draw } from '../../styles/_brutal-hand-3.mjs'

const at = t => { const r = 0.4 + 4.1 * Math.min(t, 2.05), a = (t * 360 - 200) * Math.PI / 180; return [12 + r * Math.cos(a), 12 + r * Math.sin(a)] }
const coil = (a, b) => [{ p: Array.from({ length: 121 }, (_, k) => at(a + (b - a) * k / 120)), z: false }]
export default () => draw('OW', [
  { t: coil(0, 2.75), w: 5.3, c: 'O' },
  { t: coil(1.94, 2.1), w: 0.95, c: 'W', bare: true }, { t: coil(2.15, 2.17), w: 0.95, c: 'W', bare: true },
], { w: 1.25, at: [0.97, 0, 0.1] })
