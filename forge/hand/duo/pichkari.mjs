// forge/hand/duo/pichkari.mjs: a Holi pichkari (water gun) on the diagonal: a T plunger handle and rod at the lower left, a fat tinted barrel with two brass bands, a tapered nozzle and three accent drops spraying up and right.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => Math.round(v * 100) / 100
// drawn along +x from the handle, then turned 35 degrees up and placed at (4,18.5)
const A = -35 * Math.PI / 180, O = [3.75, 18.75], C = Math.cos(A), S = Math.sin(A)
const P = (x, y) => `${r2(O[0] + x * C - y * S)} ${r2(O[1] + x * S + y * C)}`
const BARREL = `M${P(6, -2.75)} L${P(12.75, -2.75)} A1 1 0 0 1 ${P(13.75, -1.75)} L${P(16.5, -0.6)} L${P(16.5, 0.6)} L${P(13.75, 1.75)} A1 1 0 0 1 ${P(12.75, 2.75)} L${P(6, 2.75)} A1 1 0 0 1 ${P(5, 1.75)} L${P(5, -1.75)} A1 1 0 0 1 ${P(6, -2.75)} Z`
const ROD = `M${P(0, 0)} L${P(5, 0)} M${P(0, -2.5)} L${P(0, 2.5)}`
const BANDS = `M${P(7.5, -2.75)} L${P(7.5, 2.75)} M${P(11.25, -2.75)} L${P(11.25, 2.75)}`
// a drop: round end away from the nozzle, tail toward it; placed at distance d along angle a (degrees, from the barrel axis)
const drop = (d, a) => {
  const t = a * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t)
  const L = (x, y) => P(16.5 + (d + x) * ux - y * uy, (d + x) * uy + y * ux)
  return `M${L(0, 0)} C${L(0.6, -0.8)} ${L(1.2, -1.2)} ${L(2, -1.2)} A1.2 1.2 0 0 1 ${L(2, 1.2)} C${L(1.2, 1.2)} ${L(0.6, 0.8)} ${L(0, 0)} Z`
}
const DROPS = [drop(2, -42), drop(2.5, 0), drop(2, 42)].join(' ')
export default function render() {
  return [
    ['path', { d: BARREL, ...TONE }],
    ['path', { d: ROD, class: 'wm-a' }],
    ['path', { d: BARREL }],
    ['path', { d: BANDS, stroke: ACC }],
    ['path', { d: DROPS, fill: ACC, stroke: 'none', class: 'wm-s' }],
  ]
}
