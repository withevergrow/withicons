// forge/hand/blueprint/surfboard.mjs — the drafted surfboard on the diagonal: a wide board with a pointed nose and a
// squared tail, a centre stringer and three fins at the tail (the generated drawing was a narrow leaf with one stripe).
// Construction is a dimension line along the board's length and a control ring on the nose.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const f = v => String(Math.round(v * 100) / 100).replace(/^(-?)0\./, '$1.')
const S = Math.SQRT1_2
// board coordinates: u along the board (tail -11 .. nose +11), v across; baked onto the 45 degree diagonal
const P = (u, v) => `${f(12 + (u + v) * S)} ${f(12 - (u - v) * S)}`

export default function render() {
  const half = s => `C${P(7.5, 2.9 * s)} ${P(3, 4 * s)} ${P(-1, 4 * s)}C${P(-6, 4 * s)} ${P(-10, 3.25 * s)} ${P(-10.75, 1.5 * s)}`
  const outline = `M${P(11, 0)}${half(1)}L${P(-10.75, -1.5)}`
    + `C${P(-10, -3.25)} ${P(-6, -4)} ${P(-1, -4)}C${P(3, -4)} ${P(7.5, -2.9)} ${P(11, 0)}Z`
  const fin = (u0, u1, v) => `M${P(u0, v)}L${P(u1, v)}`
  return [
    ['path', { d: `M${P(-10, 6)}L${P(10, 6)}M${P(-10, 5.3)}L${P(-10, 6.7)}M${P(10, 5.3)}L${P(10, 6.7)}`, ...con(0.5) }],
    ['path', { d: outline, class: 'wm-k' }],
    ['path', { d: `M${P(8.5, 0)}L${P(-5.5, 0)}`, class: 'wm-a' }],
    ['path', { d: fin(-10, -8.75, 0) + fin(-8.25, -6.75, 2.1) + fin(-8.25, -6.75, -2.1), 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: `M${P(12.6, 0)}A.8.8 0 1 0 ${P(11, 0)}A.8.8 0 1 0 ${P(12.6, 0)}`, color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}
