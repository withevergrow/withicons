// forge/hand/line/sun-snow.mjs — a sun with eight full rays upper-left and an equal-sized six-armed snowflake lower-right,
// clear of each other on the diagonal; replaces the mismatched pair whose sun lost its rays on one side.
const f = n => Math.round(n * 100) / 100
function sunRays(cx, cy, r1, r2) {
  let d = ''
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a)
    d += `M${f(cx + r1 * c)} ${f(cy + r1 * s)}L${f(cx + r2 * c)} ${f(cy + r2 * s)}`
  }
  return d
}
function flake(cx, cy, r, b, bl) {
  // six arms through the centre, each with one V twig near its tip
  let d = ''
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a)
    d += `M${f(cx - r * c)} ${f(cy - r * s)}L${f(cx + r * c)} ${f(cy + r * s)}`
  }
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 3
    const bx = cx + b * Math.cos(a), by = cy + b * Math.sin(a)
    const l = [a - Math.PI / 4, a + Math.PI / 4]
    d += `M${f(bx + bl * Math.cos(l[0]))} ${f(by + bl * Math.sin(l[0]))}L${f(bx)} ${f(by)}L${f(bx + bl * Math.cos(l[1]))} ${f(by + bl * Math.sin(l[1]))}`
  }
  return d
}
export default function render() {
  return [
    ['circle', { cx: 7, cy: 7, r: 2.75, class: 'wm-k' }],
    ['path', { d: sunRays(7, 7, 4.5, 5.75), class: 'wm-k' }],
    ['path', { d: flake(16.75, 16.75, 5.25, 3.75, 1.4), class: 'wm-a' }],
  ]
}
