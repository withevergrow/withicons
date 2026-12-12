// forge/hand/sketch/pichkari.mjs: a Holi pichkari (water gun) laid on a rising diagonal: T plunger handle, rod,
// banded cylinder tank, tapering nozzle and three colour droplets spraying out of the tip.
const R = v => Math.round(v * 100) / 100
const O = [3.2, 19.4], A = -33 * Math.PI / 180
const U = [Math.cos(A), Math.sin(A)], N = [-Math.sin(A), Math.cos(A)]
const P = (u, v) => `${R(O[0] + U[0] * u + N[0] * v)} ${R(O[1] + U[1] * u + N[1] * v)}`
const HATCH = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
const dot = (u, v, r) => { const c = P(u, v).split(' ').map(Number); return `M${R(c[0] - r)} ${c[1]}a${r} ${r} 0 1 0 ${R(2 * r)} 0a${r} ${r} 0 1 0 ${R(-2 * r)} 0Z` }
export default function render() {
  // tank: rounded cylinder from u=4.4 to u=12.6, half-height 2.9; ring handle, not a syringe flange
  const tank = `M${P(5, -2.9)}L${P(12, -2.9)}Q${P(12.7, -2.9)} ${P(12.7, -1.8)}L${P(12.7, 1.8)}Q${P(12.7, 2.9)} ${P(12, 2.9)}L${P(5, 2.9)}Q${P(4.3, 2.9)} ${P(4.3, 1.8)}L${P(4.3, -1.8)}Q${P(4.3, -2.9)} ${P(5.4, -2.6)}`
  const nozzle = `M${P(12.7, -1.3)}L${P(14, -0.6)}L${P(17, -0.5)}M${P(12.7, 1.3)}L${P(14, 0.6)}L${P(17, 0.5)}`
  const plunger = `M${P(1.6, 0)}L${P(4.3, 0)}M${P(1.6, 0)}Q${P(1.6, -1.6)} ${P(0, -1.6)}Q${P(-1.4, -1.6)} ${P(-1.4, 0)}Q${P(-1.4, 1.6)} ${P(0, 1.6)}Q${P(1.6, 1.6)} ${P(1.6, 0)}`
  const bands = `M${P(6.4, -2.9)}L${P(6.4, 2.9)}M${P(10.6, -2.9)}L${P(10.6, 2.9)}`
  const hatch = `M${P(7.2, 2.2)}L${P(8.6, 0.8)}M${P(8.6, 2.2)}L${P(9.8, 1)}M${P(11.2, 2.2)}L${P(12.2, 1.2)}`
  return [
    ['path', { d: hatch, ...HATCH, class: 'wm-k' }],
    ['path', { d: tank + nozzle + plunger, class: 'wm-k' }],
    ['path', { d: bands, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: dot(19.6, 0, 0.7) + dot(19, -3, 0.6) + dot(19, 3, 0.6), fill: 'currentColor', class: 'wm-s' }],
  ]
}
