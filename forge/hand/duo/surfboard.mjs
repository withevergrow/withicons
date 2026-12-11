// forge/hand/duo/surfboard.mjs: a surfboard on the diagonal: a long tinted board with a pointed nose up-right, a squared-off tail, a centre stringer and a fin near the tail.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const K = Math.SQRT1_2
const r2 = (n) => Math.round(n * 100) / 100
// local x runs tail -> nose, local y is the board's width; rotated 45 deg about the centre
const p = (x, y) => `${r2(12 + (x + y) * K)} ${r2(12 + (y - x) * K)}`
const BOARD = `M${p(10.5, 0)} C${p(7.5, -2.75)} ${p(2, -3.75)} ${p(-2, -3.6)} C${p(-6, -3.45)} ${p(-8.5, -2.75)} ${p(-9.25, -1.5)} L${p(-9.25, 1.5)} C${p(-8.5, 2.75)} ${p(-6, 3.45)} ${p(-2, 3.6)} C${p(2, 3.75)} ${p(7.5, 2.75)} ${p(10.5, 0)} Z`
const FIN = `M${p(-4.25, 0)} L${p(-7, -1.1)} L${p(-7, 1.1)} Z`
export default function render() {
  return [
    ['path', { d: BOARD, ...TONE, class: 'wm-k' }],
    ['path', { d: BOARD, class: 'wm-k' }],
    ['path', { d: `M${p(-3.25, 0)} L${p(7.25, 0)}`, stroke: ACC, class: 'wm-a' }],
    ['path', { d: FIN, fill: 'currentColor', 'stroke-width': 1, class: 'wm-k' }],
  ]
}
