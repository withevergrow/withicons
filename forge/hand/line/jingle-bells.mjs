// forge/hand/line/jingle-bells.mjs — two clean flared bells tipped apart, each with a domed top, a flared lip and a
// clapper ball, hanging on short ribbons from one clear bow (was two bells overlapping a small cluttered bow).
const f = n => Math.round(n * 100) / 100
function bell(cx, cy, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const P = (x, y) => `${f(cx + x * c - y * s)} ${f(cy + x * s + y * c)}`
  return {
    body: `M${P(-3.25, 3)}V${''}`.replace('V', '') + `L${P(-3.25, 0.25)}A3.25 3.25 0 0 1 ${P(3.25, 0.25)}L${P(3.25, 3)}L${P(4.5, 4.75)}L${P(-4.5, 4.75)}L${P(-3.25, 3)}Z`,
    ball: `M${P(-1.25, 4.75)}A1.25 1.25 0 0 0 ${P(1.25, 4.75)}`,
  }
}
export default function render() {
  const L = bell(6.75, 13.75, -14), R = bell(17.25, 13.75, 14)
  return [
    ['path', { d: L.body + R.body, class: 'wm-k' }],
    ['path', { d: L.ball + R.ball, class: 'wm-a' }],
    ['path', { d: 'M12 7.5C10 4.75 6.75 4 6.75 6C6.75 7.75 10 8.25 12 7.5C14 8.25 17.25 7.75 17.25 6C17.25 4 14 4.75 12 7.5ZM11.25 8.25L8.5 10.25M12.75 8.25L15.5 10.25', class: 'wm-s' }],
  ]
}
