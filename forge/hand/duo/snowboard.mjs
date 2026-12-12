// forge/hand/duo/snowboard.mjs: a snowboard in profile on a slant: a long tinted deck with an upturned nose and tail and two tinted highback bindings with accent straps.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = (n) => Math.round(n * 100) / 100
const A = -30 * Math.PI / 180, C = Math.cos(A), S = Math.sin(A)
// local x along the board, local y down; rotated about (12, 13.5)
const p = (x, y) => `${r2(12 + x * C - y * S)} ${r2(13.5 + x * S + y * C)}`
const DECK = `M${p(-7.5, 1.75)} L${p(7.5, 1.75)} C${p(9.75, 1.75)} ${p(10.5, 0.5)} ${p(11, -1.75)} C${p(10, -0.75)} ${p(9.25, -0.5)} ${p(7.5, -0.5)} L${p(-7.5, -0.5)} C${p(-9.25, -0.5)} ${p(-10, -0.75)} ${p(-11, -1.75)} C${p(-10.5, 0.5)} ${p(-9.75, 1.75)} ${p(-7.5, 1.75)} Z`
const bind = (x) => `M${p(x - 2, -0.5)} L${p(x - 2, -5)} C${p(x - 2, -6)} ${p(x - 0.75, -6.25)} ${p(x - 0.25, -5.25)} L${p(x + 2.25, -0.5)} Z`
const strap = (x) => `M${p(x - 2, -2.75)} L${p(x + 1, -2.75)}`
const B = bind(-4.5) + ' ' + bind(4.75)
export default function render() {
  return [
    ['path', { d: DECK, ...TONE, class: 'wm-k' }],
    ['path', { d: B, ...TONE, class: 'wm-a' }],
    ['path', { d: DECK, class: 'wm-k' }],
    ['path', { d: B, class: 'wm-a' }],
    ['path', { d: strap(-4.5) + ' ' + strap(4.75), stroke: ACC, class: 'wm-a' }],
  ]
}
