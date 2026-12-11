// forge/hand/line/surfboard.mjs — a surfboard laid on the diagonal: rounded nose up-right, pointed tail down-left, a centre
// stringer and a fin sticking out by the tail (replaces the symmetric leaf that read as a feather).
const f = n => Math.round(n * 100) / 100
// local frame: u runs along the board from the tail, v across it; the board's axis points up-right at 45 degrees
const T = [3.5, 20.5], S = Math.SQRT1_2
const P = (u, v) => `${f(T[0] + u * S + v * S)} ${f(T[1] - u * S + v * S)}`
export default function render() {
  const board = `M${P(0, 0)}C${P(4, 2.4)} ${P(10, 3.4)} ${P(15, 3.3)}C${P(19.5, 3.2)} ${P(22.25, 2)} ${P(22.25, 0)}` +
    `C${P(22.25, -2)} ${P(19.5, -3.2)} ${P(15, -3.3)}C${P(10, -3.4)} ${P(4, -2.4)} ${P(0, 0)}Z`
  return [
    ['path', { d: board, class: 'wm-k' }],
    ['path', { d: `M${P(4.5, 0)}L${P(19, 0)}`, class: 'wm-a' }],
    ['path', { d: `M${P(5, 2.6)}C${P(5.5, 3.75)} ${P(5.75, 4.75)} ${P(5.5, 5.75)}C${P(6.75, 5)} ${P(8, 4)} ${P(8.75, 3.05)}`, class: 'wm-k' }],
  ]
}
