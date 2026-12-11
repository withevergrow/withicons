// forge/hand/sketch/cupid-bow.mjs: Cupid's bow in pencil: a bold recurved bow with its string drawn back to the nock,
// and one straight diagonal arrow with feather fletching and a big heart-shaped head flying up-right.
const R = v => Math.round(v * 100) / 100
// arrow frame: along (1,-1)/sqrt2 from the tail, v perpendicular
const S = Math.SQRT1_2, T0 = [4.6, 19.4]
const P = (u, v) => `${R(T0[0] + u * S + v * S)} ${R(T0[1] - u * S + v * S)}`
export default function render() {
  const shaft = `M${P(0, 0)}L${P(15.2, 0)}`
  const flet = `M${P(0.2, 0)}L${P(-1.2, -1.6)}M${P(1.6, 0)}L${P(0.2, -1.6)}M${P(0.2, 0)}L${P(-1.2, 1.6)}M${P(1.6, 0)}L${P(0.2, 1.6)}`
  // heart head, point forward at u=21.2, lobes back at u=16.4
  const heart = `M${P(21.2, 0)}C${P(19.4, -1.6)} ${P(17.4, -3.6)} ${P(16, -3)}C${P(14.6, -2.4)} ${P(14.8, -0.4)} ${P(16, 0)}C${P(14.8, 0.4)} ${P(14.6, 2.4)} ${P(16, 3)}C${P(17.4, 3.6)} ${P(19.4, 1.6)} ${P(21.2, 0)}Z`
  return [
    // bow: recurved limb crossing the shaft at the grip, string pulled back to the nock
    ['path', { d: 'M3.2 7.4Q4.4 6.8 5.6 7.6Q11.6 8.4 13.4 14.6Q14.2 17 16.4 18.6Q17.4 19.6 16.8 20.8', class: 'wm-k' }],
    ['path', { d: 'M4 7.3L6.3 17.7L16.7 20', 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: shaft + flet, class: 'wm-a' }],
    ['path', { d: heart, class: 'wm-a' }],
  ]
}
