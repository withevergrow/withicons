// forge/hand/brutal/disc.mjs — a compact disc with two rainbow glints, a yellow label and a hole
import { P, C, draw, ell, polar } from '../../styles/_brutal-hand-2.mjs'
const w = (a, b) => { const p = polar(12, 12, 8.9, a), q = polar(12, 12, 8.9, b); return `M12 12L${p[0].toFixed(2)} ${p[1].toFixed(2)}A8.9 8.9 0 0 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}Z` }
export default function render() {
  return draw([
    P('K', ell(12, 12, 9.6), { w: 1.55, in: [C('P', w(195, 218)), C('T', w(218, 245)), C('T', w(15, 38)), C('P', w(38, 65))] }),
    P('Y', ell(12, 12, 4.1), { w: 1.3, inner: true }), P('W', ell(12, 12, 1.5), { w: 1.2, inner: true }),
  ], { order: 'KYPT' })
}
