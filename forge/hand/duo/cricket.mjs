// forge/hand/duo/cricket.mjs: a cricket bat and ball: a wide tinted blade with sloped shoulders and a rounded toe on a plain handle, leaning from the top right, with an accent ball and its seam.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => Math.round(v * 100) / 100
// bat drawn along its axis (u from the handle top, v across), then laid on the 45 degree diagonal from (19.75,4.25)
const T = [19.75, 4.25], D = [-Math.SQRT1_2, Math.SQRT1_2], N = [Math.SQRT1_2, Math.SQRT1_2]
const P = (u, v) => `${r2(T[0] + u * D[0] + v * N[0])} ${r2(T[1] + u * D[1] + v * N[1])}`
const W = 3.25, R = 1.75
const BLADE = `M${P(5.5, -1)} L${P(7.5, -W)} L${P(19.25, -W)} A${R} ${R} 0 0 0 ${P(21, -W + R)} L${P(21, W - R)} A${R} ${R} 0 0 0 ${P(19.25, W)} L${P(7.5, W)} L${P(5.5, 1)} Z`
const HANDLE = `M${P(0, 0)} L${P(5.5, 0)}`
// ball c(17.5,18) r2.75, seam one curve across it
const BALL = 'M20.25 18 A2.75 2.75 0 1 1 14.75 18 A2.75 2.75 0 1 1 20.25 18 Z'
const SEAM = 'M16 15.5 Q18.25 18 16 20.5'
export default function render() {
  return [
    ['path', { d: BLADE, ...TONE }],
    ['path', { d: BLADE }],
    ['path', { d: HANDLE }],
    ['path', { d: BALL, ...TONE, class: 'wm-a' }],
    ['path', { d: BALL, stroke: ACC, class: 'wm-a' }],
    ['path', { d: SEAM, stroke: ACC, class: 'wm-a' }],
  ]
}
